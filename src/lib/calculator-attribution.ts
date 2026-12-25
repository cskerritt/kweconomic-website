import slugs from "../../lib/calculator-slugs.json";
import { hasPrivacySignal, isAnalyticsExcludedPath, isAnalyticsOptedOut, onAnalyticsOptOut } from "./analytics";
import { SITE_URL } from "./brand";

// First-party totals only. Never read calculator state, query strings, referrers or
// form values. The association exists in this document only, independent of GA.
const lifetime = 30 * 60 * 1000;
const formPaths = new Set(["/contact", "/schedule-consultation"]);
let visit: { slug: string; expires: number } | undefined;
let timer: ReturnType<typeof setTimeout> | undefined;
let onTool = false;

function allowed(path: string): boolean {
  return import.meta.env.PROD && typeof window !== "undefined" &&
    window.location.origin === SITE_URL && !hasPrivacySignal() &&
    !isAnalyticsOptedOut() && !isAnalyticsExcludedPath(path);
}

export function clearCalculatorAttribution(): void {
  clearTimeout(timer);
  timer = undefined;
  visit = undefined;
  onTool = false;
}

// A page restored from the back/forward cache skips the normal route effect.
// Match the public counter lifecycle. A restored form has no prior source.
export function watchCalculatorAttribution() {
  const unsubscribe = onAnalyticsOptOut(clearCalculatorAttribution);
  const restore = (event: PageTransitionEvent) => {
    if (event.persisted) trackCalculatorRoute(window.location.pathname);
  };
  window.addEventListener("pagehide", clearCalculatorAttribution);
  window.addEventListener("pageshow", restore);
  return () => {
    unsubscribe();
    window.removeEventListener("pagehide", clearCalculatorAttribution);
    window.removeEventListener("pageshow", restore);
    clearCalculatorAttribution();
  };
}

async function countView(slug: string) {
  try {
    await fetch("/api/calculator-view", {
      method: "POST",
      headers: { "X-KW-Calculator": slug },
      credentials: "omit",
      referrerPolicy: "no-referrer",
      mode: "same-origin",
      redirect: "error",
      keepalive: true,
    });
  } catch {
    // Measurement is best-effort. No retries, persistence or user-facing errors.
  }
}

/** Called on initial load and pathname changes only, including Back and Forward. */
export function trackCalculatorRoute(pathname: string): void {
  const path = pathname.replace(/\/$/, "");
  if (!allowed(path)) return clearCalculatorAttribution();
  if (formPaths.has(path)) {
    onTool = false;
    if (visit && Date.now() >= visit.expires) clearCalculatorAttribution();
    return;
  }
  const slug = slugs.find((s) => path === "/calculators/" + s);
  if (!slug) return clearCalculatorAttribution();
  if (onTool && visit?.slug === slug) return; // Strict Mode effect replay
  clearCalculatorAttribution();
  onTool = true;
  visit = { slug, expires: Date.now() + lifetime };
  timer = setTimeout(clearCalculatorAttribution, lifetime);
  void countView(slug);
}

/** Only the two same-origin form requests use this header. No new fields in the
 * submission body. The server decides whether the request counts after screening. */
export function calculatorAttribution() {
  const headers: Record<string, string> = {};
  const path = typeof window === "undefined" ? "" : window.location.pathname.replace(/\/$/, "");
  if (!allowed(path) || (visit && Date.now() >= visit.expires)) clearCalculatorAttribution();
  const source = formPaths.has(path) ? visit : undefined;
  if (source) headers["X-KW-Calculator"] = source.slug;
  return {
    headers,
    complete() {
      // A late response from an earlier route must not clear a newer visit.
      if (source && visit === source) clearCalculatorAttribution();
    },
  };
}
