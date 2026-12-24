// Annual illustrations for the public site. Amounts are dollars. Rates are
// percentage points (3.5 means 3.5%), including in the sensitivity results.
export type ScenarioId = "injury" | "sensitivity" | "support" | "employment" | "profits";

export interface ScenarioField {
  key: string;
  unit: "money" | "percent" | "years";
  min: number;
  max: number;
}

type Step = { label: string; value: number };
type Year = { year: number; amount: number; factor: number; pv: number };

export type ScenarioResult =
  | { ok: false; errors: Record<string, string> }
  | {
      ok: true;
      total: number;
      past: number;
      future: number;
      firstYear: number;
      steps: Step[];
      schedule: Year[];
      sensitivity: { growth: number; discount: number; total: number }[];
    };

const money = (key: string): ScenarioField => ({ key, unit: "money", min: 0, max: 100_000_000 });
const percent = (key: string, min = 0, max = 100): ScenarioField => ({ key, unit: "percent", min, max });

const inputs: Record<ScenarioId, ScenarioField[]> = {
  injury: [
    money("pastExpected"), money("pastActual"), money("expectedPay"), money("actualPay"),
    percent("expectedBenefits"), percent("actualBenefits"),
  ],
  employment: [
    money("pastExpected"), money("pastActual"), money("pastExpectedBenefits"), money("pastActualBenefits"),
    money("expectedPay"), money("actualPay"), money("expectedBenefits"), money("actualBenefits"),
  ],
  sensitivity: [money("annualCost")],
  support: [money("afterTaxIncome"), percent("consumption"), money("householdServices")],
  profits: [money("expectedSales"), money("actualSales"), money("avoidedExpenses"), money("extraExpenses")],
};

export function scenarioFields(id: ScenarioId): readonly ScenarioField[] {
  return [
    ...inputs[id],
    { key: "years", unit: "years", min: id === "injury" || id === "employment" ? 0 : 1, max: 80 },
    percent("growth", -10, 15),
    percent("discount", -10, 25),
  ];
}

// Keep blank, malformed or out-of-range inputs distinct from a genuine zero.
// Callers pass the input text before conversion, since Number("") is zero.
function readValue(field: ScenarioField, raw: string | number | undefined): number | string {
  const value = typeof raw === "string" ? raw.trim() : typeof raw === "number" ? String(raw) : "";
  if (!value) return "Enter a value.";
  if (!/^-?(?:\d+(?:\.\d{0,2})?|\.\d{1,2})$/.test(value)) {
    return "Enter a number with at most two decimal places.";
  }
  const n = Number(value);
  if (field.unit === "years" && !Number.isInteger(n)) return "Enter whole years.";
  if (n < field.min || n > field.max) {
    return `Enter a value from ${field.min.toLocaleString("en-US")} to ${field.max.toLocaleString("en-US")}.`;
  }
  return n;
}

// A cent times a basis point is one millionth of a dollar. Sum these
// integer units first so exact offsets do not leave a spurious negative.
const cents = (dollars: number) => Math.round(dollars * 100);
const units = (dollars: number) => cents(dollars) * 10_000;
const share = (dollars: number, pct: number) => cents(dollars) * Math.round(pct * 100);
const dollars = (amount: number) => amount === 0 ? 0 : amount / 1_000_000;

function amounts(id: ScenarioId, v: Record<string, number>) {
  const steps: Step[] = [];
  function step(label: string, amount: number) {
    steps.push({ label, value: dollars(amount) });
    return amount;
  }

  let past = 0;
  let firstYear = 0;
  switch (id) {
    case "injury":
    case "employment": {
      // Injury uses each path's benefit rate for both periods. Employment
      // takes the benefits directly in dollars, separately for each period.
      const pastBenefits = id === "injury"
        ? share(v.pastExpected, v.expectedBenefits) - share(v.pastActual, v.actualBenefits)
        : units(v.pastExpectedBenefits) - units(v.pastActualBenefits);
      past = step("Past pay difference", units(v.pastExpected) - units(v.pastActual))
        + step("Past benefits difference", pastBenefits);
      if (v.years > 0) {
        const futureBenefits = id === "injury"
          ? share(v.expectedPay, v.expectedBenefits) - share(v.actualPay, v.actualBenefits)
          : units(v.expectedBenefits) - units(v.actualBenefits);
        firstYear = step("Year one pay difference", units(v.expectedPay) - units(v.actualPay))
          + step("Year one benefits difference", futureBenefits);
      }
      break;
    }
    case "support":
      firstYear = step("After-tax income", units(v.afterTaxIncome))
        + step("Personal consumption", -share(v.afterTaxIncome, v.consumption))
        + step("Replacement of unpaid services", units(v.householdServices));
      break;
    case "profits":
      // Avoided expenses are net of ordinary production costs incurred on
      // actual sales. Additional mitigation costs must be separate.
      firstYear = step("Sales difference", units(v.expectedSales) - units(v.actualSales))
        + step("Expenses avoided", -units(v.avoidedExpenses))
        + step("Additional mitigation costs", units(v.extraExpenses));
      break;
    case "sensitivity":
      firstYear = step("First year cost", units(v.annualCost));
      break;
  }
  return { past: dollars(past), firstYear: dollars(firstYear), steps };
}

// One payment at the midpoint of each projection year. Year one is already
// expressed at its projected amount. Growth starts with the second payment.
function project(firstYear: number, years: number, growth: number, discount: number) {
  const schedule: Year[] = [];
  let future = 0;
  for (let year = 1; year <= years; year++) {
    const amount = firstYear * (1 + growth / 100) ** (year - 1);
    const factor = (1 + discount / 100) ** (0.5 - year);
    const pv = amount * factor;
    schedule.push({ year, amount, factor, pv });
    future += pv;
  }
  return { future, schedule };
}

/** Keep signed differences, undiscounted past amounts and unrounded future flows. */
export function calculateScenario(id: ScenarioId, raw: Record<string, string | number>): ScenarioResult {
  const v: Record<string, number> = {};
  const errors: Record<string, string> = {};
  for (const field of scenarioFields(id)) {
    const value = readValue(field, raw[field.key]);
    if (typeof value === "string") errors[field.key] = value;
    else v[field.key] = value;
  }
  if (Object.keys(errors).length) return { ok: false, errors };

  const { past, firstYear, steps } = amounts(id, v);
  const { future, schedule } = project(firstYear, v.years, v.growth, v.discount);
  const total = past + future;

  // A 3 × 3 grid, ordered by growth row then discount column. Only the
  // projection changes. The midpoint exactly matches the displayed total.
  const offsets = [-1, 0, 1];
  const sensitivity = offsets.flatMap((g) => offsets.map((d) => {
    const growth = (Math.round(v.growth * 100) + g * 100) / 100;
    const discount = (Math.round(v.discount * 100) + d * 100) / 100;
    return {
      growth,
      discount,
      total: g === 0 && d === 0 ? total : past + project(firstYear, v.years, growth, discount).future,
    };
  }));

  return { ok: true, total, past, future, firstYear, steps, schedule, sensitivity };
}
