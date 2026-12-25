import scope from "./public-metrics.json" with { type: "json" };

const HOUR = 3600000;
const actions = new Set([
  "service_view", "fee_schedule_click", "phone_click", "email_click",
  "contact_click", "consultation_click", "contact_start", "consultation_start",
  "calculator_start", "calculator_complete",
]);
const sources = new Set(["site", "service", "fees", "fee_link",
  ...scope.tools.flatMap(slug => ["direct." + slug, "assisted." + slug])]);

function sourceOf(headers) {
  if (headers.dnt === "1" || headers["sec-gpc"] === "1") return;
  const site = headers["sec-fetch-site"];
  if (site && site !== "same-origin") return;
  // no-referrer on a same-origin POST may produce a null origin.
  if (headers.origin !== scope.origin &&
      !(site === "same-origin" && (!headers.origin || headers.origin === "null"))) return;
  const source = headers["x-kw-source"];
  if (sources.has(source)) return source;
}

// Aggregate only fixed labels. No access to bodies, URLs, clients or request IDs.
// A sparse matrix belongs to one live process. Absent intervals are not zeros.
export function createPublicCounts(write = console.log, now = Date.now) {
  let from = now();
  let counts = Object.create(null);
  let timer;
  const counted = new WeakSet();
  const boundary = () => (Math.floor(from / HOUR) + 1) * HOUR;
  function flush(to) {
    try {
      write("KW_PUBLIC_V1 " + JSON.stringify({ origin: scope.origin, from, to, counts }));
    } catch { /* Never retry or interfere with user requests. */ }
    from = to;
    counts = Object.create(null);
  }
  function advance(time) {
    if (time >= boundary()) {
      flush(boundary());
      if (time >= boundary()) from = time;
    }
  }
  function tick() {
    advance(now());
    timer = setTimeout(tick, Math.max(1, boundary() - now()));
    timer.unref();
  }
  function add(source, action) {
    advance(now());
    const row = counts[source] ??= Object.create(null);
    row[action] = (row[action] ?? 0) + 1;
  }
  return {
    start() {
      if (timer) return;
      from = now();
      tick();
    },
    stop() {
      clearTimeout(timer);
      timer = undefined;
      const time = now();
      advance(time);
      if (time > from) flush(time);
    },
    // The public event endpoint can never declare a success.
    event(headers) {
      const action = headers["x-kw-action"];
      const source = sourceOf(headers);
      if (!source || !actions.has(action)) return;
      if (action.startsWith("calculator_") && !source.startsWith("direct.")) return;
      add(source, action);
    },
    // Invoked exclusively in the screened, accepted server branch. The same
    // request cannot be counted twice, even if a delivery callback runs again.
    accepted(kind, headers) {
      if (kind !== "contact" && kind !== "consultation") return;
      const source = sourceOf(headers);
      if (!source || counted.has(headers)) return;
      counted.add(headers);
      add(source, kind + "_success");
    },
  };
}

export const publicCounts = createPublicCounts();

export function publicEvent(req, res, url, securityHeaders, counts = publicCounts) {
  const post = req.method === "POST";
  if (post && !url.search && !req.headers["transfer-encoding"] &&
      (!req.headers["content-length"] || req.headers["content-length"] === "0")) {
    counts.event(req.headers);
  }
  res.writeHead(post ? 204 : 405, {
    ...securityHeaders, Allow: "POST", "Cache-Control": "no-store", "X-Robots-Tag": "noindex",
  });
  res.end();
}
