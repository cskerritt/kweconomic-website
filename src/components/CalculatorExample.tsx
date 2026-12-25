import { Link } from "react-router-dom";

// Each example isolates one assumption that can be compared on the linked tool.
type Example = [slug: string, title: string, body: string];
const illustrations: Record<string, Example> = {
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

// Give the three services in the December comparison their examples on
// the separate process routes so the measured pillar pages stay unchanged.
const serviceExamples: Record<string, Example[]> = {
  "/services/personal-injury-economic-damages/process": [
    ["economic-damages", "Economic damages calculator",
      "What if the worker returns at the same pay but receives fewer benefits? Hold pay constant and change the benefit rate after the injury."],
  ],
  "/services/lost-earnings-and-earning-capacity/process": [
    ["worklife-expectancy", "Worklife expectancy calculator",
      "Change the chance of labor force participation in the later years. Compare the expected years of work and the resulting earnings gap."],
  ],
  "/services/employment-and-wage-loss-damages/process": [
    ["employment-damages", "Employment damages calculator",
      "Keep the past wage gap fixed. Compare immediate reinstatement with another year at a lower salary."],
    ["retirement-benefits", "Pension and retirement loss calculator",
      "For a separate pension loss, compare two starting dates while keeping the annual benefit and number of payments fixed."],
  ],
  "/services/wrongful-death-economic-loss": [
    ["wrongful-death-support", "Wrongful death support calculator",
      "How much income would have remained for the household? Compare two personal spending shares using the same after-tax income."],
  ],
  "/services/life-care-plan-cost-projection": [
    ["life-care-plan", "Life care plan cost calculator",
      "Compare equipment replacement every four years with replacement every five years. Review which purchases fall within the plan period."],
    ["discount-rate-sensitivity", "Discount rate sensitivity calculator",
      "For a recurring annual expense, compare present values at different discount rates while holding price growth fixed."],
  ],
  "/services/household-services-valuation": [
    ["household-services", "Household services calculator",
      "If a person resumes two hours of household work each week, how much replacement help would still be needed?"],
  ],
  "/services/business-valuation": [
    ["self-employed-income", "Self-employed income loss calculator",
      "Separate income attributable to the owner’s work from the return on capital. Compare the owner’s labor income before and after an interruption."],
  ],
  "/services/lost-profits-and-commercial-damages": [
    ["lost-profits", "Commercial lost profits calculator",
      "Hold the sales shortfall constant and change the expenses avoided during an interruption. Compare the resulting profit losses."],
  ],
};

export default function CalculatorExample({ path }: { path: string }) {
  const item = illustrations[path];
  const examples = item ? [item] : serviceExamples[path];
  if (!examples) return null;
  return (
    <section className="mb-8 rounded-xl bg-neutral-50 border-l-4 border-amber p-5">
      <h2 className="font-serif text-2xl text-navy mb-2">Test one assumption</h2>
      {examples.map(([slug, title, body]) => (
        <div key={slug} className="mt-5 first-of-type:mt-0">
          <p className="mb-3 text-neutral-700">{body}</p>
          <Link className="kw-link" to={"/calculators/" + slug}>{title}</Link>
        </div>
      ))}
    </section>
  );
}
