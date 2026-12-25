import { hasPrivacySignal, isAnalyticsExcludedPath, isAnalyticsOptedOut, onAnalyticsOptOut } from "./analytics";
import scope from "../../lib/public-metrics.json";

// No query string, form values, calculator state, visitor identifier or storage.
// Only an allowlisted source label can accompany a public form request.
const forms = new Map([["/contact", "contact"], ["/schedule-consultation", "consultation"]]);
const lifetime = 30 * 60 * 1000;
let current: string | undefined;
let source: { name: string; until: number } | undefined;
let started = false;
let expiry: ReturnType<typeof setTimeout> | undefined;

function forget() {
  source = undefined;
  clearTimeout(expiry);
  expiry = undefined;
}
export function clearPublicMetrics() {
  forget();
  current = undefined;
  started = false;
}

function permitted(path: string) {
  return import.meta.env.PROD && typeof window !== "undefined" &&
    window.location.origin === scope.origin &&
    window.location.pathname.replace(/\/$/, "") === path &&
    !hasPrivacySignal() && !isAnalyticsOptedOut() && !isAnalyticsExcludedPath(path);
}

function label() {
  if (current === undefined || !permitted(current)) {
    clearPublicMetrics();
    return;
  }
  if (source && Date.now() >= source.until) forget();
  return source?.name ?? "site";
}

type Action = "service_view" | "fee_schedule_click" | "contact_click" | "consultation_click" |
  "email_click" | "phone_click" | "contact_start" | "consultation_start" |
  "calculator_start" | "calculator_complete";

async function count(action: Action) {
  const name = label();
  if (!name) return;
  try {
    await fetch("/api/public-metrics", {
      method: "POST", headers: { "X-KW-Action": action, "X-KW-Source": name },
      credentials: "omit", referrerPolicy: "no-referrer", mode: "same-origin",
      redirect: "error", keepalive: true,
    });
  } catch {
    // No retries or visible errors. Navigation and form submission come first.
  }
}

export function trackPublicRoute(pathname: string) {
  const path = pathname.replace(/\/$/, "");
  if (!permitted(path)) return clearPublicMetrics();
  if (current === path) return; // React StrictMode replay
  started = false;
  current = path;
  if (source && Date.now() >= source.until) forget();
  if (forms.has(path)) return;
  const calculator = (scope.tools as string[]).find((s) => path === "/calculators/" + s);
  const service = /^\/services(?:\/[a-z0-9-]+){0,6}$/.test(path);
  if (service && source && /^(direct|assisted)\./.test(source.name)) {
    // Preserve the original deadline. Never extend a calculator visit.
    source.name = source.name.replace(/^direct\./, "assisted.");
  } else {
    forget();
    if (calculator || service) {
      const name = calculator ? "direct." + calculator : path.endsWith("/cost") ? "fees" : "service";
      source = { name, until: Date.now() + lifetime };
      expiry = setTimeout(forget, lifetime);
    } else if (path !== "" && !/^\/(guides|insights|knowledge|methods|tools|locations|compare|calculators|credentials|team|about)(\/[a-z0-9-]+)*$/.test(path)) {
      clearPublicMetrics();
      return;
    }
  }
  if (service) void count("service_view");
}

export function recordCalculatorAction(action: "calculator_start" | "calculator_complete") {
  const name = label();
  if (name?.startsWith("direct.") && current === "/calculators/" + name.slice(7)) void count(action);
}

// Only bound on the two public pages. Neither handler accepts any field data.
export function startPublicForm() {
  const kind = current && forms.get(current);
  if (!kind || started || !label()) return;
  started = true;
  void count(kind === "consultation" ? "consultation_start" : "contact_start");
}

export function publicFormMetrics(kind: "contact" | "consultation") {
  const name = label();
  const captured = source;
  const headers: Record<string, string> = {};
  if (name && current && forms.get(current) === kind) headers["X-KW-Source"] = name;
  return { headers, complete() {
    if (captured && captured === source) forget();
  } };
}

function linkClick(event: MouseEvent) {
  if (!event.isTrusted || !(event.target instanceof Element) || !label()) return;
  const link = event.target.closest("a");
  if (!(link instanceof HTMLAnchorElement)) return;
  if (link.protocol === "tel:") return void count("phone_click");
  if (link.protocol === "mailto:") return void count("email_click");
  if (link.origin !== scope.origin) return;
  const kind = forms.get(link.pathname.replace(/\/$/, ""));
  if (!kind) return;
  if (link.dataset.kwFee === "request") {
    void count("fee_schedule_click");
    // A click is only intent. Mark the source of the subsequent public request
    // separately, and never replace a more specific calculator association.
    if (source?.name === "fees" && !event.ctrlKey && !event.metaKey && !event.shiftKey &&
        !event.altKey && event.button === 0 && (!link.target || link.target === "_self")) {
      source.name = "fee_link";
    }
  } else void count(kind === "consultation" ? "consultation_click" : "contact_click");
}

export function watchPublicMetrics() {
  const unsubscribe = onAnalyticsOptOut(clearPublicMetrics);
  document.addEventListener("click", linkClick, true);
  // A back/forward cache restore does not rerun the React mount effect.
  const restore = (event: PageTransitionEvent) => {
    if (event.persisted) trackPublicRoute(window.location.pathname);
  };
  window.addEventListener("pageshow", restore);
  window.addEventListener("pagehide", clearPublicMetrics);
  return () => {
    unsubscribe();
    document.removeEventListener("click", linkClick, true);
    window.removeEventListener("pageshow", restore);
    window.removeEventListener("pagehide", clearPublicMetrics);
    clearPublicMetrics();
  };
}
