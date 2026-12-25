import { describe, expect, it } from "vitest";
import { rollup } from "./calculator-rollup.mjs";
import slugs from "../lib/calculator-slugs.json" with { type: "json" };

const H = 3_600_000;
const day = "2026-12-25";
const start = Date.parse(day + "T05:00Z");
const first = slugs[0];
const counts = Object.fromEntries(slugs.map((slug) => [slug, [0, 0, 0]]));
const row = (from, to, extra = {}) =>
  "KW_CALC_V1 " + JSON.stringify({ from, to, counts, ...extra });
const hourly = (from, hours) => Array.from({ length: hours }, (_, i) =>
  row(from + i * H, from + (i + 1) * H));

describe("calculator rollup", () => {
  it.each([
    ["2026-03-08", 5, 23], ["2026-11-01", 4, 25], [day, 5, 24],
  ])("uses both Eastern midnights on %s", (date, offset, hours) => {
    const midnight = Date.parse(date) + offset * H;
    const result = rollup(date, hourly(midnight - H, hours + 2));
    expect(result).toMatchObject({ coverage: "complete", coveredMs: hours * H,
      expectedMs: hours * H, records: hours, gaps: [] });
    expect(result.totals[first]).toMatchObject({ views: 0, consultationRate: null, contactRate: null });
  });

  it("adds replica counts once each, deduplicates exact copies and unions coverage", () => {
    const message = row(start, start + H, { counts: { ...counts, [first]: [8, 1, 2] } });
    const a = JSON.stringify({ message, timestamp: 1 });
    const b = JSON.stringify({ message, timestamp: 2 });
    const result = rollup(day, [...hourly(start + H, 23), b, a, a]);
    expect(result).toMatchObject({ coverage: "complete", records: 25, duplicates: 1, coveredMs: 24 * H });
    expect(result.totals[first]).toEqual({ views: 16, contact: 2, consultation: 4,
      contactRate: 0.125, consultationRate: 0.25 });
    expect(Object.keys(result.totals)).toEqual(slugs);
  });

  it("handles split deployments and tolerates at most five seconds of missing data", () => {
    const lines = [row(start, start + 1000), ...hourly(start + H, 23)];
    expect(rollup(day, [...lines, row(start + 6000, start + H)]).coverage).toBe("complete");
    const result = rollup(day, [...lines, row(start + 6001, start + H, { counts: { ...counts, [first]: [5, 1, 1] } })]);
    expect(result).toMatchObject({ coverage: "partial", gaps: [{ from: start + 1000, to: start + 6001 }] });
    expect(result.totals[first]).toMatchObject({ views: 5, consultationRate: null, contactRate: null });
  });

  it("never fills missing coverage with zeros or outputs untrusted lines", () => {
    const result = rollup(day, [row(start, start), "unrelated", "KW_CALC_V1 malformed",
      JSON.stringify({ message: "prefix " + row(start, start + H) }),
      row(start - 1, start + 1), row(start, start + H, { extra: "private" }),
      row(start, start + H, { counts: {} }),
      ...[[1, 0], [1, -1, 1], [0.1, 0, 1], ["private", 1, 1]].map((bad) =>
        row(start, start + H, { counts: { ...counts, [first]: bad } }))]);
    expect(result).toMatchObject({ coverage: "unavailable", rejected: 8, records: 0 });
    expect(Object.values(result.totals)).toEqual(slugs.map(() => null));
    expect(JSON.stringify(result)).not.toContain("private");
    expect(() => rollup("2026-02-30", [])).toThrow();
  });
});

import { report } from "./calculator-report.mjs";
describe("private calculator report", () => {
  const project = "00000000-0000-0000-0000-000000000001";
  const list = [1, 2, 3].map((n) => ({ id: project.slice(0, -1) + n, status: n === 1 ? "SUCCESS" : "REMOVED",
    createdAt: new Date(start + (n === 1 ? 12 : -n) * H).toISOString() }));
  it("includes a predecessor and fetches only aggregate markers", () => {
    let reads = 0;
    const result = report(project, day, 1, (args) => {
      if (args[0] === "deployment") return JSON.stringify(list);
      expect(args[0]).toBe("logs");
      expect(args[args.indexOf("--filter") + 1]).toBe('"KW_CALC_V1"');
      expect(args).not.toContain("--http");
      const from = ++reads === 1 ? start + 12 * H : start;
      return hourly(from, 12).map((message) => JSON.stringify({ message })).join("\n");
    });
    expect(reads).toBe(2);
    expect(result.data[0].coverage).toBe("complete");
  });
  it("flags a failed read even with otherwise complete coverage", () => {
    const result = report(project, day, 1, (args) => {
      if (args[0] === "deployment") return JSON.stringify(list);
      if (args[1] === list[0].id) throw Error("unavailable");
      return hourly(start, 24).join("\n");
    });
    expect(result.failures).toBe(1);
    expect(result.data[0].coverage).toBe("partial");
    expect(() => report(project, day, 8)).toThrow();
    expect(() => report("--help", day)).toThrow();
  });
});
