import { describe, expect, it } from "vitest";
import { ORG_NAME } from "@/lib/brand";
import { jurisdictionTables, tableStates, unconfirmedSentence, unconfirmedStates } from "./index";
import { caseTypes } from "../caseTypes";
import { guides } from "../guides";
import { methods } from "../methods";
import { comparisons } from "../comparisons";
import { knowledgeGuides } from "../knowledge";
import { faqs } from "../faqs";

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
// Hosts a row may cite: the state's own official code, court, or legislature site (olls.info is where the Colorado
// legislature's Office of Legislative Legal Services posts its statutes), the Harvard Law School Library's reporter
// scans, the Rutgers law library's copies of New Jersey opinions, and Cornell's Legal Information Institute. A
// law-firm page or a commercial case or code site is not a source for a row.
const OFFICIAL_HOST =
  /(^|\.)(gov|us)$|^(static\.case\.law|www\.law\.cornell\.edu|malegislature\.gov|sdlegislature\.gov|njlaw\.rutgers\.edu|olls\.info|code\.dccouncil\.gov)$/;

it("no editorial entry, case type, or FAQ links a state table that has no page", () => {
  const published = new Set(jurisdictionTables.map((t) => t.slug));
  const text = JSON.stringify([guides, methods, comparisons, knowledgeGuides, caseTypes, faqs]);
  for (const [, slug] of text.matchAll(/\/jurisdictions\/([a-z0-9-]+)/g)) {
    if (slug !== "federal" && slug !== "commercial-courts") expect(published.has(slug), slug).toBe(true);
  }
});

describe.each(jurisdictionTables.map((t) => [t.slug, t] as const))("state table %s", (_slug, table) => {
  it("gives every row at least one official or published source and the date it was read", () => {
    for (const r of table.rows) {
      expect(r.sources.length, r.state).toBeGreaterThan(0);
      for (const s of r.sources) {
        expect(s.label.trim().length, r.state).toBeGreaterThan(8);
        expect(s.url, r.state).toMatch(/^https:\/\/\S+$/);
        expect(new URL(s.url).hostname, r.state).toMatch(OFFICIAL_HOST);
      }
      expect(r.readOn, r.state).toMatch(ISO_DATE);
      expect(Number.isNaN(Date.parse(r.readOn)), r.state).toBe(false);
      // A row read after the page's own date means the page date was not bumped.
      expect(r.readOn <= table.dateModified, r.state).toBe(true);
    }
  });

  it("has one row per state, in alphabetical order, with a filled cell for every column", () => {
    const names = table.rows.map((r) => tableStates.find((s) => s.slug === r.state)?.name);
    expect(names).not.toContain(undefined);
    expect(names).toEqual([...new Set(names)].sort((a, b) => a!.localeCompare(b!)));
    for (const r of table.rows) {
      expect(r.cells.length, r.state).toBe(table.columns.length);
      for (const c of r.cells) expect(c.trim().length, r.state).toBeGreaterThan(0);
    }
  });

  it("covers the twelve priority states and names every state it leaves out", () => {
    const covered = table.rows.map((r) => r.state);
    for (const s of ["new-jersey", "virginia", "rhode-island", "new-york", "delaware", "california", "texas", "florida", "pennsylvania", "illinois", "ohio", "massachusetts"]) {
      expect(covered).toContain(s);
    }
    expect(tableStates).toHaveLength(51);
    expect(covered.length + unconfirmedStates(table).length).toBe(51);
    for (const name of unconfirmedStates(table)) expect(unconfirmedSentence(table)).toContain(name);
  });

  it("keeps to the site's copy rules: hyphens only, title and description windows, FAQs asked nowhere else", () => {
    expect(JSON.stringify(table)).not.toMatch(/[–—§]/);
    const title = `${table.metaTitle} | ${ORG_NAME}`;
    expect(title.length).toBeGreaterThanOrEqual(40);
    expect(title.length).toBeLessThanOrEqual(60);
    expect(table.metaDescription.length).toBeGreaterThanOrEqual(110);
    expect(table.metaDescription.length).toBeLessThanOrEqual(160);
    expect(table.metaDescription).toMatch(/\.$/);
    expect(table.faqs.length).toBeGreaterThanOrEqual(4);
    expect(table.faqs.length).toBeLessThanOrEqual(6);
    const elsewhere = [
      ...[...guides, ...methods, ...comparisons, ...knowledgeGuides].flatMap((e) => e.faqs ?? []),
      ...jurisdictionTables.filter((t) => t !== table).flatMap((t) => t.faqs),
    ].map((f) => f.question.toLowerCase());
    for (const f of table.faqs) expect(elsewhere).not.toContain(f.question.toLowerCase());
  });

  it("is linked from a guide it links to", () => {
    const linked = guides.filter((g) => JSON.stringify(g).includes(`/jurisdictions/${table.slug}`)).map((g) => `/guides/${g.slug}`);
    expect(linked.some((href) => JSON.stringify(table).includes(href))).toBe(true);
  });
});

it("links the fair value buyout table both ways with the comparison page", () => {
  const href = "/jurisdictions/fair-value-buyout-standards";
  const table = JSON.stringify(jurisdictionTables.find((t) => `/jurisdictions/${t.slug}` === href));
  for (const page of [
    { path: "/compare/fair-value-vs-fair-market-value-in-shareholder-disputes", entry: comparisons.find((c) => c.slug === "fair-value-vs-fair-market-value-in-shareholder-disputes") },
  ]) {
    expect(JSON.stringify(page.entry)).toContain(href);
    expect(table).toContain(page.path);
  }
});
