import { afterEach, describe, expect, it, vi } from "vitest";
import Header from "./Header";

// Node-only shallow harness. Run the real Header effect on local event targets,
// leaving React Router, the desktop dropdowns and all network activity out.
const host = vi.hoisted(() => ({ effects: [], toggle: { focus: vi.fn() } }));
vi.mock("react-router-dom", () => ({ Link: "a", useLocation: () => ({ pathname: host.pathname }) }));
vi.mock("react", async importOriginal => ({
  ...await importOriginal(),
  useEffect: setup => host.effects.push(setup),
  useRef: () => ({ current: host.toggle }),
  useState: initial => typeof initial === "object"
    ? [host.state, next => { host.state = typeof next === "function" ? next(host.state) : next; }]
    : [initial, () => {}],
}));

function mount(open = true) {
  host.pathname = "/services";
  host.state = { open, path: host.pathname };
  host.toggle.focus.mockClear();
  const item = new EventTarget();
  const desktop = Object.assign(new EventTarget(), { matches: false });
  const body = { style: { overflow: "auto" } };
  const doc = Object.assign(new EventTarget(), {
    body, getElementById: id => id === "mobile-nav" ? { contains: node => node === item } : null,
  });
  const matchMedia = vi.fn(() => desktop);
  vi.stubGlobal("window", Object.assign(new EventTarget(), { matchMedia, scrollY: 0 }));
  vi.stubGlobal("document", doc);
  host.effects = [];
  Header();
  const cleanups = host.effects.map(setup => setup()).filter(Boolean);
  const unmount = () => cleanups.splice(0).forEach(cleanup => cleanup());
  const key = key => doc.dispatchEvent(Object.assign(new Event("keydown"), { key }));
  const focus = target => {
    const event = new Event("focusin");
    Object.defineProperty(event, "target", { value: target });
    doc.dispatchEvent(event);
  };
  return { body, desktop, focus, item, key, matchMedia, unmount };
}
afterEach(() => vi.unstubAllGlobals());

describe("mobile navigation dismissal", () => {
  it("handles Escape only when open, restoring focus to the toggle", () => {
    const { body, key, unmount } = mount();
    expect(body.style.overflow).toBe("hidden");
    key("Enter");
    expect(host.state.open).toBe(true);
    key("Escape");
    expect(host.state.open).toBe(false);
    expect(host.toggle.focus).toHaveBeenCalledOnce();
    unmount();
    expect(body.style.overflow).toBe("auto");
    key("Escape");
    expect(host.toggle.focus).toHaveBeenCalledOnce();
  });

  it("stays open within the drawer and lets focus leave without stealing it", () => {
    const { focus, item, unmount } = mount();
    focus(host.toggle);
    focus(item);
    expect(host.state.open).toBe(true);
    focus(new EventTarget());
    expect(host.state.open).toBe(false);
    expect(host.toggle.focus).not.toHaveBeenCalled();
    unmount();
  });

  it("releases the scroll lock when lg hides the mobile controls", () => {
    const { desktop, matchMedia, body, key, unmount } = mount();
    expect(matchMedia).toHaveBeenCalledWith("(min-width: 64rem)");
    desktop.matches = true;
    desktop.dispatchEvent(new Event("change"));
    expect(host.state.open).toBe(false);
    key("Escape");
    expect(host.toggle.focus).not.toHaveBeenCalled();
    unmount();
    expect(body.style.overflow).toBe("auto");
  });

  it("resets on pathname changes and does nothing in the closed state", () => {
    const first = mount();
    host.pathname = "/methods";
    Header();
    expect(host.state).toEqual({ open: false, path: "/methods" });
    first.unmount();
    expect(first.body.style.overflow).toBe("auto");
    const closed = mount(false);
    closed.key("Escape");
    expect(host.toggle.focus).not.toHaveBeenCalled();
    expect(closed.matchMedia).not.toHaveBeenCalled();
    expect(closed.body.style.overflow).toBe("auto");
    closed.unmount();
  });
});
