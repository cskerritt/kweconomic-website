import { useRef, useSyncExternalStore } from "react";
import { Printer } from "lucide-react";

const subscribe = () => () => {};
const client = () => true;
const server = () => false;

const before = 8;
const retained = 3;
const gap = before - retained;
const periods = [
  { first: 1, last: 26, matched: 2 },
  { first: 27, last: 52, matched: 0 },
].map(({ first, last, matched }) => {
  const weeks = last - first + 1;
  const net = gap - matched;
  return { first, last, matched, weeks, net, hours: net * weeks };
});
const total = periods.reduce((sum, row) => sum + row.hours, 0);

export default function HouseholdWorksheet() {
  const sheet = useRef<HTMLDivElement>(null);
  const ready = useSyncExternalStore(subscribe, client, server);

  // Share the existing exhibit print isolation. Ordinary article printing stays intact.
  function printSheet() {
    const node = sheet.current;
    if (!node) return;
    node.id = "economic-exhibit";
    window.addEventListener("afterprint", () => node.removeAttribute("id"), { once: true });
    window.print();
  }

  return (
    <section id="household-worksheet" aria-labelledby="household-worksheet-title"
      className="mb-8 rounded-2xl border border-neutral-200 p-4 sm:p-6 print:break-inside-avoid">
      <div ref={sheet}>
        <p className="kw-label text-amber-dark mb-2">Attorney worksheet · Fictional example</p>
        <h2 id="household-worksheet-title" className="font-serif text-2xl text-navy">
          Which household hours are already in the care plan?
        </h2>
        <p className="mt-3 text-neutral-700">
          A person who spent {before} hours a week preparing meals can still manage {retained}.
          That leaves {gap} hours a week to replace. For the first 26 weeks, the care plan already
          prices 2 of those hours each week. Meal preparation coverage ends after week 26.
        </p>
        <figure className="mt-5">
          <figcaption className="text-sm font-semibold text-navy">
            Meal preparation hours to count separately
          </figcaption>
          <ol className="mt-2 divide-y divide-neutral-200 border-y border-neutral-200">
            {periods.map(({ first, last, matched, net, weeks, hours }) => (
              <li key={first} className="py-3 text-sm text-neutral-700 tabular-nums">
                <div className="flex flex-wrap justify-between gap-x-3 gap-y-1 text-navy font-semibold">
                  <span>Weeks {first} to {last}</span>
                  <span>{hours} hours</span>
                </div>
                <div className="my-2 flex gap-1 print:hidden" aria-hidden="true">
                  {Array.from({ length: gap }, (_, i) => (
                    <span key={i} className={"h-2 flex-1 rounded-sm " +
                      (i < net ? "bg-navy" : "border border-amber-dark bg-amber-light")} />
                  ))}
                </div>
                <p>{gap} lost − {matched} already priced = {net} hours per week</p>
                <p>{net} hours × {weeks} weeks = {hours} hours</p>
              </li>
            ))}
          </ol>
          <div className="mt-3 flex flex-wrap items-baseline gap-x-2 text-sm text-neutral-700 print:hidden">
            <span>Each block is one weekly hour.</span>
            <span><span aria-hidden="true" className="mr-1 inline-block size-2 rounded-sm bg-navy" />Count separately</span>
            <span><span aria-hidden="true" className="mr-1 inline-block size-2 rounded-sm border border-amber-dark bg-amber-light" />Already priced</span>
          </div>
        </figure>
        <p className="mt-3 border-l-4 border-amber pl-3 text-navy">
          <strong>{periods.map(p => p.hours).join(" + ")} = {total} hours</strong> on the separate household schedule over 52 weeks.
        </p>
        <p className="mt-3 text-sm text-neutral-700">
          Match the task and dates to the aide’s schedule. Time spent on personal care does
          not replace meal preparation. Flag uncertain overlap for review. The total measures
          hours only. A dollar estimate also requires a supported local replacement rate.
        </p>

        <table className="hidden print:table mt-5 w-full table-fixed border-collapse text-left text-sm text-navy">
          <caption className="text-left font-semibold mb-2">Use one row per task and period. Record time in hours per week.</caption>
          <thead>
            <tr>
              {["Task and dates", "Evidence source", "Before less retained", "Potential overlap", "Net hours", "Local rate and source"].map(label => (
                <th key={label} scope="col" className="border border-neutral-400 p-2 align-top">{label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[1, 2, 3].map(row => (
              <tr key={row} className="print:break-inside-avoid">
                {[1, 2, 3, 4, 5, 6].map(col => <td key={col} className="h-12 border border-neutral-400" />)}
              </tr>
            ))}
          </tbody>
        </table>
        <p className="hidden print:block mt-3 text-sm">KW Economics · kweconomics.com/guides/household-services-in-personal-injury</p>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-3 print:hidden">
        <button type="button" disabled={!ready} onClick={printSheet}
          className="kw-press inline-flex items-center gap-2 min-h-11 px-4 border border-neutral-300 rounded-lg font-semibold text-navy hover:bg-neutral-50">
          <Printer size={16} aria-hidden="true" />Print worksheet
        </button>
        <p className="text-sm text-neutral-700">Includes three blank rows for handwritten notes.</p>
      </div>
    </section>
  );
}
