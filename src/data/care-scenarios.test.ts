import { describe, expect, it } from "vitest";
import type { AdvancedTool } from "@/lib/advanced-tool";
import { careScenarios } from "./care-scenarios";

const [care, home, work] = careScenarios;

function defaults(tool: AdvancedTool) {
  return Object.fromEntries(tool.fields.map((field) => [field.key, field.initial]));
}

function value(tool: AdvancedTool, changes: Record<string, number> = {}) {
  return tool.calculate({ ...defaults(tool), ...changes });
}

// Independent closed-form checks for level annual flows expressed in year-one
// dollars. Both endpoints are inclusive. Payments arrive at each midpoint.
function series(annual: number, first: number, last: number) {
  const ratio = 1.03 / 1.04;
  return annual / Math.sqrt(1.04) * (ratio ** (first - 1) - ratio ** last) / (1 - ratio);
}

describe("additional care and worklife calculators", () => {
  for (const tool of careScenarios) {
    it(tool.slug + " has a bounded, usable example, a complete schedule and nine valid rate comparisons", () => {
      expect(tool.title.length).toBeLessThanOrEqual(43);
      expect(tool.description.length).toBeGreaterThanOrEqual(120);
      expect(tool.description.length).toBeLessThanOrEqual(155);
      expect(new Set(tool.fields.map((field) => field.key)).size).toBe(tool.fields.length);
      for (const field of tool.fields) {
        expect(field.initial).toBeGreaterThanOrEqual(field.min);
        expect(field.initial).toBeLessThanOrEqual(field.max);
        if (field.unit === "years") expect(Number.isInteger(field.initial)).toBe(true);
      }
      for (const growth of [2, 3, 4]) {
        for (const discount of [3, 4, 5]) {
          const result = value(tool, { growth, discount });
          expect(result.error).toBeUndefined();
          expect(result.rows).toHaveLength(defaults(tool).years);
          expect(result.total).toBeGreaterThan(0);
          expect(result.rows.reduce((sum, row) => sum + row.pv, 0)).toBeCloseTo(result.total, 7);
        }
      }
    });
    it(tool.slug + " stays finite over the supported horizon even with negative discounting", () => {
      const result = value(tool, { growth: 15, discount: -10, years: 80 });
      expect(result.rows).toHaveLength(80);
      expect(Number.isFinite(result.total)).toBe(true);
    });
  }
});

describe("life care plan timing", () => {
  it("reconciles all three cost categories at their own payment dates", () => {
    const result = value(care);
    expect(result.rows[0].amount).toBe(11900);
    expect(result.rows[0].pv).toBeCloseTo(8300 + 3600 / Math.sqrt(1.04), 8);
    const equipment = 4800 * (1 + (1.03 / 1.04) ** 4 + (1.03 / 1.04) ** 8);
    expect(result.total).toBeCloseTo(series(3600, 1, 10) + equipment + 3500, 7);
    expect(result.steps.slice(2).reduce((sum, step) => sum + step[1], 0)).toBeCloseTo(result.total, 7);
  });
  it("prices delayed purchases at the start of the selected years, including the final year", () => {
    const result = value(care, { years: 6, unitCost: 0, singleYear: 3, purchaseYear: 2, interval: 2, growth: 0 });
    expect(result.rows.map((r) => r.amount)).toEqual([0, 4800, 3500, 4800, 0, 4800]);
    expect(result.rows[2].pv).toBeCloseTo(3500 / 1.04 ** 2, 9);
    expect(result.rows[5].pv).toBeCloseTo(4800 / 1.04 ** 5, 9);
  });
  it("keeps an immediate payment undiscounted and zero intervals nonrepeating", () => {
    expect(value(care, { units: 0, singleCost: 0, interval: 0, discount: 25 }).total).toBe(4800);
    expect(value(care, { units: 0, singleCost: 0, interval: 1, years: 1 }).total).toBe(4800);
    expect(value(care, { units: 0, singleCost: 0, equipment: 0 }).total).toBe(0);
  });
  it("blocks unpaid items past the projection unless explicitly excluded", () => {
    expect(value(care, { singleYear: 11 }).error).toBeTruthy();
    expect(value(care, { purchaseYear: 11 }).error).toBeTruthy();
    expect(value(care, { purchaseYear: 11, singleYear: 11, equipment: 0, singleCost: 0 }).error).toBeUndefined();
  });
});

describe("household replacement", () => {
  it("values each task at its own rate and stops care at the selected year", () => {
    const result = value(home);
    expect(result.rows[0].amount).toBe(13260);
    expect(result.rows[2].amount).toBeCloseTo(13260 * 1.03 ** 2, 9);
    expect(result.rows[3].amount).toBeCloseTo(9100 * 1.03 ** 3, 9);
    expect(result.total).toBeCloseTo(series(9100, 1, 10) + series(4160, 1, 3), 7);
  });
  it("distinguishes a negative difference from zero and accepts partial hours and weeks", () => {
    expect(value(home, { homeBefore: 4.5, homeAfter: 5.25, weeks: 4.5, careYears: 0, growth: 0, discount: 0, years: 1 }).total).toBe(-84.375);
    expect(value(home, { weeks: 0 }).total).toBe(0);
    expect(value(home, { homeBefore: 5, careBefore: 2 }).total).toBe(0);
  });
  it("rejects impossible combined hours and ignores excluded care", () => {
    expect(value(home, { homeBefore: 165 }).error).toBeTruthy();
    expect(value(home, { careAfter: 164 }).error).toBeTruthy();
    expect(value(home, { careAfter: 164, careYears: 0 }).error).toBeUndefined();
    expect(value(home, { homeBefore: 162 }).error).toBeUndefined();
  });
});

describe("expected activity and employment", () => {
  it("adds marginal activity probabilities and applies conditional employment once to pay", () => {
    const result = value(work);
    expect(result.steps.map((s) => s[1])).toEqual([12, 9.5, 2.5, 11.4, 9.025, 32775]);
    expect(result.rows[9].weight).toBe(90);
    expect(result.rows[10].weight).toBe(60);
    expect(result.total).toBeCloseTo(series(32775, 1, 10) + series(26600, 11, 15), 7);
  });
  it("separates labor force membership from employment and does not project past the chosen horizon", () => {
    const result = value(work, { employment: 0, years: 4 });
    expect(result.steps.slice(0, 2).map((s) => s[1])).toEqual([3.6, 3]);
    expect(result.total).toBe(0);
    expect(value(work, { earlyBefore: 100, lateBefore: 100, employment: 100 }).steps[0][1]).toBe(15);
  });
  it("preserves larger post-event earnings and exact offsets", () => {
    expect(value(work, { earlyBefore: 0, lateBefore: 0 }).total).toBeLessThan(0);
    const samePaths = { basePay: 75000.45, residualPay: 75000.45, earlyAfter: 90, lateAfter: 60 };
    expect(value(work, samePaths).total).toBe(0);
    expect(value(work, { earlyBefore: 0, lateBefore: 0, earlyAfter: 0, lateAfter: 0 }).total).toBe(0);
  });
});
