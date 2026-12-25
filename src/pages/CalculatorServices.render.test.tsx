import { describe, expect, it } from "vitest";
import { allCalculators } from "@/data/calculators";
import { pillarServices } from "@/data/services";
import { renderRoute } from "@/test-utils/markup";
import Home from "./Home";
import ServicesHub from "./ServicesHub";
import ServicePillar from "./ServicePillar";
import ServiceTransactional from "./templates/ServiceTransactional";
import Calculators from "./Calculators";

// Read the actual anchors in the HTML rather than matching links in JSON-LD.
function anchors(html: string) {
  return [...html.matchAll(/<a\b[^>]*\bhref="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)]
    .map(([, href, text]) => ({ href, text: text.replace(/<[^>]*>/g, "").trim() }));
}

describe("calculator discovery before hydration", () => {
  it("features a descriptive hub link once on each entry page", () => {
    for (const html of [renderRoute("/", "/", Home), renderRoute("/services", "/services", ServicesHub)]) {
      const hub = anchors(html).filter(({ href }) => href === "/calculators");
      expect(hub).toHaveLength(1);
      expect(hub[0].text).toMatch(/economic damages calculators/i);
    }
  });

  it("connects each of the ten calculators to a relevant service in both directions", () => {
    const pairs = new Map<string, string[]>();
    for (const { slug } of pillarServices()) {
      const base = "/services/" + slug;
      for (const [path, html] of [
        [base, renderRoute(base, "/services/:serviceSlug", ServicePillar)],
        [base + "/process", renderRoute(base + "/process", "/services/:serviceSlug/process",
          () => <ServiceTransactional variant="process" />)],
      ]) {
        for (const { href, text } of anchors(html).filter(({ href }) => href.startsWith("/calculators/"))) {
          expect(text).toMatch(/calculator/i);
          const sources = pairs.get(href) ?? [];
          expect(sources, href).not.toContain(path);
          pairs.set(href, [...sources, path]);
        }
      }
    }
    expect(pairs.size).toBe(10);
    for (const tool of allCalculators) {
      const href = "/calculators/" + tool.slug;
      const services = pairs.get(href) ?? [];
      expect(services.length, href).toBeGreaterThan(0);
      const links = anchors(renderRoute(href, "/calculators/:slug", Calculators));
      for (const service of services) {
        const back = links.filter((link) => link.href === service);
        expect(back, href).toHaveLength(1);
        expect(back[0].text.trim(), href).not.toBe("");
      }
    }
  });

  it("keeps all four December comparison pillars unchanged by this release", () => {
    for (const slug of ["lost-earnings-and-earning-capacity", "employment-and-wage-loss-damages",
      "personal-injury-economic-damages", "expert-rebuttal-and-report-review"]) {
      const html = renderRoute("/services/" + slug, "/services/:serviceSlug", ServicePillar);
      expect(html, slug).not.toContain('href="/calculators/');
    }
  });
});
