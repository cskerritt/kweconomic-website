import { describe, expect, it } from "vitest";
import { locationPages, type LocationPage } from "./location-pages";
import { getLocationLabor } from "./labor/location-labor";
import { loadStateCities, getStatesWithCities } from "./cities";
import { refsToSources } from "./references";
import { serviceCityCities } from "@/lib/geo-links";
import { federalDistricts } from "./courts/federal-districts";

const id = (p: LocationPage) => `${p.state}/${p.slug}`;
const text = (p: LocationPage) =>
  [p.opening, p.laborHeading, ...p.labor, p.courtsHeading, ...p.courts, ...p.faqs.flatMap((f) => [f.question, f.answer]), ...p.links.flatMap((l) => [l.title, l.description])].join(" ");
/** Four-word shingles, the same measure as the whole-page check. */
const shingles = (s: string) => {
  const words = s.toLowerCase().match(/\w+/g) ?? [];
  return new Set(words.slice(3).map((_, i) => words.slice(i, i + 4).join(" ")));
};

describe("location-only cities", () => {
  it("every flagged city has a written page, sits after the service-city cities and gets no per-service page", async () => {
    const flagged: string[] = [];
    for (const state of getStatesWithCities()) {
      const cities = await loadStateCities(state);
      const first = cities.findIndex((c) => c.locationOnly);
      if (first >= 0) {
        expect(first, `${state}: unflagged cities before the first flagged one`).toBeGreaterThanOrEqual(10);
        expect(cities.slice(first).every((c) => c.locationOnly)).toBe(true);
      }
      expect(serviceCityCities(cities).some((c) => c.locationOnly)).toBe(false);
      flagged.push(...cities.filter((c) => c.locationOnly).map((c) => `${state}/${c.slug}`));
    }
    expect(flagged.sort()).toEqual(locationPages.map(id).sort());
  });

  it("names only occupation groups that the stored BLS data show as concentrated", async () => {
    for (const p of locationPages) {
      const city = (await loadStateCities(p.state)).find((c) => c.slug === p.slug)!;
      const labels = getLocationLabor(city.msaCode)!.concentrated.map((g) => g.label);
      expect(labels, id(p)).toEqual(expect.arrayContaining(p.groups));
    }
  });

  it("is complete: body, FAQs, sources, and state and federal district links", () => {
    const districts = federalDistricts.map((d) => `/jurisdictions/federal/${d.slug}`);
    for (const p of locationPages) {
      expect(text(p), id(p)).not.toMatch(/[\u2013\u2014$%]/);
      expect(text(p).split(/\s+/).length, id(p)).toBeGreaterThan(380);
      expect(p.faqs.length, id(p)).toBeGreaterThanOrEqual(2);
      expect(refsToSources(p.refs).length, id(p)).toBeGreaterThanOrEqual(4);
      const hrefs = p.links.map((l) => l.href);
      expect(hrefs, id(p)).toContain(`/locations/${p.state}`);
      expect(hrefs.filter((h) => districts.includes(h)).length, id(p)).toBe(1);
      expect(hrefs.filter((h) => /^\/(case-types|methods|services)\//.test(h)).length, id(p)).toBeGreaterThanOrEqual(2);
      expect(new Set(hrefs).size).toBe(hrefs.length);
    }
  });

  it("repeats no FAQ question or link reason between cities", () => {
    const questions = locationPages.flatMap((p) => p.faqs.map((f) => f.question));
    expect(new Set(questions).size).toBe(questions.length);
    const reasons = locationPages.flatMap((p) => p.links.map((l) => l.description));
    expect(new Set(reasons).size).toBe(reasons.length);
  });

  it("no two pages share 0.25 of their text", () => {
    const pages = locationPages.map((p) => ({ id: id(p), set: shingles(text(p)) }));
    let worst = { score: 0, pair: "" };
    for (let i = 0; i < pages.length; i++)
      for (let j = i + 1; j < pages.length; j++) {
        const shared = [...pages[i].set].filter((x) => pages[j].set.has(x)).length;
        const score = shared / (pages[i].set.size + pages[j].set.size - shared);
        if (score > worst.score) worst = { score, pair: `${pages[i].id} ~ ${pages[j].id}` };
      }
    expect(worst.score, worst.pair).toBeLessThan(0.25);
  });
});
