import type { AdvancedEstimate, AdvancedTool } from "@/lib/advanced-tool";
import { LCP_SERVICE_URL, VOC_SERVICE_URL, LCP_SITE_NAME, VOC_SITE_NAME } from "@/lib/brand";

type Field = AdvancedTool["fields"][number];
type Assumptions = Record<string, number>;
type Rows = AdvancedEstimate["rows"];

const dollars = (group: string, key: string, label: string, initial: number, help?: string): Field =>
  ({ group, key, label, unit: "money", initial, min: 0, max: 100_000_000, help });
const years = (group: string, key: string, label: string, initial: number, min = 1, help?: string): Field =>
  ({ group, key, label, unit: "years", initial, min, max: 80, help });
const probability = (group: string, key: string, label: string, initial: number, help?: string): Field =>
  ({ group, key, label, unit: "percent", initial, min: 0, max: 100, help });
const hours = (group: string, key: string, label: string, initial: number): Field =>
  ({ group, key, label, unit: "hours", initial, min: 0, max: 168 });
const projection = (duration: number, label: string): Field[] => [
  years("Projection", "years", "Projection length", duration),
  { group: "Projection", key: "growth", label, unit: "percent", initial: 3, min: -10, max: 15 },
  { group: "Projection", key: "discount", label: "Annual discount rate", unit: "percent", initial: 4, min: -10, max: 25 },
];

const timing: [string, string] = ["NASA, Cost Estimating Handbook, Appendix N, p. 14, midyear discounting", "https://www.nasa.gov/wp-content/uploads/2020/11/ceh_appn.pdf#page=14"];
const invalid = (error: string): AdvancedEstimate => ({ error, total: 0, steps: [], rows: [] });
const sumPV = (rows: Rows) => rows.reduce((sum, row) => sum + row.pv, 0);
const hundredths = (value: number) => Math.round(value * 100);

// "Year 1" starts at the valuation date. An acquisition is a dated payment,
// while a recurring service is spread throughout the year. Keep them separate
// until after discounting, even if both appear in the same schedule row.
function careValue(v: Assumptions): AdvancedEstimate {
  if (v.singleCost > 0 && v.singleYear > v.years) {
    return invalid("Move the one-time payment inside the projection or enter zero for its cost.");
  }
  if (v.equipment > 0 && v.purchaseYear > v.years) {
    return invalid("Move the first purchase inside the projection or enter zero for the equipment price.");
  }
  const rows: Rows = [];
  let count = 0, servicesPV = 0, singlePV = 0, equipmentPV = 0;
  const annual = v.unitCost * v.units;
  const rate = 1 + v.discount / 100;
  for (let year = 1; year <= v.years; year++) {
    const elapsed = year - v.purchaseYear;
    const due = elapsed === 0 || (elapsed > 0 && v.interval > 0 && elapsed % v.interval === 0);
    const growth = (1 + v.growth / 100) ** (year - 1);
    const single = year === v.singleYear ? v.singleCost * growth : 0;
    const equipment = due ? v.equipment * growth : 0;
    const service = annual * growth;
    const start = rate ** (1 - year);
    const recurring = service * rate ** (0.5 - year);
    if (equipment > 0) count++;
    servicesPV += recurring;
    singlePV += single * start;
    equipmentPV += equipment * start;
    rows.push({ year, amount: service + single + equipment, pv: recurring + (single + equipment) * start });
  }
  return {
    total: sumPV(rows), rows,
    steps: [
      ["Annual services in year one", annual, "money"],
      ["Equipment purchases", count, "number"],
      ["Recurring care, present value", servicesPV, "money"],
      ["One-time cost, present value", singlePV, "money"],
      ["Equipment, present value", equipmentPV, "money"],
    ],
  };
}

// Track only nonoverlapping hours. Work performed after the event is an
// offset even when the resulting difference is negative.
function householdValue(v: Assumptions): AdvancedEstimate {
  const careYears = Math.min(v.careYears, v.years);
  if (careYears > 0 && (hundredths(v.homeBefore) + hundredths(v.careBefore) > 16_800 ||
    hundredths(v.homeAfter) + hundredths(v.careAfter) > 16_800)) {
    return invalid("The two activities cannot exceed 168 hours in a week. Count overlapping time once.");
  }
  const homeHours = (hundredths(v.homeBefore) - hundredths(v.homeAfter)) / 100 * v.weeks;
  const careHours = (hundredths(v.careBefore) - hundredths(v.careAfter)) / 100 * v.weeks;
  const home = homeHours * v.homeRate;
  const care = careHours * v.careRate;
  const rows: Rows = [];
  for (let year = 1; year <= v.years; year++) {
    const amount = (home + (year <= careYears ? care : 0)) * (1 + v.growth / 100) ** (year - 1);
    rows.push({ year, amount, pv: amount * (1 + v.discount / 100) ** (0.5 - year) });
  }
  return {
    total: sumPV(rows), rows,
    steps: [
      ["Home tasks lost in year one", homeHours, "hours"],
      ["Family care lost in year one", careYears ? careHours : 0, "hours"],
      ["Home tasks in year one", home, "money"],
      ["Family care in year one", careYears ? care : 0, "money"],
      ["Years of family care included", careYears, "years"],
    ],
  };
}

// Inputs are marginal shares in each year from the valuation date, already
// inclusive of survival. Never multiply the shares together across years.
// Employment conditional on activity affects pay only, not active years.
function worklifeValue(v: Assumptions): AdvancedEstimate {
  let before = 0, after = 0;
  const rows: Rows = [];
  for (let year = 1; year <= v.years; year++) {
    const early = year <= v.earlyYears;
    const base = early ? v.earlyBefore : v.lateBefore;
    const residual = early ? v.earlyAfter : v.lateAfter;
    before += base;
    after += residual;
    const weightedGap = (hundredths(v.basePay) * hundredths(base) - hundredths(v.residualPay) * hundredths(residual)) / 1_000_000;
    const amount = weightedGap * (v.employment / 100) * (1 + v.growth / 100) ** (year - 1);
    rows.push({ year, amount, pv: amount * (1 + v.discount / 100) ** (0.5 - year), weight: base });
  }
  return {
    total: sumPV(rows), rows, weightLabel: "Baseline active probability",
    steps: [
      ["Expected active years without event", before / 100, "years"],
      ["Expected active years after event", after / 100, "years"],
      ["Difference in active years", (before - after) / 100, "years"],
      ["Expected employed years without event", before * v.employment / 10_000, "years"],
      ["Expected employed years after event", after * v.employment / 10_000, "years"],
      ["Expected pay gap in year one", rows[0].amount, "money"],
    ],
  };
}

const annualCare = "Recurring care";
const single = "One-time expense";
const device = "Equipment and replacements";
const home = "Household tasks";
const care = "Unpaid family care";
const firstPeriod = "Early years";
const secondPeriod = "Remaining years";
const wages = "Earnings when employed";

export const careScenarios: AdvancedTool[] = [
  {
    slug: "life-care-plan",
    name: "Life care plan costs",
    title: "Life Care Plan Present Value Calculator",
    question: "How does a replacement schedule change future care costs?",
    description: "Estimate the present value of recurring care, one-time expenses and equipment replacements. See which costs fall in each year of the plan.",
    answer: "Price recurring services, a single payment and equipment purchases on one timeline. Enter all prices in first-year dollars and use zero for any cost you want to exclude.",
    metric: "Present value of planned care",
    fields: [
      dollars(annualCare, "unitCost", "Price per visit or unit", 150),
      { group: annualCare, key: "units", label: "Visits or units per year", unit: "number", initial: 24, min: 0, max: 100_000, help: "The service repeats for the full projection." },
      dollars(single, "singleCost", "One-time cost", 3500),
      years(single, "singleYear", "Payment year", 1, 1, "Year 1 starts today. Year 2 starts in one year."),
      dollars(device, "equipment", "Price per purchase", 4800),
      years(device, "purchaseYear", "First purchase year", 1),
      years(device, "interval", "Years between purchases", 4, 0, "Use zero for a single purchase."),
      ...projection(10, "Annual cost growth"),
    ],
    example: "At $150 per visit, 24 visits cost $3,600 in year one. A $3,500 one-time cost and a $4,800 purchase bring the first year to $11,900 before discounting. A four-year replacement cycle adds purchases in years five and nine.",
    formula: "For each year, increase first-year prices by the selected growth rate for each elapsed year. Discount recurring care from midyear and each purchase or one-time payment from the start of its year. An immediate purchase has no discount. The total adds the three present values.",
    caution: "Confirm the recommended items, units, start dates and replacement intervals with the plan author. Check local prices and the supported care horizon. This illustration uses one growth rate and a fixed duration. Price categories with different growth rates in separate runs, excluding shared costs from the other runs.",
    reading: [
      ["Life care plan cost projection", "/services/life-care-plan-cost-projection"],
      ["Present value and discounting", "/methods/present-value-and-discounting"],
      ["Testing alternative medical cost rates", "/methods/net-discount-rate-sensitivity"],
    ],
    sources: [
      [LCP_SITE_NAME + ", developing the care plan", LCP_SERVICE_URL],
      ["Bureau of Labor Statistics, medical care price indexes", "https://www.bls.gov/cpi/factsheets/medical-care.htm"],
      timing,
    ],
    calculate: careValue,
  },
  {
    slug: "household-services",
    name: "Household services",
    title: "Household Services Loss Calculator",
    question: "What would it cost to replace unpaid household work?",
    description: "Compare weekly hours of household work and family care before and after an event. Apply local prices and test a shorter care period.",
    answer: "Compare the unpaid work one person could do before and after an event. Use a separate replacement rate and end date for family care such as child supervision.",
    metric: "Present value of lost household services",
    fields: [
      hours(home, "homeBefore", "Weekly hours before", 12),
      hours(home, "homeAfter", "Weekly hours after", 5),
      dollars(home, "homeRate", "Hourly cost for household tasks", 25),
      hours(care, "careBefore", "Weekly care hours before", 6),
      hours(care, "careAfter", "Weekly care hours after", 2),
      dollars(care, "careRate", "Hourly cost for family care", 20),
      years(care, "careYears", "Years of family care", 3, 0, "Starts in year one and stops at the projection end at the latest. Use zero to exclude."),
      { group: "Annual schedule", key: "weeks", label: "Weeks per year for both activities", unit: "number", initial: 52, min: 0, max: 52 },
      ...projection(10, "Annual replacement cost growth"),
    ],
    example: "Seven lost hours of household tasks at $25 and four lost hours of care at $20 cost $255 per week to replace. Over 52 weeks that is $13,260 in year one. From year four, only household tasks remain.",
    formula: "For each activity, subtract the hours still performed from the original weekly hours. Multiply by weeks per year and the hourly replacement price. Increase prices starting in year two and discount each annual difference from midyear. More hours after the event reduce the result, which can be negative.",
    caution: "Match each task to local replacement prices. Employee wages and a provider’s full charge may differ. Check the hours against household schedules and time-use studies. Count simultaneous tasks once and exclude care already covered in another loss category. Review who benefits from the work before entering the hours.",
    reading: [
      ["Household services methodology", "/methods/household-services-methodology"],
      ["Household services after injury", "/guides/household-services-in-personal-injury"],
      ["Valuing lost household services", "/services/household-services-valuation"],
    ],
    sources: [
      ["Bureau of Labor Statistics, American Time Use Survey", "https://www.bls.gov/tus/"],
      ["Bureau of Labor Statistics, Occupational Employment and Wage Statistics", "https://www.bls.gov/oes/"],
      timing,
    ],
    calculate: householdValue,
  },
  {
    slug: "worklife-expectancy",
    name: "Worklife and lost earnings",
    title: "Worklife Expectancy Calculator",
    question: "How do changes in labor force activity affect expected earnings?",
    description: "Estimate years in the labor force and the present value of an earnings gap. Compare two work paths using your own annual probabilities and pay.",
    answer: "Estimate expected years of labor force activity during a selected period. Enter the probability of being alive and in the labor force in each year of two periods, with and without the event.",
    metric: "Present value of expected earnings gap",
    fields: [
      years(firstPeriod, "earlyYears", "Years at the initial probabilities", 10, 1, "If this covers the projection, the remaining-year probabilities have no effect."),
      probability(firstPeriod, "earlyBefore", "Active without the event", 90, "Include survival in each activity probability. Enter 90 for 90%."),
      probability(firstPeriod, "earlyAfter", "Active after the event", 75),
      probability(secondPeriod, "lateBefore", "Active without the event in later years", 60),
      probability(secondPeriod, "lateAfter", "Active after the event in later years", 40),
      dollars(wages, "basePay", "Year one pay without the event", 80000),
      dollars(wages, "residualPay", "Year one pay after the event", 50000),
      probability(wages, "employment", "Employed if active", 95, "Applies to both paths. If pay already reflects unemployment, use 100."),
      ...projection(15, "Annual pay growth"),
    ],
    example: "Ten years at 90% activity plus five at 60% yield 12 expected active years without the event. At 75% and 40%, the second path yields 9.5 years. With 95% employment when active, expected first-year pay is $68,400 versus $35,625, a $32,775 gap.",
    formula: "Add the annual activity probabilities for each path to estimate active years. Activity includes people looking for work. Multiply each year’s pay by its activity probability and by the chance of employment if active. Subtract the second path from the first and discount each difference from midyear. Pay grows from year two.",
    caution: "All example probabilities are fictional. This two-period illustration uses no demographic table and covers only the selected horizon. Support the probabilities with worklife evidence and the pay paths with vocational findings. Each probability already includes survival. Do not apply mortality or shorten the horizon a second time for the same risk.",
    reading: [
      ["Worklife expectancy methodology", "/methods/worklife-expectancy"],
      ["Choosing a worklife table", "/guides/how-worklife-expectancy-is-chosen"],
      ["Lost earnings and earning capacity", "/services/lost-earnings-and-earning-capacity"],
      ["Steps in a lost earnings analysis", "/services/lost-earnings-and-earning-capacity/process"],
    ],
    sources: [
      ["Bureau of Labor Statistics, worklife and labor force activity", "https://www.bls.gov/opub/mlr/1983/10/rpt2full.pdf"],
      ["National Research Council, Reference Guide on Estimation of Economic Damages", "https://www.nationalacademies.org/read/13163/chapter/10"],
      [VOC_SITE_NAME + ", evidence of earning capacity", VOC_SERVICE_URL],
      timing,
    ],
    calculate: worklifeValue,
  },
];
