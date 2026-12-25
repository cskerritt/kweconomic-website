import { describe, it, expect } from "vitest";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { createPublicCounts } from "../lib/public-metrics.server.mjs";
import scope from "../lib/public-metrics.json" with { type: "json" };
import { rollup } from "./public-metrics-rollup.mjs";

const H = 3_600_000;
const day = "2026-12-25";
const start = Date.parse(day + "T05:00Z");
const row = (from, to, counts = {}, extra = {}) =>
  "KW_PUBLIC_V1 " + JSON.stringify({ origin: scope.origin, from, to, counts, ...extra });
const hours = (from, n) => Array.from({ length: n }, (_, i) => row(from + i * H, from + (i + 1) * H));
const rest = hours(start + H, 23);

describe("offline public metrics", () => {
  it.each([
    ["2027-03-14", 5, 23], ["2026-11-01", 4, 25], [day, 5, 24],
  ])("limits totals to the Eastern day %s", (date, offset, length) => {
    const from = Date.parse(date) + offset * H;
    const result = rollup(date, hours(from - H, length + 2));
    expect(result).toMatchObject({
      origin: scope.origin, timeZone: "America/New_York", coverage: "complete",
      expectedMs: length * H, coveredMs: length * H, records: length, gaps: [],
      totals: { all: { contact_success: 0, consultation_success: 0 } }, observed: null,
    });
  });

  it("does not mix another site into this site's aggregate", () => {
    const wrong = row(start, start + H, { site: { contact_success: 5 } }, { origin: "https://example.invalid" });
    expect(rollup(day, [...rest, wrong])).toMatchObject({ coverage: "partial", totals: null, rejected: 1 });
  });

  it("rolls up actual counter output without mixing clicks, contacts or consultations", () => {
    const lines = [];
    let now = start;
    const counts = createPublicCounts(line => lines.push(line), () => now);
    const source = { origin: scope.origin, "x-kw-source": "fees" };
    counts.event({ ...source, "x-kw-action": "fee_schedule_click" });
    counts.event({ ...source, "x-kw-action": "consultation_success" });
    counts.accepted("contact", source);
    counts.accepted("contact", source);
    counts.accepted("consultation", { ...source, "x-kw-source": "service" });
    now += H;
    counts.stop();
    const { totals } = rollup(day, lines.concat(rest));
    expect(totals.all).toMatchObject({ fee_schedule_click: 1, consultation_success: 1, contact_success: 1 });
    expect(totals.bySource.fees).toMatchObject({ contact_success: 1, consultation_success: 0 });
    expect(totals.bySource.service).toMatchObject({ contact_success: 0, consultation_success: 1 });
  });

  it("keeps calculator paths distinct and disables them on sites without tools", () => {
    const tool = scope.tools[0] ?? "economic-damages";
    const message = row(start, start + H, {
      ["direct." + tool]: { calculator_start: 3, calculator_complete: 2, consultation_success: 1 },
      ["assisted." + tool]: { service_view: 5, consultation_success: 2, contact_success: 1 },
      site: { contact_success: 4 },
    });
    const result = rollup(day, [message, ...rest]);
    if (!scope.tools.length) {
      expect(result).toMatchObject({ rejected: 1, totals: null });
      const { totals } = rollup(day, hours(start, 24));
      expect(totals).toMatchObject({ direct: null, assisted: null });
      expect(totals.all).not.toHaveProperty("calculator_start");
      return;
    }
    expect(result.totals.all).toMatchObject({ calculator_start: 3, calculator_complete: 2,
      consultation_success: 3, contact_success: 5 });
    expect(result.totals.direct).toMatchObject({ consultation_success: 1, contact_success: 0 });
    expect(result.totals.assisted).toMatchObject({ consultation_success: 2, contact_success: 1 });
    expect(result.totals.assisted).not.toHaveProperty("calculator_complete");
  });

  it("deduplicates exact envelopes and counts distinct replicas with overlapping intervals", () => {
    const message = row(start, start + H, { service: { phone_click: 1 } });
    const a = JSON.stringify({ message, timestamp: 1 });
    const b = JSON.stringify({ message, timestamp: 2 });
    const result = rollup(day, [...rest, b, a, b, row(start, start + 30, { site: { phone_click: 4 } })]);
    expect(result).toMatchObject({ records: 26, coveredMs: 24 * H, coverage: "complete",
      duplicates: 1, totals: { all: { phone_click: 6 } } });
  });

  it("leaves totals unavailable for any gap, with positive-only partial observations", () => {
    const result = rollup(day, [row(start, start + 250, { site: { phone_click: 1 } }),
      row(start + 251, start + H), ...rest]);
    expect(result).toMatchObject({ totals: null, coverage: "partial", coveredMs: 24 * H - 1,
      gaps: [{ from: start + 250, to: start + 251 }] });
    expect(result.observed.all).toEqual({ phone_click: 1 });
    expect(rollup(day, ["unrelated", row(start - H, start)])).toMatchObject({
      totals: null, observed: null, coverage: "unavailable", coveredMs: 0,
    });
  });

  it("rejects entire malformed intervals without printing any untrusted values", () => {
    const invalid = [
      row(start, start), row(start - 1, start + 1), row(start, start + H, {}, { extra: "untrusted" }),
      "KW_PUBLIC_V1 {untrusted", row(start, start + H, []), row(start, start + H, { fees: [] }),
      row(start, start + H, { site: { phone_click: 9 }, untrusted: { phone_click: 8 } }),
      row(start, start + H, { site: { untrusted: 2 } }),
      row(start, start + H, { site: { calculator_complete: 4 } }),
      row(start, start + H, { ["__proto__"]: { email_click: 2 } }),
      row(start, start + H, { site: { ["__proto__"]: 2 } }),
      ...[-1, 0.5, Number.MAX_SAFE_INTEGER + 1, "untrusted", null].map(n =>
        row(start, start + H, { site: { contact_success: n } })),
    ];
    const result = rollup(day, [...hours(start, 24), ...invalid]);
    expect(result).toMatchObject({ totals: null, coverage: "partial", rejected: invalid.length });
    expect(result.observed.all).toEqual({});
    expect(JSON.stringify(result)).not.toContain("untrusted");
    expect(rollup(day, invalid).coverage).toBe("unavailable");
  });

  it("rejects impossible dates and unsafe sums even across distinct sources", () => {
    expect(() => rollup("2026-02-30", [])).toThrow();
    expect(() => rollup(day, [row(start, start + H, {
      site: { contact_success: Number.MAX_SAFE_INTEGER }, fees: { contact_success: 1 },
    })])).toThrow("Count overflow");
  });

  it("keeps the CLI offline and never echoes rejected input or envelope metadata", () => {
    const path = fileURLToPath(new URL("./public-metrics-rollup.mjs", import.meta.url));
    const input = [JSON.stringify({ message: row(start, start + H), debug: "untrusted" }),
      ...rest, "KW_PUBLIC_V1 untrusted"].join("\n");
    const run = date => spawnSync(process.execPath, [path, date], { input, encoding: "utf8" });
    const good = run(day);
    expect(good.status).toBe(0);
    expect(JSON.parse(good.stdout)).toMatchObject({ rejected: 1, records: 24, totals: null });
    expect(good.stdout + good.stderr).not.toContain("untrusted");
    const bad = run("untrusted");
    expect(bad.status).toBe(1);
    expect(bad.stdout + bad.stderr).not.toContain("untrusted");
  });
});
