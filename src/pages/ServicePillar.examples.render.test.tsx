import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { nationalServiceDate, pillarServices } from "@/data/services";
import { jsonLdBlocks, renderRoute, visibleText } from "@/test-utils/markup";
import ServicePillar from "./ServicePillar";
import ServiceTransactional from "./templates/ServiceTransactional";

const pages = new Map([
  ["wrongful-death-economic-loss", "wrongful-death-support"],
  ["household-services-valuation", "household-services"],
  ["lost-profits-and-commercial-damages", "lost-profits"],
]);
const exportText = readFileSync("public/llms-full.txt", "utf8");
// The shared service material changed on 2026-12-30, after the examples (2026-12-25), so the national page carries the later date.
const revised = "2026-12-30";

describe("worked examples for counsel", () => {
  for (const service of pillarServices()) {
    const { slug, nationalExample: example, dateModified } = service;
    const url = "/services/" + slug;
    const html = renderRoute(url, "/services/:serviceSlug", ServicePillar);
    const text = visibleText(html);

    if (!pages.has(slug)) {
      it("keeps the comparison or unrelated page unchanged at " + url, () => {
        expect(example).toBeUndefined();
        expect(html).not.toContain('id="economic-question"');
        expect(nationalServiceDate(service)).toBe(dateModified);
      });
      continue;
    }

    it("presents the evidence before the calculator on " + url, () => {
      expect(example).toBeDefined();
      if (!example) throw new Error("Missing service example");
      const { question, answer, illustration, records, extraSources } = example;
      const section = html.match(/<section aria-labelledby="economic-question">([\s\S]*?)<\/section>/)?.[1];
      expect(section).toContain('<h2 id="economic-question"');
      expect(section).not.toMatch(/<form|<input|<button/);
      const copy = visibleText(section ?? "");
      const start = "Page: https://kweconomics.com" + url + "\n";
      const exported = exportText.split(start)[1]?.split("Common case types:")[0];
      for (const value of [question, answer, "Fictional example.", illustration, "Records to check.", records]) {
        expect(copy).toContain(value);
        expect(exported).toContain(value);
      }
      expect(text.indexOf(records)).toBeLessThan(text.indexOf("Test one assumption"));
      expect(html).toContain('href="/calculators/' + pages.get(slug) + '"');
      expect(html).toContain('href="/contact"');
      expect(html).toContain(`<time dateTime="${revised}">`);
      expect(jsonLdBlocks(html)).toContain(`"dateModified":"${revised}"`);
      for (const source of extraSources ?? []) expect(html).toContain('href="' + source.url + '"');
      if (slug === "wrongful-death-economic-loss") {
        expect(copy).toContain("20% leaves 80%");
        expect(copy).toContain("25% leaves 75%");
        expect(copy).toContain("Neither share is a benchmark");
        expect(html).toContain("https://www.bls.gov/cex/");
      } else if (slug === "household-services-valuation") {
        expect(copy).toContain(`or ${(8 - 3 - 2) * 26} hours`);
        expect(copy).toContain("reassess the next period separately");
        expect(html).toContain("https://www.bls.gov/tus/");
      } else if (slug === "lost-profits-and-commercial-damages") {
        expect(copy).toContain(`lost profit is ${100 - 35}%`);
        expect(copy).toContain(`savings fall to ${35 - 15}% and lost profit rises to ${100 - (35 - 15)}%`);
        expect(html).toContain("https://www.nationalacademies.org/read/26919/chapter/10");
      }
    });

    it("leaves the date and sources on related transactions intact for " + slug, () => {
      for (const variant of ["cost", "process", "timeline"] as const) {
        const variantHtml = renderRoute(url + "/" + variant, "/services/:serviceSlug/" + variant,
          () => <ServiceTransactional variant={variant} />);
        expect(variantHtml).not.toContain('id="economic-question"');
        expect(variantHtml).toContain(`<time dateTime="${dateModified}">`);
        expect(variantHtml).not.toContain("https://www.nationalacademies.org/read/26919/chapter/10");
      }
      expect(nationalServiceDate({ ...service, dateModified: "2026-12-26" })).toBe("2026-12-26");
      expect(nationalServiceDate({ ...service, dateModified: "2026-12-24" })).toBe("2026-12-25");
    });
  }
});
