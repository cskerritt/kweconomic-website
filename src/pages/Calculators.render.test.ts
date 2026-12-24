import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { renderRoute, visibleText } from "@/test-utils/markup";
import { calculatorByArticle, calculators } from "@/data/calculators";
import { calculateScenario, scenarioFields } from "@/lib/economic-scenarios";
import Calculators from "./Calculators";
import PillarGuide from "./templates/PillarGuide";
import MethodologyExplainer from "./templates/MethodologyExplainer";

describe("economic calculators in the initial HTML", () => {
  const hub = renderRoute("/calculators", "/calculators", Calculators);
  it("connects all five distinct topics and includes a real consultation link", () => {
    expect(new Set(calculators.map((x) => x.slug)).size).toBe(5);
    expect(new Set(calculators.map((x) => x.id)).size).toBe(5);
    expect(hub).toContain('"@type":"CollectionPage"');
    expect(hub).toContain('href="/contact"');
    expect(hub.match(/<h1\b/g)).toHaveLength(1);
    for (const tool of calculators) expect(hub).toContain('href="/calculators/' + tool.slug + '"');
  });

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
      expect(html.match(/scope="row"/g)).toHaveLength(3 + years + 1);
      expect(html).toContain("Selected rates");
      expect(html).toContain("Fictional example");
      expect(html).toContain('type="button"');
    });
  }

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
    for (const f of ["src/components/ScenarioWorkbench.tsx", "src/lib/economic-scenarios.ts"]) {
      expect(readFileSync(f, "utf-8")).not.toMatch(/fetch\(|XMLHttpRequest|sendBeacon|analytics|gtag|sessionStorage|localStorage|indexedDB|URLSearchParams|location\.|document\.cookie|console\.|<form\b|<iframe\b/);
    }
  });
});
