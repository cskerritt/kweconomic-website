import { useState, useSyncExternalStore } from "react";
import { ArrowDown, RotateCcw } from "lucide-react";
import type { Calculator } from "@/data/calculators";
import { calculateScenario, scenarioFields } from "@/lib/economic-scenarios";
import type { ScenarioResult } from "@/lib/economic-scenarios";

const dollars = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const money = (n: number) => dollars.format(Math.abs(n) < 0.005 ? 0 : n);
const pct = (n: number) => n.toLocaleString("en-US", { maximumFractionDigits: 2 }) + "%";
const subscribe = () => () => {};
const client = () => true;
const server = () => false;
type Estimate = Extract<ScenarioResult, { ok: true }>;

function RateGrid({ estimate }: { estimate: Estimate }) {
  const grid = estimate.sensitivity;
  return (
    <section className="mt-8" aria-labelledby="rates-title">
      <h2 id="rates-title" className="font-serif text-2xl text-navy mb-2">How much do rates change the result?</h2>
      <p className="text-neutral-700 mb-4">The center cell uses your rates. Each step changes one rate by one percentage point. The time period, first-year amount and any past difference stay fixed.</p>
      {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- keyboard users need to scroll the labeled table region */}
      <div className="overflow-x-auto rounded-xl border border-neutral-200" role="region" tabIndex={0} aria-label="Sensitivity table">
        <table className="relative w-full min-w-[36rem] text-right tabular-nums">
          <caption className="sr-only">Total at each annual growth rate by row and discount rate by column</caption>
          <thead className="bg-navy text-white">
            <tr>
              <th scope="col" className="px-3 py-3 text-left">Annual growth</th>
              {grid.slice(0, 3).map((x) => <th key={x.discount} scope="col" className="px-3 py-3">{pct(x.discount)} discount</th>)}
            </tr>
          </thead>
          <tbody>
            {[0, 3, 6].map((start) => (
              <tr key={start} className="border-b border-neutral-200 last:border-0">
                <th scope="row" className="bg-neutral-50 text-navy px-3 py-3 text-left">{pct(grid[start].growth)}</th>
                {grid.slice(start, start + 3).map((cell, col) => (
                  <td key={col} className={start + col === 4 ? "px-3 py-3 bg-navy-light text-white font-semibold" : "px-3 py-3 text-neutral-700"}>
                    {start + col === 4 && <span className="sr-only">Selected rates, </span>}
                    {money(cell.total)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

/** Compare the projected and discounted flows on a shared, zero-based scale.
 * The exact values remain available in the annual schedule. */
function Projection({ estimate }: { estimate: Estimate }) {
  const rows = estimate.schedule;
  const size = Math.max(...rows.flatMap((row) => [Math.abs(row.amount), Math.abs(row.pv)]));
  if (!size || rows.length < 2) return null;
  const origin = rows[0].amount < 0 ? 6 : 100;
  const points = (key: "amount" | "pv") => rows.map((row, i) =>
    (6 + 308 * i / (rows.length - 1)) + "," + (origin - 94 * row[key] / size),
  ).join(" ");
  return (
    <figure className="mt-5 pt-4 border-t border-white/25">
      <figcaption className="text-sm font-semibold">Annual amounts over time</figcaption>
      <svg aria-hidden="true" viewBox="0 0 320 106" className="w-full mt-3">
        {[6, 53, 100].map((y) => <path key={y} d={"M6 " + y + "h308"} stroke="currentColor" strokeOpacity={y === origin ? 0.55 : 0.18} />)}
        <polyline fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="5 4" points={points("amount")} />
        <polyline fill="none" className="text-amber-light" stroke="currentColor" strokeWidth="3" points={points("pv")} />
      </svg>
      <div className="flex justify-between text-sm text-neutral-300"><span>Year 1</span><span>Year {rows.length}</span></div>
      <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-sm">
        <span className="inline-flex gap-2 items-center"><span className="w-5 border-t-2 border-dashed" />Projected</span>
        <span className="inline-flex gap-2 items-center"><span className="w-5 border-t-2 border-amber-light" />Present value</span>
      </div>
      <p className="sr-only">Projected amounts start at {money(rows[0].amount)} and end at {money(rows[rows.length - 1].amount)}. Their discounted values start at {money(rows[0].pv)} and end at {money(rows[rows.length - 1].pv)}.</p>
    </figure>
  );
}

function Results({ result, tool }: { result: ScenarioResult; tool: Calculator }) {
  const hasPast = tool.id === "injury" || tool.id === "employment";
  return (
    <div className="min-w-0 rounded-2xl bg-navy p-5 md:p-6 text-white self-start">
      <p className="kw-eyebrow text-amber-light">Calculated result</p>
      <div role="status" aria-atomic="true">
        {result.ok ? (
          <>
            <p className="text-neutral-200">{tool.metric}</p>
            <p className="font-serif text-3xl md:text-4xl leading-tight tabular-nums break-all mt-2 mb-4">{money(result.total)}</p>
            {result.total < 0 && <p className="text-sm mb-3">The offsets exceed the projected loss. The calculation retains the negative difference.</p>}
          </>
        ) : <p>Complete the highlighted fields to calculate the result.</p>}
      </div>
      {result.ok && (
        <>
          <dl className="border-t border-white/25 py-3 space-y-2">
            {result.steps.map((step) => (
              <div key={step.label} className="flex justify-between flex-wrap gap-x-3 text-neutral-200">
                <dt>{step.label}</dt><dd className="tabular-nums break-all">{money(step.value)}</dd>
              </div>
            ))}
          </dl>
          <dl className="border-t border-white/25 pt-3 space-y-2">
            {hasPast && <div className="flex flex-wrap justify-between gap-x-2"><dt>Past difference</dt><dd className="tabular-nums font-semibold break-all">{money(result.past)}</dd></div>}
            <div className="flex flex-wrap justify-between gap-x-2"><dt>Future present value</dt><dd className="tabular-nums font-semibold break-all">{money(result.future)}</dd></div>
          </dl>
          <Projection estimate={result} />
          {result.schedule.length > 0 ? (
            <div className="mt-5">
              <p className="text-sm text-neutral-200">At the same growth rate, a one-percentage-point increase in the discount rate changes the total by <strong className="text-white break-all">{money(result.sensitivity[5].total - result.total)}</strong>.</p>
              <a href="#rates-title" className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-lg border border-amber-light px-3 text-white hover:bg-navy-light">Compare nine scenarios <ArrowDown size={16} aria-hidden="true" /></a>
            </div>
          ) : <p className="mt-4 text-neutral-200">No future period selected. Only the past difference is included.</p>}
        </>
      )}
    </div>
  );
}

function Schedule({ estimate }: { estimate: Estimate }) {
  return (
    <details className="kw-disclosure rounded-xl border border-neutral-200 bg-white">
      <summary className="kw-ring-inset rounded-[11px] px-4 py-4 font-semibold text-navy">Year-by-year calculation ({estimate.schedule.length} {estimate.schedule.length === 1 ? "year" : "years"})</summary>
      <p className="px-4 text-sm text-neutral-600 mb-3">The calculation uses unrounded amounts. Displayed dollars round to cents, so adding the rows may differ slightly from the total.</p>
      {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- keyboard users need to scroll the labeled table region */}
      <div className="max-h-96 overflow-auto mb-3" tabIndex={0} role="region" aria-label="Annual amounts and present values">
        <table className="relative w-full min-w-[34rem] text-right tabular-nums">
          <caption className="sr-only">Projected annual amounts, midyear factors and discounted amounts</caption>
          <thead className="sticky top-0 bg-neutral-100 text-navy"><tr>
            {["Year", "Annual amount", "Discount factor", "Present value"].map((x) => <th key={x} scope="col" className="p-3">{x}</th>)}
          </tr></thead>
          <tbody>
            {estimate.schedule.map((r) => (
              <tr key={r.year} className="border-b border-neutral-200">
                <th scope="row" className="p-3">{r.year}</th>
                <td className="p-3">{money(r.amount)}</td><td className="p-3">{r.factor.toPrecision(7)}</td><td className="p-3">{money(r.pv)}</td>
              </tr>
            ))}
          </tbody>
          <tfoot><tr><th scope="row" colSpan={3} className="p-3">Future present value</th><td className="p-3 font-semibold">{money(estimate.future)}</td></tr></tfoot>
        </table>
      </div>
    </details>
  );
}

export default function ScenarioWorkbench({ tool }: { tool: Calculator }) {
  const [years, growth, discount] = tool.periods;
  const entries: Record<string, [string, number]> = {
    ...tool.inputs,
    years: ["Future years", years],
    growth: ["Annual growth", growth],
    discount: ["Annual discount rate", discount],
  };
  const defaults = Object.fromEntries(Object.entries(entries).map(([key, pair]) => [key, String(pair[1])]));
  const [raw, setRaw] = useState<Record<string, string>>(defaults);
  const hydrated = useSyncExternalStore(subscribe, client, server);
  const result = calculateScenario(tool.id, raw);
  const fields = scenarioFields(tool.id);
  const customized = fields.some((f) => raw[f.key] !== defaults[f.key]);
  const past = fields.filter((f) => f.key.startsWith("past"));
  const first = fields.slice(past.length, -3);
  const groups: [string, typeof fields][] = [
    ["Past period totals", past],
    [tool.id === "injury" ? "First future year and benefit rates" : "First future year", first],
    ["Projection assumptions", fields.slice(-3)],
  ];
  return (
    <div id="calculator">
      <div className="flex flex-wrap justify-between items-center gap-3 mb-4">
        <p className="font-semibold text-navy">{customized ? "Your scenario" : "Fictional example"}</p>
        <button type="button" className="kw-press inline-flex items-center gap-2 min-h-11 px-4 rounded-lg border border-neutral-300 text-navy hover:bg-neutral-50" disabled={!hydrated} onClick={() => setRaw(defaults)}>
          <RotateCcw size={16} aria-hidden="true" /> Reset example
        </button>
      </div>
      <p className="text-sm text-neutral-600 mb-4">Change any value to recalculate. Enter amounts in U.S. dollars without commas and rates as percentages. Use 0 for none. The calculator keeps entries in this page and sends no values to KW.</p>
      <noscript>Enable JavaScript to edit the fictional example. Its calculations and assumptions are shown below.</noscript>
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        <div className="min-w-0 rounded-2xl border border-neutral-200 bg-neutral-50 p-4 md:p-6 space-y-6">
          {groups.map(([heading, group]) => group.length > 0 && (
            <fieldset key={heading} disabled={!hydrated} className="min-w-0">
              <legend className="text-navy font-semibold mb-3">{heading}</legend>
              <div className={heading === "Projection assumptions" ? "grid gap-3 sm:grid-cols-3" : "grid gap-3 sm:grid-cols-2"}>
                {group.map((f) => {
                  const id = "amount-" + f.key;
                  const message = result.ok ? undefined : result.errors[f.key];
                  const suffix = f.unit === "percent" ? " (%)" : f.unit === "money" ? " ($)" : "";
                  return (
                    <div key={id} className="min-w-0 flex flex-col">
                      <label htmlFor={id} className="block text-sm font-medium text-neutral-700 mb-1 grow">{entries[f.key][0]}{suffix}</label>
                      <input id={id} type="text" inputMode={f.unit === "years" ? "numeric" : f.min < 0 ? "text" : "decimal"}
                        className="kw-field" autoComplete="off" spellCheck={false}
                        value={raw[f.key]} aria-invalid={!!message} aria-describedby={message ? id + "-error" : undefined}
                        onChange={(e) => setRaw({ ...raw, [f.key]: e.target.value })} />
                      {message && <p id={id + "-error"} className="mt-1 text-sm text-red-800">{message}</p>}
                    </div>
                  );
                })}
              </div>
            </fieldset>
          ))}
        </div>
        <Results result={result} tool={tool} />
      </div>
      {result.ok && result.schedule.length > 0 && <><RateGrid estimate={result} /><div className="mt-5"><Schedule estimate={result} /></div></>}
    </div>
  );
}
