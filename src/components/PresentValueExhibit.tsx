import { useRef, useState, useSyncExternalStore } from "react";
import { Printer } from "lucide-react";
import { Link } from "react-router-dom";
import { rates, payment, paymentExamples, type Rate } from "./present-value-example";

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const subscribe = () => () => {};
const client = () => true;
const server = () => false;

export default function PresentValueExhibit() {
  const [rate, setRate] = useState<Rate>(4);
  const ready = useSyncExternalStore(subscribe, client, server);
  const sheet = useRef<HTMLDivElement>(null);
  const rows = paymentExamples(rate);

  // Reuse the calculator stylesheet's isolated print mode only on request.
  // File > Print continues to print the entire article.
  function printSheet() {
    const node = sheet.current;
    if (!node) return;
    node.id = "economic-exhibit";
    window.addEventListener("afterprint", () => node.removeAttribute("id"), { once: true });
    window.print();
  }

  return (
    <section id="present-value-exhibit" aria-labelledby="pv-heading" className="mb-8 rounded-2xl border border-neutral-200 p-4 sm:p-6 print:break-inside-avoid">
      <div ref={sheet}>
        <p className="kw-label text-amber-dark mb-2">Fictional exhibit · One payment</p>
        <h2 id="pv-heading" className="font-serif text-2xl text-navy">What is a future $100,000 payment worth today?</h2>
        <p className="mt-2 text-neutral-700">Compare three possible due dates for the same payment. The longer the money earns interest, the less you need to set aside today.</p>

        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 print:hidden">
          <span id="pv-choice" className="font-semibold text-navy">Annual discount rate</span>
          <div role="group" aria-labelledby="pv-choice" className="flex gap-2">
            {rates.map((r) => (
              <button type="button" key={r} disabled={!ready} aria-pressed={rate === r} aria-controls="pv-comparison"
                className="kw-press min-h-11 min-w-14 rounded-lg border border-neutral-300 px-3 font-semibold text-navy hover:border-navy aria-pressed:bg-navy aria-pressed:text-white aria-pressed:border-navy"
                onClick={() => setRate(r)}>{r}%</button>
            ))}
          </div>
        </div>

        <figure id="pv-comparison" className="mt-5">
          <figcaption className="text-sm text-neutral-700" aria-live="polite" aria-atomic="true">
            At <strong>{rate}%</strong> a year, a payment due in 10 years has a present value of{" "}
            <strong className="text-navy tabular-nums">{currency.format(rows[1].today)}</strong>.
          </figcaption>
          <ul className="mt-3 divide-y divide-neutral-200 border-y border-neutral-200">
            {rows.map(({ years, today, interest }) => (
              <li key={years} className="grid gap-x-4 gap-y-1 py-3 sm:grid-cols-[7rem_minmax(0,1fr)] sm:items-center print:break-inside-avoid">
                <span className="font-semibold text-navy">In {years} years</span>
                <div className="min-w-0">
                  <div className="flex justify-between gap-2 text-sm text-neutral-700">
                    <div>Value today<strong className="block text-base text-navy tabular-nums">{currency.format(today)}</strong></div>
                    <div className="text-right">Interest to earn<strong className="block text-base text-amber-dark tabular-nums">{currency.format(interest)}</strong></div>
                  </div>
                  <div aria-hidden="true" className="mt-1.5 flex h-3 overflow-hidden rounded-sm bg-amber-light print:[print-color-adjust:exact]">
                    <span className="h-full bg-navy border-r-2 border-white motion-safe:transition-[width] motion-safe:duration-300 print:transition-none"
                      style={{ width: (100 * today / payment) + "%" }} />
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </figure>

        <div className="mt-4 rounded-lg bg-neutral-50 p-3 text-sm text-neutral-700">
          <p className="font-semibold text-navy">Reproduce the 10-year result</p>
          <p className="mt-1 tabular-nums">
            $100,000 ÷ (1 + {(rate / 100).toFixed(2)})<sup>10</sup> = {currency.format(rows[1].today)}
          </p>
          <p className="mt-2">Divide the payment by one plus the annual rate raised to the number of years until payment. Round only the final result to cents.</p>
        </div>
        <p className="mt-3 text-sm text-neutral-600">This example assumes annual compounding, a fixed future amount and no taxes or fees. The rates are hypothetical. For a case, verify the payment dates and the basis for the rate.</p>
        <p className="hidden print:block mt-3 text-sm">KW Economics · kweconomics.com/methods/present-value-and-discounting</p>
      </div>
      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3 items-center print:hidden">
        <button type="button" disabled={!ready} onClick={printSheet}
          className="kw-press inline-flex items-center gap-2 min-h-11 px-4 border border-neutral-300 rounded-lg font-semibold text-navy hover:bg-neutral-50">
          <Printer size={16} aria-hidden="true" />Print exhibit
        </button>
        <p className="flex-1 basis-60 text-sm text-neutral-700">For recurring costs with growth, use the{" "}
          <Link className="kw-link" to="/calculators/discount-rate-sensitivity">discount rate sensitivity calculator</Link>.
        </p>
      </div>
    </section>
  );
}
