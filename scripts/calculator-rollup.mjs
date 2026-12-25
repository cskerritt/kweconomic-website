// Pipe only filtered KW_CALC_V1 deployment records into:
//   node scripts/calculator-rollup.mjs YYYY-MM-DD
// Count by the interval inside the marker, not the later time it was logged.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import slugs from "../lib/calculator-slugs.json" with { type: "json" };

const HOUR = 3_600_000;
const PREFIX = "KW_CALC_V1 ";
const timeZone = "America/New_York";
const hour = new Intl.DateTimeFormat("en-US", { timeZone, hour: "2-digit", hourCycle: "h23" });

// Eastern midnight is 04:00 or 05:00 UTC. Resolve the two endpoints separately
// so the spring and fall clock changes yield 23 and 25 hours respectively.
function midnight(utcDate) {
  const four = utcDate + 4 * HOUR;
  return hour.format(four) === "00" ? four : four + HOUR;
}

function parse(line) {
  const message = line.startsWith(PREFIX) ? line : JSON.parse(line)?.message;
  if (typeof message !== "string" || !message.startsWith(PREFIX)) return;
  const row = JSON.parse(message.slice(PREFIX.length));
  const { from, to, counts } = row;
  if (Object.keys(row).length !== 3 ||
      !Number.isSafeInteger(from) || !Number.isSafeInteger(to) || from < 0 || from > to ||
      (from !== to && Math.floor(from / HOUR) !== Math.floor((to - 1) / HOUR)) ||
      !counts || Object.keys(counts).length !== slugs.length ||
      !slugs.every((slug) => Array.isArray(counts[slug]) && counts[slug].length === 3 &&
        counts[slug].every((n) => Number.isSafeInteger(n) && n >= 0))) throw new Error("Invalid window");
  return row;
}

export function rollup(day, lines) {
  const date = Date.parse(day);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || !Number.isFinite(date) ||
      new Date(date).toISOString().slice(0, 10) !== day) throw new Error("Expected YYYY-MM-DD");
  const start = midnight(date);
  const end = midnight(date + 24 * HOUR);
  const seen = new Set();
  const intervals = [];
  const sums = Object.fromEntries(slugs.map((slug) => [slug, [0, 0, 0]]));
  let rejected = 0, duplicates = 0;
  for (const line of lines) {
    if (!line.includes(PREFIX)) continue;
    let row;
    try { row = parse(line); } catch { rejected++; continue; }
    if (!row || row.from === row.to || row.to <= start || row.from >= end) continue;
    // Keep the envelope in the identity: independent replicas may have equal counts.
    if (seen.has(line)) { duplicates++; continue; }
    seen.add(line);
    intervals.push([row.from, row.to]);
    for (const slug of slugs) {
      row.counts[slug].forEach((n, i) => {
        sums[slug][i] += n;
        if (!Number.isSafeInteger(sums[slug][i])) throw new Error("Count overflow");
      });
    }
  }

  // Overlapping deployments add counts, but covered time is a union.
  const gaps = [];
  let cursor = start;
  for (const [from, to] of intervals.sort((a, b) => a[0] - b[0])) {
    if (from > cursor) gaps.push({ from: cursor, to: from });
    cursor = Math.max(cursor, to);
  }
  if (cursor < end) gaps.push({ from: cursor, to: end });
  const expectedMs = end - start;
  const missing = gaps.reduce((sum, gap) => sum + gap.to - gap.from, 0);
  const records = intervals.length;
  const coverage = !records ? "unavailable" : rejected || missing > 5000 ? "partial" : "complete";
  const totals = Object.fromEntries(slugs.map((slug) => {
    const [views, contact, consultation] = sums[slug];
    const rate = (n) => coverage === "complete" && views > 0 ? n / views : null;
    return [slug, records ? { views, contact, consultation,
      contactRate: rate(contact), consultationRate: rate(consultation) } : null];
  }));
  return { day, timeZone, coverage, expectedMs, coveredMs: expectedMs - missing,
    gaps, records, rejected, duplicates, totals };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  try {
    console.log(JSON.stringify(rollup(process.argv[2], readFileSync(0, "utf8").split(/\r?\n/))));
  } catch {
    console.error("Unable to aggregate. Check the input stream and Eastern date (YYYY-MM-DD).");
    process.exitCode = 1;
  }
}
