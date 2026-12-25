import slugs from "./calculator-slugs.json" with { type: "json" };
import { SITE_URL } from "./brand.server.mjs";

const HOUR = 3_600_000;
const columns = ["view", "contact", "consultation"];
const newCounts = () => Object.fromEntries(slugs.map((slug) => [slug, [0, 0, 0]]));

// Accept only a fixed public calculator name. No URLs, IPs, visitor IDs, form
// fields or individual event timestamps are part of this data structure.
export function calculatorSource(headers) {
  const slug = headers["x-kw-calculator"];
  if (!slugs.includes(slug) || headers.dnt === "1" || headers["sec-gpc"] === "1") return;
  const site = headers["sec-fetch-site"];
  if (site && site !== "same-origin") return;
  // A POST with referrerPolicy=no-referrer can have a null Origin.
  if (headers.origin !== SITE_URL && !(site === "same-origin" && (!headers.origin || headers.origin === "null"))) return;
  return slug;
}

// Emit one aggregate per clock hour and a final partial on graceful shutdown.
// Missing windows (e.g. a crashed instance) are gaps, never backfilled events.
export function createCalculatorCounts(write = console.log, now = Date.now) {
  let from = now();
  let counts = newCounts();
  let timer;
  const boundary = () => (Math.floor(from / HOUR) + 1) * HOUR;
  function flush(to) {
    try {
      write("KW_CALC_V1 " + JSON.stringify({ from, to, counts }));
    } catch {
      // Telemetry must never interfere with a request.
    }
    counts = newCounts();
    from = to;
  }
  function advance(time) {
    if (time >= boundary()) {
      flush(boundary());
      if (time >= boundary()) from = time; // don't manufacture coverage after suspension
    }
  }
  function schedule() {
    advance(now());
    timer = setTimeout(schedule, Math.max(1, boundary() - now()));
    timer.unref();
  }
  return {
    start() {
      if (timer) return;
      from = now();
      flush(from); // zero-length startup signal does not count as coverage
      schedule();
    },
    record(kind, slug) {
      const column = columns.indexOf(kind);
      if (column < 0 || !slugs.includes(slug)) return;
      advance(now());
      counts[slug][column]++;
    },
    stop() {
      clearTimeout(timer);
      timer = undefined;
      const time = now();
      advance(time);
      if (time > from) flush(time);
    },
  };
}
export const calculatorCounts = createCalculatorCounts();
