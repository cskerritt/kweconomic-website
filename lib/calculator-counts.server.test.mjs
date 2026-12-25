import { expect, it, vi } from "vitest";
import { calculatorSource, createCalculatorCounts } from "./calculator-counts.server.mjs";
import { rollup } from "../scripts/calculator-rollup.mjs";
import slugs from "./calculator-slugs.json" with { type: "json" };

const trusted = { origin: "https://kweconomics.com", "x-kw-calculator": "life-care-plan" };
it("allows only exact tool IDs from the site and respects browser privacy signals", () => {
  for (const name of slugs) expect(calculatorSource({ ...trusted, "x-kw-calculator": name })).toBe(name);
  expect(calculatorSource({ ...trusted, origin: "null", "sec-fetch-site": "same-origin" })).toBe("life-care-plan");
  for (const fields of [{ origin: "null" }, { origin: undefined }, { origin: "https://other.example" },
    { "sec-fetch-site": "cross-site" }, { "sec-gpc": "1" }, { dnt: "1" },
    { "x-kw-calculator": "life-care-plan?q=x" }, { "x-kw-calculator": "__proto__" },
    { "x-kw-calculator": ["life-care-plan"] }]) {
    expect(calculatorSource({ ...trusted, ...fields })).toBeUndefined();
  }
});

it("clips the totals on the hour, flushes on shutdown and exposes no other fields", () => {
  const output = [];
  let time = Date.parse("2026-12-25T05:59:59.000Z");
  const counts = createCalculatorCounts((v) => output.push(v), () => time);
  counts.start();
  for (const slug of slugs) counts.record("view", slug);
  counts.record("contact", "household-services");
  counts.record("whitepaper", "life-care-plan");
  counts.record("consultation", "arbitrary");
  time += 1000;
  counts.record("consultation", "life-care-plan");
  time += 200;
  counts.stop();
  expect(output).toHaveLength(3);
  const windows = output.map((l) => JSON.parse(l.slice("KW_CALC_V1 ".length)));
  expect(windows[1].to).toBe(windows[2].from);
  expect(windows[1].counts["life-care-plan"]).toEqual([1, 0, 0]);
  expect(windows[1].counts["household-services"]).toEqual([1, 1, 0]);
  expect(windows[2].counts["life-care-plan"]).toEqual([0, 0, 1]);
  expect(output.join("")).not.toContain("arbitrary");
  const result = rollup("2026-12-25", output);
  expect(result.rejected).toBe(0);
  expect(result.coverage).toBe("partial");
  expect(result.totals["life-care-plan"].consultation).toBe(1);
});

it("reports genuine idle hours, schedules no extra timer and does not block if output fails", () => {
  vi.useFakeTimers();
  try {
    vi.setSystemTime(Date.parse("2026-12-25T05:00:00Z"));
    const output = [];
    const counts = createCalculatorCounts((line) => output.push(line));
    counts.start();
    counts.start();
    vi.advanceTimersByTime(86_400_000);
    counts.stop();
    const day = rollup("2026-12-25", output);
    expect(day.records).toBe(24);
    expect(day.coverage).toBe("complete");
    expect(day.totals["lost-profits"]).toMatchObject({ views: 0, consultation: 0, consultationRate: null });
    const failing = createCalculatorCounts(() => { throw Error("log failure"); });
    failing.start();
    vi.advanceTimersByTime(1000);
    failing.record("contact", "life-care-plan");
    expect(() => failing.stop()).not.toThrow();
  } finally {
    vi.useRealTimers();
  }
});
