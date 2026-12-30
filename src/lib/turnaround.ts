// Single frontend source of truth for the requested-turnaround field.
// Label-only model: two options, no day numbers anywhere. Standard is listed
// first so the form's radio group defaults to it.
export type TurnaroundOption = "rush" | "standard";

export const TURNAROUND_OPTIONS: { value: TurnaroundOption; label: string }[] = [
  { value: "standard", label: "Standard" },
  { value: "rush", label: "Rush" },
];

export const DEFAULT_TURNAROUND: TurnaroundOption = "standard";

const LABELS: Record<TurnaroundOption, string> = {
  rush: "Rush",
  standard: "Standard",
};

/** Display label for a turnaround option. No day numbers. */
export function turnaroundLabel(opt: TurnaroundOption): string {
  return LABELS[opt];
}

/** The schedule for finished work, stated once wherever a page describes its
 * phases. Standard matters carry the 60 days; no page promises a shorter
 * period or a time for a single phase. */
export const STANDARD_TURNAROUND = "Reports are typically completed within 60 days of receiving the records.";
export const COMPLEX_TURNAROUND = "The schedule for this work is set at the start of the engagement.";

/** The pillars whose schedule is set matter by matter. */
export const COMPLEX_PILLARS: ReadonlySet<string> = new Set([
  "fraud-and-asset-tracing",
  "intellectual-property-damages",
  "transfer-pricing-expert-witness",
]);

export function serviceTurnaround(serviceSlug: string): string {
  return COMPLEX_PILLARS.has(serviceSlug) ? COMPLEX_TURNAROUND : STANDARD_TURNAROUND;
}
