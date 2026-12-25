import { careScenarios } from "./care-scenarios";
import { incomeScenarios } from "./income-scenarios";
import type { ScenarioId } from "@/lib/economic-scenarios";

export interface Calculator {
  id: ScenarioId;
  slug: string;
  name: string;
  title: string;
  question: string;
  description: string;
  answer: string;
  metric: string;
  inputs: Record<string, [label: string, sample: number]>;
  periods: [years: number, growth: number, discount: number];
  example: string;
  formula: string;
  caution: string;
  reading: [string, string][];
  source?: [string, string];
}

const ecec: [string, string] = ["Bureau of Labor Statistics, Employer Costs for Employee Compensation", "https://www.bls.gov/ecec/"];
export const calculators: Calculator[] = [
  {
    id: "injury",
    slug: "economic-damages",
    name: "Lost earnings and benefits",
    title: "Economic Damages Calculator",
    question: "How does a change in work capacity affect pay?",
    description: "Estimate past and future earnings and benefits gaps after an injury. Compare two pay paths, review annual amounts and test different discount rates.",
    answer: "Compare earnings and benefits without an injury with the earnings and benefits available afterward. Use totals for the past period and annual amounts for the first future year.",
    metric: "Combined earnings and benefits gap",
    inputs: {
      pastExpected: ["Past pay without injury", 60000],
      pastActual: ["Actual past pay", 35000],
      expectedPay: ["Year one pay without injury", 80000],
      actualPay: ["Year one pay after injury", 50000],
      expectedBenefits: ["Benefits without injury", 20],
      actualBenefits: ["Benefits after injury", 10],
    },
    periods: [10, 2, 4],
    example: "With $80,000 in pay and benefits worth 20% of pay, annual compensation is $96,000. A return to work at $50,000 with 10% benefits gives $55,000. The first future year differs by $41,000 before discounting.",
    formula: "Multiply each pay amount by one plus its benefit rate. Subtract actual or projected post-injury compensation from compensation without the injury. The same two benefit rates apply to both periods.",
    caution: "Check wages against payroll records and benefit amounts against the actual plans. A fixed benefit percentage can misstate pension vesting or a flat insurance premium. Work capacity and the duration of any restriction require separate support.",
    reading: [
      ["How an economist evaluates personal injury damages", "/services/personal-injury-economic-damages/process"],
      ["Union wages and fringe contributions", "/guides/how-lost-earnings-are-calculated#worked-example"],
      ["Retirement benefits", "/guides/fringe-benefits-in-a-lost-earnings-claim#worked-example"],
      ["Earnings scenarios for a child", "/guides/economic-damages-for-a-minor-plaintiff#worked-example"],
      ["Owner compensation", "/guides/economic-damages-for-a-self-employed-plaintiff#worked-example"],
    ],
    source: ecec,
  },
  {
    id: "sensitivity",
    slug: "discount-rate-sensitivity",
    name: "Future costs and present value",
    title: "Discount Rate Sensitivity Calculator",
    question: "How much does the rate assumption matter?",
    description: "Compare the present value of a future annual cost across nine growth and discount rate combinations. Review each year of a medical cost illustration.",
    answer: "Enter a recurring cost in first-year dollars. The table compares nine combinations of growth and discount rates, holding the cost and duration constant. Try a different rate to see its effect.",
    metric: "Present value of future costs",
    inputs: { annualCost: ["First year of recurring costs", 12000] },
    periods: [20, 3, 4],
    example: "A recurring $12,000 cost rising at 3% reaches $12,360 in year two. At a 4% discount rate, divide that second amount by 1.04 raised to the power of 1.5 to place it at the valuation date.",
    formula: "The cost grows once per year starting in year two. Each year's amount is then discounted from its midpoint. The exact net discount rate is (1 + discount rate) ÷ (1 + growth rate) − 1.",
    caution: "A single growth rate is a simplification. For medical expenses, check the service, frequency and local price first. Separate one-time purchases and replacement cycles from recurring care. Historical price indexes do not establish a future rate.",
    reading: [
      ["Life care plan cost projection and present value", "/services/life-care-plan-cost-projection"],
      ["Medical cost sensitivity", "/methods/net-discount-rate-sensitivity#worked-example"],
      ["Present value for attorneys", "/guides/present-value-explained-for-attorneys"],
      ["Review an opposing report", "/guides/how-to-rebut-an-economic-damages-report#worked-example"],
    ],
    source: ["Bureau of Labor Statistics, Measuring Price Change in the CPI for Medical Care", "https://www.bls.gov/cpi/factsheets/medical-care.htm"],
  },
  {
    id: "support",
    slug: "wrongful-death-support",
    name: "Household support",
    title: "Wrongful Death Support Calculator",
    question: "What financial support did the household lose?",
    description: "Model household support from after-tax income, an assumed personal spending share and replacement services. Review annual amounts and present value.",
    answer: "Estimate the share of the decedent's first-year income available to others. Add a separate replacement value for unpaid work only if it belongs in the scenario. Use zero to exclude that work.",
    metric: "Present value of future support",
    inputs: {
      afterTaxIncome: ["Year one after-tax income", 72000],
      consumption: ["Personal consumption share", 25],
      householdServices: ["Annual value of unpaid work", 6000],
    },
    periods: [15, 2, 4],
    example: "At an assumed 25% personal share, $72,000 leaves $54,000 for others. Adding $6,000 for replacement work produces $60,000 of first-year support. Changing the share to 30% lowers this amount by $3,600.",
    formula: "Multiply after-tax income by one minus the personal share. Add the value of replacement services. Both components grow at the selected rate over the same period.",
    caution: "Confirm the required loss measure with counsel. Personal maintenance and personal consumption can include different expenses. Household size and composition can change over time. The example share is fictional. Do not count the same hired help in both components.",
    reading: [
      ["Wrongful death economic loss analysis", "/services/wrongful-death-economic-loss"],
      ["Personal consumption and maintenance", "/methods/personal-consumption-tables#worked-example"],
      ["Wrongful death damages", "/guides/wrongful-death-damages-explained"],
      ["How household work is valued", "/methods/household-services-methodology"],
    ],
    source: ["Bureau of Labor Statistics, Consumer Expenditure Surveys", "https://www.bls.gov/cex/"],
  },
  {
    id: "employment",
    slug: "employment-damages",
    name: "Back pay and front pay",
    title: "Employment Damages Calculator",
    question: "What remains after replacement earnings?",
    description: "Compare wages and benefits before and after a job loss. Separate back pay from discounted front pay and see how mitigation changes the result.",
    answer: "Enter pay and employer-paid benefits for the same past period, then compare annual compensation for the first future year. For a back-pay-only illustration, use zero future years.",
    metric: "Back pay plus present value of front pay",
    inputs: {
      pastExpected: ["Past pay in original job", 90000],
      pastActual: ["Past replacement pay", 55000],
      pastExpectedBenefits: ["Past original benefits", 15000],
      pastActualBenefits: ["Past replacement benefits", 9000],
      expectedPay: ["Original annual pay", 96000],
      actualPay: ["Replacement annual pay", 78000],
      expectedBenefits: ["Original annual benefits", 16000],
      actualBenefits: ["Replacement annual benefits", 12000],
    },
    periods: [3, 2, 4],
    example: "A $35,000 shortfall in past wages and a $6,000 difference in past benefits produce $41,000 in back pay including benefits. The future pay gap is $18,000, plus $4,000 in benefits for year one.",
    formula: "For each period, subtract replacement wages and benefits from the original wages and benefits. The past amount stays separate. Only future differences receive growth and discount adjustments.",
    caution: "Use pay records and plan statements to match each offset to its period. The model assumes gross compensation and a constant growth rate on the gap. Reinstatement, the duration of front pay, tax treatment and the appropriate offsets depend on the evidence and instructions.",
    reading: [
      ["How an economist evaluates employment damages", "/services/employment-and-wage-loss-damages/process"],
      ["Reconciling back and front pay", "/methods/mitigation-and-offsets#worked-example"],
      ["Employment mitigation", "/guides/mitigation-in-employment-cases"],
      ["Front pay and reinstatement", "/guides/front-pay-vs-reinstatement"],
    ],
    source: ecec,
  },
  {
    id: "profits",
    slug: "lost-profits",
    name: "Commercial lost profits",
    title: "Commercial Lost Profits Calculator",
    question: "How does a revenue shortfall translate to lost profit?",
    description: "Reconcile projected and actual sales, avoided expenses and extra operating costs. Test a continuing loss over the selected period in present dollars.",
    answer: "Model a continuing business interruption. Enter annual sales with and without the disruption, the expenses the business avoided and any incremental costs incurred to limit the loss.",
    metric: "Present value of future profit difference",
    inputs: {
      expectedSales: ["Sales without disruption", 500000],
      actualSales: ["Sales with disruption", 350000],
      avoidedExpenses: ["Expenses avoided", 60000],
      extraExpenses: ["Extra mitigation costs", 10000],
    },
    periods: [1, 0, 4],
    example: "A business loses $150,000 of sales but avoids $60,000 in expenses. The profit shortfall before extra costs is $90,000. Another $10,000 spent to limit the interruption raises the first-year difference to $100,000.",
    formula: "Subtract sales with the disruption from sales without it. Subtract costs saved, then add incremental costs counted only once. Apply the selected growth rate to the resulting annual difference.",
    caution: "Use unadjusted revenue amounts. Continuing expenses shared by both scenarios cancel. Reconcile orders, units sold, margins and actual invoices. A loss that ends partway through a year or differs by month needs a dated schedule. Check for overlap with any loss of business value.",
    reading: [
      ["Lost profits and commercial damages analysis", "/services/lost-profits-and-commercial-damages"],
      ["Business interruption and restoration", "/methods/period-of-restoration-analysis#worked-example"],
      ["Lost profits and business value", "/compare/lost-profits-vs-diminished-business-value"],
      ["Intellectual property and royalties", "/methods/reasonable-royalty-analysis#worked-example"],
    ],
  },
];

export const calculatorByArticle = new Map(
  calculators.flatMap((c) => c.reading.filter(([, href]) => href.endsWith("#worked-example")).map(([, path]) => [path.split("#")[0], c] as const)),
);

export const allCalculators = [...careScenarios, ...calculators, ...incomeScenarios];
