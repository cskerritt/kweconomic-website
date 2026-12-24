import { describe, expect, it } from "vitest";
import { ORG_NAME } from "@/lib/brand";
import { commercialCourts, commercialCourtsHub, commercialCourtTable } from "./commercial-courts";
import { circuitCourts, circuitPageFor, districtsInCircuit } from "./circuits";
import { CIRCUIT_ORDER, federalDistricts } from "./federal-districts";
import { jurisdictionTables } from "../jurisdictions";
import { guides } from "../guides";
import { methods } from "../methods";
import { comparisons } from "../comparisons";
import { knowledgeGuides } from "../knowledge";

const pages = [...commercialCourts, ...circuitCourts];
// Courts and legislatures, the published-opinion library, and Internet Archive copies of an official page.
const OFFICIAL_HOST = /(^|\.)(gov|us)$|^(static\.case\.law|www\.law\.cornell\.edu)$/;
const ARCHIVE = /^https:\/\/web\.archive\.org\/web\/\d{14}\/https:\/\/([^/]+)\//;

describe.each(pages.map((p) => [p.slug, p] as const))("court page %s", (_slug, page) => {
  it("lists official or library sources and the date they were read", () => {
    expect(page.sources.length).toBeGreaterThanOrEqual(3);
    for (const s of page.sources) {
      const archived = s.url.match(ARCHIVE);
      expect(archived ? archived[1] : new URL(s.url).hostname, s.url).toMatch(OFFICIAL_HOST);
      if (archived) expect(s.label).toMatch(/Internet Archive copy captured \w+ \d{1,2}, \d{4}/);
    }
    expect(new Set(page.sources.map((s) => s.url)).size).toBe(page.sources.length);
    expect(page.readOn).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(page.readOn <= page.dateModified).toBe(true);
  });

  it("keeps the copy rules: hyphens only, title and description windows, four to six FAQs asked nowhere else", () => {
    expect(JSON.stringify(page)).not.toMatch(/[–—§]/);
    const title = `${page.metaTitle} | ${ORG_NAME}`;
    expect(title.length).toBeGreaterThanOrEqual(40);
    expect(title.length).toBeLessThanOrEqual(60);
    expect(page.metaDescription.length).toBeGreaterThanOrEqual(110);
    expect(page.metaDescription.length).toBeLessThanOrEqual(160);
    expect(page.metaDescription).toMatch(/\.$/);
    expect(page.faqs.length).toBeGreaterThanOrEqual(4);
    expect(page.faqs.length).toBeLessThanOrEqual(6);
    const elsewhere = [
      ...[...guides, ...methods, ...comparisons, ...knowledgeGuides].flatMap((e) => e.faqs ?? []),
      ...jurisdictionTables.flatMap((t) => t.faqs),
      ...commercialCourtsHub.faqs,
      ...pages.filter((p) => p !== page).flatMap((p) => p.faqs),
    ].map((f) => f.question.toLowerCase());
    for (const f of page.faqs) expect(elsewhere).not.toContain(f.question.toLowerCase());
  });
});

describe("circuit pages", () => {
  it("rest on at least two opinions each, all in the source list", () => {
    for (const c of circuitCourts) {
      expect(c.opinions.length, c.slug).toBeGreaterThanOrEqual(2);
      for (const o of c.opinions) expect(c.sources.map((s) => s.url), o.name).toContain(o.url);
    }
  });

  it("cover every regional circuit and all 94 districts once, with the Federal Circuit holding none", () => {
    for (const name of CIRCUIT_ORDER) expect(circuitPageFor(name)?.circuit, name).toBe(name);
    const covered = circuitCourts.flatMap(districtsInCircuit).map((d) => d.slug);
    expect([...covered].sort()).toEqual(federalDistricts.map((d) => d.slug).sort());
    expect(districtsInCircuit(circuitCourts.find((c) => c.slug === "federal-circuit")!)).toEqual([]);
  });

  it("share no paragraph with another court page, even with the court's name removed", () => {
    const seen = new Map<string, string>();
    for (const p of pages) {
      const strip = (s: string) => s.replace(/<[^>]+>/g, "").replace(/\b(First|Second|Third|Fourth|Fifth|Sixth|Seventh|Eighth|Ninth|Tenth|Eleventh|D\.C\.|Federal) Circuit\b/g, "X").trim();
      const paragraphs = [p.tldr, ...p.sections.flatMap((s) => s.bodyHtml.split("</p>")), ...p.faqs.map((f) => f.answer)].map(strip).filter(Boolean);
      for (const text of paragraphs) {
        expect(seen.get(text), text).toBeUndefined();
        seen.set(text, p.slug);
      }
    }
  });
});

it("the hub table has one row per business court and a cell for every column", () => {
  expect(commercialCourtTable.rows.map((r) => r.label)).toEqual(commercialCourts.map((c) => c.name));
  for (const r of commercialCourtTable.rows) expect(r.cells.length + 1).toBe(commercialCourtTable.columns.length);
});
