import { afterEach, beforeEach, describe, expect, it, onTestFinished, vi } from "vitest";
import slugs from "../../lib/calculator-slugs.json";
import { calculatorAttribution, trackCalculatorRoute, watchCalculatorAttribution } from "./calculator-attribution";
import { publicFormMetrics, recordCalculatorAction, trackPublicRoute, watchPublicMetrics } from "./public-metrics";
import { ANALYTICS_OPT_OUT_KEY } from "./analytics";
import { createScenarioEdits } from "../components/scenario-edits";

// Only synthetic navigation and label selection. No form, API or browser storage.
const browser = Object.assign(new EventTarget(), { location: new URL("https://kweconomics.com/") });
const beacon = vi.fn();
const go = (path: string) => {
  browser.location = new URL(path, browser.location);
  trackCalculatorRoute(browser.location.pathname);
  trackPublicRoute(browser.location.pathname);
};
const show = (persisted: boolean) =>
  browser.dispatchEvent(Object.assign(new Event("pageshow"), { persisted }));
const hide = () => browser.dispatchEvent(new Event("pagehide"));
const direct = () => calculatorAttribution().headers["X-KW-Calculator"];
const source = () => publicFormMetrics("consultation").headers["X-KW-Source"];
const views = () => beacon.mock.calls.filter(([url]) => url === "/api/calculator-view").length;
const tool = "/calculators/economic-damages";
const destination = "/schedule-consultation";
let stop: () => void;

beforeEach(() => {
  vi.useFakeTimers();
  vi.stubEnv("PROD", true);
  browser.location = new URL("https://kweconomics.com/");
  vi.stubGlobal("window", browser);
  vi.stubGlobal("document", new EventTarget());
  vi.stubGlobal("navigator", {});
  vi.stubGlobal("localStorage", { getItem: () => null });
  vi.stubGlobal("fetch", beacon.mockReset());
  const stopMetrics = watchPublicMetrics();
  const stopCalculator = watchCalculatorAttribution();
  stop = () => { stopMetrics(); stopCalculator(); };
});
afterEach(() => {
  stop();
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

describe("calculator and public counter agreement on history navigation", () => {
  it.each(slugs)("requires a new edit for each restored visit to %s, regardless of prior completion", slug => {
    const edits = createScenarioEdits(recordCalculatorAction);
    onTestFinished(edits.watchPageHide());
    const edit = (valid: boolean) => {
      edits.changed(true, "insertText", false);
      edits.rendered(valid);
    };
    const counts = () => {
      const events = beacon.mock.calls
        .filter(([url]) => url === "/api/public-metrics")
        .map(([, init]) => init.headers["X-KW-Action"]);
      return [views(), events.filter(e => e === "calculator_start").length, events.filter(e => e === "calculator_complete").length];
    };
    go("/calculators/" + slug);
    edit(false);
    expect(counts()).toEqual([1, 1, 0]);
    // A queued edit cannot complete in the next visit.
    edits.changed(true, "insertText", false);
    hide();
    show(true);
    edits.rendered(true);
    expect(counts()).toEqual([2, 1, 0]);
    edit(true);
    edit(true);
    expect(counts()).toEqual([2, 2, 1]);
    hide();
    show(true);
    show(true);
    edits.rendered(true);
    expect(counts()).toEqual([3, 2, 1]);
    edit(true);
    show(false);
    edit(true);
    expect(counts()).toEqual([3, 3, 2]);
  });

  it.each(slugs)("forgets both sources in an open tab when another tab opts out of %s", slug => {
    const change = (newValue: string | null) => {
      vi.stubGlobal("localStorage", { getItem: (key: string) => key === ANALYTICS_OPT_OUT_KEY ? newValue : null });
      browser.dispatchEvent(Object.assign(new Event("storage"), { key: ANALYTICS_OPT_OUT_KEY, newValue }));
    };
    go("/calculators/" + slug);
    expect(vi.getTimerCount()).toBe(2);
    expect(views()).toBe(1);
    change("1");
    expect(vi.getTimerCount()).toBe(0);
    recordCalculatorAction("calculator_start");
    hide();
    show(true);
    recordCalculatorAction("calculator_complete");
    go(destination);
    expect(source()).toBeUndefined();
    expect(direct()).toBeUndefined();
    expect(vi.getTimerCount()).toBe(0);
    change(null);
    expect(source()).toBeUndefined();
    expect(direct()).toBeUndefined();
    go("/contact");
    expect(publicFormMetrics("contact").headers).toEqual({ "X-KW-Source": "site" });
    expect(direct()).toBeUndefined();
    expect(beacon).toHaveBeenCalledTimes(1);
  });

  it.each(["/contact", destination])("drops both associations when %s itself is restored", path => {
    go(tool);
    go(path);
    const kind = path === destination ? "consultation" : "contact";
    expect(direct()).toBe("economic-damages");
    expect(publicFormMetrics(kind).headers["X-KW-Source"]).toBe("direct.economic-damages");
    hide();
    show(true);
    expect(publicFormMetrics(kind).headers).toEqual({ "X-KW-Source": "site" });
    expect(calculatorAttribution().headers).toEqual({});
    expect(views()).toBe(1);
  });

  it.each(slugs)("counts one fresh public tool entry on restore for %s", slug => {
    go("/calculators/" + slug);
    show(false);
    expect(views()).toBe(1);
    hide();
    vi.advanceTimersByTime(31 * 60_000);
    show(true);
    show(true);
    go("/calculators/" + slug);
    expect(views()).toBe(2);
    expect(beacon).toHaveBeenCalledTimes(2);
    expect(beacon).toHaveBeenLastCalledWith("/api/calculator-view", {
      method: "POST", headers: { "X-KW-Calculator": slug },
      credentials: "omit", referrerPolicy: "no-referrer", mode: "same-origin",
      redirect: "error", keepalive: true,
    });
    go(destination);
    expect(direct()).toBe(slug);
    expect(source()).toBe("direct." + slug);
    vi.advanceTimersByTime(30 * 60_000);
    expect(direct()).toBeUndefined();
    expect(source()).toBe("site");
  });

  it("keeps assisted and direct entry distinct and ignores prior completion callbacks", () => {
    go(tool);
    go(destination);
    const stale = [calculatorAttribution(), publicFormMetrics("consultation")];
    go(tool);
    hide();
    show(true);
    go(destination);
    stale.forEach(s => s.complete());
    expect(direct()).toBe("economic-damages");
    expect(source()).toBe("direct.economic-damages");
    go("/services/household-services-valuation");
    go(destination);
    expect(direct()).toBeUndefined();
    expect(source()).toBe("assisted.economic-damages");
  });

  it.each([{ globalPrivacyControl: true }, { doNotTrack: "1" }])("respects new privacy signals on restore", signal => {
    go(tool);
    hide();
    vi.stubGlobal("navigator", signal);
    show(true);
    vi.stubGlobal("navigator", {});
    go(destination);
    expect(direct()).toBeUndefined();
    expect(source()).toBe("site");
    expect(views()).toBe(1);
  });

  it("does not revive an opt-out made while the document was frozen", () => {
    go(tool);
    hide();
    vi.stubGlobal("localStorage", { getItem: () => "1" });
    show(true);
    vi.stubGlobal("localStorage", { getItem: () => null });
    go(destination);
    expect(direct()).toBeUndefined();
    expect(source()).toBe("site");
    expect(views()).toBe(1);
  });

  it("detaches listeners after unmount and never sends a second view on normal pageshow", () => {
    go(tool);
    show(false);
    stop();
    hide();
    show(true);
    expect(views()).toBe(1);
    expect(vi.getTimerCount()).toBe(0);
  });
});
