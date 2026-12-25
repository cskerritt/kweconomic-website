import type { Calculator } from "@/data/calculators";
import type { AdvancedTool, DisplayUnit } from "./advanced-tool";
import { calculateScenario, scenarioFields } from "./economic-scenarios";

export type Tool = Calculator | AdvancedTool;
export type ToolField = AdvancedTool["fields"][number];
export type Estimate = {
  ok: true;
  total: number;
  past: number;
  future: number;
  steps: { label: string; value: number; unit?: DisplayUnit }[];
  schedule: { year: number; amount: number; pv: number; factor?: number; weight?: number }[];
  weightLabel?: string;
  sensitivity: { growth: number; discount: number; total: number }[];
};
export type Result = Estimate | { ok: false; errors: Record<string, string>; message?: string };

export function fieldsFor(tool: Tool): ToolField[] {
  if ("fields" in tool) return tool.fields;
  const [years, growth, discount] = tool.periods;
  const entries: Record<string, [string, number]> = {
    ...tool.inputs, years: ["Future years", years], growth: ["Annual growth", growth], discount: ["Annual discount rate", discount],
  };
  return scenarioFields(tool.id).map((f) => ({
    ...f, label: entries[f.key][0], initial: entries[f.key][1],
    group: f.key.startsWith("past") ? "Past period totals" :
      ["years", "growth", "discount"].includes(f.key) ? "Projection assumptions" :
      tool.id === "injury" ? "First future year and benefit rates" : "First future year",
  }));
}

export function evaluateTool(tool: Tool, raw: Record<string, string>): Result {
  if ("id" in tool) return calculateScenario(tool.id, raw);
  const errors: Record<string, string> = {};
  const values: Record<string, number> = {};
  for (const f of tool.fields) {
    const s = raw[f.key]?.trim();
    const n = Number(s);
    if (!s) errors[f.key] = "Enter a value.";
    else if (!/^-?(?:\d+(?:\.\d{0,2})?|\.\d{1,2})$/.test(s)) errors[f.key] = "Enter a number with at most two decimal places.";
    else if (f.unit === "years" && !Number.isInteger(n)) errors[f.key] = "Enter whole years.";
    else if (n < f.min || n > f.max) errors[f.key] = "Enter a value from " + f.min.toLocaleString("en-US") + " to " + f.max.toLocaleString("en-US") + ".";
    else values[f.key] = n;
  }
  if (Object.keys(errors).length) return { ok: false, errors };
  const r = tool.calculate(values);
  if (r.error) return { ok: false, errors, message: r.error };
  const offsets = [-1, 0, 1];
  const sensitivity = offsets.flatMap((g) => offsets.map((d) => {
    const growth = (Math.round(values.growth * 100) + g * 100) / 100;
    const discount = (Math.round(values.discount * 100) + d * 100) / 100;
    return { growth, discount, total: g || d ? tool.calculate({ ...values, growth, discount }).total : r.total };
  }));
  return {
    ok: true, total: r.total, past: 0, future: r.total, sensitivity, weightLabel: r.weightLabel,
    steps: r.steps.map(([label, value, unit]) => ({ label, value, unit })),
    schedule: r.rows.map((row) => tool.slug === "life-care-plan" || r.weightLabel ? row :
      { ...row, factor: (1 + values.discount / 100) ** (0.5 - row.year) }),
  };
}

// Match Intl currency rounding on each displayed amount before comparing columns.
const displayPrecision = new Intl.NumberFormat("en-US", {
  useGrouping: false, minimumFractionDigits: 2, maximumFractionDigits: 2,
});
export function differenceAtCents(current: number, original: number) {
  return Number(displayPrecision.format(current)) - Number(displayPrecision.format(original));
}
