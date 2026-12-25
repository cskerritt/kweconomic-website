import { useState } from "react";
import { Printer, Split } from "lucide-react";
import { differenceAtCents, evaluateTool, fieldsFor, type Tool, type Result } from "@/lib/toolkit";
import type { DisplayUnit } from "@/lib/advanced-tool";
import { ORG_NAME } from "@/lib/brand";

type Values = Record<string, string>;
type Props = {
  tool: Tool;
  raw: Values;
  pinned: Values | null;
  setPinned: (data: Values | null) => void;
  result: Result;
  enabled: boolean;
  format: (v: number, unit?: DisplayUnit) => string;
};

const action = "kw-press inline-flex items-center justify-center gap-2 min-h-11 rounded-lg border border-neutral-300 bg-white px-4 py-2 text-sm font-semibold text-navy hover:bg-neutral-50 disabled:opacity-60";

export default function ScenarioComparison({ tool, raw, pinned, setPinned, result, enabled, format }: Props) {
  const [all, showAll] = useState(false);
  const fields = fieldsFor(tool);
  const current = pinned ?? { ...raw, discount: "0" };
  const other = result.ok ? evaluateTool(tool, current) : null;
  const changed = fields.filter((f) => Number(current[f.key]) !== Number(raw[f.key]));
  const first = pinned ? "A · Baseline" : "No discount";
  const second = pinned ? "B · Current" : "Present value";
  const bar = (value: number, low: number, high: number, color: string) => {
    const scale = (v: number) => (v - low) / (high - low || 1) * 300 + 6;
    return (
      <svg aria-hidden="true" viewBox="0 0 312 22" className="w-full">
        <rect x="6" y="3" width="300" height="16" rx="3" fill="currentColor" className="text-neutral-100" />
        <rect x={Math.min(scale(0), scale(value))} y="3" width={Math.abs(scale(value) - scale(0))} height="16" rx="3" fill="currentColor" className={color} />
        <line x1={scale(0)} x2={scale(0)} y1="1" y2="21" stroke="currentColor" strokeWidth="1" />
      </svg>
    );
  };
  const values = other?.ok && result.ok ? [other.total, result.total] : [];
  const low = Math.min(0, ...values), high = Math.max(0, ...values);
  return (
    <section className="my-8 rounded-2xl border border-neutral-200 p-4 sm:p-6 text-navy" aria-labelledby="compare-scenarios">
      <div id={values.length ? "economic-exhibit" : undefined}>
        <p className="kw-eyebrow text-amber-dark">{ORG_NAME} · Illustrative exhibit</p>
        <h2 id="compare-scenarios" className="font-serif text-2xl mb-2">{pinned ? "What changed between the two scenarios?" : "How much does discounting change the total?"}</h2>
        <p className="text-neutral-700">{tool.title} · {tool.metric}</p>
        {values.length === 2 ? (
          <>
            <p className="mt-3 text-sm text-neutral-700">
              {pinned ? "A holds the assumptions you selected. B updates as you edit the calculation. The difference is B minus A." :
                "Both amounts use the same growth and timing. The first uses a zero discount rate. The second applies your selected rate. Any past losses stay fixed."}
            </p>
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-5 print:grid-cols-2">
              {[first, second].map((label, i) => (
                <div key={label} className="min-w-0">
                  <p className="text-sm font-semibold">{label}</p>
                  <p className="font-serif text-2xl tabular-nums break-all">{format(values[i])}</p>
                  {bar(values[i], low, high, i ? "text-navy" : "text-amber-dark")}
                </div>
              ))}
            </div>
            <p className="my-4 font-semibold tabular-nums [overflow-wrap:anywhere]">{pinned ? "Change from baseline" : "Effect of discounting"} · {format(differenceAtCents(values[1], values[0]))}</p>
            {tool.slug === "worklife-expectancy" && pinned && other?.ok && result.ok && (
              <p className="text-sm mb-3">Active years without and after the event · A {format(other.steps[0].value, "number")} and {format(other.steps[1].value, "number")} · B {format(result.steps[0].value, "number")} and {format(result.steps[1].value, "number")}</p>
            )}
            {pinned && !changed.length && <p className="mb-4 text-neutral-700 print:hidden">Baseline held. Change an input above to see the difference.</p>}
            <div className="rounded-xl border border-neutral-200">
              <table id="exhibit-inputs" className="w-full table-fixed text-right text-xs sm:text-sm print:text-sm [overflow-wrap:anywhere]">
                <caption className="sr-only">Assumptions used to calculate each scenario</caption>
                <thead className="bg-neutral-50">
                  <tr>
                    <th scope="col" className="w-[38%] px-1 py-2 text-left font-semibold sm:px-3 print:w-[44%] print:py-1">Assumption</th>
                    <th scope="col" className="px-1 py-2 font-semibold sm:px-3 print:py-1">{first}</th>
                    <th scope="col" className="px-1 py-2 font-semibold sm:px-3 print:py-1">{second}</th>
                  </tr>
                </thead>
                <tbody>
                  {fields.map((f) => {
                    const visible = all || changed.includes(f) || (!changed.length && f.key === "discount");
                    return (
                      <tr key={f.key} className={(visible ? "" : "hidden print:table-row ") + "border-t border-neutral-200 break-inside-avoid"}>
                        <th scope="row" className="px-1 py-2 text-left font-normal sm:px-3 print:py-[0.18rem]">
                          <span className="block text-xs text-neutral-600">{f.group}</span>{f.label}
                        </th>
                        {[current, raw].map((v,i) => <td key={i} className="px-1 py-2 tabular-nums sm:px-3 print:py-[0.18rem]">{format(Number(v[f.key]), f.unit)}</td>)}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <div className="hidden print:block mt-5">
              <h3 className="font-semibold">Calculation method</h3>
              <p>{tool.formula}</p>
              {"id" in tool && <p>Year-one amounts grow from year two and are discounted from each year’s midpoint. Past differences remain undiscounted.</p>}
              <p>{tool.caution}</p>
              <p>Illustration for discussion only. No individual findings or expert opinion. Changes use the two displayed totals.</p>
            </div>
          </>
        ) : <p className="mt-3 text-neutral-700">Resolve the input warning above to compare scenarios.</p>}
      </div>
      <div className="flex flex-wrap gap-3 mt-5 print:hidden">
        <button type="button" className={action} disabled={!enabled || !result.ok} onClick={() => setPinned({ ...raw })}>
          <Split size={16} aria-hidden="true" /> {pinned ? "Replace baseline" : "Hold as baseline"}
        </button>
        {pinned && <button type="button" className={action} onClick={() => setPinned(null)}>Clear baseline</button>}
        {values.length > 0 && <>
          <button type="button" className={action} disabled={!enabled} aria-expanded={all} aria-controls="exhibit-inputs" onClick={() => showAll(!all)}>{all ? "Show differences" : "Show all assumptions"}</button>
          <button type="button" className={action} disabled={!enabled} onClick={() => window.print()}><Printer size={16} aria-hidden="true" />Print exhibit</button>
        </>}
      </div>
      <p className="mt-3 text-sm text-neutral-600 print:hidden">Hold a baseline, then change an input to compare two versions. Resetting or leaving this calculator clears your baseline. Printed exhibits include all assumptions.</p>
    </section>
  );
}
