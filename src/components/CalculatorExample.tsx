import { Link } from "react-router-dom";

// Each example isolates one assumption that can be compared on the linked tool.
const illustrations: Record<string, [string, string, string]> = {
  "/guides/household-services-in-personal-injury": [
    "household-services", "Household services calculator",
    "If two hours of weekly meal preparation resume, how much of the original loss remains? Hold the original hours as a baseline, then add two hours to the work still performed.",
  ],
  "/guides/how-worklife-expectancy-is-chosen": [
    "worklife-expectancy", "Worklife expectancy calculator",
    "Hold pay constant and vary late-career activity. Over five years, changing annual activity from 60% to 40% removes one expected year of labor force participation. Employment within the labor force is a separate input.",
  ],
  "/guides/fringe-benefits-in-a-lost-earnings-claim": [
    "retirement-benefits", "Pension and retirement loss calculator",
    "An annual pension reduction of $3,000 has a different present value if it begins in ten years instead of today. Set employer contributions to zero and compare the two start dates while keeping the number of payments fixed.",
  ],
  "/guides/economic-damages-for-a-self-employed-plaintiff": [
    "self-employed-income", "Self-employed income loss calculator",
    "If the business pays a substitute manager, include that expense once. Compare both operating statements and separate the owner’s work from the return on invested capital.",
  ],
  "/methods/household-services-methodology": [
    "household-services", "Household services calculator",
    "Compare an ongoing household task with a shorter period of unpaid family care. Set the care duration to three years, then to five. Keep weekly hours and replacement prices fixed to isolate the effect of the additional two years.",
  ],
  "/methods/worklife-expectancy": [
    "worklife-expectancy", "Worklife expectancy calculator",
    "Compare expected active years with expected employed years. A change in the chance of employment among active workers changes expected pay without changing the expected number of active years.",
  ],
  "/methods/present-value-and-discounting": [
    "life-care-plan", "Life care plan present value calculator",
    "A chair purchased today and replaced every four years is due again at the start of years five and nine in a ten-year plan. Compare the schedule with a five-year interval. The purchase at the start of year eleven falls outside the plan.",
  ],
  "/methods/fringe-benefits-valuation": [
    "retirement-benefits", "Pension and retirement loss calculator",
    "Compare the employer contribution in each job. Keep employee deferrals out of the employer share and set the pension amounts to zero to isolate the contribution difference.",
  ],
};

export default function CalculatorExample({ path }: { path: string }) {
  const item = illustrations[path];
  if (!item) return null;
  const [slug, title, body] = item;
  return (
    <section className="mb-8 rounded-xl bg-neutral-50 border-l-4 border-amber p-5">
      <h2 className="font-serif text-2xl text-navy mb-2">Test one assumption</h2>
      <p className="mb-3 text-neutral-700">{body}</p>
      <Link className="kw-link" to={"/calculators/" + slug}>{title}</Link>
    </section>
  );
}
