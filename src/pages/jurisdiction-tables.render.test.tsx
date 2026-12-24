import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import JurisdictionReference from "./templates/JurisdictionReference";
import JurisdictionsHubPage from "./hubs/JurisdictionsHubPage";
import { jurisdictionTables, unconfirmedSentence } from "@/data/jurisdictions";

const render = (path: string, pattern: string, Page: () => React.ReactNode) =>
  renderToStaticMarkup(
    createElement(MemoryRouter, { initialEntries: [path] }, createElement(Routes, null, createElement(Route, { path: pattern, element: createElement(Page) }))),
  );
const decode = (s: string) => s.replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&");

describe("state reference table pages", () => {
  it.each(jurisdictionTables.map((t) => [t.slug, t] as const))("/jurisdictions/%s shows every row, its sources, and its read date", (slug, table) => {
    const html = decode(render(`/jurisdictions/${slug}`, "/jurisdictions/:tableSlug", JurisdictionReference));
    expect(html.match(/<h1[\s>]/g)).toHaveLength(1);
    expect(html.match(/<tr [^>]*id="/g)).toHaveLength(table.rows.length);
    for (const r of table.rows) {
      for (const c of r.cells) expect(html, r.state).toContain(c);
      for (const s of r.sources) expect(html, r.state).toContain(`href="${s.url}"`);
      expect(html, r.state).toContain(`dateTime="${r.readOn}"`);
    }
    expect(html).toContain(unconfirmedSentence(table));
  });

  it.each(jurisdictionTables.map((t) => [t.slug, t] as const))("/jurisdictions/%s marks up exactly the FAQs it shows", (slug, table) => {
    const html = render(`/jurisdictions/${slug}`, "/jurisdictions/:tableSlug", JurisdictionReference);
    const graph = [...html.matchAll(/<script type="application\/ld\+json">([^]*?)<\/script>/g)].flatMap((m) => JSON.parse(m[1])["@graph"]);
    const faq = graph.find((n) => n["@type"] === "FAQPage");
    expect(faq.mainEntity.map((q: { name: string }) => q.name)).toEqual(table.faqs.map((f) => f.question));
  });

  it("an unknown table slug is a not-found page", () => {
    expect(render("/jurisdictions/no-such-table", "/jurisdictions/:tableSlug", JurisdictionReference)).not.toContain("<table");
  });

  it("the jurisdictions hub links every table, and prints the tables heading only when there is one", () => {
    const hub = render("/jurisdictions", "/jurisdictions", JurisdictionsHubPage);
    expect(hub.includes("State-by-State Reference Tables")).toBe(jurisdictionTables.length > 0);
    for (const t of jurisdictionTables) expect(hub).toContain(`href="/jurisdictions/${t.slug}"`);
  });
});
