import { afterEach, expect, it, vi } from "vitest";

// Stand-in window and storage. No tag library, network calls or real cookies.
async function setup(signal: { globalPrivacyControl?: boolean; doNotTrack?: string } = {}) {
  vi.resetModules();
  vi.stubEnv("VITE_GA_MEASUREMENT_ID", "G-LOCALTEST");
  const memory = new Map<string, string>();
  const localStorage = {
    getItem: (key: string) => memory.get(key) ?? null,
    setItem: (key: string, value: string) => memory.set(key, value),
    removeItem: (key: string) => memory.delete(key),
  };
  const flag = "ga-disable-G-LOCALTEST";
  const win = Object.assign(new EventTarget(), {
    [flag]: false, localStorage, location: { pathname: "/services", hostname: "example.test" },
  });
  vi.stubGlobal("window", win);
  vi.stubGlobal("navigator", signal);
  vi.stubGlobal("localStorage", localStorage);
  vi.stubGlobal("document", { cookie: "" });
  const api = await import("./analytics");
  const changed = (value: string | null, key = api.ANALYTICS_OPT_OUT_KEY) => {
    if (value === null) memory.delete(key);
    else memory.set(key, value);
    win.dispatchEvent(Object.assign(new Event("storage"), { key, newValue: value }));
  };
  return { api, win, changed, disabled: () => win[flag], memory };
}

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.resetModules();
});

it("disables an already-open tab before clearing each subscriber, with no navigation", async () => {
  const { api, changed, disabled } = await setup();
  const flags: boolean[] = [];
  const off = api.onAnalyticsOptOut(() => flags.push(disabled()));
  const off2 = api.onAnalyticsOptOut(() => flags.push(disabled()));
  changed("1", "unrelated");
  expect(disabled()).toBe(false);
  expect(flags).toEqual([]);
  changed("1");
  expect(flags).toEqual([true, true]);
  expect(api.isAnalyticsOptedOut()).toBe(true);
  expect(disabled()).toBe(true);
  off();
  off2();
});

it("checks the current opt-out on restoring a cached tab and removes listeners on cleanup", async () => {
  const { api, win, disabled, memory } = await setup();
  const clear = vi.fn();
  const off = api.onAnalyticsOptOut(clear);
  const show = (persisted: boolean) => win.dispatchEvent(Object.assign(new Event("pageshow"), { persisted }));
  show(true);
  expect(disabled()).toBe(false);
  memory.set(api.ANALYTICS_OPT_OUT_KEY, "1");
  show(false);
  expect(clear).not.toHaveBeenCalled();
  show(true);
  expect(disabled()).toBe(true);
  expect(clear).toHaveBeenCalledTimes(1);
  off();
  show(true);
  expect(clear).toHaveBeenCalledTimes(1);
});

it.each([{ globalPrivacyControl: true }, { doNotTrack: "1" }])(
  "never clears the disable flag against a browser privacy signal %o",
  async (signal) => {
    const { api, disabled } = await setup(signal);
    api.setAnalyticsOptOut(true);
    api.setAnalyticsOptOut(false);
    expect(api.isAnalyticsOptedOut()).toBe(false);
    expect(disabled()).toBe(true);
  },
);

it("releases the local opt-out only when no other privacy guard applies", async () => {
  const { api, changed, disabled } = await setup();
  const off = api.onAnalyticsOptOut(() => {});
  api.setAnalyticsOptOut(true);
  expect(disabled()).toBe(true);
  changed(null);
  expect(disabled()).toBe(true);
  api.setAnalyticsOptOut(false);
  expect(disabled()).toBe(false);
  off();
});
