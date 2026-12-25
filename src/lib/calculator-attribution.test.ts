import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import slugs from "../../lib/calculator-slugs.json";
import { allCalculators } from "../data/calculators";
import { ANALYTICS_OPT_OUT_KEY, onAnalyticsOptOut, setAnalyticsOptOut } from "./analytics";
import { calculatorAttribution, clearCalculatorAttribution, trackCalculatorRoute } from "./calculator-attribution";

const tool = "/calculators/economic-damages";
const header = { "X-KW-Calculator": "economic-damages" };

function browser() {
  const win = Object.assign(new EventTarget(), {
    location: new URL("https://kweconomics.com/"),
    doNotTrack: "0",
  });
  const nav = { globalPrivacyControl: false, doNotTrack: "0" };
  const storage = { getItem: vi.fn((): string | null => null), setItem: vi.fn(), removeItem: vi.fn() };
  const post = vi.fn().mockResolvedValue({ ok: true });
  vi.stubGlobal("window", win);
  vi.stubGlobal("document", { cookie: "" });
  vi.stubGlobal("navigator", nav);
  vi.stubGlobal("localStorage", storage);
  vi.stubGlobal("fetch", post);
  vi.stubEnv("PROD", true);
  const unsubscribe = onAnalyticsOptOut(clearCalculatorAttribution);
  function go(url: string) {
    win.location = new URL(url, win.location);
    trackCalculatorRoute(win.location.pathname);
  }
  return { win, nav, storage, post, go, unsubscribe };
}

describe("first-party calculator counts", () => {
  let b: ReturnType<typeof browser>;
  beforeEach(() => {
    vi.useFakeTimers();
    b = browser();
  });
  afterEach(() => {
    b.unsubscribe();
    clearCalculatorAttribution();
    setAnalyticsOptOut(false);
    vi.useRealTimers();
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  it("counts the ten detail pages once on entry, with no values, URL, referrer or cookies", () => {
    expect(slugs).toHaveLength(10);
    expect([...slugs].sort()).toEqual(allCalculators.map((c) => c.slug).sort());
    for (const slug of slugs) {
      const url = "/calculators/" + slug;
      b.go(url + "?example=sample#test");
      b.go(url + "?other=sample"); // same pathname, including Strict Mode replay
      b.go(url + "/");
      expect(b.post).toHaveBeenLastCalledWith("/api/calculator-view", {
        method: "POST",
        headers: { "X-KW-Calculator": slug },
        credentials: "omit",
        referrerPolicy: "no-referrer",
        mode: "same-origin",
        redirect: "error",
        keepalive: true,
      });
      expect(calculatorAttribution().headers).toEqual({});
    }
    expect(b.post).toHaveBeenCalledTimes(10);
    expect(b.storage.setItem).not.toHaveBeenCalled();
  });

  it.each(["/contact", "/schedule-consultation"])("attributes %s through direct calculator entry or SPA navigation", (form) => {
    b.go(form);
    expect(calculatorAttribution().headers).toEqual({});
    for (const initial of ["", "/calculators"]) {
      if (initial) b.go(initial);
      b.go(tool);
      b.go(form + "?test=example#form");
      expect(calculatorAttribution().headers).toEqual(header); // failed request, allow retry
      const retry = calculatorAttribution();
      expect(retry.headers).toEqual(header);
      retry.complete();
      expect(calculatorAttribution().headers).toEqual({});
    }
    expect(b.post).toHaveBeenCalledTimes(2);
  });

  it("carries attribution across both forms, counts Back, and ignores stale success responses", () => {
    b.go(tool);
    b.go("/contact");
    const late = calculatorAttribution();
    b.go("/schedule-consultation/");
    expect(calculatorAttribution().headers).toEqual(header);
    b.go(tool);
    b.go("/calculators/life-care-plan");
    b.go("/contact");
    late.complete();
    expect(calculatorAttribution().headers).toEqual({ "X-KW-Calculator": "life-care-plan" });
    expect(b.post).toHaveBeenCalledTimes(3);
  });

  it("clears on intervening routes, the hub, unknown slugs or extra segments", () => {
    for (const other of ["/", "/about", "/calculators", "/calculators/no-such-tool", tool + "/extra"]) {
      b.go(tool);
      b.go(other);
      b.go("/contact");
      expect(calculatorAttribution().headers).toEqual({});
    }
    expect(b.post).toHaveBeenCalledTimes(5);
  });

  it("expires 30 minutes after the tool view, even in a throttled tab", () => {
    b.go(tool);
    vi.advanceTimersByTime(1_799_999);
    b.go("/contact");
    expect(calculatorAttribution().headers).toEqual(header);
    vi.advanceTimersByTime(1);
    expect(calculatorAttribution().headers).toEqual({});
    b.go(tool);
    b.go("/schedule-consultation");
    vi.setSystemTime(Date.now() + 1_800_000);
    expect(calculatorAttribution().headers).toEqual({});
  });

  it("observes GPC, modern and legacy DNT and stored opt-outs on each route and at submit", () => {
    b.nav.globalPrivacyControl = true;
    b.go(tool);
    b.nav.globalPrivacyControl = false;
    b.nav.doNotTrack = "1";
    b.go(tool);
    b.nav.doNotTrack = "0";
    b.win.doNotTrack = "1";
    b.go(tool);
    b.win.doNotTrack = "0";
    b.storage.getItem.mockReturnValue("1");
    b.go(tool);
    expect(b.post).not.toHaveBeenCalled();
    b.storage.getItem.mockReturnValue(null);
    b.go(tool);
    b.go("/contact");
    b.nav.globalPrivacyControl = true;
    expect(calculatorAttribution().headers).toEqual({});
    b.nav.globalPrivacyControl = false;
    expect(calculatorAttribution().headers).toEqual({});
  });

  it("discards attribution immediately on opt-out, even with blocked storage", () => {
    b.storage.setItem.mockImplementation(() => { throw new Error("blocked"); });
    b.go(tool);
    b.go("/contact");
    setAnalyticsOptOut(true);
    setAnalyticsOptOut(false);
    expect(calculatorAttribution().headers).toEqual({});
    setAnalyticsOptOut(true);
    b.go(tool);
    b.go("/contact");
    expect(calculatorAttribution().headers).toEqual({});
    expect(b.post).toHaveBeenCalledTimes(1);
  });

  it("honors opt-out from another tab without reviving an earlier visit", () => {
    b.go(tool);
    b.go("/contact");
    b.win.dispatchEvent(Object.assign(new Event("storage"), { key: ANALYTICS_OPT_OUT_KEY, newValue: "1" }));
    expect(calculatorAttribution().headers).toEqual({});
  });

  it("never counts previews, non-HTTPS origins, development builds or prerenders", () => {
    b.go("https://preview.kweconomics.com" + tool);
    b.go("http://kweconomics.com" + tool);
    vi.stubEnv("PROD", false);
    b.go("https://kweconomics.com" + tool);
    vi.stubEnv("PROD", true);
    vi.stubGlobal("window", undefined);
    trackCalculatorRoute(tool);
    expect(calculatorAttribution().headers).toEqual({});
    vi.stubGlobal("window", b.win);
    expect(b.post).not.toHaveBeenCalled();
  });

  it("does not retry a failed count or interfere with a form request", async () => {
    b.post.mockRejectedValueOnce(new Error("offline"));
    b.go(tool);
    await Promise.resolve();
    b.go("/contact");
    expect(calculatorAttribution().headers).toEqual(header);
    expect(b.post).toHaveBeenCalledTimes(1);
  });
});
