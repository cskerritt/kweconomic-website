export type DisplayUnit = "money" | "percent" | "years" | "number" | "hours";

export interface AdvancedEstimate {
  total: number;
  steps: [string, number, DisplayUnit][];
  rows: { year: number; amount: number; pv: number; weight?: number }[];
  weightLabel?: string;
  error?: string;
}

export interface AdvancedTool {
  slug: string;
  name: string;
  title: string;
  question: string;
  description: string;
  answer: string;
  metric: string;
  example: string;
  formula: string;
  caution: string;
  reading: [string, string][];
  sources: [string, string][];
  fields: {
    key: string;
    label: string;
    unit: DisplayUnit;
    initial: number;
    min: number;
    max: number;
    group: string;
    help?: string;
  }[];
  calculate: (v: Record<string, number>) => AdvancedEstimate;
}
