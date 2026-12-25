import { describe, it, expect } from "vitest";
import { renderRoute, visibleText } from "@/test-utils/markup";
import MethodologyExplainer from "@/pages/templates/MethodologyExplainer";
import { paymentExamples, rates } from "./present-value-example";

describe("single-payment exhibit", () => {
  it.each(rates)("agrees with exact rational cents for every payment at %i percent", (rate) => {
    const rows = paymentExamples(rate);
    expect(rows.map(r => r.years)).toEqual([5, 10, 20]);
    for (const { years, today, interest } of rows) {
      // Independent integer reference with nearest-cent rounding.
      const numerator = 10_000_000n * 100n ** BigInt(years);
      const denominator = BigInt(100 + rate) ** BigInt(years);
      const cents = Number((numerator + denominator / 2n) / denominator);
      expect(Math.round(today * 100)).toBe(cents);
      expect(Math.round(interest * 100)).toBe(10_000_000 - cents);
      expect(today * (1 + rate / 100) ** years).toBeCloseTo(100_000, 7);
    }
    expect(rows[0].today).toBeGreaterThan(rows[1].today);
    expect(rows[1].today).toBeGreaterThan(rows[2].today);
  });

  it("serves the complete illustration and a single link to each tool before hydration", () => {
    const html = renderRoute("/methods/present-value-and-discounting", "/methods/:slug", MethodologyExplainer);
    const exhibit = html.split('id="present-value-exhibit"')[1].split("</section>")[0];
    const text = visibleText(exhibit);
    for (const value of ["$82,192.71", "$67,556.42", "$45,638.69", "$17,807.29", "$32,443.58", "$54,361.31"]) {
      expect(text).toContain(value);
    }
    expect(exhibit).toContain('aria-labelledby="pv-choice"');
    expect(exhibit).toContain('aria-live="polite"');
    expect(exhibit.match(/aria-pressed="true"/g)).toHaveLength(1);
    expect(exhibit.match(/aria-controls="pv-comparison"/g)).toHaveLength(3);
    expect(exhibit).toContain("Print exhibit");
    expect(exhibit).not.toContain('id="economic-exhibit"');
    expect(exhibit).not.toMatch(/<(?:form|input|canvas|iframe)\b/);
    expect(text).toContain("The rates are hypothetical.");
    expect(html.match(/href="\/calculators\/discount-rate-sensitivity"/g)).toHaveLength(1);
    expect(html.match(/href="\/calculators\/life-care-plan"/g)).toHaveLength(1);
  });

  it("changes no other methodology page", () => {
    const html = renderRoute("/methods/worklife-expectancy", "/methods/:slug", MethodologyExplainer);
    expect(html).toContain("Worklife Expectancy");
    expect(html).not.toContain('id="present-value-exhibit"');
  });
});
