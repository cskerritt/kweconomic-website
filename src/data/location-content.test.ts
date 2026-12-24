import { describe, expect, it } from "vitest";
import { locationFacts } from "./location-facts";
import { locationContent } from "./location-content";
import { buildCityNarrative } from "./geo-prose.mjs";
import { loadStateCities, getStatesWithCities } from "./cities";
import { serviceCityCities } from "@/lib/geo-links";

const text = (slug: (typeof locationFacts)[number]) => {
  const c = locationContent(slug);
  return [c.answer, c.courts, c.area, ...c.rows.map((r) => r.reading), c.use, ...c.faqs.flatMap((f) => [f.question, f.answer])].join(" ");
};
/** Five-word shingles with the city's own name blanked, so a name swap counts as a match. */
const shingles = (s: string, city: string) => {
  const words = s.split(city).join("CITY").toLowerCase().split(/\W+/).filter(Boolean);
  return new Set(words.slice(4).map((_, i) => words.slice(i, i + 5).join(" ")));
};
const overlap = (a: Set<string>, b: Set<string>) => {
  const shared = [...a].filter((x) => b.has(x)).length;
  return shared / (a.size + b.size - shared);
};

describe("location-only cities", () => {
  it("every flagged city has facts, sits after the service-city cities and gets no per-service page", async () => {
    const flagged: string[] = [];
    for (const state of getStatesWithCities()) {
      const cities = await loadStateCities(state);
      const first = cities.findIndex((c) => c.locationOnly);
      if (first >= 0) expect(cities.slice(first).every((c) => c.locationOnly)).toBe(true);
      expect(serviceCityCities(cities).some((c) => c.locationOnly)).toBe(false);
      flagged.push(...cities.filter((c) => c.locationOnly).map((c) => `${state}/${c.slug}`));
    }
    expect(flagged.sort()).toEqual(locationFacts.map((f) => `${f.state}/${f.slug}`).sort());
  });

  it("uses no dashes, figures or unsourced entries", () => {
    for (const f of locationFacts) {
      expect(text(f)).not.toMatch(/[\u2013\u2014$%]/);
      expect(locationContent(f).sources.length).toBe(5);
    }
  });

  it("no two pages read as one page with the names swapped", () => {
    const pages = locationFacts.map((f) => ({ id: `${f.state}/${f.slug}`, set: shingles(text(f), f.city) }));
    const existing = buildCityNarrative({ orgName: "KW Economics", stateName: "Texas", cityName: "CITY", county: "Harris County", msaName: "Houston", employers: [], hasMetroData: false, trialCourtName: "District Court", ipTrialCourtNames: [] });
    const old = shingles(Object.values(existing).filter((v) => typeof v === "string").join(" "), "CITY");
    let worst = { score: 0, pair: "" };
    let worstOld = 0;
    for (let i = 0; i < pages.length; i++) {
      worstOld = Math.max(worstOld, overlap(pages[i].set, old));
      for (let j = i + 1; j < pages.length; j++) {
        const score = overlap(pages[i].set, pages[j].set);
        if (score > worst.score) worst = { score, pair: `${pages[i].id} ~ ${pages[j].id}` };
      }
    }
    console.log(`highest new/new overlap ${worst.score.toFixed(2)} (${worst.pair}); new/existing ${worstOld.toFixed(2)}`);
    expect(worst.score).toBeLessThan(0.7);
    expect(worstOld).toBeLessThan(0.2);
  });
});
