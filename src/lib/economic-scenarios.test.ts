import { describe, it, expect } from "vitest";
import { calculateScenario, scenarioFields, type ScenarioId } from "./economic-scenarios";

const injury = {
  pastExpected: 50_000, pastActual: 20_000,
  expectedPay: 67_500, actualPay: 45_000, expectedBenefits: 20, actualBenefits: 10,
  years: 3, growth: 3, discount: 4,
};
const employment = {
  pastExpected: 60_000, pastActual: 50_000, pastExpectedBenefits: 4_000, pastActualBenefits: 2_500,
  expectedPay: 80_000, actualPay: 54_000, expectedBenefits: 6_000, actualBenefits: 5_500,
  years: 2, growth: 3, discount: 2,
};
const support = {
  afterTaxIncome: 76_000, consumption: 25, householdServices: 12_000,
  years: 3, growth: 5, discount: 6,
};
const profits = {
  expectedSales: 265_000, actualSales: 150_000, avoidedExpenses: 40_000, extraExpenses: 5_000,
  years: 4, growth: 2, discount: 5,
};
const sensitivity = { annualCost: 200, years: 2, growth: 10, discount: 21 };

function run(id: ScenarioId, data: Record<string, string | number>) {
  const result = calculateScenario(id, data);
  if (result.ok === false) throw new Error(JSON.stringify(result.errors));
  return result;
}

// Benchmarks independently evaluated as a growing annuity with ratio q:
// (firstYear / sqrt(1 + d)) * (1 - q^n) / (1 - q), q = (1 + g) / (1 + d).
describe("cash flows by scenario", () => {
  it("uses the benefit rate on each pay path and only discounts future losses", () => {
    const result = run("injury", injury);
    expect(result.steps.map((s) => s.value)).toEqual([30_000, 8_000, 22_500, 9_000]);
    expect(result.past).toBe(38_000);
    expect(result.firstYear).toBe(31_500);
    expect(result.future).toBeCloseTo(91_776.7212465229, 7);
    expect(result.total).toBeCloseTo(129_776.7212465229, 7);
    expect(result.sensitivity[0].total).toBeCloseTo(130_212.5267067114, 7);
    expect(result.sensitivity[8].total).toBeCloseTo(129_347.0351139054, 7);
  });

  it("subtracts mitigation pay and benefits once per employment period", () => {
    const result = run("employment", employment);
    expect(result.steps.map((s) => s.value)).toEqual([10_000, 1_500, 26_000, 500]);
    expect(result.past).toBe(11_500);
    expect(result.firstYear).toBe(26_500);
    expect(result.total).toBeCloseTo(64_235.06399236062, 7);
  });

  it.each([["injury", injury], ["employment", employment]] as const)(
    "permits past-only %s, with no hypothetical future amount", (id, values) => {
      const result = run(id, { ...values, years: 0 });
      expect(result.schedule).toEqual([]);
      expect(result.steps).toHaveLength(2);
      expect(result.firstYear).toBe(0);
      expect(result.future).toBe(0);
      expect(result.total).toBe(result.past);
      expect(result.sensitivity.every((cell) => cell.total === result.past)).toBe(true);
    },
  );

  it("does not apply personal consumption to replacement services", () => {
    const result = run("support", support);
    expect(result.steps.map((s) => s.value)).toEqual([76_000, -19_000, 12_000]);
    expect(result.firstYear).toBe(69_000);
    expect(result.total).toBeCloseTo(199_165.3817967272, 7);
    expect(run("support", { ...support, consumption: 100 }).firstYear).toBe(12_000);
    expect(run("support", { ...support, householdServices: "0" }).firstYear).toBe(57_000);
  });

  it("uses the sales gap less net expenses avoided plus separate mitigation costs", () => {
    const result = run("profits", profits);
    expect(result.steps.map((s) => s.value)).toEqual([115_000, -40_000, 5_000]);
    expect(result.firstYear).toBe(80_000);
    expect(result.total).toBeCloseTo(299_157.358991751, 7);
  });

  it("retains negative differences, including when a future gain outweighs a past loss", () => {
    const result = run("employment", { ...employment, actualPay: 100_000, growth: 0, discount: 0 });
    expect(result.firstYear).toBe(-19_500);
    expect(result.total).toBe(-27_500);
    expect(run("profits", { ...profits, actualSales: 300_000 }).firstYear).toBe(-70_000);
    expect(run("injury", { ...injury, pastExpected: 0 }).past).toBe(-22_000);
  });

  it("keeps exact offsets at zero even with different benefit rates and cent fractions", () => {
    const result = run("injury", {
      ...injury, expectedPay: 1.10, expectedBenefits: 10, actualPay: 1.21, actualBenefits: 0,
    });
    expect(result.firstYear).toBe(0);
    expect(result.future).toBe(0);
  });
});

describe("year-by-year timing and sensitivity", () => {
  it("applies no first year growth and discounts at 0.5 and 1.5 years", () => {
    const result = run("sensitivity", sensitivity);
    expect(result.past).toBe(0);
    expect(result.schedule.map((r) => r.year)).toEqual([1, 2]);
    expect(result.schedule[0].amount).toBe(200);
    expect(result.schedule[0].factor).toBeCloseTo(1 / 1.1, 12);
    expect(result.schedule[1].amount).toBeCloseTo(220, 10);
    expect(result.schedule[1].factor).toBeCloseTo(1 / 1.331, 12);
    expect(result.total).toBeCloseTo(200 / 1.1 + 220 / 1.331, 9);
    expect(result.schedule.reduce((sum, row) => sum + row.pv, 0)).toBe(result.future);
  });

  it("handles equal, zero and negative rates without dividing by a spread", () => {
    const zero = run("sensitivity", { ...sensitivity, growth: 0, discount: 0 });
    expect(zero.total).toBe(400);
    const equal = run("sensitivity", { ...sensitivity, growth: 4, discount: 4 });
    expect(equal.total).toBeCloseTo(400 / Math.sqrt(1.04), 9);
    const negative = run("sensitivity", { ...sensitivity, growth: -4, discount: -4 });
    expect(negative.total).toBeCloseTo(400 / Math.sqrt(0.96), 9);
  });

  it("places the base total at center and varies the rates by percentage point", () => {
    const r = run("sensitivity", { ...sensitivity, growth: "2.17", discount: "3.35" });
    expect(r.sensitivity.map(({ growth, discount }) => [growth, discount])).toEqual([
      [1.17, 2.35], [1.17, 3.35], [1.17, 4.35],
      [2.17, 2.35], [2.17, 3.35], [2.17, 4.35],
      [3.17, 2.35], [3.17, 3.35], [3.17, 4.35],
    ]);
    expect(r.sensitivity[4].total).toBe(r.total);
    expect(r.sensitivity[1].total).toBeLessThan(r.total);
    expect(r.sensitivity[5].total).toBeLessThan(r.total);
    expect(r.sensitivity[6].total).toBeGreaterThan(r.total);
  });
});

describe("scenario input limits", () => {
  it("reports all blank and malformed values without substituting zeros", () => {
    const invalid = calculateScenario("support", {
      ...support, afterTaxIncome: "", consumption: "  ", years: 0, growth: "0x04", discount: Infinity,
    });
    expect(invalid.ok).toBe(false);
    if (invalid.ok === false) {
      expect(Object.keys(invalid.errors)).toEqual(["afterTaxIncome", "consumption", "years", "growth", "discount"]);
    }
    expect(calculateScenario("support", {}).ok).toBe(false);
    expect(calculateScenario("profits", { ...profits, extraExpenses: -1 }).ok).toBe(false);
    expect(calculateScenario("employment", { ...employment, years: 2.5 }).ok).toBe(false);
    expect(calculateScenario("sensitivity", { ...sensitivity, annualCost: "9.999" }).ok).toBe(false);
    expect(calculateScenario("injury", { ...injury, expectedBenefits: 101 }).ok).toBe(false);
  });

  for (const id of ["injury", "employment", "support", "profits", "sensitivity"] as const) {
    it(`validates each ${id} field at its declared bounds`, () => {
      const fields = scenarioFields(id);
      const data = Object.fromEntries(fields.map((f) => [f.key, f.max]));
      const high = run(id, data);
      expect(high.sensitivity.every((s) => Number.isFinite(s.total))).toBe(true);
      for (const f of fields) {
        for (const value of ["", NaN, f.min - 1, f.max + 1]) {
          const result = calculateScenario(id, { ...data, [f.key]: value });
          expect(result.ok).toBe(false);
          if (result.ok === false) expect(result.errors[f.key]).toBeTruthy();
        }
        expect(calculateScenario(id, { ...data, [f.key]: f.min }).ok).toBe(true);
      }
    });
  }
});
