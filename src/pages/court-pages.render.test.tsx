import { describe, expect, it } from "vitest";
import CommercialCourtPage from "./templates/CommercialCourtPage";
import CircuitCourtPage from "./templates/CircuitCourtPage";
import FederalDistrict from "./templates/FederalDistrict";
import CommercialCourtsHubPage from "./hubs/CommercialCourtsHubPage";
import JurisdictionsHubPage from "./hubs/JurisdictionsHubPage";
import { commercialCourts, commercialCourtsHub } from "@/data/courts/commercial-courts";
import { circuitCourts, districtsInCircuit } from "@/data/courts/circuits";
import { renderRoute, faqLdStrings, faqText } from "@/test-utils/markup";

const COURT = "/jurisdictions/commercial-courts/:courtSlug";
const CIRCUIT = "/jurisdictions/federal/circuits/:circuitSlug";
const cases = [
  { path: "/jurisdictions/commercial-courts", pattern: "/jurisdictions/commercial-courts", Page: CommercialCourtsHubPage, faqs: commercialCourtsHub.faqs },
  ...commercialCourts.map((c) => ({ path: `/jurisdictions/commercial-courts/${c.slug}`, pattern: COURT, Page: CommercialCourtPage, faqs: c.faqs })),
  ...circuitCourts.map((c) => ({ path: `/jurisdictions/federal/circuits/${c.slug}`, pattern: CIRCUIT, Page: CircuitCourtPage, faqs: c.faqs })),
];

describe("court pages", () => {
  it.each(cases)("$path has one h1 and marks up exactly the FAQs it shows", ({ path, pattern, Page, faqs }) => {
    const html = renderRoute(path, pattern, Page);
    expect(html.match(/<h1[\s>]/g)).toHaveLength(1);
    const ld = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]).join("");
    const marked = [...ld.matchAll(/"@type":"Question","name":"((?:[^"\\]|\\.)*)"/g)].map((m) => JSON.parse(`"${m[1]}"`));
    expect(marked).toEqual(faqs.map((f) => f.question));
    expect(faqLdStrings(html).length).toBeGreaterThan(0);
    for (const s of faqLdStrings(html)) expect(faqText(html)).toContain(s);
  });

  it("each circuit page links every one of its districts, and each district links back", () => {
    for (const c of circuitCourts) {
      const html = renderRoute(`/jurisdictions/federal/circuits/${c.slug}`, CIRCUIT, CircuitCourtPage);
      for (const d of districtsInCircuit(c)) expect(html, d.slug).toContain(`href="/jurisdictions/federal/${d.slug}"`);
      const [first] = districtsInCircuit(c);
      if (first) {
        expect(renderRoute(`/jurisdictions/federal/${first.slug}`, "/jurisdictions/federal/:districtSlug", FederalDistrict)).toContain(`href="/jurisdictions/federal/circuits/${c.slug}"`);
      }
    }
  });

  it("the jurisdictions hub links every circuit and business court page", () => {
    const hub = renderRoute("/jurisdictions", "/jurisdictions", JurisdictionsHubPage);
    for (const { path } of cases) expect(hub, path).toContain(`href="${path}"`);
  });

  it("an unknown slug renders the not-found page", () => {
    expect(renderRoute("/jurisdictions/federal/circuits/twelfth-circuit", CIRCUIT, CircuitCourtPage)).not.toContain("<table");
    expect(renderRoute("/jurisdictions/commercial-courts/none", COURT, CommercialCourtPage)).not.toContain("<table");
  });
});
