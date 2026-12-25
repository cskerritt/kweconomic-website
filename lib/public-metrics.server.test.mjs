import { describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import { createPublicCounts, publicEvent } from "./public-metrics.server.mjs";
import scope from "./public-metrics.json" with { type: "json" };

const headers = () => ({ origin: scope.origin, "x-kw-source": "service", "x-kw-action": "service_view" });
const summary = (fn) => {
  const lines = [];
  let now = 10;
  const c = createPublicCounts(line => lines.push(line), () => now);
  fn(c);
  now++;
  c.stop();
  expect(lines).toHaveLength(1);
  expect(lines[0]).toMatch(/^KW_PUBLIC_V1 /);
  return JSON.parse(lines[0].slice(13)).counts;
};

describe("public aggregate boundary", () => {
  it("allows only enumerated source and action labels", () => {
    expect(summary(c => {
      for (const override of [
        { origin: "https://example.invalid" }, { "sec-fetch-site": "cross-site" },
        { "sec-gpc": "1" }, { dnt: "1" }, { origin: "null" },
        { "x-kw-source": "unknown" }, { "x-kw-source": "direct.unknown" },
        { "x-kw-source": "__proto__" }, { "x-kw-source": "constructor" },
        { "x-kw-action": "consultation_success" }, { "x-kw-action": "contact_success" },
        { "x-kw-action": "calculator_complete" }, { "x-kw-action": "unknown" },
      ]) c.event({ ...headers(), ...override });
      c.event({ ...headers(), "sec-fetch-site": "same-origin", origin: "null" });
      c.event({ ...headers(), "x-kw-action": "fee_schedule_click", "x-kw-source": "fees" });
    })).toEqual({ service: {service_view: 1}, fees: {fee_schedule_click: 1} });
  });
  it("counts each eligible server request once, without retaining fields in its output", () => {
    expect(summary(c => {
      const h = headers();
      c.accepted("consultation", h);
      c.accepted("consultation", h);
      c.accepted("contact", headers());
      c.accepted("consultation", { ...headers(), dnt: "1" });
      c.accepted("consultation", { origin: scope.origin });
      c.accepted("other", headers());
    })).toEqual({service: {consultation_success: 1, contact_success: 1}});
  });
  it("does not receive request data or expose any reporting data", () => {
    const res = { writeHead: vi.fn(), end: vi.fn() };
    const c = { event: vi.fn() };
    for (const [method, search, extra] of [
      ["GET", "", {}], ["POST", "?x", {}], ["POST", "", { "content-length": "1" }],
      ["POST", "", { "transfer-encoding": "chunked" }], ["POST", "", {}],
    ]) {
      publicEvent({method, headers: {...headers(), ...extra}}, res, { search }, {}, c);
      expect(res.writeHead).toHaveBeenLastCalledWith(method === "GET" ? 405 : 204,
        expect.objectContaining({Allow: "POST", "Cache-Control": "no-store"}));
      expect(res.end).toHaveBeenLastCalledWith();
    }
    expect(c.event).toHaveBeenCalledTimes(1);
  });
  it("wires the success hook only once after validation, quarantine and the accepted response", () => {
    const code = readFileSync(new URL("../server.js", import.meta.url), "utf8");
    const hook = "publicCounts.accepted(apiRoute.type, req.headers)";
    expect(code.split(hook)).toHaveLength(2);
    const prefix = code.split(hook)[0];
    expect(prefix.lastIndexOf("if (spamVerdict.spam)")).toBeGreaterThan(0);
    expect(prefix.lastIndexOf("res.end(JSON.stringify({ success: true")).toBeGreaterThan(prefix.lastIndexOf("if (spamVerdict.spam)"));
    expect(prefix).toMatch(/res\.end\(JSON\.stringify\(\{ success: true[^\n]*\n\s*\/\/[^\n]*\n\s*$/);
  });
  it("honors the site's calculator allowlist", () => {
    const totals = summary(c => {
      for (const kind of ["direct", "assisted"]) {
        const h = { ...headers(), "x-kw-source": kind + ".life-care-plan", "x-kw-action": "calculator_start" };
        c.event(h);
        c.accepted("consultation", h);
      }
    });
    expect(totals).toEqual(scope.tools.length ? {
      "direct.life-care-plan": { calculator_start: 1, consultation_success: 1 },
      "assisted.life-care-plan": { consultation_success: 1 },
    } : {});
  });
});
