// Offline only. Pipe one site's prefiltered KW_PUBLIC_V1 lines into
// node scripts/public-metrics-rollup.mjs YYYY-MM-DD. Do not mix sites or
// combine these counts with KW_CALC_V1 (some requests appear in both).
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import scope from "../lib/public-metrics.json" with { type: "json" };

const HOUR = 3_600_000;
const PREFIX = "KW_PUBLIC_V1 ";
const timeZone = "America/New_York";
const hour = new Intl.DateTimeFormat("en-US", { timeZone, hour: "2-digit", hourCycle: "h23" });
const actions = [
  "service_view", "fee_schedule_click", "phone_click", "email_click",
  "contact_click", "consultation_click", "contact_start", "consultation_start",
  "contact_success", "consultation_success",
];
const calculatorActions = ["calculator_start", "calculator_complete"];
const sources = new Set(["site", "service", "fees", "fee_link",
  ...scope.tools.flatMap(slug => ["direct." + slug, "assisted." + slug])]);

// Resolve both midnights separately for 23- and 25-hour Eastern days.
function midnight(utc) {
  return utc + (hour.format(utc + 4 * HOUR) === "00" ? 4 : 5) * HOUR;
}

const object = (x) => x !== null && typeof x === "object" && !Array.isArray(x);
function parse(line) {
  const message = line.startsWith(PREFIX) ? line : JSON.parse(line)?.message;
  if (typeof message !== "string" || !message.startsWith(PREFIX)) throw Error("Invalid marker");
  const row = JSON.parse(message.slice(PREFIX.length));
  const { from, to, counts } = row;
  if (!object(row) || Object.keys(row).length !== 4 || row.origin !== scope.origin || !object(counts) ||
      !Number.isSafeInteger(from) || !Number.isSafeInteger(to) || from < 0 || to <= from ||
      Math.floor(from / HOUR) !== Math.floor((to - 1) / HOUR)) throw Error("Invalid interval");
  // Validate the whole interval before adding any part of its sparse matrix.
  for (const [source, values] of Object.entries(counts)) {
    if (!sources.has(source) || !object(values)) throw Error("Invalid source");
    for (const [action, n] of Object.entries(values)) {
      if (!actions.includes(action) && !(source.startsWith("direct.") && calculatorActions.includes(action)))
        throw Error("Invalid action");
      if (!Number.isSafeInteger(n) || n < 0) throw Error("Invalid count");
    }
  }
  return row;
}

function add(target, values) {
  for (const [action, n] of Object.entries(values)) {
    const sum = (target[action] ?? 0) + n;
    if (!Number.isSafeInteger(sum)) throw Error("Count overflow");
    if (sum) target[action] = sum;
  }
}

export function rollup(day, lines) {
  if (typeof day !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(day)) throw Error("Expected YYYY-MM-DD");
  const date = Date.parse(day);
  if (!Number.isFinite(date) || new Date(date).toISOString().slice(0, 10) !== day) throw Error("Invalid date");
  const start = midnight(date), end = midnight(date + 24 * HOUR);
  const seen = new Set(), intervals = [];
  let rejected = 0, duplicates = 0;
  const bySource = {};
  for (const line of lines) {
    if (!line.includes("KW_PUBLIC_V1")) continue;
    let row;
    try { row = parse(line); } catch { rejected++; continue; }
    if (row.to <= start || row.from >= end) continue;
    // Preserve distinct replica envelopes even when the hourly counts match.
    if (seen.has(line)) { duplicates++; continue; }
    seen.add(line);
    intervals.push([row.from, row.to]);
    for (const [source, values] of Object.entries(row.counts)) add(bySource[source] ??= {}, values);
  }

  // Coverage is a union. Even a short gap prevents a complete-day total.
  const gaps = [];
  let cursor = start;
  for (const [from, to] of intervals.sort((a, b) => a[0] - b[0])) {
    if (from > cursor) gaps.push({ from: cursor, to: from });
    cursor = Math.max(cursor, to);
  }
  if (cursor < end) gaps.push({ from: cursor, to: end });
  const expectedMs = end - start;
  const coveredMs = expectedMs - gaps.reduce((sum, gap) => sum + gap.to - gap.from, 0);
  const records = intervals.length;
  const coverage = !records ? "unavailable" : rejected || gaps.length ? "partial" : "complete";
  const complete = coverage === "complete";
  const blank = (tool) => complete
    ? Object.fromEntries((tool ? actions.concat(calculatorActions) : actions).map(action => [action, 0]))
    : {};
  const tools = scope.tools.length > 0;
  const all = blank(tools), direct = tools ? blank(true) : null, assisted = tools ? blank(false) : null;
  for (const source of sources) {
    const values = bySource[source];
    if (!complete && !values) continue;
    const isDirect = source.startsWith("direct.");
    const row = bySource[source] = { ...blank(isDirect), ...values };
    add(all, row);
    if (isDirect) add(direct, row);
    if (source.startsWith("assisted.")) add(assisted, row);
  }
  // Keep all partial observations sparse. A zero is valid only for a covered day.
  const summary = { all, direct, assisted, bySource };
  return { day, timeZone, origin: scope.origin, coverage, expectedMs, coveredMs, gaps,
    records, rejected, duplicates, totals: complete ? summary : null,
    observed: coverage === "partial" ? summary : null };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  try {
    console.log(JSON.stringify(rollup(process.argv[2], readFileSync(0, "utf8").split(/\r?\n/))));
  } catch {
    console.error("Unable to aggregate public counters. Check the Eastern date and filtered input.");
    process.exitCode = 1;
  }
}
