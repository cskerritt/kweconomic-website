import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { renderRoute, visibleText } from "@/test-utils/markup";
import { allCalculators, calculatorByArticle, calculators } from "@/data/calculators";
import { calculateScenario, scenarioFields } from "@/lib/economic-scenarios";
import { evaluateTool, fieldsFor } from "@/lib/toolkit";
import ScenarioComparison from "@/components/ScenarioComparison";
import Calculators from "./Calculators";
import PillarGuide from "./templates/PillarGuide";
import MethodologyExplainer from "./templates/MethodologyExplainer";

function expectContactLinks(html: string) {
  const links = [...html.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([^<]+)<\/a>/g)];
  const targets = (label: string) => links.filter(m => m[2] === label).map(m => m[1]);
  expect(targets("Request a consultation")).toEqual(["/schedule-consultation"]);
  expect(targets("Ask a general question")).toEqual(["/contact"]);
}

function assumptionTable(html: string) {
  return html.match(/<table\b[^>]*id="exhibit-inputs"[^>]*>[\s\S]*?<\/table>/)?.[0] ?? "";
}

describe("economic calculators in the initial HTML", () => {
  const hub = renderRoute("/calculators", "/calculators", Calculators);
  it("connects all ten distinct topics and includes a real consultation link", () => {
    expect(new Set(allCalculators.map((x) => x.slug)).size).toBe(10);
    expect(new Set(calculators.map((x) => x.id)).size).toBe(5);
    expect(hub).toContain('"@type":"CollectionPage"');
    expectContactLinks(hub);
    expect(hub.match(/<h1\b/g)).toHaveLength(1);
    for (const tool of allCalculators) expect(hub).toContain('href="/calculators/' + tool.slug + '"');
  });

  for (const tool of allCalculators) {
    it(tool.slug + " offers comparisons and a complete example in the first response", () => {
      const path = "/calculators/" + tool.slug;
      const html = renderRoute(path, "/calculators/:slug", Calculators);
      expect(html.match(/<h1\b/g)).toHaveLength(1);
      expect(html).toContain('id="economic-exhibit"');
      expect(html).toContain('"@type":"WebApplication"');
      expect(html).not.toMatch(/<form\b|type="(email|tel|file|submit|password)"/);
      expect(html).toContain("Hold as baseline");
      expect(html).toContain("Print exhibit");
      expect(html).toContain("Selected rates");
      expectContactLinks(html);
      const table = assumptionTable(html);
      const count = fieldsFor(tool).length;
      expect(table).toContain("<caption");
      expect(table).toContain("Assumptions used to calculate each scenario");
      expect(table.match(/<th scope="col"[^>]*>([^<]*)<\/th>/g)?.map(th => th.replace(/<[^>]+>/g, "")))
        .toEqual(["Assumption", "No discount", "Present value"]);
      expect(table.match(/<th scope="row"/g)).toHaveLength(count);
      expect(table.match(/<td\b/g)).toHaveLength(count * 2);
      expect(table.match(/hidden print:table-row/g)).toHaveLength(count - 1);
      expect(html).toContain('aria-controls="exhibit-inputs"');
      if ("fields" in tool) {
        expect(html.match(/<input\b/g)).toHaveLength(tool.fields.length);
        for (const f of tool.fields) expect(html).toContain('for="amount-' + f.key + '"');
        for (const [, url] of tool.sources) expect(html).toContain(url);
        expect(visibleText(html)).toContain(tool.example);
      }
    });
  }

  for (const c of calculators) {
    it(c.slug + " shows the illustrative totals, labels, rates and schedule before hydration", () => {
      const path = "/calculators/" + c.slug;
      const html = renderRoute(path, "/calculators/:slug", Calculators);
      const text = visibleText(html);
      expect(html.match(/<h1\b/g)).toHaveLength(1);
      expect(text).toContain(c.title);
      expect(text).toContain(c.example);
      expect(text).toContain(c.caution);
      expect(html).toContain('"@type":"WebApplication"');
      expect(html).toContain('href="/contact"');
      expect(html).not.toMatch(/<form\b|type="(email|tel|file|submit|password)"/);
      const fields = scenarioFields(c.id);
      expect(html.match(/<input\b/g)).toHaveLength(fields.length);
      for (const f of fields) {
        expect(html).toContain('for="amount-' + f.key + '"');
        expect(html.match(new RegExp(' id="amount-' + f.key + '"', "g"))).toHaveLength(1);
      }
      const [years, growth, discount] = c.periods;
      const model = calculateScenario(c.id, {
        ...Object.fromEntries(Object.entries(c.inputs).map(([k, pair]) => [k, pair[1]])),
        years, growth, discount,
      });
      if (!model.ok) throw new Error("Invalid sample for " + c.slug);
      expect(model.firstYear).toBe({ injury: 41000, sensitivity: 12000, support: 60000, employment: 22000, profits: 100000 }[c.id]);
      expect(model.past).toBe({ injury: 33500, employment: 41000, sensitivity: 0, support: 0, profits: 0 }[c.id]);
      expect(html).toContain(model.total.toLocaleString("en-US", { style: "currency", currency: "USD" }));
      expect(html.replace(assumptionTable(html), "").match(/scope="row"/g)).toHaveLength(3 + years + 1);
      expect(html).toContain("Selected rates");
      expect(html).toContain("Fictional example");
      expect(html).toContain('type="button"');
    });
  }

  it("preserves baseline and current column labels and values when an assumption changes", () => {
    const tool = allCalculators[0];
    const fields = fieldsFor(tool);
    const pinned = Object.fromEntries(fields.map(f => [f.key, String(f.initial)]));
    const raw = { ...pinned, discount: "5" };
    pinned.discount = "3";
    const html = renderToStaticMarkup(createElement(ScenarioComparison, {
      tool, raw, pinned, result: evaluateTool(tool, raw), enabled: true, setPinned: () => {},
      format: (value, unit) => String(value) + (unit === "percent" ? "%" : ""),
    }));
    const table = assumptionTable(html);
    expect(table).toContain("A · Baseline</th>");
    expect(table).toContain("B · Current</th>");
    const shown = [...table.matchAll(/<tr class="([^"]*)">([\s\S]*?)<\/tr>/g)]
      .filter(row => !row[1].includes("hidden"));
    expect(shown).toHaveLength(1);
    expect(shown[0][2]).toMatch(/<td[^>]*>3%<\/td><td[^>]*>5%<\/td>/);
  });

  it("links each new worked example directly to its related calculator", () => {
    expect(calculatorByArticle.size).toBe(10);
    for (const [path, c] of calculatorByArticle) {
      const guide = path.startsWith("/guides/");
      const html = guide ? renderRoute(path, "/guides/:slug", PillarGuide)
        : renderRoute(path, "/methods/:slug", MethodologyExplainer);
      expect(html.match(/id="worked-example"/g), path).toHaveLength(1);
      expect(html, path).toContain('href="/calculators/' + c.slug + '"');
    }
  });

  it("keeps values out of network requests, tracking, storage and links", () => {
    for (const f of ["src/components/ScenarioWorkbench.tsx", "src/lib/economic-scenarios.ts", "src/components/ScenarioComparison.tsx", "src/lib/toolkit.ts", "src/data/care-scenarios.ts", "src/data/income-scenarios.ts"]) {
      expect(readFileSync(f, "utf-8")).not.toMatch(/fetch\(|XMLHttpRequest|sendBeacon|analytics|gtag|sessionStorage|localStorage|indexedDB|URLSearchParams|location\.|document\.cookie|console\.|<form\b|<iframe\b/);
    }
  });
});
