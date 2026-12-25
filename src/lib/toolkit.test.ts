import { describe, it, expect } from "vitest";
import { differenceAtCents, evaluateTool, fieldsFor, type Tool } from "./toolkit";
import { allCalculators } from "@/data/calculators";

const sample = (c: Tool) => Object.fromEntries(fieldsFor(c).map((f) => [f.key, String(f.initial)]));
const pension = allCalculators.find((c) => c.slug === "retirement-benefits")!;
const owner = allCalculators.find((c) => c.slug === "self-employed-income")!;
function run(c: Tool, changes: Record<string, string>) {
  const r = evaluateTool(c, { ...sample(c), ...changes });
  if (!r.ok) throw new Error(r.message ?? JSON.stringify(r.errors));
  return r;
}

describe("shared comparison exhibit", () => {
  it("covers ten unique tools", () => {
    expect(new Set(allCalculators.map((t) => t.slug)).size).toBe(10);
  });
  for (const tool of allCalculators) {
    it(tool.slug + " validates every field before computing", () => {
      const s = sample(tool);
      for (const f of fieldsFor(tool)) {
        for (const bad of ["", " ", "1e4", "Infinity", "0.001", String(f.min - 1), String(f.max + 1), ...(f.unit === "years" ? ["2.5"] : [])]) {
          const outcome = evaluateTool(tool, { ...s, [f.key]: bad });
          expect(outcome.ok, f.key + " " + bad).toBe(false);
        }
      }
    });
    it(tool.slug + " reconciles both comparison methods and all nine cells", () => {
      const r = run(tool, {});
      expect(r.schedule.reduce((s, row) => s + row.pv, r.past)).toBeCloseTo(r.total, 6);
      expect(r.sensitivity[4].total).toEqual(r.total);
      expect(r.sensitivity).toHaveLength(9);
      expect(run(tool, { discount: "0" }).total).toBeCloseTo(r.schedule.reduce((s, row) => s + row.amount, r.past), 6);
      for (const cell of r.sensitivity) {
        expect(run(tool, { discount: String(cell.discount), growth: String(cell.growth) }).total).toBeCloseTo(cell.total, 6);
      }
    });
  }
});

describe("income and pension projections", () => {
  it("separates deferred pension and active employment, including a payment date at year 2.5", () => {
    const r = run(pension, { years: "2", payments: "2", growth: "10", cola: "5" });
    expect(r.schedule.map((s) => s.amount)).toEqual([2400, 2640, 3000, 3150]);
    expect(r.schedule[2].pv).toBeCloseTo(3000 / 1.04 ** 2.5, 8);
    expect(r.steps[0].value + r.steps[1].value).toBeCloseTo(r.total, 8);
  });
  it("can isolate either plan and handles an empty horizon", () => {
    expect(run(pension, { years: "0", payments: "1", discount: "0" }).total).toBe(3000);
    expect(run(pension, { years: "1", payments: "0", discount: "0" }).total).toBe(2400);
    expect(evaluateTool(pension, { ...sample(pension), years: "0", payments: "0" }).ok).toBe(false);
  });
  it("preserves a reversal when one benefit rises", () => {
    const r = run(pension, { years: "1", payments: "1", discount: "0", reduced: "26400" });
    expect(r.total).toBe(0);
    expect(r.schedule.map((s) => s.amount)).toEqual([2400, -2400]);
  });
  it("distinguishes gross receipts from returns to labor and outside earnings", () => {
    expect(run(owner, {}).schedule[0].amount).toBe(45000);
    expect(run(owner, { otherPay: "55000" }).total).toBe(0);
    expect(run(owner, { otherPay: "55000.01", discount: "0", years: "1" }).total).toBe(-0.01);
    expect(run(owner, { years: "1", discount: "0", actualReturn: "0", cost: "200000" }).total).toBe(-15000);
  });
});

describe("exhibit precision", () => {
  it("reconciles the printed columns even at a rounding boundary", () => {
    expect(differenceAtCents(423980.6351, 565520.5649)).toBeCloseTo(-141539.92, 6);
    expect(differenceAtCents(-0.005, 0.005)).toBeCloseTo(-0.02, 7);
    expect(differenceAtCents(0, 0)).toBe(0);
  });
});
