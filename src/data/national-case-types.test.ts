import { describe, expect, it } from "vitest";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { caseTypes, statePageCaseTypes, nationalCaseTypesForService, caseTypeHubDescription } from "./caseTypes";
import { journeys } from "./journeys";
import { guides } from "./guides";
import { methods } from "./methods";
import { comparisons } from "./comparisons";
import { insightPosts } from "./insights";
import { jurisdictionTables } from "./jurisdictions";
import { knowledgeGuides } from "./knowledge";
import { pillarServices, services } from "./services";
import { credentials } from "./credentials";
import { faqs } from "./faqs";
import { homepageFaqs } from "./home-faqs.mjs";
import { states } from "./states";
import { ORG_NAME, ORG_SHORT } from "@/lib/brand";

// The national case types (owner brief 2026-12-23): a hub and four attorney
// stages each, and no state page anywhere. These tests hold the flag to every
// surface that enumerates case types by state, and hold the copy to the rules
// the brief set.
const ROOT = process.cwd();
const NATIONAL = [
  "trade-secret-and-unfair-competition",
  "business-interruption",
  "wage-and-hour-class-action",
  "post-acquisition-and-earn-out-dispute",
  "shareholder-oppression",
  "franchise-and-dealership-termination",
  "construction-delay-and-disruption",
];
const national = caseTypes.filter((c) => c.nationalOnly);
const nationalJourneys = journeys.filter((j) => NATIONAL.includes(j.caseTypeSlug));
const ownText = (x: { sources: unknown }) => JSON.stringify({ ...x, sources: [] });

describe("national case types have no state pages", () => {
  it("are exactly the listed entries, and every other case type keeps its state pages", () => {
    expect(national.map((c) => c.slug)).toEqual(NATIONAL);
    expect(statePageCaseTypes()).toHaveLength(16);
    expect(statePageCaseTypes().some((c) => NATIONAL.includes(c.slug))).toBe(false);
  });

  it("no published sitemap or llms file carries a state address for one", () => {
    const files = readdirSync(join(ROOT, "public")).filter((f) => /\.(xml|txt)$/.test(f));
    expect(files.length).toBeGreaterThan(5);
    for (const f of files) {
      const text = readFileSync(join(ROOT, "public", f), "utf8");
      for (const slug of NATIONAL) {
        expect(text.includes(`/case-types/${slug}/`), `${f}: /case-types/${slug}/<state>`).toBe(false);
        expect(text.includes(`/case/${slug}`), `${f}: /services/<pillar>/case/${slug}`).toBe(false);
      }
    }
    const child = readFileSync(join(ROOT, "public", "sitemap-case-types.xml"), "utf8");
    for (const slug of NATIONAL) expect(child).toContain(`/case-types/${slug}</loc>`);
  });

  it.skipIf(!existsSync(join(ROOT, "dist", "index.html")))("the build writes the hub and four stages and no state shell", () => {
    for (const slug of NATIONAL) {
      expect(existsSync(join(ROOT, "dist", "case-types", slug, "index.html")), slug).toBe(true);
      for (const j of nationalJourneys.filter((x) => x.caseTypeSlug === slug)) {
        expect(existsSync(join(ROOT, "dist", "attorneys", j.stage, slug, "index.html")), `${j.stage}/${slug}`).toBe(true);
      }
      for (const st of states) expect(existsSync(join(ROOT, "dist", "case-types", slug, st.slug)), `${slug}/${st.slug}`).toBe(false);
    }
  });
});

describe("national case-type hubs", () => {
  it("carry a table whose rows match its columns, a records list, and related reading that resolves", () => {
    const routes = new Set([
      ...caseTypes.map((c) => `/case-types/${c.slug}`),
      ...guides.map((g) => `/guides/${g.slug}`),
      ...methods.map((m) => `/methods/${m.slug}`),
      ...comparisons.map((c) => `/compare/${c.slug}`),
      ...insightPosts.map((p) => `/insights/${p.slug}`),
      ...jurisdictionTables.map((t) => `/jurisdictions/${t.slug}`),
    ]);
    for (const c of national) {
      expect(c.comparison!.rows.length, c.slug).toBeGreaterThanOrEqual(4);
      for (const row of c.comparison!.rows) expect(row.cells.length + 1, `${c.slug}: ${row.label}`).toBe(c.comparison!.columns.length);
      expect(c.records!.length, c.slug).toBeGreaterThanOrEqual(5);
      expect(c.relatedReading!.length, c.slug).toBeGreaterThanOrEqual(4);
      expect(caseTypeHubDescription(c).length, c.slug).toBeGreaterThanOrEqual(110);
    }
    for (const c of caseTypes) for (const r of c.relatedReading ?? []) expect(routes.has(r.href), `${c.slug} -> ${r.href}`).toBe(true);
  });

  it("are linked back from the neighboring pages and from every pillar they list", () => {
    const back = (slug: string) => (caseTypes.find((c) => c.slug === slug)!.relatedReading ?? []).map((r) => r.href);
    expect(back("intellectual-property-infringement")).toContain("/case-types/trade-secret-and-unfair-competition");
    expect(back("commercial-contract-dispute")).toEqual(
      expect.arrayContaining(["/case-types/business-interruption", "/case-types/trade-secret-and-unfair-competition", "/case-types/post-acquisition-and-earn-out-dispute", "/case-types/franchise-and-dealership-termination", "/case-types/construction-delay-and-disruption"]),
    );
    expect(back("partnership-and-shareholder-dispute")).toContain("/case-types/shareholder-oppression");
    expect(back("employment-discrimination")).toContain("/case-types/wage-and-hour-class-action");
    expect(guides.find((g) => g.slug === "trade-secret-damages-explained")!.related!.map((r) => r.href)).toContain("/case-types/trade-secret-and-unfair-competition");
    for (const c of national) for (const s of c.relevantServices) expect(nationalCaseTypesForService(s), `${s} -> ${c.slug}`).toContain(c);
  });

  it("leave coverage to counsel on the business interruption pages", () => {
    const bi = national.find((c) => c.slug === "business-interruption")!;
    expect(bi.summary).toContain("legal question for counsel and the court");
    expect(bi.summary).toContain("does not interpret the policy or give an opinion on coverage");
  });
});

describe("national case-type copy", () => {
  it("is free of figures, citations, dashes, and people", () => {
    for (const x of [...national, ...nationalJourneys.map((j) => ({ ...j, authorSlug: "" }))]) {
      const text = ownText(x);
      expect(text).not.toMatch(/\$\d|\d+(\.\d+)?\s?%/);
      expect(text).not.toMatch(/\bSection \d|\bRule \d|U\.S\.C\.|C\.F\.R\.|\sv\.\s/);
      expect(text).not.toMatch(/[\u2013\u2014\u00a7]/);
      expect(text).not.toMatch(/Skerritt|Sperling|Kumah|\bwe have (handled|served|testified)|our experience/i);
    }
  });

  it("asks no question any other page already asks", () => {
    const norm = (q: string) => q.toLowerCase().replace(/[^a-z0-9 ]/g, "").trim();
    const mine = [...national.flatMap((c) => c.faqs), ...nationalJourneys.flatMap((j) => j.faqs)];
    const others = [
      ...caseTypes.filter((c) => !c.nationalOnly).flatMap((c) => c.faqs),
      ...journeys.filter((j) => !NATIONAL.includes(j.caseTypeSlug)).flatMap((j) => j.faqs),
      ...guides.flatMap((g) => g.faqs ?? []),
      ...methods.flatMap((m) => m.faqs),
      ...comparisons.flatMap((c) => c.faqs),
      ...knowledgeGuides.flatMap((k) => k.faqs ?? []),
      ...pillarServices().flatMap((s) => s.faqs),
      ...services.flatMap((s) => Object.values(s.caseTypeNotes ?? {}).flatMap((n) => (n as { faqs?: { question: string; answer: string }[] }).faqs ?? [])),
      ...credentials.flatMap((c) => c.faqs),
      ...faqs,
      ...homepageFaqs(ORG_NAME, ORG_SHORT),
    ];
    expect(new Set(mine.map((f) => norm(f.question))).size).toBe(mine.length);
    const taken = new Set(others.map((f) => norm(f.question)));
    for (const f of mine) expect(taken.has(norm(f.question)), f.question).toBe(false);
    // The answers are their own too: the token-overlap ceiling editorial.test.ts holds the guides to.
    const tokens = (s: string) => new Set(s.toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter((w) => w.length > 1));
    const dice = (a: Set<string>, b: Set<string>) => (2 * [...a].filter((t) => b.has(t)).length) / (a.size + b.size);
    const otherTokens = others.map((f) => ({ q: f.question, t: tokens(f.answer) }));
    const mineTokens = mine.map((f) => ({ q: f.question, t: tokens(f.answer) }));
    mineTokens.forEach((m, i) => {
      for (const o of [...otherTokens, ...mineTokens.slice(i + 1)]) expect(dice(m.t, o.t), `${m.q} / ${o.q}`).toBeLessThanOrEqual(0.65);
    });
  });
});
