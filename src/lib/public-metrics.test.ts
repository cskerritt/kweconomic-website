import { beforeEach, afterEach, describe, expect, it, vi } from "vitest";
import { clearPublicMetrics, publicFormMetrics, recordCalculatorAction, startPublicForm,
  trackPublicRoute, watchPublicMetrics } from "./public-metrics";
import { setAnalyticsOptOut } from "./analytics";
import scope from "../../lib/public-metrics.json";

const post = vi.fn();
const location = { origin: scope.origin, pathname: "/" };
const browser = Object.assign(new EventTarget(), { location });
const go = (path: string) => { location.pathname = path; trackPublicRoute(path); };
const source = () => publicFormMetrics("contact").headers["X-KW-Source"];
let cleanup: () => void;

beforeEach(() => {
  vi.useFakeTimers();
  vi.stubEnv("PROD", true);
  post.mockReset();
  location.origin = scope.origin;
  vi.stubGlobal("window", browser);
  vi.stubGlobal("document", Object.assign(new EventTarget(), { cookie: "" }));
  vi.stubGlobal("navigator", {});
  vi.stubGlobal("fetch", post);
  cleanup = watchPublicMetrics();
});
afterEach(() => {
  cleanup();
  clearPublicMetrics();
  vi.useRealTimers();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("anonymous public actions", () => {
  it("uses fixed labels with no URL or body and deduplicates repeated effects and starts", () => {
    go("/services/valuation/cost");
    go("/services/valuation/cost/");
    go("/contact");
    startPublicForm();
    startPublicForm();
    expect(post).toHaveBeenCalledTimes(2);
    expect(post).toHaveBeenNthCalledWith(1, "/api/public-metrics", {
      method: "POST", headers: { "X-KW-Action": "service_view", "X-KW-Source": "fees" },
      credentials: "omit", referrerPolicy: "no-referrer", mode: "same-origin",
      redirect: "error", keepalive: true,
    });
    expect(post.mock.calls[1][1].headers).toEqual({ "X-KW-Action": "contact_start", "X-KW-Source": "fees" });
    const accepted = publicFormMetrics("contact");
    expect(accepted.headers).toEqual({ "X-KW-Source": "fees" });
    expect(publicFormMetrics("consultation").headers).toEqual({});
    accepted.complete();
    expect(source()).toBe("site");
    expect(post).toHaveBeenCalledTimes(2); // no success beacons
  });
  it("will not match nonpublic paths, previews, opt-outs, privacy signals or server rendering", () => {
    for (const p of ["/not-a-public-page", "/contact/other", "/api/no", "/privacy"]) {
      go(p);
      startPublicForm();
      expect(source()).toBeUndefined();
    }
    location.origin = "https://preview.invalid";
    go("/services");
    location.origin = scope.origin;
    vi.stubGlobal("navigator", { globalPrivacyControl: true });
    go("/services");
    vi.stubGlobal("navigator", { doNotTrack: "1" });
    go("/services");
    vi.stubGlobal("navigator", {});
    setAnalyticsOptOut(true); // even when no storage is available
    go("/services");
    setAnalyticsOptOut(false);
    vi.stubEnv("PROD", false);
    go("/services");
    vi.stubGlobal("window", undefined);
    trackPublicRoute("/services");
    vi.stubGlobal("window", browser);
    expect(post).not.toHaveBeenCalled();
  });
  it("resumes on a restored page without reviving an earlier association", () => {
    go("/services");
    go("/contact");
    browser.dispatchEvent(new Event("pagehide"));
    expect(source()).toBeUndefined();
    browser.dispatchEvent(Object.assign(new Event("pageshow"), { persisted: true }));
    expect(source()).toBe("site");
  });
  it("forgets sources on unrelated pages, cross-tab opt-out and after 30 minutes", () => {
    go("/services");
    go("/about");
    go("/contact");
    expect(source()).toBe("site");
    go("/services");
    browser.dispatchEvent(Object.assign(new Event("storage"), { key: "kw:analytics-optout", newValue: "1" }));
    go("/contact");
    expect(source()).toBe("site");
    go("/services");
    go("/contact");
    expect(source()).toBe("service");
    vi.advanceTimersByTime(30 * 60_000);
    expect(source()).toBe("site");
  });
  it("ignores stale successes and never retries a failed measurement", async () => {
    post.mockRejectedValueOnce(new Error("offline"));
    go("/services");
    go("/contact");
    const previous = publicFormMetrics("contact");
    go("/services/new/cost");
    go("/contact");
    previous.complete();
    await Promise.resolve();
    expect(source()).toBe("fees");
    expect(post).toHaveBeenCalledTimes(2);
  });
  it("never attaches headers outside the requested form or when consent changes", () => {
    go("/services");
    expect(source()).toBeUndefined();
    go("/schedule-consultation");
    expect(publicFormMetrics("consultation").headers).toEqual({"X-KW-Source": "service"});
    vi.stubGlobal("navigator", { globalPrivacyControl: true });
    expect(publicFormMetrics("consultation").headers).toEqual({});
  });
  it("distinguishes a fee CTA from a page view and ignores link destinations outside the site", () => {
    class Anchor {
      origin = scope.origin;
      protocol = "https:";
      pathname = "/contact";
      target = "";
      dataset = { kwFee: "request" };
      closest() { return this; }
    }
    vi.stubGlobal("HTMLAnchorElement", Anchor);
    vi.stubGlobal("Element", Anchor);
    const anchor = new Anchor();
    const capture = vi.spyOn(document, "addEventListener");
    const stop = watchPublicMetrics();
    try {
      const handler = capture.mock.calls.find(([kind]) => kind === "click")![1] as EventListener;
      const click = () => handler({ isTrusted: true, target: anchor, button: 0 } as unknown as Event);
      go("/services/example/cost");
      anchor.origin = "https://elsewhere.invalid";
      click();
      expect(post).toHaveBeenCalledTimes(1);
      anchor.origin = scope.origin;
      click();
      expect(post.mock.calls[1][1].headers["X-KW-Action"]).toBe("fee_schedule_click");
      go("/contact");
      expect(source()).toBe("fee_link");
      anchor.protocol = "tel:";
      click();
      anchor.protocol = "mailto:";
      click();
      expect(post.mock.calls.slice(2).map(c => c[1].headers["X-KW-Action"])).toEqual(["phone_click", "email_click"]);
    } finally {
      stop();
      capture.mockRestore();
    }
  });
  it("rejects unknown tools and off-page calculator signals", () => {
    go("/calculators/unknown");
    recordCalculatorAction("calculator_complete");
    go("/contact");
    recordCalculatorAction("calculator_start");
    expect(post).not.toHaveBeenCalled();
    expect(source()).toBe("site");
  });
});

import tools from "../../lib/calculator-slugs.json";
it("supports exactly the tools used by the existing direct counter", () => {
  expect(scope.tools).toEqual(tools);
});
it.each(tools)("isolates direct versus assisted visits for %s", (slug) => {
  go("/calculators/" + slug);
  recordCalculatorAction("calculator_start");
  recordCalculatorAction("calculator_complete");
  expect(post.mock.calls.map(c => c[1].headers["X-KW-Action"])).toEqual(["calculator_start", "calculator_complete"]);
  go("/contact");
  expect(source()).toBe("direct." + slug);
  vi.advanceTimersByTime(29 * 60_000);
  go("/services/household-services-valuation");
  go("/services/household-services-valuation/process");
  go("/contact");
  expect(source()).toBe("assisted." + slug);
  vi.advanceTimersByTime(60_000);
  expect(source()).toBe("site");
});
