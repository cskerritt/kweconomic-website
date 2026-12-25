import type { AdvancedTool, DisplayUnit } from "@/lib/advanced-tool";

const field = (key: string, label: string, initial: number, group: string, unit: DisplayUnit = "money", min = 0,
  max = unit === "percent" ? 100 : unit === "years" ? 80 : 100_000_000, help?: string) =>
  ({ key, label, initial, group, unit, min, max, help });
const inputs = "Projection assumptions";
const discount = field("discount", "Annual discount rate", 4, inputs, "percent", -10, 25);

function annualAmounts(years: number, rate: number, at: (index: number) => number) {
  const rows = Array.from({ length: years }, (_, i) => {
    const amount = at(i);
    return { year: i + 1, amount, pv: amount / (1 + rate / 100) ** (i + 0.5) };
  });
  return { rows, total: rows.reduce((s, r) => s + r.pv, 0) };
}

const contributions = "Employer contributions while working";
const pension = "Annual pension after retirement";
const baseline = "Without the interruption";
const actual = "With the interruption";

export const incomeScenarios: AdvancedTool[] = [
  {
    slug: "retirement-benefits",
    name: "Pension and retirement benefits",
    title: "Pension and Retirement Loss Calculator",
    question: "What is the value of a smaller employer contribution or a pension that starts years from now?",
    description: "Compare employer retirement contributions and deferred pension payments. See the annual differences and the present value of each benefit stream.",
    answer: "Enter the employer contributions earned in the first year of work and the annual pension amounts expected at retirement. Use zero for a plan that does not apply. Combine the two only for distinct benefits.",
    metric: "Present value of retirement benefit differences",
    fields: [
      field("original", "Employer contribution without change", 4800, contributions),
      field("replacement", "Employer contribution after change", 2400, contributions),
      field("pension", "Original annual pension", 24000, pension),
      field("reduced", "Revised annual pension", 21000, pension),
      field("cola", "Annual pension adjustment", 0, pension, "percent", -10, 15),
      field("years", "Years until retirement", 10, inputs, "years", 0),
      field("payments", "Years of pension payments", 15, inputs, "years", 0),
      field("growth", "Contribution growth", 2, inputs, "percent", -10, 15),
      discount,
    ],
    example: "Two separate plans are affected. The employer contribution falls from $4,800 to $2,400. After ten years of contributions, the first annual pension differs by $3,000. Its midpoint payment is discounted for 10.5 years.",
    formula: "Subtract replacement contributions from original contributions and grow that gap each working year. After retirement, switch to the annual pension difference and apply only the pension adjustment. Discount each difference from midyear. A zero duration excludes that period. The rate grid varies contribution growth while holding the pension adjustment fixed.",
    caution: "Review vesting, matching limits, service credits, retirement dates, survivor elections and plan statements. Exclude employee deferrals already counted in wages. Do not include both a pension and the contributions funding that same pension. Payment years are fixed here. Survival and plan probabilities require separate analysis.",
    reading: [
      ["How an economist reviews employment and benefit losses", "/services/employment-and-wage-loss-damages/process"],
      ["Fringe benefits and retirement", "/guides/fringe-benefits-in-a-lost-earnings-claim"],
      ["Fringe benefit valuation", "/methods/fringe-benefits-valuation"],
      ["Employment damages", "/calculators/employment-damages"],
    ],
    sources: [
      ["U.S. Department of Labor, Types of Retirement Plans", "https://www.dol.gov/general/topic/retirement/typesofplans"],
      ["U.S. Department of Labor, Retirement Plans and ERISA", "https://www.dol.gov/agencies/ebsa/about-ebsa/our-activities/resource-center/faqs/retirement-plans-and-erisa"],
    ],
    calculate(v) {
      if (!v.years && !v.payments) return { error: "Enter at least one working year or one pension payment year.", rows: [], steps: [], total: 0 };
      const first = (Math.round(v.original * 100) - Math.round(v.replacement * 100)) / 100;
      const difference = (Math.round(v.pension * 100) - Math.round(v.reduced * 100)) / 100;
      const result = annualAmounts(v.years + v.payments, v.discount, (i) =>
        i < v.years ? first * (1 + v.growth / 100) ** i : difference * (1 + v.cola / 100) ** (i - v.years));
      return { ...result, steps: [
        ["Employer contributions, present value", result.rows.slice(0, v.years).reduce((s,r) => s + r.pv, 0), "money"],
        ["Pension payments, present value", result.rows.slice(v.years).reduce((s,r) => s + r.pv, 0), "money"],
      ] };
    },
  },
  {
    slug: "self-employed-income",
    name: "Self-employed income",
    title: "Self-Employed Income Loss Calculator",
    description: "Separate an owner's labor income from business receipts, operating costs and returns on capital. Compare an alternative income path year by year.",
    question: "How much of a change in business income reflects the owner’s work?",
    answer: "Compare two first-year operating statements for the same business. Remove the returns attributed to capital and other owners. Enter outside replacement earnings separately.",
    metric: "Present value of the owner’s labor income difference",
    fields: [
      field("sales", "Gross receipts", 300000, baseline),
      field("cost", "Operating costs", 160000, baseline),
      field("return", "Capital and other owners’ share", 20000, baseline),
      field("actualSales", "Revised receipts", 260000, actual),
      field("actualCost", "Revised operating costs", 175000, actual),
      field("actualReturn", "Capital and other owners’ share", 20000, actual),
      field("otherPay", "Outside replacement pay", 10000, actual),
      field("years", "Future years", 5, inputs, "years", 1),
      field("growth", "Income growth", 2, inputs, "percent", -10, 15),
      discount,
    ],
    example: "The original business earns $140,000 after costs. Removing $20,000 for capital leaves $120,000 for owner labor. The second path leaves $65,000 for owner labor plus $10,000 in outside pay. The first-year difference is $45,000.",
    formula: "For each path subtract operating expenses and the estimated return to capital and other owners from receipts. Deduct outside earnings from the difference. Project the signed pretax gap at one growth rate and discount each year from its midpoint.",
    caution: "Use consistent accounting periods. Normalize one-time items and exclude the subject owner’s own pay from operating costs. Include replacement labor only once. Test capital returns and the value of owner work against financial records and market pay. A business loss alone cannot establish a change in earning capacity. Avoid overlap with a lost profits or business value claim.",
    reading: [
      ["Business valuation and owner compensation", "/services/business-valuation"],
      ["Owner compensation and self-employment", "/guides/economic-damages-for-a-self-employed-plaintiff"],
      ["Commercial lost profits", "/calculators/lost-profits"],
      ["Lost profits and business value", "/compare/lost-profits-vs-diminished-business-value"],
    ],
    sources: [["Internal Revenue Service, Schedule C business income and expense categories", "https://www.irs.gov/forms-pubs/about-schedule-c-form-1040"]],
    calculate(v) {
      const cents = (n: number) => Math.round(n * 100);
      const a = cents(v.sales) - cents(v.cost) - cents(v.return);
      const b = cents(v.actualSales) - cents(v.actualCost) - cents(v.actualReturn);
      const gap = (a - b - cents(v.otherPay)) / 100;
      return { ...annualAmounts(v.years, v.discount, (i) => gap * (1 + v.growth / 100) ** i), steps: [
        ["Original owner labor", a / 100, "money"], ["Revised owner labor", b / 100, "money"],
        ["Outside earnings deducted", -v.otherPay, "money"], ["First-year difference", gap, "money"],
      ] };
    },
  },
];
