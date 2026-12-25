import type { Faq, Source, TableData, WorkedExampleData } from "./types";
import { refsToSources } from "./references";

export interface Methodology {
  slug: string;
  name: string;
  /** Team member slug for the AuthorByline and the Article author node. */
  authorSlug: string;
  /** ISO dates for the byline and the Article datePublished/dateModified. */
  datePublished: string;
  dateModified: string;
  /** Written meta description (110-160 chars, a complete sentence); never an auto-cut of `summary`. */
  metaDescription: string;
  summary: string;
  whenUsed: string;
  steps: string[];
  dataSources: string[];
  /** What the result depends on, rendered as a table under the data sources. */
  dependsOn?: TableData;
  workedExample?: WorkedExampleData;
  limitations: string;
  /** What the other side tests, one line each, rendered as a list after the limitations. */
  testedBy?: string[];
  admissibilityHistory: string;
  relevantServices: string[];
  faqs: Faq[];
  sources: Source[];
}

// Methods are written from the economist's standpoint: what the calculation
// consists of, which records and published series drive each input, and where
// the result is sensitive. Prose is citation-free; sources render through the
// registry (refsToSources). `summary` renders as plain text on the hub, so it
// carries no link markers; the other fields render through renderTextWithLinks.
// FAQ answers render as plain text (FAQBlock) and carry no markers either.
// Each entry keeps `slug` then `name` on consecutive lines (scripts/prerender.mjs
// zips the two positionally); the byline and meta fields follow `name`. FAQ
// pairs must not restate a sibling guide's FAQ (src/data/editorial.test.ts
// caps the token overlap), so the method side answers with the mechanics.
export const methods: Methodology[] = [
  {
    slug: "present-value-and-discounting",
    name: "Present Value and Discounting",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-12-25",
    metaDescription: "Present value reduces future losses to one sum: personal-loss streams discounted at low-risk yields, lost-profits streams at a rate reflecting their risk.",
    summary:
      "Present value converts a projected stream of future losses into the single sum that, invested today at a stated rate, would replace those losses as they come due. The economist selects a discount rate matched to the horizon and to the kind of stream being valued, states how it interacts with the growth rate applied to the loss stream, and shows the arithmetic so the result can be reproduced.",
    whenUsed:
      "Every damages report that projects losses beyond the trial date reduces them to present value: future [[/services/lost-earnings-and-earning-capacity|lost earnings]], lost [[/services/household-services-valuation|household services]], the cost of a [[/services/life-care-plan-cost-projection|life care plan]], lost financial support in a [[/case-types/wrongful-death|wrongful death]] claim, and future [[/services/lost-profits-and-commercial-damages|lost profits]]. The step is required because an award is paid once, in present dollars, while the losses it replaces would have been received over many years.",
    steps: [
      "Build the year-by-year nominal loss stream from the underlying projection (earnings, benefits, services, care costs, or profits) over the horizon the analysis supports",
      "For a personal-loss stream (earnings, fringe benefits, household services, lost support, and care costs), select a discount rate tied to yields on low-risk instruments whose maturities match the horizon, because the award replaces amounts the person would have received with reasonable certainty, and state the source and the date of the yield data",
      "For a commercial lost-profits stream, select a rate that reflects the risk of the projected profits, built up from a low-risk base rate plus the equity, size, and company-specific premia the published cost-of-capital data support, or drawn from the company's weighted average cost of capital, so that a projection carrying business risk is not valued as if it were certain, and state the basis for the rate",
      "State the growth rate already applied to the stream and confirm that growth and discount assumptions were drawn on a consistent basis, either both nominal or both real",
      "Discount each year's loss back to the valuation date and sum the results, keeping past losses (carried forward to the trial date) separate from future losses (discounted back to it)",
      "Report the present value alongside the undiscounted total and a sensitivity table showing the result across a reasonable range of rates",
      "Apply any convention the venue imposes, such as a total-offset rule or a rate fixed by the court, and say so in the report",
    ],
    dataSources: [
      "Daily Treasury par yield curve rates and historical Treasury yield series",
      "BLS Consumer Price Index for the inflation component of nominal rates",
      "BLS Employment Cost Index and wage series for the growth side of the net rate",
      "Published equity risk premium, size premium, and cost-of-capital data for the rate applied to a lost-profits stream",
      "The loss stream from the underlying analysis: the earnings projection, the household services schedule, the life care plan cost tables, or the lost profits model",
    ],
    limitations:
      "The present value of a long stream is sensitive to the spread between the growth and discount rates, and small changes compound over decades. A rate chosen from a short window of unusual market conditions can overstate or understate the result, so the report should say which period the rates were drawn from and why. Present value does not resolve disputes about the underlying stream: if the earnings projection or the [[/methods/worklife-expectancy|worklife horizon]] is wrong, discounting a wrong stream correctly still yields a wrong number. The rate convention also has to match the stream: a low-risk yield applied to a commercial lost-profits projection treats an uncertain profit stream as if it were as certain as wages and overstates the loss, while a risk-adjusted rate applied to a personal earnings stream understates it, so the report says which convention it follows and why.",
    admissibilityHistory:
      "Reduction of future losses to present value is a long-accepted step in federal and state courts, and the Supreme Court has treated the choice among discounting approaches as a matter for the trier of fact provided the economist explains the assumptions. Challenges usually target inputs rather than the method: an unexplained rate, a growth rate inconsistent with the discount rate, or a failure to follow a venue's stated convention. Some jurisdictions direct a total-offset approach by case law, under which growth and discounting are assumed to cancel; the [[/compare/net-vs-gross-discount-rate|net versus gross discount rate]] comparison explains the alternatives.",
    relevantServices: [
      "lost-earnings-and-earning-capacity",
      "wrongful-death-economic-loss",
      "life-care-plan-cost-projection",
      "lost-profits-and-commercial-damages",
    ],
    faqs: [
      {
        question: "Why does a lower discount rate produce a larger present value?",
        answer:
          "A lower rate assumes the award will earn less when invested, so a larger sum is needed today to fund the same future losses. The relationship is mechanical, which is why the source and the period of the rate matter more than the rate itself.",
      },
      {
        question: "Is the discount rate the same for lost earnings and for future medical costs?",
        answer:
          "Within a personal-loss claim, yes: the discount rate reflects the return on the safely invested award and does not change between the earnings, household services, and medical cost streams. What changes is the growth rate applied to each stream, since wages, household replacement costs, and medical costs grow at different rates, so the net rate differs by category even when the discount rate is the same. A commercial lost-profits stream is the exception: it is discounted at a rate that reflects the risk of the projected profits rather than at the low-risk yield.",
      },
      {
        question: "Does the economist discount past losses?",
        answer:
          "Discounting runs from the trial date forward only. Losses that accrued between the event and trial are tabulated year by year in the dollars of each year, and where the governing framework allows, prejudgment interest carries them forward to the trial date on a separate line, so the two adjustments are never confused.",
      },
    ],
    sources: refsToSources(["JONES_LAUGHLIN_PFEIFER", "KACZKOWSKI_V_BOLUBASZ", "TREASURY_YIELD", "BLS_CPI", "BLS_ECI"]),
  },
  {
    slug: "worklife-expectancy",
    name: "Worklife Expectancy",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-12-25",
    metaDescription: "Worklife expectancy is the expected years of labor force activity for a person's age, sex, education, and status, from published tables, not a retirement age.",
    summary:
      "Worklife expectancy is the number of additional years a person of a given age, sex, education, and labor force status is expected to be employed or actively seeking work over the rest of a lifetime. It sets the horizon for a lost earnings projection and is drawn from published tables built on labor force transition data rather than from an assumed retirement age.",
    whenUsed:
      "Worklife expectancy bounds every projection of future earnings: [[/services/lost-earnings-and-earning-capacity|lost earnings and earning capacity]] in injury matters, the decedent's earnings in [[/services/wrongful-death-economic-loss|wrongful death]] claims, and the front-pay or lost-career horizon in [[/services/employment-and-wage-loss-damages|employment matters]]. It also informs the period over which fringe benefits accrue and the age at which retirement income would have begun.",
    steps: [
      "Record the person's age at the valuation date, sex, highest level of education completed, and labor force status immediately before the event",
      "Select the published worklife table that matches those characteristics and read the expected additional years of labor force activity",
      "Decide whether to apply the expectancy as a single figure or to model the year-by-year probabilities of being active, which spreads expected earnings over the full horizon rather than truncating at a fixed age",
      "Consider case-specific evidence of a different horizon, such as a documented retirement plan, a mandatory retirement age in the occupation, or a medical opinion on reduced life expectancy, and state how it was used",
      "Apply the same horizon to earnings, benefits, and any offsetting post-event earnings so the two sides of the comparison are measured over the same period",
    ],
    dataSources: [
      "Published worklife expectancy tables derived from the Markov process model of labor force activity",
      "BLS Current Population Survey data on labor force participation by age, sex, and education",
      "Occupation-specific retirement provisions and pension plan documents in the record",
      "Current United States life tables where the projection is limited by life expectancy rather than by labor force activity",
    ],
    limitations:
      "Worklife tables describe population averages. They do not know that a particular person intended to work to seventy, that a particular occupation is physically demanding, or that a particular employer offers early retirement. Those facts belong in the record, and the report should say whether and how they moved the horizon away from the table. Tables are also updated periodically, so a projection should identify the edition used.",
    admissibilityHistory:
      "Published worklife tables have been used in damages testimony for decades and are the standard reference in the forensic economics literature; courts rarely exclude an earnings projection for relying on them. Disputes concern the choice between a fixed horizon and a probability-weighted one, whether the pre-event labor force status was characterized correctly, and whether an economist departed from the table without a documented basis. The [[/guides/how-lost-earnings-are-calculated|lost earnings guide]] describes how the horizon fits into the full calculation.",
    relevantServices: ["lost-earnings-and-earning-capacity", "wrongful-death-economic-loss", "employment-and-wage-loss-damages"],
    faqs: [
      {
        question: "Is worklife expectancy the same as retirement age?",
        answer:
          "No. Retirement age is a single assumed stopping point. Worklife expectancy is an expected number of years of labor force activity that already reflects the probability of periods out of the labor force, whether from unemployment, illness, caregiving, or early retirement, and the probability of working past a conventional retirement age.",
      },
      {
        question: "Does an injury change worklife expectancy?",
        answer:
          "The published tables describe the pre-event population. Where the record supports a reduced post-event worklife, for example a medical opinion that the person will leave the labor force earlier than expected, the economist models that reduction explicitly and explains its basis rather than adjusting the table silently.",
      },
      {
        question: "What does the economist do when the person was not working at the time of the event?",
        answer:
          "Tables are stratified by labor force status, so an inactive person has a lower expected worklife than an active one of the same age and education. The report states which status was used and why, and where the person was between jobs or on leave, the record on the intent to return to work is discussed.",
      },
    ],
    sources: refsToSources(["SKOOG_CIECKA_KRUEGER_2011", "BLS_CPS", "NCHS_LIFE_TABLES"]),
  },
  {
    slug: "wage-growth-and-earnings-projection",
    name: "Wage Growth and Earnings Projection",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-12-24",
    metaDescription: "An earnings projection carries a documented base forward year by year at a stated growth rate over the worklife horizon, for the but-for and post-event streams.",
    summary:
      "An earnings projection starts from a documented earnings base and carries it forward over the worklife horizon with a growth rate that reflects general wage inflation, the person's stage of career, and any documented promotions or credentials. The projection is stated year by year so the growth assumption can be seen and tested rather than buried in a single multiplier.",
    whenUsed:
      "The projection is the core of every [[/services/lost-earnings-and-earning-capacity|lost earnings analysis]] and of the earnings component in [[/services/wrongful-death-economic-loss|wrongful death]] and [[/services/employment-and-wage-loss-damages|employment]] matters. It is built twice: once for the earnings the person would have received but for the event, and once for the earnings the person can now expect, with the difference forming the loss.",
    steps: [
      "Establish the earnings base from tax returns, W-2 and 1099 forms, pay records, and employer statements, typically over several years to smooth unusual periods",
      "Separate base wages from overtime, bonuses, commissions, and self-employment income, and decide which components the record supports carrying forward",
      "Select a growth rate: general wage growth from published series, an age-earnings profile where the person was early in a career, or an occupation-specific path where the record documents it",
      "Project the but-for earnings year by year over the worklife horizon, then project post-event earnings on the same basis using the vocational and medical evidence in the record",
      "Add fringe benefits to both streams, subtract post-event earnings from but-for earnings, and carry the resulting annual loss into the present value calculation",
    ],
    dataSources: [
      "The person's tax returns, W-2 and 1099 forms, pay stubs, and employer compensation records",
      "BLS Employment Cost Index and Current Population Survey earnings series for general wage growth",
      "BLS Occupational Employment and Wage Statistics for occupational wage levels by area when the history is short or the career had not begun",
      "Census American Community Survey earnings by education, age, and occupation for age-earnings profiles",
    ],
    workedExample: {
      heading: "When was the sales commission earned?",
      assumptions:
        "Assume a plan pays 5% on quarterly sales above a $100,000 quota. Payroll pays the commission the next month. A later return reduces sales for the original quarter, and payroll recovers the overpayment in the next check.",
      caption: "First-quarter commission reconciled to the April payment and May recovery",
      columns: ["Record", "Calculation", "Effect on pay"],
      rows: [
        { label: "March sales report", cells: ["$140,000 − $100,000 quota", "$40,000 in sales above quota"] },
        { label: "April paycheck", cells: ["5% × $40,000", "$2,000 paid"] },
        { label: "May clawback for a March return", cells: ["5% × $10,000 returned", "$500 recovered"] },
        { label: "First-quarter commission", cells: ["$2,000 − $500", "$1,500 earned"] },
      ],
      check:
        "Trace the return to the March invoice and match the April payment and May deduction to pay stubs. Under this plan the $1,500 belongs to first-quarter sales even though both payroll entries fall in the second quarter.",
    },
    limitations:
      "The projection is only as good as the base. A single high or low year, an undocumented promise of promotion, or self-employment income that mixes the owner's labor with a return on capital can distort the result, and each should be addressed in the report. Growth rates drawn from a short historical window can embed unusual inflation. The longer the horizon, the more the choice of growth rate matters, so the report should show the sensitivity.",
    admissibilityHistory:
      "Earnings projections grounded in the person's own records and published wage series are routinely admitted. Exclusions tend to follow projections that assume a career path the record does not support, that apply a growth rate inconsistent with the discount rate, or that ignore documented post-event earnings. The [[/compare/lost-earnings-vs-lost-earning-capacity|lost earnings versus lost earning capacity]] comparison explains when the projection measures a capacity rather than an actual earnings history.",
    relevantServices: ["lost-earnings-and-earning-capacity", "wrongful-death-economic-loss", "employment-and-wage-loss-damages"],
    faqs: [
      {
        question: "How many years of earnings history does the economist need?",
        answer:
          "Usually three to five years of tax returns and pay records, and more where earnings were irregular. A short history is supplemented with occupational wage data for the work the person was doing or was trained to do.",
      },
      {
        question: "Are bonuses and overtime included?",
        answer:
          "They are included where the record shows they were a regular part of compensation rather than a one-time event. The report states which components were carried forward and at what level.",
      },
      {
        question: "How is a young person with no earnings history projected?",
        answer:
          "From the educational path the record supports and published earnings by education and age, which describe how earnings typically rise over a career. The report identifies the assumptions about education and occupation and shows the result under alternatives where the record leaves the path open.",
      },
    ],
    sources: refsToSources(["BLS_ECI", "BLS_CPS", "BLS_OES", "CENSUS_ACS"]),
  },
  {
    slug: "fringe-benefits-valuation",
    name: "Fringe Benefits Valuation",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-12-25",
    metaDescription: "Fringe benefits are valued at the employer's cost from plan documents, or from published employer cost data where none exist, and added to the earnings streams.",
    summary:
      "Fringe benefits are the part of compensation paid in something other than wages: employer contributions to health insurance and retirement plans, legally required payroll contributions, paid leave, and similar items. The economist values the benefits the person actually received or would have received and adds them to the earnings projection, so that lost compensation is measured as a whole.",
    whenUsed:
      "Fringe benefits are part of every [[/services/lost-earnings-and-earning-capacity|lost earnings]] and [[/services/wrongful-death-economic-loss|wrongful death]] analysis where the person was employed, and of [[/services/employment-and-wage-loss-damages|employment damages]] where a termination ended benefit coverage. They matter most where the employer's contribution to health and retirement plans was large relative to wages, as in public-sector, union, and long-tenure private employment.",
    steps: [
      "Identify the benefits the person received from employer benefit statements, plan documents, collective bargaining agreements, and pay records, and separate them from benefits paid by the employee",
      "Value each benefit at the employer's cost or, for a defined benefit pension, at the value of the accrued and projected benefit, rather than at a generic percentage where records exist",
      "Where records are unavailable, apply published employer cost data for the industry, occupation, and region, and state that a published rate was used",
      "Determine which benefits continue post-event, such as coverage under a spouse's plan or a replacement employer's plan, and net them against the but-for benefits",
      "Carry the benefit stream forward with the earnings projection over the same horizon and reduce it to present value with the rest of the loss",
    ],
    dataSources: [
      "Employer benefit statements, summary plan descriptions, and pension plan documents",
      "BLS Employer Costs for Employee Compensation, which reports employer benefit costs as a share of compensation by industry, occupation, and region",
      "Collective bargaining agreements and public employer benefit schedules",
      "Social Security earnings records and pension benefit estimates in the record",
    ],
    workedExample: {
      heading: "What changes at the pension vesting date?",
      assumptions:
        "Assume a pension plan pays nothing for fewer than five full years of service. At five years the benefit vests in full. Each completed year earns a monthly benefit of $120 starting at age 65. Starting at 62 pays 80% of that amount.",
      caption: "Monthly pension for two departure dates and two ages at first payment",
      columns: ["Last day of service", "Monthly benefit at 65", "Monthly benefit at 62"],
      rows: [
        { label: "One day before vesting", cells: ["$0 under the assumed rule", "$0"] },
        { label: "One day after vesting", cells: ["5 × $120 = $600", "80% × $600 = $480"] },
      ],
      check:
        "Check the service credit record and the plan's vesting and early retirement terms. Starting at 62 reduces the monthly payment by $120 in this example but adds three years of payments. Comparing lifetime values would also require a payment horizon and a discount rate.",
    },
    limitations:
      "A published average benefit rate is a fallback, not a substitute for the person's own plan documents, and applying it to a person who received few benefits overstates the loss. Health insurance is valued at the employer's cost, which is not the same as the cost of replacing coverage individually; the report should say which measure was used and why. Pension losses depend on plan terms and vesting, and a defined benefit plan requires a separate calculation rather than a percentage add-on.",
    admissibilityHistory:
      "Inclusion of fringe benefits in lost compensation is well established. Challenges typically argue that a benefit was double counted, for example a retirement contribution added to wages that already included it, or that a published rate was applied where plan documents were available. A report that lists each benefit, its source, and its value item by item is positioned to meet those arguments, and the [[/guides/how-lost-earnings-are-calculated|lost earnings guide]] shows where benefits sit in the calculation.",
    relevantServices: ["lost-earnings-and-earning-capacity", "wrongful-death-economic-loss", "employment-and-wage-loss-damages"],
    faqs: [
      {
        question: "Are legally required benefits such as the employer's Social Security contribution included?",
        answer:
          "Practice varies and the report states the approach. Many economists include the employer share of Social Security and Medicare taxes because it funds a benefit the person would have received; others treat it separately. Either way the treatment is disclosed so it can be tested.",
      },
      {
        question: "What if the person's employer did not offer benefits?",
        answer:
          "Then the but-for benefit stream is small or zero and the report says so. Benefits are valued as the person actually received them, not as an average worker might have.",
      },
      {
        question: "How are lost pension benefits valued?",
        answer:
          "For a defined contribution plan, as the employer contributions that would have been made plus their expected growth. For a defined benefit plan, as the difference between the pension the person would have received under the but-for career and the pension now expected, discounted to present value from the date each payment would have begun.",
      },
    ],
    sources: refsToSources(["BLS_ECEC", "BLS_CPS"]),
  },
  {
    slug: "household-services-methodology",
    name: "Household Services Methodology",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-12-25",
    metaDescription: "Household services are valued as lost hours by task, from the household's account and time-use data, at local replacement wages, projected over life expectancy.",
    summary:
      "Household services are the unpaid work a person performs for the household: cooking, cleaning, shopping, home and yard maintenance, household management, transportation, and care of children or other family members. The economist measures the hours the person can no longer perform, or that a decedent would have performed, and values them at the cost of replacing that work with paid labor in the local market.",
    whenUsed:
      "Household services are claimed in [[/services/personal-injury-economic-damages|personal injury]] matters when an injury reduces the person's capacity for household work, and in [[/services/wrongful-death-economic-loss|wrongful death]] matters for the services the decedent would have provided to the surviving household. The [[/services/household-services-valuation|household services valuation]] is often the largest component when the person was a full-time homemaker or a caregiver.",
    steps: [
      "Establish the person's pre-event hours by task from the household's own account, corroborated by time-use survey data for people of the same sex, age, employment status, and household composition",
      "Determine the post-event capacity for each task from the medical and functional evidence, and compute the lost hours as the difference",
      "Select replacement wage rates for each task category from occupational wage data for the area where the household lives, such as cooks, housekeepers, childcare workers, and grounds maintenance workers",
      "Adjust the projection for changes in the household over time, such as children reaching adulthood, and for the age-related decline in hours reflected in the time-use data",
      "Carry the annual value forward over the appropriate horizon and reduce it to present value with the rest of the loss",
    ],
    dataSources: [
      "BLS American Time Use Survey for hours by task, sex, age, employment status, and presence of children",
      "BLS Occupational Employment and Wage Statistics for replacement wage rates by occupation and metropolitan area",
      "The household's own account of who performed which tasks, and any care schedules or invoices for hired help in the file",
      "Current United States life tables for the horizon in wrongful death and lifetime-injury projections",
    ],
    limitations:
      "Time-use data describe averages for demographic groups; a household in which one person did far more or far less than average must be documented from the record. Replacement cost values the work at what it would cost to hire it out, which is the standard approach but not the only one, and the report should identify the approach used. Care of a family member with special needs can exceed anything the survey captures and is documented separately.",
    admissibilityHistory:
      "Replacement cost valuation of household services using time-use and occupational wage data is the mainstream approach in the forensic economics literature and is regularly admitted. Contested points are the hours assumed, whether the person actually performed the tasks before the event, and whether the horizon is life expectancy or a shorter period. The [[/guides/household-services-in-personal-injury|household services guide]] describes the records that support each input.",
    relevantServices: ["household-services-valuation", "wrongful-death-economic-loss", "personal-injury-economic-damages"],
    faqs: [
      {
        question: "Is the household services loss measured by what the household actually paid for help?",
        answer:
          "The measure is replacement cost rather than out-of-pocket cost: the lost hours in each task category are multiplied by the local wage of the occupation that would perform that task, whether or not anyone was hired. Where help was hired, the invoices enter the analysis as evidence of the hours and the rate, not as the measure itself.",
      },
      {
        question: "How does the time-use data treat a person who was employed full time?",
        answer:
          "The time-use tables report hours separately by employment status, so the projection for an employed person starts from the hours reported for employed people of the same sex and age, which run below the figures for people outside the labor force but rarely reach zero. The household's own account then corroborates or adjusts the table figure task by task.",
      },
      {
        question: "How does the analysis treat a partial loss of capacity?",
        answer:
          "By task. A person may still cook but no longer be able to do yard work or lift a child. The lost hours are computed for each task category from the functional evidence, so the total reflects what the person actually can and cannot do.",
      },
    ],
    sources: refsToSources(["BLS_ATUS", "BLS_OES", "NCHS_LIFE_TABLES"]),
  },
  {
    slug: "business-valuation-approaches",
    name: "Business Valuation Approaches",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-08-27",
    metaDescription: "A business interest is valued under the income, market, and asset approaches, reconciled to one conclusion under a stated standard of value and valuation date.",
    summary:
      "A business interest is valued under three recognized approaches: the income approach, which converts expected future cash flows into a present value; the market approach, which draws on prices paid for comparable companies or interests; and the asset approach, which values the company's assets net of its liabilities. The valuator applies the approaches that fit the company, reconciles the indications, and states the standard of value and the valuation date.",
    whenUsed:
      "[[/services/business-valuation|Business valuation]] is required in [[/case-types/partnership-and-shareholder-dispute|shareholder and partnership disputes]], in [[/case-types/divorce-and-marital-dissolution|divorce]] where a business interest is marital property, in buy-sell disputes, and in damages matters where a business was destroyed rather than merely interrupted. The approach chosen depends on the company's stage, its earnings history, and the availability of comparable transactions.",
    steps: [
      "Define the engagement: the interest being valued, the valuation date, the standard of value the governing framework requires, and the premise of value, going concern or liquidation",
      "Normalize the historical financial statements by removing non-recurring items, adjusting owner compensation to a market level, and separating non-operating assets",
      "Apply the income approach by projecting cash flows or capitalizing a normalized earnings level, with a discount or capitalization rate built from the company's risk profile",
      "Apply the market approach where comparable transaction or guideline company data exist, and explain the adjustments made for size, growth, and risk",
      "Apply the asset approach where the company's value rests mainly in its assets, or as a floor, and reconcile all indications into a conclusion with stated weights",
      "Consider discounts or premiums for lack of control and lack of marketability where the standard of value and the interest being valued call for them, and document the basis",
    ],
    dataSources: [
      "The company's financial statements, tax returns, general ledger, and budgets",
      "Guideline transaction databases and public company financial data for the market approach",
      "Published cost-of-capital data and Treasury yields for building discount rates",
      "Professional valuation standards from the AICPA and NACVA, which prescribe the engagement definition, the approaches, and the report content",
    ],
    limitations:
      "Valuation conclusions are sensitive to normalization adjustments, the discount rate, and the treatment of owner compensation, and two valuators can reach different conclusions from the same statements. The standard of value changes the answer: fair market value, fair value, and investment value can diverge materially for the same interest. Discounts for lack of control and marketability are the most litigated inputs and must be tied to the interest actually being valued.",
    admissibilityHistory:
      "The three approaches are recognized in professional standards and in the courts, and a valuation that follows the published standards and explains its choices is generally admitted. Exclusions follow valuations that apply a standard of value the governing framework does not use, that rely on projections with no support in the company's history, or that apply discounts by rote. The [[/compare/fair-market-value-vs-fair-value|fair market value versus fair value]] comparison explains the standard-of-value question.",
    relevantServices: ["business-valuation", "divorce-and-marital-financial-analysis", "lost-profits-and-commercial-damages"],
    faqs: [
      {
        question: "Which approach is the right one?",
        answer:
          "Usually more than one is applied and the results are reconciled. An established company with steady earnings supports the income approach; a company with active comparable transactions supports the market approach; a holding company or a business being liquidated points to the asset approach. The report explains why each was or was not used.",
      },
      {
        question: "What is a normalization adjustment?",
        answer:
          "A change to the reported financial statements to show the company's sustainable earning power: removing one-time gains or losses, restating owner salary to what an outside manager would be paid, and separating personal expenses run through the business. Each adjustment is listed and explained.",
      },
      {
        question: "How does the valuation date affect the result?",
        answer:
          "Value is measured as of a specific date using what was known or knowable then. Events after that date are generally not considered unless the governing framework directs otherwise, so the choice of date, often set by the framework or agreed by the parties, can change the conclusion.",
      },
    ],
    sources: refsToSources(["AICPA_SSVS1", "NACVA_STANDARDS", "TREASURY_YIELD"]),
  },
  {
    slug: "lost-profits-but-for-analysis",
    name: "Lost Profits and But-For Analysis",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-12-24",
    metaDescription: "Lost profits are but-for profits minus actual profits over a loss period, net of avoided costs and mitigation, tested for causation, and discounted for risk.",
    summary:
      "Lost profits measure the difference between the profits a business would have earned had the wrongful act not occurred and the profits it actually earned or will earn. The economist builds the but-for scenario from the company's own history, its market, and the terms of the disrupted relationship, subtracts actual results and avoided costs, and reduces future losses to present value.",
    whenUsed:
      "Lost profits are the usual measure in [[/case-types/commercial-contract-dispute|contract disputes]], business interruption claims, and cases in which a business was harmed but continues to operate. Where the business was destroyed, the measure may shift to lost business value, as the [[/guides/lost-profits-vs-lost-business-value|lost profits versus lost business value]] guide explains. The [[/services/lost-profits-and-commercial-damages|lost profits service]] covers both. The same but-for analysis measures a patentee's lost sales and a trade secret owner's actual loss in an [[/services/intellectual-property-damages|intellectual property damages]] claim, where it is set beside a reasonable royalty for the sales the owner cannot show it would have made.",
    steps: [
      "Define the loss period from the date of the wrongful act to the date the business recovered, or would have recovered, or to the end of the disrupted relationship",
      "Establish but-for revenue using a before-and-after comparison, a yardstick comparison to similar businesses or markets unaffected by the act, or the projections the parties themselves relied on before the dispute",
      "Deduct the costs the business avoided by not earning the lost revenue, so that the loss is measured in profits rather than sales, and distinguish fixed costs from variable costs",
      "Account for mitigation: what the business did or reasonably could have done to replace the lost business, and any profits it earned as a result",
      "Test causation for each component of the loss against other events in the period, such as market changes, competition, or management decisions, and exclude losses with other causes",
      "Reduce future lost profits to present value at a rate that reflects the risk of the projected profits, and state the basis for the rate",
    ],
    dataSources: [
      "The company's financial statements, sales records, contracts, and budgets before and after the event",
      "Industry and market data for the yardstick comparison and for testing causation",
      "Correspondence, forecasts, and business plans prepared before the dispute",
      "Treasury yields and published cost-of-capital data for the discount rate",
    ],
    limitations:
      "Lost profits for a new or unestablished business rest on projections without a track record, and [[/jurisdictions/new-business-rule|states differ on how that proof is tested]]; the report must show the basis for each projection. The but-for scenario is a counterfactual, and a projection that ignores the ordinary risks the business faced overstates the loss. Fixed and variable cost classification drives the result and should be documented from the company's own accounting rather than assumed.",
    admissibilityHistory:
      "Lost profits methodology using before-and-after and yardstick approaches is well established in commercial litigation. Reports are excluded when the projection has no foundation in the company's history or market, when avoided costs are not deducted, or when the expert assumes causation rather than analyzing it. Reasonable certainty is the standard most jurisdictions apply to the fact of loss, with more latitude on the amount once the fact is shown.",
    relevantServices: ["lost-profits-and-commercial-damages", "business-valuation", "expert-rebuttal-and-report-review"],
    faqs: [
      {
        question: "What is the difference between lost revenue and lost profits?",
        answer:
          "Lost revenue is the sales the business did not make. Lost profits deduct the costs the business would have incurred to make those sales but avoided. Damages are measured in lost profits, which is why the cost analysis matters as much as the revenue projection.",
      },
      {
        question: "How long can the loss period be?",
        answer:
          "As long as the effect of the wrongful act lasts, which may be the remaining term of a contract, the time needed to rebuild a customer base, or, where the business never recovers, an indefinite period that is usually better handled as lost business value. The report explains the basis for the period chosen.",
      },
      {
        question: "Can a start-up recover lost profits?",
        answer:
          "In many jurisdictions, yes, if the projections rest on evidence such as signed contracts, comparable businesses, or the performance of the business before the event. The analysis is more demanding and the report addresses the risks the business faced directly.",
      },
    ],
    sources: refsToSources(["TREASURY_YIELD", "AAEFE_JLE", "NAFE_JFE"]),
  },
  {
    slug: "mitigation-and-offsets",
    name: "Mitigation and Offsets",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-12-24",
    metaDescription:
      "How do replacement earnings and benefits affect back pay and front pay? Follow a six-month employment loss through reemployment and a future projection.",
    summary:
      "Mitigation and offsets are the deductions that turn a gross loss into a net loss: the earnings the person has earned or can reasonably earn after the event, the profits a business recovered, and, where the governing framework directs, collateral payments such as disability benefits, personal consumption in a death claim, or income taxes. The economist applies each deduction explicitly and separately so counsel can include or exclude it as the law requires.",
    whenUsed:
      "The first question is which amounts, if any, reduce the projected loss. Post-event earnings are netted in [[/services/lost-earnings-and-earning-capacity|lost earnings]] and [[/services/employment-and-wage-loss-damages|employment]] matters; counsel may specify a personal expense deduction in [[/services/wrongful-death-economic-loss|wrongful death]] claims; replacement business is netted in [[/services/lost-profits-and-commercial-damages|lost profits]]; and the treatment of insurance, benefits, and taxes follows the venue's collateral source and tax rules as the [[/guides/collateral-source-rule-explained|collateral source guide]] explains.",
    steps: [
      "Identify post-event earnings from tax returns and pay records and, where the person is not yet working, the earnings the vocational and medical evidence supports over the post-event horizon",
      "Project post-event earnings and benefits on the same basis as but-for earnings, with the same growth assumptions and the same worklife horizon, and net the two streams year by year",
      "In a death claim, check which expenses counsel directs the economist to deduct. Where a table is appropriate, match household size and income to the [[/methods/personal-consumption-tables|personal consumption table]] and state the percentage and its source",
      "Catalog collateral payments in the record, such as disability benefits, workers' compensation, and insurance, and present them separately so counsel can apply the venue's collateral source rule",
      "Where the venue requires after-tax damages, compute the tax on but-for and post-event earnings using the person's filing status and the applicable rates, and present both gross and net figures",
      "Document each offset in its own schedule so the trier of fact can see the gross loss, each deduction, and the net result",
    ],
    dataSources: [
      "Post-event tax returns, pay records, and benefit statements",
      "BLS Consumer Expenditure Surveys for personal consumption shares by household size and income",
      "Disability, workers' compensation, and insurance benefit records in the file",
      "Federal and state tax rate schedules for after-tax presentations where required",
    ],
    workedExample: {
      heading: "What changes when a replacement job starts during the back pay period?",
      assumptions:
        "Assume the original job paid $5,000 a month plus $500 in employer contributions. After two months without work, the employee started a job paying $4,000 plus $400 in monthly contributions. The valuation date falls at the end of month six. Counsel requests a separate six-month front pay scenario at unchanged rates.",
      caption: "Pay and benefit differences before and after the valuation date",
      columns: ["Period", "Calculation", "Difference before tax"],
      rows: [
        { label: "Months 1 and 2 without work", cells: ["2 × ($5,000 + $500)", "$11,000"] },
        { label: "Months 3 through 6 with replacement work", cells: ["4 × ($5,500 − $4,400)", "$4,400"] },
        { label: "Back pay and benefits through month 6", cells: ["$11,000 + $4,400", "$15,400"] },
        { label: "Months 7 through 12, projected front pay and benefits", cells: ["6 × ($5,500 − $4,400)", "$6,600 before discounting"] },
      ],
      check:
        "Check the termination date, the first day at the replacement job and the effective date of each benefit against payroll and plan records. One month without the replacement contribution would increase the past shortfall by $400. The projection assumes the gap continues. If pay and benefits catch up earlier, shorten the schedule and discount only the future differences.",
    },
    limitations:
      "Mitigation is a legal concept as well as an economic one: whether a person was required to accept particular work, or a business to take particular steps, is for counsel and the trier of fact, and the economist's role is to quantify the alternatives. Personal consumption percentages vary by method and data source, and the report should show the result under the alternatives when the deduction is contested. Collateral source and tax treatment differ by venue, so the report presents each offset separately rather than folding it into a single number.",
    admissibilityHistory:
      "Netting post-event earnings and deducting personal consumption in death claims are standard components of a damages calculation and are routinely admitted. Disputes arise over whether the post-event earnings assumed are supported by the vocational and medical evidence, over the consumption percentage, and over whether a deduction the venue prohibits was taken. A report that keeps every offset visible and separate is the practical safeguard.",
    relevantServices: [
      "lost-earnings-and-earning-capacity",
      "wrongful-death-economic-loss",
      "employment-and-wage-loss-damages",
      "lost-profits-and-commercial-damages",
    ],
    faqs: [
      {
        question: "Does the economist decide whether the plaintiff mitigated adequately?",
        answer:
          "No. The economist quantifies the post-event earnings the evidence supports and, where the parties dispute what the person could have earned, presents the loss under each version. Whether the person's efforts were reasonable is a question for the trier of fact.",
      },
      {
        question: "What is a personal consumption deduction?",
        answer:
          "The share of a decedent's income that the decedent would have spent on personal needs rather than on the household. It is deducted in a wrongful death claim because the survivors' loss is the support they would have received, not the decedent's gross income. The percentage comes from household expenditure data and depends on household size and income.",
      },
      {
        question: "How are after-tax damages computed when the venue requires them?",
        answer:
          "Where the venue requires after-tax figures, the economist computes tax on both the but-for and post-event streams from the person's filing status and presents gross and net figures side by side so the effect of the adjustment is visible. Where the venue prohibits tax evidence, gross figures are presented alone.",
      },
    ],
    sources: refsToSources(["BLS_CEX", "RESTATEMENT_TORTS_920A", "BLS_CPS", "BLS_ECEC"]),
  },
  {
    slug: "personal-consumption-tables",
    name: "Personal Consumption Deduction",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-09-07",
    dateModified: "2026-12-24",
    metaDescription:
      "How does a personal maintenance deduction change a wrongful death calculation? Compare two expense definitions applied to the same household income.",
    summary:
      "A decedent would have spent part of the household's income on personal needs, and the survivors' loss of support excludes that share. The personal consumption deduction is the percentage of income the decedent would have consumed personally, read from published tables built on household expenditure data and stratified by household size and income, applied to the projected earnings in a wrongful death claim, and stated with its source so the percentage can be tested.",
    whenUsed:
      "When counsel requests a support calculation, the economist identifies the personal expenses to deduct under the supplied instructions. The calculation can cover the earnings component of a [[/services/wrongful-death-economic-loss|wrongful death economic loss]] analysis, the lost financial support in a [[/case-types/wrongful-death|wrongful death]] case whatever its cause, and the survivors' share of a self-employed decedent's income once the owner's labor has been separated from the return on the business. Keep the decedent's own earnings between injury and death separate from future support. The [[/guides/wrongful-death-damages-explained|wrongful death guide]] explains the two measures.",
    steps: [
      "Establish the household on the date of death: the number of members, their ages, and the household's total income from all earners, from the tax returns and the family's account",
      "Select the published personal consumption table that matches the decedent's role, and read the percentage for a household of that size at that income level; the tables report consumption as a share of the decedent's own income or of household income, and the report says which basis it used",
      "Decide what the percentage is applied to: the decedent's projected earnings and benefits alone, or the decedent's earnings within the household's combined income, and keep the basis consistent with the table",
      "Apply the percentage year by year to the projected earnings, adjusting it where the household's composition changes over the projection, for example when a child reaches majority and the household becomes smaller",
      "Leave household services, retirement income shared with a spouse, and the value of guidance and care outside the deduction unless the governing framework directs otherwise, and say so",
      "Present the net support figure alongside the gross earnings figure and the percentage, with a sensitivity line for the alternative percentage the other side is likely to argue",
    ],
    dataSources: [
      "Published personal consumption tables derived from the BLS Consumer Expenditure Surveys, stratified by household size and income",
      "The household's tax returns, for the income level and the number of earners",
      "The family's account of household composition on the date of death and the ages of dependents",
      "Current United States life tables, for the horizon over which support to a spouse runs",
    ],
    workedExample: {
      heading: "How do personal maintenance and personal consumption change the result?",
      assumptions:
        "Assume a sole earner would have brought home $72,000 over one year. Counsel asks for two alternatives. The first counts $12,000 of the earner's own necessary expenses as personal maintenance. The second also counts $6,000 of discretionary personal spending. These are assumed categories for this household, not legal definitions or published averages.",
      caption: "Annual support under two instructions for the same sole earner",
      columns: ["Instruction", "Personal spending deducted", "Income left for support"],
      rows: [
        { label: "Maintenance only", cells: ["$12,000", "$72,000 − $12,000 = $60,000"] },
        { label: "Broader personal consumption", cells: ["$12,000 + $6,000 = $18,000", "$72,000 − $18,000 = $54,000"] },
      ],
      check:
        "The $6,000 difference comes entirely from the disputed purchases. Trace those items to the household budget and check who benefited from them. If a dependent leaves home, revisit shared expenses for that year. Before using a published percentage, match the table's income definition to the earnings figure. Keep unpaid household work on a separate schedule.",
    },
    limitations:
      "The tables describe how an average household of a given size and income divides its spending, not how this household did. A decedent with unusual personal expenses, or one who spent very little on personal needs, is an argument from the record, and the report presents the table figure and explains any departure rather than substituting an undocumented percentage. The percentage also depends on the basis: a share of the decedent's own income and a share of the household's combined income are different numbers, and applying one basis's percentage to the other basis's income is the most common error in the deduction. Because the percentage scales the entire earnings figure, a difference of a few points moves the total materially, so the [[/methods/present-value-and-discounting|present value]] schedule should show the result under the contested alternatives.",
    admissibilityHistory:
      "The report should distinguish the income available to the household from the part that would have supported the survivors. Counsel supplies the applicable measure and any instructions on personal expenses. Disputes concern the size of the percentage, the table and edition used, whether the basis matched the income it was applied to, and whether household services were wrongly reduced along with earnings. A report that names the table, states the household size and income it read, and shows the alternative percentage is positioned to be examined on the merits, and the [[/guides/how-to-rebut-an-economic-damages-report|rebuttal guide]] lists the questions an opposing economist will ask.",
    relevantServices: ["wrongful-death-economic-loss", "lost-earnings-and-earning-capacity", "expert-rebuttal-and-report-review"],
    faqs: [
      {
        question: "Is personal consumption deducted from household services too?",
        answer:
          "No. Household services are valued at the cost of replacing the work the decedent did for others in the household, and the decedent's own consumption of those services is already excluded by the way the hours are counted. The deduction applies to the earnings the decedent would have shared, not to the services.",
      },
      {
        question: "Why is the deduction a smaller percentage for a larger household?",
        answer:
          "Because the same income is spread across more people. Expenditure data show that each member's personal share of household spending falls as the household grows, and that the share also falls as income rises, since a larger part of a high income is saved or spent on the household as a whole. The tables reflect both patterns.",
      },
      {
        question: "Does the deduction change when the decedent was the household's only earner?",
        answer:
          "The basis changes, not the principle. With one earner the decedent's income and the household's income are the same figure, so the percentage is read from the table on that basis. With two earners the decedent's consumption is a share of the combined income, and the report either uses a table built on that basis or converts the percentage before applying it.",
      },
    ],
    sources: refsToSources(["BLS_CEX", "BLS_CPS", "NCHS_LIFE_TABLES"]),
  },
  {
    slug: "earnings-growth-rate-selection",
    name: "Earnings Growth Rate Selection",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-09-14",
    dateModified: "2026-09-14",
    metaDescription: "The growth rate carrying an earnings base forward is chosen from published wage series and the person's career stage, in the same terms as the discount rate.",
    summary:
      "The growth rate is the annual percentage by which the economist carries a documented earnings base forward over the projection, and it has three possible components: general wage inflation, which every worker's pay tends to follow; the real gain that comes with experience early in a career; and any documented step, such as a promotion or a licensing milestone, specific to the person. The rate is drawn from published wage series and the person's record, stated in the same nominal or real terms as the discount rate, and shown year by year so the assumption can be tested.",
    whenUsed:
      "A growth rate enters every projection that runs more than a year into the future: the but-for and post-event streams in a [[/services/lost-earnings-and-earning-capacity|lost earnings and earning capacity]] analysis, the decedent's earnings in a [[/services/wrongful-death-economic-loss|wrongful death]] claim, the front pay period in an [[/services/employment-and-wage-loss-damages|employment matter]], and the replacement wages behind a household services figure. The [[/methods/wage-growth-and-earnings-projection|earnings projection]] page describes the projection as a whole; this page concerns the one input that compounds across every year of it.",
    steps: [
      "Fix the earnings base first, from several years of tax returns and pay records, so the growth rate is applied to a representative figure rather than to a single high or low year",
      "Decide the terms: a nominal rate that includes expected inflation paired with a nominal discount rate, or a real rate paired with a real discount rate, and never one of each",
      "Read the general component from a long-run published wage series for the economy or for the person's industry, using a window long enough to average out a single unusual period of inflation",
      "Add a career-stage component only where the person was early in a career, from age-earnings profiles for the person's education and occupation, and taper it as the person approaches the age at which earnings in that occupation plateau",
      "Add a person-specific step only where a document supports it: a signed offer, a collective bargaining schedule, a licensing exam passed, or an employer's written promotion path",
      "Apply the same general rate to the post-event stream so the two sides of the comparison are measured on one footing, and show the loss under an alternative rate where the rate is contested",
    ],
    dataSources: [
      "BLS Employment Cost Index, for the growth of wages and salaries by industry and occupation group over long windows",
      "BLS Current Population Survey earnings series, for the growth of median weekly earnings by age, sex, and education",
      "BLS Consumer Price Index, for the inflation component that separates a nominal rate from a real rate",
      "Census American Community Survey earnings by age, education, and occupation, for the age-earnings profile behind the career-stage component",
      "The person's own pay history and any employer schedule, offer, or union contract that documents a specific step",
    ],
    limitations:
      "The rate compounds, so a small difference sustained over a long horizon becomes a large difference in the present value, and a rate drawn from a short or unusual window can carry a period of high or low inflation across decades where it does not belong. The person's own past raises are evidence of career stage but not of the future: a run of promotions early in a career says the person was on the rising part of the profile, not that the rise would continue at that pace. The growth rate is also inseparable from the [[/methods/present-value-and-discounting|discount rate]]: it is the gap between the two, the net rate, that moves the present value, so the report states the pair together and the [[/compare/net-vs-gross-discount-rate|net versus gross discount rate]] comparison explains why either one read alone can mislead.",
    admissibilityHistory:
      "Growth rates drawn from published wage series and stated alongside the discount rate are routinely admitted. Challenges follow a rate that embeds an undocumented promotion path, a rate inconsistent in its terms with the discount rate, a career-stage gain applied to a person past the age at which the occupation's earnings level off, or a but-for stream grown at one rate and a post-event stream grown at another. A report that names the series, the window, the components, and the terms, and that shows the loss under the alternative rate the other side is likely to argue, is positioned to be examined on the merits, and the [[/guides/how-to-rebut-an-economic-damages-report|rebuttal guide]] lists the questions an opposing economist will ask.",
    relevantServices: ["lost-earnings-and-earning-capacity", "wrongful-death-economic-loss", "employment-and-wage-loss-damages", "expert-rebuttal-and-report-review"],
    faqs: [
      {
        question: "Should the growth rate include inflation?",
        answer:
          "Either way is sound, so long as the discount rate is stated in the same terms. A nominal growth rate that includes expected inflation is paired with a nominal discount rate drawn from market yields; a real growth rate that excludes it is paired with a real discount rate. Mixing the two overstates or understates the present value by the whole inflation component.",
      },
      {
        question: "Why not project from the person's own past raises?",
        answer:
          "Because past raises describe where the person was on the age-earnings profile, not where the profile goes next. A young worker's rapid early gains reflect the steep part of the curve, and carrying that pace across a full career would project earnings no occupation delivers. The report uses the person's history to place the person on the profile and the published series to carry the profile forward.",
      },
      {
        question: "Is the growth rate the same for every year of the projection?",
        answer:
          "Usually not. The general component is constant, but the career-stage component tapers as the person approaches the age at which earnings in the occupation level off, and a documented step enters in the year the document dates it. The schedule shows the rate applied in each year so the taper is visible.",
      },
    ],
    sources: refsToSources(["BLS_ECI", "BLS_CPS", "BLS_CPI", "CENSUS_ACS"]),
  },
  {
    slug: "total-offset-method",
    name: "Total Offset Discounting",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-09-21",
    dateModified: "2026-09-21",
    metaDescription: "Under the total offset method the growth rate and the discount rate are assumed to cancel, so future losses are summed in today's dollars without discounting.",
    summary:
      "The total offset method is a present value convention under which the rate at which future losses would have grown and the rate at which they are discounted are assumed to be equal, so the two cancel and the present value of a future loss stream is the sum of the annual losses stated in the dollars of the valuation date. It replaces two contested inputs with one assumption, that the net discount rate is zero, and it is directed by decision or statute in a few venues and offered as an alternative presentation elsewhere.",
    whenUsed:
      "The method enters a report in two ways. Where the governing framework directs it, as the highest court of Pennsylvania has done for future lost earnings, the economist applies it as the venue's rule and shows the market-rate alternative only where counsel asks for it. Elsewhere it is one presentation among several: a [[/services/lost-earnings-and-earning-capacity|lost earnings]] or [[/services/wrongful-death-economic-loss|wrongful death]] schedule can be shown under a market discount rate and again under total offset so the trier of fact can see what the net rate assumption is worth, and a [[/services/personal-injury-economic-damages|personal injury]] report with several loss categories can apply the convention to the wage stream while discounting medical costs at their own net rate. The [[/methods/present-value-and-discounting|present value]] page explains the general mechanics the convention short-cuts.",
    steps: [
      "Fix the annual loss in the dollars of the valuation date, from the earnings base the tax returns and pay records establish, net of the post-event earnings and offsets that apply in the venue",
      "Fix the horizon: the worklife expectancy for an earnings stream, the life expectancy or the joint life expectancy for support and household services, from the published tables",
      "State the convention explicitly: full total offset, under which the nominal growth rate and the nominal discount rate cancel, or partial offset, under which only the inflation components cancel and a real growth rate and a real discount rate remain",
      "Sum the annual losses over the horizon without growing or discounting them, so the present value is the annual loss multiplied by the number of years, adjusted for any partial-offset residual",
      "Show, on the same schedule, the historical relationship between wage growth and low-risk yields over a stated window, so the reader can see whether a net rate of zero describes the period the report relies on",
      "Present the result beside a market-rate present value where the venue does not direct the convention, and state which figure the report adopts and why",
    ],
    dataSources: [
      "BLS Employment Cost Index and Current Population Survey earnings series, for the historical growth of wages the convention assumes the discount rate offsets",
      "Treasury par yield curve rates, for the low-risk yields the convention assumes the growth rate offsets",
      "BLS Consumer Price Index, for separating the inflation component in a partial-offset presentation",
      "The person's pay records and tax returns, for the annual loss the convention multiplies over the horizon",
      "Published worklife and life tables, for the horizon",
    ],
    limitations:
      "The convention is an empirical claim, not a law of arithmetic: over some historical windows wage growth has run close to low-risk yields and over others it has not, and a report that adopts a net rate of zero has adopted a position about the future that the market data may or may not support. Because nothing is discounted, the result scales directly with the horizon, so an error in the worklife or life expectancy input moves the total by the full annual loss for every year added or removed. The convention also treats every loss category alike, when medical costs, replacement wages for household work, and earnings have each grown at their own rate; the [[/compare/net-vs-gross-discount-rate|net versus gross discount rate]] comparison explains why a single net rate can misstate a mixed stream. Where the venue does not direct the convention, a report that adopts it without showing the market-rate alternative invites the argument that it was chosen for the size of its result.",
    admissibilityHistory:
      "Courts that direct the convention treat it as the rule of the venue, and a report that follows it there is examined on its inputs rather than on the choice of method. The Supreme Court, in a federal maritime case, declined to prescribe any single discounting approach, described the total offset assumption as one a trier of fact may accept where the evidence supports it, and left the choice of rate to the record, so in federal practice the convention is admissible as one supported approach rather than as a required one. Challenges follow a report that applies the convention in a venue that requires market-rate discounting, that mixes a nominal loss stream with a partial-offset residual, or that adopts a net rate of zero for medical costs whose growth the record shows outrunning yields. A report that names the convention, shows the historical relationship it assumes, and presents the alternative is positioned to be examined on the merits, and the [[/guides/how-to-rebut-an-economic-damages-report|rebuttal guide]] lists the questions an opposing economist will ask.",
    relevantServices: ["lost-earnings-and-earning-capacity", "wrongful-death-economic-loss", "personal-injury-economic-damages", "expert-rebuttal-and-report-review"],
    faqs: [
      {
        question: "Does total offset mean the future losses are simply added up?",
        answer:
          "Yes, once each annual loss is stated in the dollars of the valuation date. The convention assumes that the growth the loss would have shown and the interest a present award would earn cancel each other, so the present value is the annual loss multiplied by the years in the horizon, with no growth applied and no discount taken.",
      },
      {
        question: "What is the partial offset variant?",
        answer:
          "A version under which only the inflation components cancel. The economist removes expected inflation from both the growth rate and the discount rate, and the real rates that remain are applied as a small net rate, positive or negative, rather than assumed to be zero. It keeps the convention's simplicity for the inflation question while leaving the real growth and the real return visible.",
      },
      {
        question: "Can a report use total offset where the venue does not require it?",
        answer:
          "It can, as a stated assumption beside the market-rate figure. The report shows the historical window over which wage growth and low-risk yields tracked each other, says which figure it adopts, and lets the trier of fact weigh the assumption. A report that presents the convention alone, in a venue that has not adopted it, has left its largest assumption unexplained.",
      },
    ],
    sources: refsToSources(["KACZKOWSKI_V_BOLUBASZ", "JONES_LAUGHLIN_PFEIFER", "TREASURY_YIELD", "BLS_ECI"]),
  },
  {
    slug: "below-market-discount-rate",
    name: "Below-Market Discount Rate",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-09-28",
    dateModified: "2026-09-28",
    metaDescription: "The below-market discount rate removes expected inflation from both growth and discounting and applies a small real rate to real losses; here is how it is set.",
    summary:
      "The below-market discount rate is a present value convention under which future losses are projected without the inflation component of wage growth and discounted at a real rate of return, the yield on low-risk investments less expected inflation, rather than at the full market rate. It rests on the observation that a market interest rate contains a payment for the inflation the future losses will also carry, so removing inflation from both sides leaves the real growth of earnings against the real return on the award, a net rate that has historically been small and positive.",
    whenUsed:
      "The convention is one of the three ways a report can state the relationship between growth and discounting, between the full market-rate method the [[/methods/present-value-and-discounting|present value]] page describes and the [[/methods/total-offset-method|total offset]] assumption that the two cancel entirely. It is the approach the Supreme Court described, in a federal maritime case, as an acceptable way to compute the present value of lost earnings, and it is used in [[/services/lost-earnings-and-earning-capacity|lost earnings]], [[/services/wrongful-death-economic-loss|wrongful death]], and [[/services/personal-injury-economic-damages|personal injury]] reports wherever the venue permits the economist to choose the method. Its practical appeal is that it separates the inflation question, which the parties rarely dispute in principle, from the real growth and real return questions, which they do, and puts the report's assumption about the future in a single small number the trier of fact can weigh. The [[/compare/net-vs-gross-discount-rate|net versus gross discount rate]] comparison explains how the same net rate can be reached from nominal inputs.",
    steps: [
      "State the annual loss in the dollars of the valuation date, from the earnings base the pay records and tax returns establish, net of the post-event earnings and offsets the venue applies",
      "Project the loss forward at a real growth rate: the rate at which earnings for the person's occupation, age, and education have grown in excess of price inflation over a stated historical window, from the published earnings and price series",
      "Derive the real discount rate: the yield on low-risk government securities of maturities matching the loss horizon, less the expected inflation the same market prices in, or the yield on inflation-protected securities read directly",
      "Fix the horizon from the published worklife or life tables and discount each year's real loss at the real rate to the valuation date",
      "Show the historical window the real growth and real return figures come from, and the net rate they imply, so the reader can see what the report assumes about the future",
      "Present the result beside the market-rate figure where the venue permits either, and state which the report adopts and why",
    ],
    dataSources: [
      "Treasury par yield curve rates and the yields on inflation-protected Treasury securities, for the nominal and real risk-free returns",
      "BLS Consumer Price Index, for the inflation component removed from both sides",
      "BLS Employment Cost Index and Current Population Survey earnings series, for the real growth of earnings over the historical window",
      "The person's pay records and tax returns, for the annual loss the convention grows and discounts",
      "Published worklife and life tables, for the horizon",
    ],
    limitations:
      "The convention removes inflation but does not remove judgment: the real growth rate and the real discount rate each depend on the historical window chosen, and the net rate they imply can move from near zero to two or three percentage points depending on the decades included. Because the net rate is small, a change of a fraction of a point moves a long-horizon present value materially, so the sensitivity of the result to the window matters more here than under a market-rate method where the gross figures are larger and the difference between them more stable. The convention also assumes the loss stream and the discount rate share a common inflation component, which holds for wages but not necessarily for medical costs or replacement services, whose prices have grown at their own rates; a mixed stream needs a separate real growth rate for each component. Where the venue directs a market rate or the total offset, the convention is presented as an alternative rather than adopted.",
    admissibilityHistory:
      "The Supreme Court, in a federal maritime case, reviewed the methods available for discounting lost future earnings, described the below-market approach as one a court may adopt, and left the choice of the real rate to the evidence in the record while observing that a rate within a modest positive range would be difficult to fault. Federal courts applying that guidance have accepted reports that state the real growth rate, the real discount rate, and the window each comes from, and have excluded or discounted reports that asserted a net rate without support. State courts that have not adopted a rule of their own generally admit the convention as a matter of method and leave the rate to cross-examination. The challenges that succeed target the inputs: a historical window selected for the net rate it produces, a real growth rate for the whole economy applied to an occupation whose earnings have grown more slowly, or a real discount rate taken from a single date rather than a horizon-matched curve. A report presented in a [[/case-types/personal-injury/new-jersey|New Jersey personal injury matter]], or in any venue, that names the window, shows the series, and presents the market-rate alternative is positioned to be examined on those inputs, and the [[/guides/how-to-rebut-an-economic-damages-report|rebuttal guide]] lists the questions an opposing economist will ask about them.",
    relevantServices: ["lost-earnings-and-earning-capacity", "wrongful-death-economic-loss", "personal-injury-economic-damages", "employment-and-wage-loss-damages"],
    faqs: [
      {
        question: "What is a real rate of return and where does it come from?",
        answer:
          "A real rate is the return on an investment after the inflation it will experience is removed. The economist takes it from low-risk government securities, either by subtracting the expected inflation the market prices in from the nominal yield or by reading the yield on inflation-protected securities directly, and matches the maturities to the years of the loss.",
      },
      {
        question: "Is the below-market rate the same thing as the total offset assumption?",
        answer:
          "No. Total offset assumes the growth and discount rates cancel completely, so nothing is grown or discounted. The below-market convention removes only the shared inflation component and keeps the real growth of earnings and the real return on the award as separate, stated inputs, which usually leaves a small positive net rate rather than zero.",
      },
      {
        question: "Which historical window fixes the real growth and real discount rates?",
        answer:
          "The one the report states and defends. A longer window smooths out unusual decades; a shorter one reflects recent conditions. The economist shows the net rate under the chosen window and how it would change under the alternatives, because a window selected for the result it produces is the first thing an opposing economist tests.",
      },
    ],
    sources: refsToSources(["JONES_LAUGHLIN_PFEIFER", "TREASURY_YIELD", "BLS_CPI", "BLS_ECI"]),
  },
  {
    slug: "age-earnings-profile",
    name: "Age-Earnings Profile",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-10-05",
    dateModified: "2026-10-05",
    metaDescription: "The age-earnings profile shapes a lost earnings projection to the rise, plateau, and decline of earnings over a working life; here is how it is built and used.",
    summary:
      "The age-earnings profile is the pattern of average earnings by age for workers who share an education level, an occupation, or both: earnings rise steeply through the twenties and thirties as skills and tenure accumulate, flatten through the middle years, and level off or decline toward the end of a working life. In a lost earnings projection the profile replaces a single flat growth rate with a path that reflects where the person stood on that curve at the event and how earnings for people like them move from there, so that a young worker's projection carries the real raises that experience would have brought and an older worker's does not.",
    whenUsed:
      "The profile is used whenever the person's own earnings history is too short, too early, or too disrupted to show how their earnings would have developed: a worker in their twenties whose first full-time years understate their capacity, a student or recent graduate with no history at all, a person returning to work after a long absence, or a career that was changing at the time of the event. It supplements, and does not replace, the economy-wide growth rate the [[/methods/earnings-growth-rate-selection|growth rate selection]] method chooses: the profile supplies the real movement along the curve that comes with age and experience, and the growth rate supplies the movement of the whole curve over time. The [[/methods/wage-growth-and-earnings-projection|earnings projection]] method shows where the two are combined, and the [[/guides/how-lost-earnings-are-calculated|lost earnings guide]] places the result in the full claim. The profile is most often applied in [[/services/lost-earnings-and-earning-capacity|lost earnings]], [[/services/personal-injury-economic-damages|personal injury]], and [[/services/wrongful-death-economic-loss|wrongful death]] reports, and in employment matters where front pay runs for a young plaintiff.",
    steps: [
      "Fix the person's position on the curve at the event: age, completed education, and the occupation or occupational group the record supports, from the pay records, the transcripts, and the employment history",
      "Select the published cross-section of earnings by age for that education level or occupation, from the household survey or the decennial and annual census series, and state the year and the definition of earnings the series uses",
      "Convert the cross-section to a path: the ratio of average earnings at each later age to average earnings at the person's current age gives the real increase experience would bring, independent of economy-wide growth",
      "Anchor the path to the person: scale the published curve to the person's actual earnings at the event where a history exists, or to the entry earnings for the occupation where it does not, and state which anchor was used",
      "Apply the economy-wide growth rate on top of the profile for each year, so that the projection carries both the movement along the curve and the movement of the curve",
      "Carry the profile to the worklife horizon and discount, and show the projection with and without the profile so the reader can see what the shape contributes",
    ],
    dataSources: [
      "Current Population Survey earnings by age, sex, and educational attainment, for the cross-sectional profile",
      "American Community Survey earnings by age, education, and occupation, for a finer occupational or geographic cut",
      "Occupational Employment and Wage Statistics, for the entry and experienced wage levels that bound an occupation's curve",
      "The person's pay records, tax returns, transcripts, and employment history, for the anchor and the position on the curve",
      "Published worklife tables, for the horizon the profile runs to",
    ],
    limitations:
      "A cross-sectional profile compares different people at different ages in one year, not the same person over time, so it carries the assumption that today's fifty-year-olds show what today's thirty-year-olds will earn at fifty; where an occupation is changing, the assumption can fail in either direction. The published curves are averages for broad groups, and a person whose earnings at the event were well above or below the group's average needs an anchoring decision that the report has to state and defend: scaling the whole curve to the person preserves their relative position for life, while converging toward the group average assumes the gap would have closed, and the two produce different totals. The profile also interacts with the growth rate: a report that applies a profile built from a series that already embeds real growth, and then adds an economy-wide real growth rate on top, has counted the same raises twice. Finally, the late-career decline in a cross-section partly reflects who is still working at those ages rather than falling pay for those who are, and the report says how it treated that portion of the curve.",
    admissibilityHistory:
      "Courts have long accepted that a young plaintiff's earnings would have grown with experience and have admitted projections that model the growth from published data rather than from the person's own short history, provided the data are identified and the method is explained. The challenges that succeed are about the inputs: a profile drawn for a different education level than the record supports, an occupation assumed from aspiration rather than evidence, a curve for all workers applied to a person in a field with a flatter path, or the double counting of real growth described above. Reports that present the projection with and without the profile, state the anchor, and tie the education and occupation assumptions to the transcripts and the work history have generally been examined on cross rather than excluded, in a [[/case-types/personal-injury/california|California personal injury matter]] as elsewhere. The [[/guides/how-to-rebut-an-economic-damages-report|rebuttal guide]] lists the questions an opposing economist asks about a profile, and nearly all of them concern the anchor and the double count.",
    relevantServices: ["lost-earnings-and-earning-capacity","personal-injury-economic-damages","wrongful-death-economic-loss","employment-and-wage-loss-damages"],
    faqs: [
      {
        question: "Why does a young worker's projection need an age-earnings profile?",
        answer:
          "Because their earnings at the event understate what they would have earned in mid-career. A flat growth rate carries forward entry-level pay with only economy-wide raises, while the profile adds the real increases that come with experience and tenure, which the published data show are largest in the first decades of a working life.",
      },
      {
        question: "How does the economist anchor a published profile to a specific person?",
        answer:
          "By scaling the curve to the person's actual earnings at the event where a history exists, or to the occupation's entry wage where it does not, and stating the choice. Whether the person's gap above or below the group average is held for life or allowed to close is a separate stated assumption, and the report shows the result under the one adopted.",
      },
      {
        question: "Can the age-earnings profile be combined with an economy-wide growth rate?",
        answer:
          "Yes, and it usually is, provided the two measure different things. The profile supplies the real movement along the curve from experience; the growth rate supplies the movement of the whole curve over time. The report checks that the series behind the profile does not already embed real growth, which would count the same raises twice.",
      },
    ],
    sources: refsToSources(["BLS_CPS","CENSUS_ACS","BLS_OES"]),
  },
  // Transfer pricing (owner request 2026-10-05): the specified methods of the
  // section 482 regulations and their OECD counterparts. The name ends in
  // "Methodology" so the <title> reads "Transfer Pricing Methodology" rather
  // than "Transfer Pricing Methods Method".
  {
    slug: "transfer-pricing-methods",
    name: "Transfer Pricing Methodology",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-10-05",
    dateModified: "2026-10-05",
    metaDescription: "Transfer pricing methods test an intercompany price against comparable prices, margins, or profits; the best method rule picks the most reliable for the facts.",
    summary:
      "Transfer pricing methodology is the set of methods used to test whether a price charged between companies under common control matches what unrelated parties would have agreed to. Some methods compare the price itself with prices in comparable uncontrolled transactions; some compare the gross margin a reseller or a manufacturer earned with the margins of comparable independent firms; some compare the operating profit of the simpler party with the profits of comparable companies; and the profit split divides the combined profit by each party's contribution. The best method rule selects the method that gives the most reliable measure of an arm's length result on the facts, and where several comparables are equally reliable the result is a range, narrowed to the interquartile range when the comparables are inexact.",
    whenUsed:
      "The methodology applies wherever an intercompany price is in question: [[/case-types/tax-and-transfer-pricing-dispute|an IRS examination]] or a [[/guides/transfer-pricing-disputes-explained|transfer pricing dispute]] in the Tax Court, a state audit of related-party royalties and fees, a mutual agreement proceeding between two tax authorities, and commercial litigation in which a price between affiliates moved profit away from a minority owner, a joint venture partner, a buyer, or a spouse, as in a [[/case-types/partnership-and-shareholder-dispute|shareholder dispute]] or a [[/case-types/divorce-and-marital-dissolution|divorce]] involving a business with foreign affiliates. The regulations specify the methods by the kind of transaction: for tangible goods, the comparable uncontrolled price, resale price, cost plus, comparable profits, and profit split methods; for intangibles, the comparable uncontrolled transaction, comparable profits, and profit split methods, applied to royalties as the [[/guides/intercompany-royalty-rates-in-litigation|intercompany royalty guide]] describes; and for services, a parallel set that includes a services cost method under which certain routine support services may be charged at cost. Once the arm's length price is established, the restated profit feeds a [[/services/business-valuation|business valuation]] or a [[/services/lost-profits-and-commercial-damages|commercial damages]] calculation.",
    steps: [
      "Delineate the controlled transactions from the intercompany agreements, invoices, and general ledger entries, and test the written terms against the parties' conduct, since a contractual allocation of risk is respected only where the conduct is consistent with it",
      "Perform the functional analysis: which company performs the research, manufacturing, marketing, distribution, and support functions, which owns or controls the valuable intangibles and other assets, and which bears and controls the market, inventory, credit, and currency risks",
      "Evaluate each specified method for the type of transaction under the best method rule, weighing the degree of comparability and the completeness and accuracy of the data and assumptions, and state why each alternative was rejected",
      "For a one-sided method (the comparable profits method or its OECD counterpart, the transactional net margin method, and the resale price or cost plus method), select the tested party, ordinarily the least complex participant and one that owns no valuable intangibles, and for the comparable profits method a profit level indicator suited to its functions, such as an operating margin for a distributor or a markup on total costs for a contract manufacturer or a service provider; the profit split has no tested party, because it evaluates the contributions of both sides",
      "Search for comparables with stated screens on industry, functions, independence, and data availability, document the rejected candidates as carefully as the accepted ones, and make the comparability adjustments the data support, such as balance sheet adjustments for differences in receivables, payables, and inventory",
      "Compute the comparables' results over a period of several years, establish the arm's length range, ordinarily the interquartile range where the comparables are not exact, and compare the tested party's result with it",
      "Where the result falls outside the range, quantify the adjustment to the point the framework uses, ordinarily the median for a federal tax adjustment, and express it as the price, royalty, or profit the dispute concerns; in a commercial matter, carry the restated figure into the damages or valuation schedule",
      "Show the sensitivity of the result to the method, the tested party, the comparable set, and the adjustments, so the reader can see which choices drive the conclusion",
    ],
    dataSources: [
      "Intercompany agreements, invoices, transfer pricing policies, and the general ledger entries that record the controlled transactions",
      "Legal-entity and segmented financial statements, which isolate the profit of the business activity the controlled transactions belong to",
      "Financial data on independent companies from commercial databases of company filings, for the comparables search under the profit-based methods",
      "License agreements between unrelated parties disclosed in public filings and collected in licensing databases, for royalty benchmarks",
      "The group's contemporaneous transfer pricing documentation and any advance pricing agreement, which show the method the group itself applied",
      "The Treasury regulations under section 482 and the OECD Transfer Pricing Guidelines, which define the methods, the comparability factors, and the range",
    ],
    limitations:
      "Every method rests on comparables that differ from the controlled transaction in some respect, and the reliability of the result falls as the differences, and the adjustments needed to bridge them, grow. The comparable profits method is the one the IRS's own advance pricing agreement reports show applied most often, because data on independent public companies are available, but it tests the profit of a whole tested party rather than the price of a specific transaction, so a tested party whose results were driven by a downturn, a start-up phase, or a product failure can look mispriced when it is not, and a mispriced one can look reasonable in a good year. The comparable set is only as good as its screens, and a set assembled to place the tested party within the range proves nothing. Ranges can be wide, and the point within the range that a dispute turns on is a question of method and law as much as of data. The profit split depends on a measure of each party's relative contribution that is rarely observable directly, and capitalized spending used as a proxy for the value of intangibles carries its own assumptions about useful lives. Finally, the regulations and the OECD Guidelines are tax rules: outside a tax forum an arm's length result is evidence of what unrelated parties would have done, not the measure a contract or a fiduciary duty prescribes, as the [[/guides/transfer-pricing-disputes-explained|transfer pricing disputes guide]] explains.",
    admissibilityHistory:
      "The methods are prescribed by the Treasury regulations and described in the OECD Guidelines, so a challenge seldom attacks a method as such; it attacks the choice of method under the best method rule, the tested party, the comparables, the adjustments, or the point in the range. In the Tax Court, transfer pricing cases are tried to a judge, and each expert's written report is received as that expert's direct testimony, so the report itself is the evidence the court weighs, and the court may adopt either side's analysis, adjust it, or reach its own result from the evidence. In a district court, a commercial dispute that relies on a transfer pricing analysis meets the ordinary reliability standard for expert testimony, and the questions are the familiar ones: whether the method fits the transaction, whether the comparables are comparable, and whether the method was reliably applied to the facts of the case. A report that states the methods rejected and why, shows every screen, and presents the result under the opposing expert's tested party or comparable set is positioned to be examined on its inputs rather than excluded, in a [[/case-types/commercial-contract-dispute/new-york|New York commercial contract dispute]] as in any venue. The [[/compare/transfer-pricing-documentation-vs-expert-report|documentation versus expert report]] comparison explains why the tax documentation and the litigation report are judged differently, and the [[/guides/how-to-rebut-an-economic-damages-report|rebuttal guide]] lists the questions an opposing expert asks.",
    relevantServices: ["transfer-pricing-expert-witness", "business-valuation", "lost-profits-and-commercial-damages", "divorce-and-marital-financial-analysis", "expert-rebuttal-and-report-review"],
    faqs: [
      {
        question: "What is the best method rule in transfer pricing?",
        answer:
          "The requirement in the Treasury regulations that the arm's length result be determined under whichever method gives the most reliable measure on the facts. There is no fixed order of methods; the two primary factors are how comparable the uncontrolled transactions are and the quality of the data and assumptions. A method may be applied without first showing that the others are inapplicable, but a method later shown to be more reliable must be used. Describing the alternatives considered and why they were rejected is a requirement of the penalty documentation, and a litigation report that does the same shows the tribunal why the method chosen is the more reliable one.",
      },
      {
        question: "Why is a transfer pricing range narrowed to the interquartile range?",
        answer:
          "When the comparables are not close enough for every material difference to be identified and adjusted, the regulations call for a statistical method to make the range more reliable, and the interquartile range, the middle half of the comparables' results, ordinarily serves. For a federal tax adjustment, a result outside it is ordinarily moved to the median of the comparables.",
      },
      {
        question: "How is the tested party chosen under the comparable profits method?",
        answer:
          "It is the participant whose operating profit from the controlled transactions can be verified with the most reliable data and the fewest adjustments, and for which reliable comparables can be found. In most cases that is the least complex company, one that owns no valuable intangibles or unique assets; choosing a party that does makes the comparables unreliable.",
      },
    ],
    sources: refsToSources(["TREAS_REG_1_482_1", "TREAS_REG_1_482_3", "TREAS_REG_1_482_4", "TREAS_REG_1_482_5", "TREAS_REG_1_482_6", "TREAS_REG_1_482_9", "OECD_TP_GUIDELINES", "IRS_APMA_REPORT_2025"]),
  },
  // Intellectual property damages (owner request 2026-10-06): the reasonable
  // royalty as the courts build it in patent and trade secret cases, and its
  // place in copyright, trademark, and license disputes. The name ends in
  // "Methodology" so the <title> reads "Reasonable Royalty Methodology"
  // rather than "Reasonable Royalty Analysis Method". Neutral between the
  // owner and the accused user; no figure, award, or outcome is named.
  {
    slug: "reasonable-royalty-analysis",
    name: "Reasonable Royalty Methodology",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-10-06",
    dateModified: "2026-12-24",
    metaDescription:
      "Compare patent lost profits with a reasonable royalty on separate sales. See how apportionment and accessories affect the analysis in a worked example.",
    summary:
      "A reasonable royalty is the license fee a willing licensor and a willing licensee would have agreed to for the use the infringer made of a patent or a trade secret, negotiated hypothetically as of the date the infringement or misappropriation began. The economist builds it from three kinds of evidence: the market, in the form of comparable licenses; the income the protected invention or information made possible for the user, apportioned to the protected feature; and the cost of the user's next-best alternative, which bounds what it would have paid. The royalty is expressed as a running rate on a defined royalty base or as a lump sum, and every input is tied to the facts of the case rather than to a rule of thumb.",
    whenUsed:
      "The reasonable royalty is the statutory floor of [[/case-types/intellectual-property-infringement|every patent infringement award]], the measure for a patent owner that does not compete in the market, and the measure for the infringing sales a competing patentee cannot show it would have made, as the [[/guides/patent-damages-reasonable-royalty-explained|patent damages guide]] explains. Under the Defend Trade Secrets Act and the state statutes based on the Uniform Trade Secrets Act it is the alternative to actual loss and unjust enrichment, often used where the secret was used but the owner's loss is hard to isolate, as the [[/guides/trade-secret-damages-explained|trade secret damages guide]] describes. Copyright and trademark statutes frame the remedies differently: the copyright statute awards the owner's actual damages and the infringer's profits not already counted in them, and the Second Circuit has held that the fair market value of a license covering the infringing use can be the owner's actual damages in appropriate circumstances, while the Lanham Act awards the defendant's profits and the owner's damages, and a reasonable royalty can measure those damages or set the baseline for an award, as where the owner had licensed the mark, though it is no statutory floor as it is for a patent. The same analysis prices the use of intellectual property in [[/case-types/commercial-contract-dispute|license and royalty disputes]] where the agreement is silent, ambiguous, or terminated, and it shares its comparable-license tools with the arm's length benchmarking of [[/guides/intercompany-royalty-rates-in-litigation|intercompany royalties]], though the two answer different questions.",
    steps: [
      "Fix the date and the parties of the hypothetical negotiation: the date the infringement or misappropriation began, the owner and the user as they stood then, and the premises the law supplies, that the patent is valid and infringed or that the information is the protected secret, and that both sides know the facts surrounding the infringement",
      "Define what is licensed and the royalty base: the claims or secrets at issue, the accused products and the features that practice them, and a base that is often the smallest salable patent-practicing unit, with the entire product's value claimed without further apportionment only where the patented feature drives the demand for it, and a whole-product base otherwise used only where the rate does the apportioning",
      "Collect the licenses in the record, the owner's, the user's, and third parties' for comparable technology, and assess each for technical and economic comparability, accounting for differences in scope, exclusivity, territory, term, the number of patents covered, settlement circumstances, and the form of payment, and convert any lump sum into a rate only with stated assumptions about the expected sales",
      "Measure the income the protected feature made possible for the user, from the user's own profit projections at the date of the negotiation, the price premium or cost savings the feature produced, or survey evidence of its value relative to other features, and separate that increment from the profit the user's own contributions earn",
      "Identify the user's next-best alternative, a design-around, a noninfringing substitute, or independent development, with its cost, delay, and effect on sales, which sets the most the licensee would have paid, and the licensor's minimum, including the profit it would expect to lose by licensing a competitor and its licensing policy",
      "Weigh the evidence through the factors the courts use to organize it, the Georgia-Pacific factors in a patent case and their adaptation in a trade secret case, tying each factor to the record rather than labeling it as raising or lowering the rate, and settle the form of the royalty, a running rate per unit or on revenue or a lump sum, and the rate within the bargaining range",
      "Apply the royalty to the infringing use over the recoverable period, with the six-year limit, the marking and notice rule, or the trade secret period applied, and compute prejudgment interest on the basis the court adopts",
      "Show the sensitivity of the result to the base, the licenses relied on, the apportionment, and the alternatives, so the reader can see which inputs drive the conclusion",
    ],
    dataSources: [
      "License agreements for the patent or secret in suit and for comparable technology, with the negotiation files, drafts, royalty reports, and any related settlement agreements",
      "The infringer's unit sales, revenue, pricing, and cost data for the accused products, by product, period, and customer, usually produced under a protective order",
      "The parties' business plans, forecasts, and product-feature analyses from around the date of the hypothetical negotiation",
      "Technical expert opinions on what the claims or secrets cover, which features use them, and whether alternatives were available and acceptable",
      "Consumer survey or conjoint evidence, where a survey expert has measured the value buyers place on the patented feature",
      "Licensing databases and public filings that disclose royalty terms between unrelated parties, read in full rather than as database summaries",
    ],
    workedExample: {
      heading: "Which units belong in lost profits and which carry a royalty?",
      assumptions:
        "Assume 1,000 sales of a product containing a patented feature. The patent owner says it could have made 300 of those sales. A second analysis finds that a competing substitute would have captured 120 of those 300 orders. Here each order is for one unit. Both analyses assign the remaining units to a reasonable royalty.",
      caption: "Alternative allocations of the same disputed sales, with each unit counted once",
      columns: ["Sales assumption", "Units for lost profits", "Units for the royalty"],
      rows: [
        { label: "All 300 orders go to the owner", cells: ["300", "1,000 − 300 = 700"] },
        { label: "A substitute captures 120 orders", cells: ["300 − 120 = 180", "1,000 − 180 = 820"] },
      ],
      check:
        "Check order histories, capacity and substitute availability before multiplying the lost units by incremental profit per unit. For the other units, explain how the royalty base and rate isolate the patented feature's value. Avoid adjusting twice for the same apportionment. Suppose 60 orders also included an unpatented accessory. Keep those potential convoyed sales separate and ask what evidence shows the products function together and which accessory orders the owner would have won.",
    },
    limitations:
      "Every input is a reconstruction. Comparable licenses differ from the hypothetical license in scope, timing, and circumstances, and each adjustment that bridges a difference adds an assumption; a lump-sum license converted to a running rate depends on what the parties expected the licensee to sell, which the license rarely states. The income approach depends on separating the profit attributable to the protected feature from the profit that the rest of the product, the user's brand and distribution, and its other technology earn, and survey evidence of feature value carries the design choices of the survey. The bargaining range can be wide, and the point within it is a judgment the evidence narrows but seldom fixes, which is why the Federal Circuit rejected the 25 percent rule of thumb as a starting point. The cost of an alternative caps the royalty only if the alternative was actually available and acceptable at the time, a question the technical evidence answers. And outside the patent and trade secret statutes the royalty is no statutory measure: in a license dispute the agreement governs, and in a trademark case a reasonable royalty can measure the owner's damages or set the baseline for an award, but nothing makes it a floor.",
    admissibilityHistory:
      "Royalty testimony is admitted or excluded on its inputs rather than its framework, which courts accept. The Federal Circuit has held that the 25 percent rule of thumb is inadmissible because it does not tie the royalty to the facts of the case, that the entire market value of a multi-component product may be claimed without further apportionment only when the patented feature drives demand for the whole, that no damages model has to begin with the smallest salable patent-practicing unit where a whole-product base is apportioned through the rate, as with licenses priced on the end product, that a settlement license was admitted in error where the circumstances of the settlement made it unreliable as a comparable, and, sitting en banc in 2025, that a damages expert's reading of comparable licenses must rest on sufficient facts or data under Rule 702, which requires the proponent to show the court that each admissibility requirement is more likely than not met. A report that ties each comparable license to the hypothetical license with stated adjustments, apportions the base and the rate with evidence, and shows the result under the other side's base and alternatives is positioned to be examined on its inputs rather than excluded, in a federal patent case or a [[/case-types/commercial-contract-dispute/delaware|Delaware license dispute]] alike. The [[/compare/lost-profits-vs-reasonable-royalty|lost profits versus reasonable royalty]] comparison explains how the royalty relates to the other measure, and the [[/guides/how-to-rebut-an-economic-damages-report|rebuttal guide]] lists the questions an opposing expert asks.",
    relevantServices: ["intellectual-property-damages", "lost-profits-and-commercial-damages", "business-valuation", "expert-rebuttal-and-report-review", "transfer-pricing-expert-witness"],
    faqs: [
      {
        question: "What is the hypothetical negotiation in a reasonable royalty analysis?",
        answer:
          "A reconstruction of the license the patent owner and the infringer would have signed just before the infringement began, had both been willing to agree. It assumes the patent is valid and infringed and that each side knows the relevant facts, so the analysis asks what the right to use the invention was worth to each party on that date, not what either would accept to end a lawsuit.",
      },
      {
        question: "What is the smallest salable patent-practicing unit?",
        answer:
          "The smallest component or product sold in the market that contains the patented feature, such as a chip or a drive inside a computer. The royalty is often applied to that unit rather than to the whole product, so that the patentee is not paid for unpatented features. The whole product's value can be claimed without further apportionment only if the patented feature drives demand for it; otherwise a whole-product base works only where the rate does the apportioning, as when comparable licenses were priced on the same product.",
      },
      {
        question: "How does a design-around cost affect a reasonable royalty?",
        answer:
          "It limits what the licensee would have paid. If the infringer could have switched to an available, acceptable noninfringing alternative at a known cost and delay, a rational licensee would not have paid much more than that to use the patent, so the cost of the alternative often anchors the top of the bargaining range, provided the evidence shows the alternative was truly available and acceptable.",
      },
    ],
    sources: refsToSources([
      "PATENT_284",
      "PANDUIT",
      "STATE_INDUSTRIES_MOR_FLO",
      "RITE_HITE",
      "GEORGIA_PACIFIC",
      "LUCENT_GATEWAY",
      "LASERDYNAMICS",
      "CSIRO_CISCO",
      "EXMARK",
      "UNILOC",
      "ECOFACTOR_GOOGLE",
      "GRAIN_PROCESSING",
      "DTSA_1836",
      "UNIFORM_TRADE_SECRETS_ACT",
      "COPYRIGHT_504",
      "ON_DAVIS_V_GAP",
      "LANHAM_ACT_1117",
      "SANDS_TAYLOR_WOOD",
      "FRE_702",
    ]),
  },
  // Wave 6 (2026-10-12), editorial batch 6: the single-period income method,
  // kept distinct from the three-approach overview in
  // business-valuation-approaches and from the discounted cash flow method
  // still in the backlog.
  {
    slug: "capitalization-of-earnings",
    name: "Capitalization of Earnings",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-10-12",
    dateModified: "2026-10-12",
    metaDescription: "Capitalization of earnings converts one sustainable earnings figure into a value by dividing it by a rate built from risk and growth; here is how it is done.",
    summary:
      "The capitalization of earnings method values a business by dividing a single representative measure of its earnings by a capitalization rate. The earnings figure is the level the business can be expected to sustain, built from its normalized history rather than from a projection; the capitalization rate is the rate of return a buyer would require for the risk of those earnings, less the rate at which they are expected to grow. Because one year's earnings and one rate produce the value, the method is the simplest form of the income approach, and everything turns on how well the two inputs are chosen and explained.",
    whenUsed:
      "The method fits a business whose earnings are stable or growing at a steady rate, whose history is long enough to show what it sustains, and for which no reliable multi-year projection exists or none is needed: an established professional practice, a service business with recurring customers, or a company that has reached its mature size. It is one of the income approach methods the [[/methods/business-valuation-approaches|business valuation approaches]] overview describes, and it is applied in [[/services/business-valuation|business valuation]] engagements for a [[/case-types/divorce-and-marital-dissolution|divorce]], where the marital interest in a closely held business has to be valued at a date with no transaction in sight, for a [[/case-types/partnership-and-shareholder-dispute/new-jersey|shareholder dispute venued in New Jersey]] or anywhere, where a departing owner's interest is appraised, and for a damages matter in which the measure of loss is the value of a business that was destroyed, as the [[/guides/lost-profits-vs-lost-business-value|lost profits versus lost business value]] guide explains. Where earnings are expected to change materially from year to year, a start-up, a company in a turnaround, or one with a contract that ends on a known date, a multi-period discounted cash flow is the better fit, and the report says why one was chosen over the other.",
    steps: [
      "Normalize the historical earnings: remove non-recurring gains and losses, restate the owner's compensation to what an outside manager would be paid, separate personal expenses run through the business, and adjust related-party rent or purchases to market terms, listing each adjustment with its source",
      "Select the earnings measure and the base period: net income, pre-tax income, or a cash flow measure, and a single year, a simple average, or a weighted average of recent years that gives more weight to the latest, with the choice tied to the trend the normalized history shows",
      "Build the discount rate from the risk of the earnings: a risk-free rate drawn from long-term government yields at the valuation date, a premium for equity investment generally, a premium for the size of the company, and a premium or discount for the company's own risks, each stated separately",
      "Convert the discount rate to a capitalization rate by subtracting the long-term sustainable growth rate of the earnings, and state the growth rate and the evidence for it, since the same growth cannot also be embedded in the earnings figure",
      "Divide the sustainable earnings by the capitalization rate to produce the value of the operating business, then add non-operating assets and subtract interest-bearing debt where the earnings measure is to the equity holders, to reach the value of the equity",
      "Consider whether the interest being valued calls for a discount for lack of control or lack of marketability under the governing standard of value, and show the value before and after any discount with the basis for each",
    ],
    dataSources: [
      "The company's financial statements, tax returns, and general ledger for the normalization and the earnings history",
      "Compensation surveys for the occupation and region, to restate the owner's pay to a market level",
      "Long-term government bond yields at the valuation date, for the risk-free component of the discount rate",
      "Published equity, size, and industry risk premium studies, for the remaining components of the rate",
      "Industry growth data and the company's own history, for the sustainable growth rate",
    ],
    limitations:
      "The method assumes that one earnings figure represents the future, so it is only as good as the normalization and the choice of base period: a single strong or weak year, or an average that straddles a change in the business, produces a value for a company that no longer exists. It is also acutely sensitive to the capitalization rate, because a small change in the rate changes the value by a much larger proportion, and the rate's components, the size premium and the company-specific premium above all, rest on judgment that the report has to explain rather than assert. The growth rate can be counted twice, once in the earnings figure and again in the rate, and the earnings measure and the rate have to match: a pre-tax earnings figure needs a pre-tax rate, and a cash flow figure needs a rate built for cash flow. Finally, the method values the business as it stood at the valuation date and cannot value a company whose earnings are about to change for a known reason; a report that applies it to such a company has valued the past.",
    admissibilityHistory:
      "The capitalization of earnings method is described in the professional valuation standards and has been accepted in the courts for as long as closely held businesses have been valued in divorce, shareholder, and estate matters. Exclusions and reductions in weight follow from the inputs rather than the method: a capitalization rate asserted without its components, an owner compensation adjustment with no survey behind it, a base period chosen to reach a result, growth counted in both the earnings and the rate, or the method applied to a business whose earnings were plainly not stable. A report that lists its normalization adjustments, builds the rate from identified sources, and reconciles the result with a market approach where comparable transactions exist has generally been examined on cross rather than excluded, and the [[/compare/fair-market-value-vs-fair-value|fair market value versus fair value]] comparison explains the standard-of-value question that decides whether the discounts in the last step apply.",
    relevantServices: ["business-valuation","divorce-and-marital-financial-analysis","lost-profits-and-commercial-damages"],
    faqs: [
      {
        question: "When is capitalization of earnings used instead of a discounted cash flow?",
        answer:
          "When the business has reached a stable level of earnings that its history shows it can sustain, and no reliable year-by-year projection exists or is needed. A discounted cash flow is used where earnings are expected to change materially over the next several years for reasons that can be projected, and the report states which condition the company meets.",
      },
      {
        question: "How is a capitalization rate built?",
        answer:
          "As a discount rate less a growth rate. The discount rate starts with the long-term government bond yield at the valuation date and adds premiums for equity investment, for the company's size, and for its own risks, each from an identified source. The expected long-term growth of the earnings is then subtracted, and the growth rate is stated so it cannot also be hidden in the earnings figure.",
      },
      {
        question: "Which earnings figure is capitalized?",
        answer:
          "The level the business can sustain, after the reported figures are normalized for non-recurring items, owner compensation, personal expenses, and related-party terms. It may be the latest year, an average, or a weighted average favoring recent years, and the measure chosen, net income, pre-tax income, or cash flow, has to be the one the capitalization rate was built for.",
      },
    ],
    sources: refsToSources(["AICPA_SSVS1","NACVA_STANDARDS","TREASURY_YIELD"]),
  },
  // Wave 7 (2026-10-19), editorial batch 7: the multi-period income method,
  // kept distinct from capitalization-of-earnings (one figure, one rate) and
  // from the business-valuation-approaches overview.
  {
    slug: "discounted-cash-flow",
    name: "Discounted Cash Flow",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-10-19",
    dateModified: "2026-10-19",
    metaDescription: "The discounted cash flow method values a business from a year-by-year projection of its cash flows and a terminal value; here is how each input is built.",
    summary:
      "The discounted cash flow method values a business as the present value of the cash flows it is expected to produce: a year-by-year projection over a discrete period, a terminal value for the years beyond it, and a discount rate that converts each amount to the valuation date. It is the income approach in its general form. Where the capitalization of earnings method compresses the future into one sustainable figure and one rate, the discounted cash flow method projects each year on its own, which lets it value a business whose cash flows are expected to change, and it puts the valuation's judgments where they can be seen, in the projection and in the rate.",
    whenUsed:
      "The method fits a business whose cash flows are expected to change materially over the next several years for reasons that can be projected: a company that is growing into its market, one with a contract or a lease that ends on a known date, one in a turnaround, one that has just made a capital investment whose return has not yet arrived, or a start-up with a plan but little history, as the [[/guides/lost-profits-for-a-new-business|new business guide]] explains. It is applied in [[/services/business-valuation|business valuation]] engagements for a [[/case-types/partnership-and-shareholder-dispute|shareholder dispute]], where a departing owner's interest is appraised at a date the parties contest, for a [[/case-types/divorce-and-marital-dissolution|divorce]], where the marital interest in a company with a visible growth path has to be valued, and for a [[/services/lost-profits-and-commercial-damages|lost profits]] matter in which the measure of loss is the value of a business that was destroyed or diminished, as the [[/compare/lost-profits-vs-diminished-business-value|lost profits versus diminished business value]] comparison describes. In a [[/case-types/partnership-and-shareholder-dispute/texas|shareholder dispute venued in Texas]], or anywhere, the method is also the one most often reconciled against a market approach, because its projection can be tested against what buyers have paid for comparable companies. Where the business has reached a stable level and no reliable projection exists, the [[/methods/capitalization-of-earnings|capitalization of earnings]] method is the simpler fit, and the report says which condition the company meets.",
    steps: [
      "Define the cash flow measure and to whom it flows: net cash flow to invested capital, before debt service, or net cash flow to equity, after it, and keep the discount rate consistent with the choice",
      "Normalize the historical results as a base for the projection: remove non-recurring items, restate owner compensation to a market level, separate personal expenses, and adjust related-party terms, listing each adjustment and its source",
      "Build the discrete projection year by year, revenue, margins, working capital, capital expenditures, and taxes, over a period long enough for the business to reach a stable state, and tie each driver to the history, to management's contemporaneous plans, to industry data, or to the capacity the business actually has",
      "Compute the terminal value at the end of the discrete period, by capitalizing the final stable year's cash flow at the discount rate less a long-term growth rate, or by applying a market multiple, and state the growth rate and the evidence for it",
      "Build the discount rate from the risk of the cash flows: a risk-free rate from long-term government yields at the valuation date, a premium for equity investment, a premium for size, and a premium or discount for the company's own risks, each stated separately, and, for cash flow to invested capital, blend the cost of equity with the after-tax cost of debt",
      "Discount each year's cash flow and the terminal value to the valuation date, add non-operating assets, subtract interest-bearing debt where the measure is to invested capital, and show the value before and after any discount for lack of control or marketability the standard of value calls for",
    ],
    dataSources: [
      "The company's financial statements, tax returns, and general ledger, for the normalized base and the historical drivers of the projection",
      "Management's budgets, forecasts, and board materials prepared before the dispute, for the projection and for what the business expected of itself",
      "Industry growth, margin, and capital intensity data, for testing the projection against the business's market",
      "Long-term government bond yields at the valuation date, for the risk-free component of the discount rate",
      "Published equity, size, and industry risk premium studies, for the remaining components of the rate",
      "Comparable company and transaction data, for the terminal multiple where one is used and for reconciling the result with a market approach",
    ],
    limitations:
      "The method's strength is its weakness: because every year is projected on its own, the value rests on a forecast, and a forecast prepared for the litigation carries the preparer's interest in the result. A projection that rises faster than the history, the industry, or the company's capacity supports is the most common defect, and the second is a terminal value that carries most of the total, which happens whenever the discrete period is short or the long-term growth rate is set close to the discount rate. The rate itself is built from components that rest on judgment, the company-specific premium above all, and a small change in it moves the value by a large proportion. The cash flow measure and the rate have to match, invested capital with a blended rate and equity with a cost of equity, and mixing them is an error that is visible on the face of the schedules. Finally, the method values the business at the valuation date from what was known or knowable then, and a projection that uses later results to confirm itself has valued the business in hindsight.",
    admissibilityHistory:
      "The discounted cash flow method is described in the professional valuation standards and is the income method the courts most often see in shareholder, divorce, estate, and damages matters. Exclusions and reductions in weight follow from the inputs rather than from the method: a projection prepared by the party or by counsel and adopted without testing, growth that the history and the industry do not support, a terminal value that dominates the total without explanation, a discount rate asserted without its components, or a projection built with knowledge the valuation date did not have. A report that ties each driver of the projection to a record or a published source, states the terminal value's share of the total, builds the rate from identified components, and reconciles the result with a market approach where comparable transactions exist has generally been examined on cross rather than excluded, and the [[/methods/business-valuation-approaches|valuation approaches]] overview explains how the reconciliation is presented.",
    relevantServices: ["business-valuation","lost-profits-and-commercial-damages","divorce-and-marital-financial-analysis"],
    faqs: [
      {
        question: "How long should the discrete projection period be in a discounted cash flow?",
        answer:
          "Long enough for the business to reach the stable state the terminal value assumes, which depends on the company rather than on a convention. A business growing into its market is projected until growth settles to a sustainable rate; one with a contract ending on a known date is projected through the end of that contract and the adjustment after it. The report states the period and why the final year is a fair base for the terminal value.",
      },
      {
        question: "Why does the terminal value matter so much in a discounted cash flow?",
        answer:
          "Because it stands for every year after the discrete period and is often the largest part of the total. It is computed from one year's cash flow, one growth rate, and one discount rate, so the judgments in it are concentrated, and a growth rate set close to the discount rate inflates it without limit. A report states the terminal value's share of the total and shows how the value moves when the growth rate changes.",
      },
      {
        question: "Whose projection does the economist use in a discounted cash flow?",
        answer:
          "Management's contemporaneous budgets and forecasts, prepared before the dispute, are the starting point because they show what the business expected of itself when no one had a stake in the answer. The economist tests them against the history, the industry, and the company's capacity, adjusts where the evidence requires, and states each adjustment. A projection prepared for the litigation is treated as a party's claim, not as evidence of the business's prospects.",
      },
    ],
    sources: refsToSources(["AICPA_SSVS1","NACVA_STANDARDS","TREASURY_YIELD"]),
  },
  // Wave 8 (2026-10-26), editorial batch 8: the two ways but-for revenue is
  // established from evidence outside the projection itself; the lost profits
  // but-for method names them in one step and this page explains each.
  {
    slug: "yardstick-and-before-and-after-methods",
    name: "Yardstick and Before-and-After",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-10-26",
    dateModified: "2026-10-26",
    metaDescription: "The before-and-after method projects but-for revenue from the business's own history, the yardstick method from a comparable; here is how each is tested.",
    summary:
      "The before-and-after method and the yardstick method are the two ways an economist establishes the revenue a business would have earned but for a wrongful act using evidence from outside the dispute. The before-and-after method uses the business's own results in the period before the act, and after it where the business recovered, to project what the interrupted period would have produced. The yardstick method uses the results of a comparable business, a comparable location, or the market as a whole over the same period to show what the business would have done had it moved with them. Both produce a but-for revenue stream that is then carried through the lost profits analysis, and the choice between them is decided by which evidence the record contains and which other causes have to be controlled for.",
    whenUsed:
      "Both methods serve the but-for revenue step of a [[/services/lost-profits-and-commercial-damages|lost profits]] claim, and the [[/methods/lost-profits-but-for-analysis|lost profits method]] places them beside the third source, the parties' own pre-dispute projections. The before-and-after method fits an established business with several years of stable or steadily trending results before the act and a loss period short enough that the business's own trend is a fair guide, as in a [[/case-types/commercial-contract-dispute|contract dispute]] that interrupted a continuing relationship. The yardstick method fits a business whose own history is short, as the [[/guides/lost-profits-for-a-new-business|new business guide]] explains, or whose history is itself contaminated by the act, or a loss period during which the market moved and the business's own trend would attribute the market's movement to the defendant; a second location of the same company, a franchise system's other units, or an industry series supplies the comparison. The same two methods establish a patentee's but-for sales in an [[/services/intellectual-property-damages|intellectual property damages]] claim, and in a [[/case-types/commercial-contract-dispute/illinois|commercial contract dispute venued in Illinois]], or anywhere, a report that uses one method and tests it against the other is the usual form.",
    steps: [
      "Fix the loss period from the date the act began to affect revenue to the date the business recovered or would have recovered, and confirm from the monthly series that the revenue departed from its pattern at the start of that period and not before",
      "For the before-and-after method, build the monthly or quarterly revenue series for several years before the act, identify the trend and the seasonal pattern, and project both through the loss period, using the post-recovery results as a second anchor where the business recovered",
      "For the yardstick method, select the comparison, another location, a comparable company, a franchise system's other units, or an industry series, and show that it matched the business's own results in the period before the act closely enough that its movement during the loss period is a fair proxy",
      "Control for other causes in the loss period, market changes, competition, weather, management decisions, and the business's own capacity, by showing which the yardstick already absorbs and adjusting the before-and-after projection for the rest, and exclude the revenue those causes would have taken regardless",
      "Convert the but-for revenue to but-for profits by deducting the costs the business would have incurred to earn it, as the lost profits method describes, and reconcile the result against the business's actual results in the loss period to measure the loss",
      "Test the chosen method against the other, present the second as a check where the record supports both, and state the sensitivity of the loss to the trend, the comparison, and the loss period",
    ],
    dataSources: [
      "The business's own monthly revenue and cost series from the general ledger and the sales records, for the before-and-after trend and the seasonal pattern",
      "The financial results of the comparison business, location, or franchise system over the same years, for the yardstick",
      "Industry revenue and sales series from trade associations and government surveys, for a market yardstick and for testing the comparison",
      "Price indexes, for stating the series in constant dollars where the comparison spans a period of changing prices",
      "Contracts, budgets, and forecasts prepared before the dispute, for testing either projection against what the parties expected",
      "Evidence of the other events in the loss period, for the causation adjustments",
    ],
    limitations:
      "The before-and-after method assumes the business would have continued on its own trend, and the assumption fails when the loss period contained a market change, a new competitor, a change in the business's capacity, or a shift in the owner's attention that would have moved the revenue regardless; a projection that extends a rising trend through a recession attributes the recession to the defendant. It also needs a history long enough to separate the trend from the seasonal pattern and from random variation, and a business with a year or two of results cannot supply it. The yardstick method assumes the comparison would have moved with the business, and the assumption fails when the comparison differs in size, market, product mix, or management, or when it was itself affected by the act or by the same outside events in a different degree; a yardstick chosen after the fact because it moved favorably is the method's characteristic abuse. Both methods establish revenue, not profits, and both are only as good as the cost analysis and the causation work that follow them. Neither method can supply a trend the business never had or a comparison the market does not contain, and where the record supports neither, the parties' own pre-dispute projections or the value of the business as a whole may be the better measure.",
    admissibilityHistory:
      "Both methods are long established in commercial litigation and are described in the professional guidance on economic damages. Exclusions and reductions in weight follow from the fit between the method and the record rather than from the method itself: a before-and-after projection built from too short a history or extended through a period when other causes plainly moved the revenue, a yardstick that was not shown to track the business before the act or that differed from it in ways the report did not address, a projection that ignored the business's capacity to produce the revenue claimed, or a report that assumed causation for the whole shortfall without separating the other causes in the period. A report that states why the chosen method fits the record, shows the comparison or the trend against the actual results before the act, adjusts for the other causes it can identify, and tests its result against the alternative method has generally been examined on cross rather than excluded, and the [[/compare/economist-vs-forensic-accountant-on-lost-profits|economist versus forensic accountant on lost profits]] comparison explains how the revenue projection and the cost analysis are often divided between two experts.",
    relevantServices: ["lost-profits-and-commercial-damages","intellectual-property-damages","business-valuation"],
    faqs: [
      {
        question: "What makes a yardstick business a fair comparison?",
        answer:
          "That it moved with the plaintiff's business before the act. The report shows the two revenue series side by side over the years before the loss period and demonstrates that they shared a trend and a seasonal pattern, then addresses the differences in size, market, product mix, and management that remain. A comparison selected because it performed well during the loss period, without that prior fit, is the method's characteristic abuse and the first thing the opposing economist will test.",
      },
      {
        question: "How much history does the before-and-after method need?",
        answer:
          "Enough to separate the trend from the seasonal pattern and from ordinary variation, which in practice means several years of monthly results rather than a year or two of annual ones. A shorter history leaves the trend undetermined, and a projection built on it attributes to the defendant whatever the next years would have brought in any event. Where the history is too short, the yardstick method or the parties' own pre-dispute projections replace it.",
      },
      {
        question: "Can a lost profits report use both the yardstick and the before-and-after method?",
        answer:
          "Yes, and the better reports do where the record supports both. One method carries the projection and the other tests it: a before-and-after trend checked against how the industry moved over the same period shows whether the trend was the business's own or the market's, and a yardstick checked against the business's prior trend shows whether the comparison fits. Agreement between the two is evidence that the but-for revenue is not an artifact of the method chosen.",
      },
    ],
    sources: refsToSources(["AICPA_SSVS1","AAEFE_JLE","NAFE_JFE","BLS_CPI"]),
  },
  // Wave 9 (2026-11-30), editorial batch 9: the presentation that shows what
  // the choice of discount and growth rates does to a present value, with the
  // total offset and the below-market conventions as points on the same scale.
  {
    slug: "net-discount-rate-sensitivity",
    name: "Net Discount Rate Sensitivity",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-11-30",
    dateModified: "2026-12-24",
    metaDescription:
      "See how medical cost growth and discount rates change the present value of a future care expense. Compare four assumptions for the same payment.",
    summary:
      "The net discount rate combines the discount rate and the growth rate for a future cost or loss. With annual compounding and rates expressed as decimals, the exact net rate is (1 + discount rate) ÷ (1 + growth rate) − 1. Subtracting the growth rate from the discount rate gives an approximation. A sensitivity table shows the value today under different assumptions while holding the payment dates and starting amounts fixed.",
    whenUsed:
      "Counsel can use a sensitivity table to test [[/services/lost-earnings-and-earning-capacity|lost earnings]], [[/services/wrongful-death-economic-loss|lost support]], [[/services/life-care-plan-cost-projection|future medical costs]] in a [[/services/personal-injury-economic-damages|personal injury]] claim, or [[/services/employment-and-wage-loss-damages|front pay]]. Compounding magnifies small rate differences over a long horizon. The [[/methods/present-value-and-discounting|present value method]] explains the discount calculation. The [[/compare/present-value-vs-total-offset|present value and total offset comparison]] illustrates what changes when growth and discounting cancel. Where counsel directs a particular convention, as in some [[/case-types/personal-injury/pennsylvania|Pennsylvania injury matters]], identify the requested result separately from any alternatives.",
    steps: [
      "State the report's primary discount rate and growth rate, the series each was read from, and the historical window used, so the net rate the primary figure rests on is explicit before any alternative is shown",
      "Select a range based on the evidence for each stream. Include a negative net rate where supported growth exceeds the discount rate and identify the point at which growth and discounting offset each other",
      "Hold every other input constant, the earnings base, the horizon, the fringe benefit rate, the consumption deduction in a death claim, so that the table isolates the net rate and attributes no movement to anything else",
      "Recompute the present value of each future stream at each net rate in the range, in steps small enough that the fact finder can interpolate to a rate the table does not list, and keep the past loss, which is not discounted, on a separate line",
      "Present the results as a table beside the primary figure, with the total offset and the primary rate marked, and state in the text which inputs the table does not vary and where those are shown",
      "Where the growth rate and the discount rate are argued separately rather than as a net, add a second table that varies the two independently, so that a mismatch between the nominal and real conventions cannot hide inside the net",
    ],
    dataSources: [
      "Published yields on government securities across the maturities that match the horizon, for the discount rate and its historical range",
      "Published wage and compensation series, for the growth rate and the historical relationship between wage growth and safe yields",
      "Price indexes, for stating the yields and the growth series on the same inflation basis before the net rate is taken",
      "Yields on inflation-protected government securities, for a direct reading of the real rate at the low end of the range",
      "The decisions and conventions of the venue, where a rate or an offset is directed, for the point on the scale the venue has fixed",
    ],
    workedExample: {
      heading: "What is a medical expense due in ten years worth today?",
      assumptions:
        "Assume one item in a care plan costs $10,000 today and will be purchased once at the end of year ten. Apply ten years of price growth and ten years of discounting. Each row uses illustrative annual nominal rates and rounds the final present value to the nearest dollar.",
      caption: "Present value of a single future purchase under four growth and discount assumptions",
      columns: ["Medical cost growth", "Discount rate", "Present value today"],
      rows: [
        { label: "3% growth", cells: ["4%", "$10,000 × (1.03 ÷ 1.04)¹⁰ = $9,079"] },
        { label: "4% growth", cells: ["4%", "$10,000 × (1.04 ÷ 1.04)¹⁰ = $10,000"] },
        { label: "5% growth", cells: ["4%", "$10,000 × (1.05 ÷ 1.04)¹⁰ = $11,004"] },
        { label: "3% growth with a higher discount rate", cells: ["5%", "$10,000 × (1.03 ÷ 1.05)¹⁰ = $8,250"] },
      ],
      check:
        "The first three rows isolate growth. Compare the first and last rows to isolate the discount rate. Confirm the quote date, purchase year and service category before selecting a price index. For example, hospital services and physician services have distinct price indexes. An index tracks past prices and does not establish a future growth rate.",
    },
    limitations:
      "The table isolates one input, and a reader who sees only the spread of present values can mistake the net rate for the only contested assumption, when the horizon, the base, and the growth path often matter as much; the report presents the other sensitivities separately and says so. A range chosen too wide, running to rates no published series has produced, makes every figure in it look uncertain and invites the fact finder to split the difference between an extreme and the evidence, and a range chosen too narrow hides the position the other side will take. The net rate also assumes that the growth rate and the discount rate share an inflation basis, as the nominal and real comparison explains, and a table built on a mismatched pair is a precise presentation of a wrong number. Where the stream has components that grow at different rates, wages, replacement services, and medical costs, one net rate does not describe the whole, and the table has to vary each component's net rate or state which it varied. The analysis is a presentation of the arithmetic, and it cannot say which rate is right; that is the economist's judgment, stated with its basis, and the table shows what the judgment is worth.",
    admissibilityHistory:
      "A sensitivity table explains the effect of the rate assumptions. Its usefulness depends on the evidence behind those assumptions. Compare the term of the selected security with the payment schedule, identify the historical window and check that both rates use the same inflation basis. If counsel supplies a required convention, label that calculation separately from any alternatives. The [[/compare/net-vs-gross-discount-rate|net versus gross discount rate]] comparison explains how to present the rates separately.",
    relevantServices: ["lost-earnings-and-earning-capacity","wrongful-death-economic-loss","personal-injury-economic-damages","employment-and-wage-loss-damages"],
    faqs: [
      {
        question: "What range of net discount rates should a sensitivity table cover?",
        answer:
          "Use the rates supported by the evidence for the particular stream. Zero marks the point where annual growth and discounting cancel over equal periods. For a cost projected to rise faster than the discount rate, the net rate is negative and the present value can exceed the price of that item today.",
      },
      {
        question: "Does a sensitivity table mean the economist is unsure of the discount rate?",
        answer:
          "No. The report states one rate as its opinion, with the series and the window it came from, and the table shows what the present value becomes if the fact finder adopts a different rate instead. The two serve different readers: the primary figure is the economist's conclusion, and the table is the arithmetic the court needs when the parties disagree about the rate, so that neither side has to call its economist back to recompute the loss.",
      },
      {
        question: "Why is a long projection more sensitive to the net discount rate than a short one?",
        answer:
          "Because the net rate compounds over every year of the horizon, so a small difference in the rate becomes a large difference in the weight given to the distant years. On a stream of a few years the discounting barely moves the total; on a stream of several decades the last years are worth a fraction of their face amount at one net rate and a much larger fraction at a rate only slightly lower. The table makes that compounding visible instead of leaving it inside a single present value.",
      },
    ],
    sources: refsToSources(["TREASURY_YIELD", "BLS_ECI", "BLS_CPI", "BLS_CPI_MEDICAL", "JONES_LAUGHLIN_PFEIFER", "KACZKOWSKI_V_BOLUBASZ"]),
  },
  // Wave 10 (2026-12-07), editorial batch 10: the published table the life
  // expectancy horizon is read from, how it is built, which edition and row
  // are read, and the two conventions for carrying a stream over it. The
  // adjustments guide covers the medical opinion; this page covers the table.
  {
    slug: "life-expectancy-tables",
    name: "Life Expectancy Tables",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-12-07",
    dateModified: "2026-12-07",
    metaDescription: "The national life tables give the expected years of life remaining at each age; the economist reads the horizon for care, services, and support from them.",
    summary:
      "A life table is a statistical table that follows a hypothetical population from birth, applying the death rates observed at each age in a reference year, and reports for every age the probability of dying before the next birthday, the number still alive, and the expected years of life remaining. The federal vital statistics agency publishes the national tables each year by age and sex, and in some editions by population group, from the death certificates and the population estimates of the reference year. In a damages report the table supplies the horizon for every loss that continues as long as the person lives, and the survivorship column supplies the probabilities that weight a stream presented as an expected value. The economist reads the current edition at the person's exact age on the valuation date, states the row and the edition, departs from the table only on a medical opinion in the record, and keeps the life horizon distinct from the shorter worklife horizon that governs earnings.",
    whenUsed:
      "The life table supplies the horizon for every stream in a damages report that continues as long as the person lives rather than as long as the person works: the replacement cost of [[/services/household-services-valuation|household services]], which runs past retirement; the cost of future care in a [[/services/personal-injury-economic-damages|personal injury]] claim and the [[/services/life-care-plan-cost-projection|life care plan cost projection]] that prices it; the support a decedent would have provided from retirement income in a [[/services/wrongful-death-economic-loss|wrongful death]] claim, over the decedent's expectancy and each survivor's; and the survival probabilities that weight any stream presented as an expected value rather than run to a fixed horizon. Earnings run over the shorter [[/methods/worklife-expectancy|worklife expectancy]], and the two horizons are kept distinct in the report. The [[/guides/life-expectancy-adjustments-after-injury|life expectancy adjustments guide]] explains how a medical opinion of reduced expectancy is applied to the table value; this page is about the table itself, how it is built, which edition is read, and how the row is chosen. In a [[/case-types/wrongful-death/texas|wrongful death matter venued in Texas]], or anywhere, the table is the first source the report names, and the horizon for the services and the support streams is read from it before anything else is computed.",
    steps: [
      "Identify the current edition of the national life tables published by the federal vital statistics agency, record its reference year and release date, and confirm that no later edition has superseded it on the valuation date",
      "Fix the facts the row depends on: the person's exact age on the valuation date, the sex the table is stratified by, and, where the tables are published separately by population group, the table counsel has asked the report to use and the alternative to present",
      "Read the expectation of life at the person's age from the chosen table, which is the average remaining years for people of that age under the death rates of the reference year, and compute the horizon date by adding it to the valuation date",
      "Where a stream is presented as an expected value rather than run to a fixed horizon, read the survivorship column, compute the probability of surviving from the person's age to each future year, and weight that year's loss by it",
      "Where a medical opinion in the record reduces the expectancy, apply it as stated, by years lost, by expectancy to a stated age, or as a proportion, and state how the survival curve was adjusted where the stream is survival-weighted",
      "State the table, the edition, the row, the horizon date, and the convention for carrying each stream in the report, so the other side can reproduce every figure from the same published table",
    ],
    dataSources: [
      "The current United States life tables published by the National Center for Health Statistics, by age, sex, and population group, with the reference year the death rates were drawn from",
      "The agency's life table program page, where each new edition is released and the prior editions are archived, for confirming the current edition on the valuation date",
      "The person's date of birth and the valuation date, from the record, for the exact age at which the table is read",
      "Medical opinions in the record on life expectancy, for any departure from the table value",
      "Published worklife tables, for the earnings horizon the life expectancy horizon is kept distinct from",
    ],
    limitations:
      "A life table reports an average over a population, not a prediction for the one person in the case, and about half of the people at any age will outlive the expectancy it states; the report presents it as the expected value it is, and the survival-weighted stream shows the distribution the single horizon hides. The period table applies the death rates of one recent year to every future age, so it assumes that mortality will neither improve nor worsen over the person's remaining life, an assumption that has understated longevity for most of the past century; a cohort projection corrects for expected improvement, but the national tables are published as period tables, and a report that adjusts for improvement is adding a projection the table does not contain and has to say so. The tables are stratified by age and sex and, in some editions, by population group, and by nothing else: a person's health, occupation, income, and habits are not in the row, and the economist does not adjust for them without a medical opinion in the record. The tables are also revised as each year's mortality data are compiled, and an edition read at the date of injury can be superseded by the valuation date, so the report names the edition and the date it was current. None of this is a reason to depart from the table; it is the reason the report states exactly how the table was used.",
    admissibilityHistory:
      "Life expectancy read from the national life tables is among the least contested inputs in a damages report, and courts in every framework have admitted it as the basis for the horizon of future losses; the tables themselves are routinely noticed as published government statistics, and juries in many venues are instructed on the expectancy from them. Challenges reach the use of the table rather than the table: an expectancy read at the age at injury rather than the age at trial, a superseded edition, a horizon applied to the wrong stream, earnings carried to life expectancy instead of worklife, or a reduction in expectancy that the economist derived from the medical literature rather than from a medical opinion in the record, which courts have treated as a medical opinion the economist is not qualified to give. A report that names the edition and the row, keeps the two horizons distinct, and applies any reduction from the medical evidence as stated has generally been examined on cross rather than excluded, and the [[/compare/wrongful-death-vs-survival-damages|wrongful death versus survival damages]] comparison and the [[/methods/personal-consumption-tables|personal consumption method]] describe the streams in a death claim that the table's horizon governs.",
    relevantServices: ["personal-injury-economic-damages","wrongful-death-economic-loss","household-services-valuation","life-care-plan-cost-projection"],
    faqs: [
      {
        question: "What is the difference between a period life table and a cohort life table?",
        answer:
          "A period table applies the death rates observed in a single recent year to every age, as if those rates would hold for the rest of the person's life, and it is the form in which the national tables are published. A cohort table follows the people born in one year through their actual and projected mortality, so it builds in the improvement in death rates a person is expected to see over a lifetime, and it reports a longer expectancy. Most reports use the period table as published and say so; one that adjusts for projected improvement states the adjustment and its source.",
      },
      {
        question: "Why is the life table read at the person's age on the valuation date rather than at the date of injury?",
        answer:
          "Because the horizon measures the years of life remaining from the date the losses are valued, and a person who has already lived from the injury to the trial has a different expectancy at the older age, usually a later horizon date, since the table's expectancy declines by less than a year for each year lived. Reading the row at the age at injury and adding it to the valuation date compresses the horizon by the years that passed in between, and the report states the age it read and the date it read it at.",
      },
      {
        question: "Does the life table say when the plaintiff will die?",
        answer:
          "No. It reports the average years remaining for people of that age and sex under the reference year's death rates, and about half of them will live longer than the average and half shorter. The report uses the expectancy as the expected horizon for the streams that run over life, or weights each future year by the probability of surviving to it, and either way presents a statistical expectation rather than a prediction about one person.",
      },
    ],
    sources: refsToSources(["NCHS_LIFE_TABLES","CDC_LIFE_TABLES","SKOOG_CIECKA_KRUEGER_2011"]),
  },
  // Methods behind the national case types (2026-12-24). Each page deepens the
  // measurement its case-type hub describes and links back to it. The table
  // states what the result depends on, and `testedBy` what the opposing side
  // examines. Rules come from the opened sources in the References block.
  {
    slug: "head-start-damages",
    name: "Head Start Damages",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-12-24",
    dateModified: "2026-12-24",
    metaDescription:
      "How head start damages are measured in a trade secret case: the start date, the time an honest competitor needed, the sales inside the window, and the limits.",
    summary:
      "Head start damages limit a trade secret award to the time the misappropriation saved. The economist dates the moment the defendant began to benefit, dates the moment it would have reached the same point by honest work or by using information that had become public, and counts only the loss or the gain that falls between the two. A sale made after the second date is outside the window unless the evidence ties it to the advantage gained inside it. Whether the remedy is limited this way is for counsel.",
    whenUsed:
      "The method applies when the information was, or would have become, available to the defendant by proper means: through reverse engineering, independent development, or a publication or product that disclosed it. It is used in [[/case-types/trade-secret-and-unfair-competition|trade secret and unfair competition]] cases to put an end date on lost profits, on the defendant's gain, and on the term of a [[/methods/reasonable-royalty-analysis|reasonable royalty]]. The [[/guides/trade-secret-damages-explained|trade secret damages guide]] describes those three measures. This page covers the window that all of them share. The same idea sets the length of an injunction, and courts have described that period as the time it would have taken the defendant to develop the product legitimately, by reverse engineering or by independent development, so an economist should know whether an injunction has already removed part of the advantage.",
    steps: [
      "List the secrets separately and take from counsel and the technical witness what each one is, who used it, and in which product or bid",
      "Fix the start of the benefit for each secret, which may be later than the date of the taking: the first use in design, the first quote, or the first sale",
      "Fix the date the information became properly available, if it did, from the publication, the patent record, or the first product that a competitor could take apart",
      "Obtain the honest development time from the technical evidence, and test it against how long the owner took, how long the defendant took, and how long other companies took without the secret",
      "Build the honest path as a schedule of tasks, with the ones that could run in parallel overlapped, so the time saved is the delay to market and not the sum of every task the secret touched",
      "Place the sales, prices, and saved costs on a calendar and keep those inside the window, allowing for orders won inside it and delivered later where the evidence ties the order to the advantage",
      "Remove what the defendant would have sold anyway with its own earlier product, and remove any item already counted as the owner's loss",
      "Report the result month by month at the shortest, the longest, and the most likely window the evidence supports",
    ],
    dataSources: [
      "Development records of both companies: notebooks, source control history, test results, project budgets, and staffing",
      "The date and content of any patent publication, product release, manual, or presentation that disclosed the information",
      "Development times for comparable products by companies that did not have the secret",
      "Sales, quotes, and pipeline records by customer and month, with the dates orders were won as well as shipped",
      "Any injunction, stipulation, or standstill, and the dates it was in force",
    ],
    dependsOn: {
      heading: "What the result depends on",
      caption: "Inputs to a head start calculation, with the evidence for each, who supplies it, and how a change in the input moves the result",
      columns: ["Input", "Where the evidence comes from", "Who supplies it", "How it moves the result"],
      rows: [
        {
          label: "Start of the benefit",
          cells: [
            "First use, first quote, or first sale made with the information",
            "Fact witnesses and the technical expert",
            "A later start shortens the window without changing its end",
          ],
        },
        {
          label: "Date of proper availability",
          cells: [
            "Publication, a patent filing that became public, or a product that could be examined",
            "Technical expert and the public record",
            "An early public date can end most of the claim",
          ],
        },
        {
          label: "Honest development time",
          cells: [
            "Task schedules, comparable projects, and the defendant's own earlier work",
            "Technical expert, tested by the economist for consistency with the records",
            "Usually the largest single driver, because every month carries sales",
          ],
        },
        {
          label: "Sales inside the window",
          cells: [
            "Order and shipment records by month",
            "Economist",
            "Counting by order date or by delivery date can move sales across the line",
          ],
        },
        {
          label: "Share due to the secret",
          cells: [
            "Product features, price comparisons, and customer reasons for buying",
            "Economist, with technical and customer evidence",
            "Reduces the gain inside the window and does not change its length",
          ],
        },
      ],
    },
    limitations:
      "The method is weakest where nobody can date the honest path. If the secret could not have been found by study of the product and was never made public, there may be no natural end date, and the analysis has to say so. A federal appeals court reviewing a trade secret award accepted that a jury could have concluded the defendant would never have developed a workable product on its own. The opposite failure can also occur: a claim that runs to the date of trial only because the use continued. In another federal appeal the monetary award was set aside because the evidence did not limit the sales to a head start period, and the court said that on remand there had to be proof of when the information became properly accessible and how long the head start lasted. The method also says nothing about [[/case-types/trade-secret-and-unfair-competition|covenant claims]], whose time limit comes from the contract, or about the value of a secret that was destroyed by disclosure, which is a [[/services/business-valuation|valuation]] question.",
    testedBy: [
      "Whether the development time came from a technical witness with a reasoned schedule or from the client's estimate",
      "Whether the defendant's own prior work, staff, and licensed technology were credited to the honest path",
      "Whether the time the defendant took with the secret was used as if it were the time needed without it",
      "Whether the claim treats several secrets as one, so that nothing is left if one of them fails",
      "Whether sales after the window were included as follow-on business without evidence that the first order caused the later ones",
      "Whether an injunction already in force had removed part of the advantage, or the claimed period overlaps it",
    ],
    admissibilityHistory:
      "Courts have accepted the head start as a limit on trade secret remedies for decades, both for the length of an injunction and for money. Challenges go to the support for the dates. An economist who supplies the development time without a technical foundation is open to exclusion on that point, and one who applies a technical witness's range, shows the result at each end, and checks the range against company records is in a stronger position. The [[/guides/admissibility-checklist-lost-profits-valuation|admissibility checklist]] sets out the same questions for any lost profits model.",
    relevantServices: ["intellectual-property-damages", "lost-profits-and-commercial-damages", "expert-rebuttal-and-report-review"],
    faqs: [
      {
        question: "When does the head start clock begin if the defendant prepared for months before selling?",
        answer:
          "It depends on what the preparation saved. If the information shortened design work, the advantage began to build during design, but the money usually shows up at the first sale the defendant made earlier than it otherwise could have. The economist keeps the two dates apart: one measures time saved, and the other places the sales that the saved time produced.",
      },
      {
        question: "Is the owner's own development time the right measure of the head start?",
        answer:
          "Sometimes it is a useful benchmark, but it is not the measure. The owner may have spent years on dead ends, worked with a small team, or started before the supporting technology existed. The question is how long this defendant, or a reasonable competitor, would have needed from its own starting point. The owner's record is one check on that answer, along with other companies' projects.",
      },
      {
        question: "Can different trade secrets in one case have different head starts?",
        answer:
          "Yes, and they often should. A pricing file may be stale within a year while a manufacturing process may take longer to work out. The economist builds a window for each secret, then combines them so that a sale covered by two windows is counted once. If the fact finder rejects one secret, its window drops out and the rest of the schedule still stands.",
      },
      {
        question: "What if the defendant would have entered the market with a weaker product?",
        answer:
          "Then the comparison is with that product. The economist estimates what the defendant would have sold without the information, at the price and quality it could have offered, and counts only the additional sales or the additional margin. Internal plans, earlier releases, and customer comments made at the time are better evidence for this than either side's view after the lawsuit began.",
      },
    ],
    sources: refsToSources(["SOKOL_DSC", "TAOS_RENESAS", "K2_HEAD", "WINSTON_3M", "UNIFORM_TRADE_SECRETS_ACT", "DTSA_1836", "FRE_702"]),
  },
  {
    slug: "period-of-restoration-analysis",
    name: "Period of Restoration Analysis",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-12-24",
    dateModified: "2026-12-24",
    metaDescription:
      "What does a partial reopening do to business interruption losses? Compare two restoration dates using weekly sales, avoided costs and temporary rent.",
    summary:
      "Period of restoration analysis separates two questions in a business interruption claim: how long recovery should have taken, and what each day of that time was worth. The first is answered from repair or system evidence under the policy wording counsel supplies. The second is answered by the economist with a schedule of lost income by day or week, so the loss can be read at any end date the evidence supports.",
    whenUsed:
      "The analysis belongs in any [[/case-types/business-interruption|business interruption]] claim in which the closure ran longer than one side says it should have, the business reopened somewhere else, or operations came back in stages. The hub page explains the parts of the loss. This page covers the calendar that all of those parts sit on. It is prepared for the policyholder, for the insurer, or in a claim against whoever caused the shutdown, where the question becomes how long reasonable efforts to recover should have taken. The meaning of the policy's own definition is a question for counsel and the court, and definitions differ. Under one wording a court measured the period by the theoretical time needed to rebuild, although the insured had replaced its space sooner. Another policy counted only the time of actual interruption, and capped it at the time diligent repair would take.",
    steps: [
      "Record counsel's instructions: the event, any waiting period, the wording that defines the end of the period, and which property or system has to be restored",
      "Build the actual timeline from permits, contracts, invoices, inspection records, and system logs, with the reason for each gap",
      "Obtain the reasonable timeline from a construction, engineering, or technology witness, using the same milestones as the actual one",
      "Lay the two side by side and sort each difference by cause: financing, a design change, an owner's decision, permitting, supply, or the insurer's handling of the claim",
      "Compute lost income and continuing expenses for each day or week from the event onward, without assuming an end date",
      "Reduce the loss at each stage at which part of the business was operating, or operations had resumed elsewhere, in line with counsel's instruction on partial resumption",
      "Read the cumulative loss at each candidate end date, then apply waiting periods, limits, and any separate recovery extension at the end",
    ],
    dataSources: [
      "Building permits, contractor bids and schedules, change orders, and inspection and occupancy records",
      "For a system outage, incident reports, restoration logs, and the order in which applications came back",
      "Leases, financing records, and correspondence that explain why work started, stopped, or changed",
      "Daily or weekly sales, production, and payroll before the event and through the recovery",
      "The policy wording and counsel's written instructions about how it should be read",
    ],
    dependsOn: {
      heading: "What moves the end date, and how each item is handled",
      caption: "Common causes of a longer closure, the question each raises, and how the economist shows its effect",
      columns: ["Reason the closure ran longer", "Question for counsel or another witness", "What the economist shows"],
      rows: [
        {
          label: "The rebuilt premises are larger or better",
          cells: [
            "How long like-for-like repair would have taken",
            "The loss at the like-for-like date, with later weeks listed apart",
          ],
        },
        {
          label: "Money to rebuild was late",
          cells: [
            "Whether the wording or the law allows time for financing, and who caused the lack of funds",
            "The weeks tied to financing, as a line that can be kept or removed",
          ],
        },
        {
          label: "Permits, codes, or shared property",
          cells: [
            "Whether time to satisfy an authority, or to rebuild a larger complex, counts",
            "The loss with and without that time",
          ],
        },
        {
          label: "The business reopened elsewhere",
          cells: [
            "Whether resuming operations at another site ends or only reduces the claim",
            "Income at the new site, its extra cost, and the shortfall that remained",
          ],
        },
        {
          label: "Systems returned in stages",
          cells: [
            "Which function has to be back for the period to end",
            "Capacity on each day, matched to transactions and not to a single date",
          ],
        },
        {
          label: "Customers returned slowly",
          cells: [
            "Whether the policy has a separate provision for the time after reopening",
            "Sales after the period ends, kept out of the main loss",
          ],
        },
      ],
    },
    workedExample: {
      heading: "How much does a second week of partial interruption add?",
      assumptions:
        "Assume expected sales of $20,000 per week. The business closed for week one and earned $12,000 in sales at a temporary site in week two. Each dollar of missed sales saved 40 cents in materials and shipping. Regular rent continued unchanged. Counsel asks to see temporary rent separately.",
      caption: "Weekly shortfalls and the effect of two possible restoration dates",
      columns: ["Period", "Missed sales less avoided expenses", "Income shortfall"],
      rows: [
        { label: "Week 1, closed", cells: ["$20,000 − $8,000", "$12,000"] },
        { label: "Week 2, partially open", cells: ["($20,000 − $12,000) − $3,200", "$4,800"] },
        { label: "Through week 2", cells: ["$12,000 + $4,800", "$16,800"] },
      ],
      check:
        "Ending the calculation after week one leaves $12,000. Including week two raises the shortfall to $16,800. If counsel includes a separate $1,000 temporary rent invoice, the combined amount becomes $17,800. Reconcile the sales to receipts and the saved costs to purchasing records. Adding ordinary rent again would count it twice because the comparison already leaves that cost in place.",
    },
    limitations:
      "The economist can price time but cannot say how long concrete takes to cure or how fast a server can be rebuilt. Without a witness who can, the end date is an assumption, and the report should call it one. A theoretical period also asks for evidence about something that did not happen, so the reasonable schedule needs the same detail as a real one. The daily loss is not constant either. A claim that multiplies an average week by the number of weeks closed will misstate a seasonal business, and a restaurant's weeks in December are not its weeks in February. Finally, a loss has to be a loss: where a business stopped paying rent and salaries after a fire and never reopened, a Texas appellate court allowed nothing for those expenses.",
    testedBy: [
      "Whether the end date was given to the economist, by whom, and in what words",
      "Whether the reasonable schedule describes the property the policy covers or a different and larger project",
      "Whether delay caused by the insured's own choices was separated from delay it could not avoid",
      "Whether the weekly loss follows the season, including weeks that would have been weak in any event",
      "Whether income earned at a temporary site, and sales made up later, were treated as counsel's instruction requires",
      "Whether continuing expenses were in fact paid or owed during each week they are claimed",
    ],
    admissibilityHistory:
      "Disputes about the period are often resolved as questions of policy wording before any expert testifies. One federal appeals court, for instance, ended the period at the time it should reasonably take the insured to resume operations in a permanent location reasonably equivalent to the old one, and declined to tie it to rebuilding at the original site. What is left for the economist is arithmetic that has to follow the ruling. Testimony is vulnerable when it includes a view on what the policy means, or when the end date is adopted from the client without another witness behind it. A schedule by week avoids both problems, because it holds the measured loss steady while the legal and construction questions are decided. The [[/methods/lost-profits-but-for-analysis|but-for analysis]] page covers how the sales line itself is supported. The [[/guides/admissibility-checklist-lost-profits-valuation|admissibility checklist]] lists what a court can ask of each input.",
    relevantServices: ["lost-profits-and-commercial-damages", "business-valuation", "expert-rebuttal-and-report-review"],
    faqs: [
      {
        question: "Who decides how long the repairs should have taken?",
        answer:
          "A construction, engineering, or technology witness supports the time, and the court or the appraisal panel decides it if the parties disagree. The economist uses that finding. Where two schedules are in evidence, the economist can give the loss under each one, and can point out facts in the financial records that bear on the dates, such as when deposits were paid or staff were called back.",
      },
      {
        question: "Can the period of restoration end before the business reopens?",
        answer:
          "It can, where the wording measures the time repairs should take. If diligent work would have finished in June and the doors opened in September, the measured period may stop in June, unless counsel advises that the later delay counts. The reverse is possible too: some wording looks to a theoretical rebuilding time even when the insured found replacement space earlier, with income from the new space taken into account.",
      },
      {
        question: "How is a partial reopening treated in the loss schedule?",
        answer:
          "As reduced loss and not as the end of the claim, unless the governing terms say otherwise. The economist records what share of the business could operate on each date, by department, product line, or number of seats, and compares sales at that capacity with what the same days would have produced. Costs that restarted with the partial opening come back into the expense side on the same dates.",
      },
      {
        question: "What happens to losses after the repairs are finished?",
        answer:
          "They are listed separately. Some policies have an additional provision for the time it takes customers to come back, and some do not. In a claim against a party that caused the damage, the question is one of causation and proof under tort or contract law. Keeping the later weeks on their own line lets counsel include or leave them out without disturbing the figure for the repair period.",
      },
    ],
    sources: refsToSources(["DUANE_READE", "BEAUTYTUFT", "OMAHA_PAPER", "LITTLE_JOES", "FRE_702"]),
  },
  {
    slug: "extended-home-office-overhead",
    name: "Extended Home Office Overhead",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-12-24",
    dateModified: "2026-12-24",
    metaDescription:
      "How home office overhead is claimed on a delayed construction contract: the Eichleay steps, the conditions tested first, the overhead pool, and the limits.",
    summary:
      "Extended home office overhead is the share of a contractor's company-wide office cost assigned to a contract for the days that delay extended its performance. In federal contract cases it is computed with the Eichleay formula, which uses three divisions of the contractor's own billing and overhead records. The formula estimates overhead left unabsorbed. It does not show that office cost rose, which some forums require, so the conditions for using it are tested before the arithmetic is done.",
    whenUsed:
      "The item arises in [[/case-types/construction-delay-and-disruption|construction delay]] claims, most often when an owner suspends work for a time nobody can predict and the contractor has to stay ready to return. The hub page compares it with field overhead, lost productivity, and escalation. This page covers the calculation and its proof. In appeals from federal contract decisions the formula has been called the only proper method for unabsorbed office overhead once contract work has begun and been interrupted. Where a federal contract was ended before work began, the same court left room for another reasonable allocation. State courts make their own choice, and New York's high court has rejected the formula where nothing showed that the delay increased office cost. Counsel says which rule applies.",
    steps: [
      "Confirm the forum's rule and list the conditions it sets, with the evidence and the witness for each one",
      "Establish the overhead pool for the actual contract period from the general ledger, and remove job costs, costs billed directly, and costs the contract or the applicable cost rules disallow",
      "Establish total company billings and the delayed contract's billings for the same period, on the same accounting basis",
      "Divide the contract's billings by total billings, and multiply by the overhead pool, to find the overhead allocable to the contract",
      "Divide that amount by the days of contract performance to find a daily rate",
      "Multiply the daily rate by the days the owner's delay pushed back completion, taken from the schedule analysis after removing concurrent delay",
      "Deduct overhead already recovered through the markup on change orders, where the change paid for the same days",
      "Set the result beside direct evidence of office cost during the delay, such as staff assigned to the job, and explain any difference",
    ],
    dataSources: [
      "General ledger detail for every home office account over the full contract period",
      "Billings by contract and by month, reconciled to the financial statements",
      "The notice to proceed, suspension orders, extensions, and the actual completion date",
      "Bid logs, bonding capacity, and new awards during the delay, which bear on replacement work",
      "Daily reports and payroll that show how much contract work went on during the suspension",
    ],
    dependsOn: {
      heading: "What the result depends on",
      caption: "Inputs and conditions in a home office overhead claim, what each one means, and how an error in it changes the claim",
      columns: ["Input or condition", "What it means", "If it is wrong or missing"],
      rows: [
        {
          label: "Delay of uncertain length, caused by the owner",
          cells: [
            "Nobody could tell the contractor when work would resume",
            "In a federal case the formula is not available for a delay with a known end",
          ],
        },
        {
          label: "Standby",
          cells: [
            "Contract work effectively stopped, and the contractor had to be ready to resume",
            "Substantial progress on other parts of the contract can defeat the claim",
          ],
        },
        {
          label: "Replacement work",
          cells: [
            "Whether it was impractical to take other work to absorb the overhead",
            "Evidence that the contractor could have taken it, or lost it for reasons of its own, defeats the claim",
          ],
        },
        {
          label: "Extended performance",
          cells: [
            "The contract finished past its deadline because of the delay, or the contractor proves it planned to finish early, was able to, and would have",
            "If neither is shown, the formula gives no recovery in a federal case",
          ],
        },
        {
          label: "Overhead pool",
          cells: [
            "Fixed office cost for the whole contract period",
            "Job costs left in the pool raise the daily rate and count the same money twice",
          ],
        },
        {
          label: "Billings ratio",
          cells: [
            "The contract's share of all company billings in that period",
            "Leaving out other revenue assigns too much overhead to the job",
          ],
        },
        {
          label: "Days",
          cells: [
            "Actual days of performance below the line, days of extended performance above it",
            "Using the planned duration to find the daily rate overstates it when the job ran long",
          ],
        },
      ],
    },
    limitations:
      "The formula spreads cost by billings, so it treats a dollar billed on a material purchase and a dollar billed on closely supervised labor as if both used the office equally. The formula estimates overhead left unabsorbed. It does not show that office cost rose, which some forums require. That limit is the reasoning behind both the strict conditions in federal cases and the decisions that refuse the formula. It also gives an odd answer for a contractor with one large job, where nearly all overhead is assigned to it whatever the office was doing. A contractor that kept working, or that replaced the suspended job, may have absorbed the overhead in full. A claim for a share of office cost is separate from a claim for [[/services/lost-profits-and-commercial-damages|profits lost on other jobs]], and both cannot be paid for the same idle capacity.",
    testedBy: [
      "Whether work continued during the claimed delay, and how the billings in those months compare with the months before",
      "Whether the contractor bid or won other jobs, and whether its bonding limit came from the delay or from its own situation",
      "Whether the end of each delay was known when it began, for example from a stated number of days in the order",
      "Whether the pool contains job supervision, equipment, interest, entertainment, or one-time costs",
      "Whether the billings, the overhead, and the days all cover the same actual performance period",
      "Whether change orders for the same days already paid an overhead markup",
    ],
    admissibilityHistory:
      "A contest over this item can turn on entitlement, and whether the contractor was on standby is a question of fact and law outside the arithmetic. The economist should state who supplied each condition and give no opinion on it beyond what the financial records show. The arithmetic is simple enough to be checked by anyone with the ledger, so the pool and the billings are where the opinion is tested. In a forum that has not adopted the formula, counsel should expect to need evidence of actual added cost, and a report that offers only the formula may leave the claimant with no supported figure. The [[/methods/mitigation-and-offsets|mitigation and offsets]] page describes the same discipline for income earned elsewhere.",
    relevantServices: ["lost-profits-and-commercial-damages", "expert-rebuttal-and-report-review", "business-valuation"],
    faqs: [
      {
        question: "What are the three steps of the Eichleay formula?",
        answer:
          "First, multiply total home office overhead for the contract period by the ratio of this contract's billings to all company billings. Second, divide the answer by the number of days the contract was performed, which gives a daily rate. Third, multiply the daily rate by the days the owner's delay pushed back completion of the contract, which can be fewer than the days work was suspended. In one federal appeal a 58-day suspension supported 22 days. All three steps use the actual performance period, including the delay itself.",
      },
      {
        question: "Does light work during a suspension end a home office overhead claim?",
        answer:
          "Not always. The federal appeals court has said that minor tasks during a suspension do not by themselves defeat the claim, but a contractor that went on performing a substantial part of the contract was found not to be on standby. The economist can show what the billings and payroll were in those months. Whether that amount of work was minor is for the tribunal.",
      },
      {
        question: "Which costs belong in the home office overhead pool?",
        answer:
          "Costs that support the whole company and cannot be traced to one job, such as executive and accounting salaries, office rent, insurance on the office, and general legal and audit fees. Job supervision and trailers belong to the project. A government contract or a private agreement may exclude further items. The economist lists each account, says whether it was kept or removed, and gives the reason.",
      },
      {
        question: "Can a subcontractor claim home office overhead for a delay?",
        answer:
          "That depends on the subcontract, the prime contract, and the forum. If counsel advises that the claim is available, the calculation uses the subcontractor's own billings, overhead, and performance days, not the prime contractor's. The records are often thinner, so a review of which months the subcontractor was actually needed on site is a sensible first step.",
      },
    ],
    sources: refsToSources(["WICKHAM_FISCHER", "NICON_US", "PJ_DICK_PRINCIPI", "MELKA_MARINE", "SATELLITE_DALTON", "ALL_STATE_BOILER", "BERLEY_NYC", "FRE_702"]),
  },
  {
    slug: "time-records-damages-model",
    name: "Time Records Damages Model",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-12-24",
    dateModified: "2026-12-24",
    metaDescription:
      "A time records damages model turns punches and payroll into unpaid hours by person and workweek; here are its inputs, tests, and the points each side disputes.",
    summary:
      "A time records damages model is a database that puts each employee's recorded time and pay for each workweek on one row, applies the pay rules counsel supplies, and reports what was owed and not paid. Its strength is that every total can be traced back to a person, a week, and a punch. Its weakness is that it can only see time that left a record, so the model has to show what it assumed about the rest.",
    whenUsed:
      "The model is used in a [[/case-types/wage-and-hour-class-action|wage and hour class action]] where punches, schedules, or system logs exist for most of the period, and in smaller [[/services/employment-and-wage-loss-damages|employment and wage loss]] claims where one person's hours are in dispute. The hub page explains the types of claim. This page explains how the records become a calculation. The unit is the workweek, because federal overtime is generally measured one week at a time and hours cannot be averaged over two. By statute some employers use a different period, such as the 14-day period open to hospitals and residential care facilities, so counsel confirms the period first. Under federal rules an employer has to keep hours worked each workday and each workweek for covered employees. If it did not, the employees may prove the amount by just and reasonable inference and the employer may answer with its own evidence, so the model has to keep recorded hours and inferred hours apart.",
    steps: [
      "Obtain punch, payroll, schedule, and personnel files in native form with a common employee number, and write down what each field means",
      "Test completeness: count employees and weeks in each file, reconcile total pay to the payroll register, and list the gaps",
      "Clean by written rule and not by hand, covering missing punches, duplicates, overnight shifts, time zones, and edits, and count the records each rule touches",
      "Set the workweek and shift boundaries the employer used, then compute hours for each day and week before any rounding, meal deduction, or adjustment",
      "Apply each disputed rule as a switch: rounding, automatic meal deductions, time before and after the shift, and short breaks",
      "Compute the regular rate for the week by dividing the pay that counts toward it by the hours it covers, using counsel's list of pay codes",
      "Price the unpaid hours, credit what was paid for them, and keep each claim in its own column so that two theories do not pay for one hour",
      "Check the output by hand for a random set of employees and weeks, then total by person, location, job, and period",
    ],
    dataSources: [
      "Punch-level timekeeping data with original and edited values, the editor, and the date of each edit",
      "Payroll by pay period with earnings codes, rates, hours paid, and adjustments",
      "Schedules, job and location histories, and leave records",
      "Independent traces of activity, such as computer logins, door access, register entries, or vehicle data",
      "Written policies on rounding, meals, and overtime approval, with the dates each was in force",
    ],
    dependsOn: {
      heading: "What the result depends on",
      caption: "Choices in a time records damages model, the rule or fact behind each, and how to test its effect",
      columns: ["Choice in the model", "What decides it", "How its effect is shown"],
      rows: [
        {
          label: "Rounded or exact punches",
          cells: [
            "Federal rules accept rounding only if it does not underpay employees over time; state law may differ",
            "Total minutes gained and lost by each employee, not only the class average",
          ],
        },
        {
          label: "Automatic meal deductions",
          cells: [
            "Whether the employee was fully relieved of duty during the meal",
            "Hours with the deduction kept, removed, and removed only where activity was recorded",
          ],
        },
        {
          label: "Time outside the punches",
          cells: [
            "Whether the activity was work, a legal question, and how long it took, a factual one",
            "Minutes between the first or last system activity and the punch, by shift",
          ],
        },
        {
          label: "Small amounts of time",
          cells: [
            "Whether the time was too brief and irregular to record, as counsel instructs",
            "The result with and without periods under a stated length",
          ],
        },
        {
          label: "Pay in the regular rate",
          cells: [
            "Which bonuses, commissions, and differentials count under the governing law",
            "The rate and the premium recomputed with each disputed code in and out",
          ],
        },
        {
          label: "Missing weeks",
          cells: [
            "Whether the records were never made or were lost, and what evidence fills the gap",
            "Recorded and estimated amounts in separate totals, with the basis for the estimate",
          ],
        },
      ],
    },
    limitations:
      "A punch shows when someone touched a clock. It does not show work done before that, and it does not prove that everyone still clocked in was working. A login may come from an automatic process or a shared account. Records also reflect habits: supervisors may correct missed punches with a standard shift time, which makes a week look regular when it was not. An average carried from good weeks to missing ones assumes the missing weeks were similar, and records often go missing when a site is busy, closing, or changing systems. The model also cannot decide the law. It can say how many shifts had a recorded meal shorter than a stated length, but not whether the meal was lawfully provided. When little of the period was recorded, a sample or survey may be needed, with its own [[/case-types/wage-and-hour-class-action|design and proof]].",
    testedBy: [
      "Whether the cleaning rules were set before the results were seen, and what the total would be without each one",
      "Whether hours paid in the model reconcile to the payroll register for the same weeks",
      "Whether edits were assumed to be wrong, or correct, without looking at who made them and why",
      "Whether estimated weeks are reported separately and drawn from similar people and periods",
      "Whether a few locations, supervisors, or job titles produce most of the unpaid time",
      "Whether the other side can run the same files through the same rules and get the same answer",
    ],
    admissibilityHistory:
      "Courts have long allowed reasonable inference where an employer failed to keep the required records, and the Supreme Court has allowed a representative sample to fill a gap in the records where each class member could have relied on it in an individual case. Neither decision excuses a weak model. Objections usually concern undisclosed exclusions, averages applied to people whose jobs differ, and code that the opposing expert cannot reproduce. If the underlying records are too large to examine in court, the evidence rules also allow a summary, provided the originals are made available to the other side. That is one more reason to preserve the raw files and to log every change.",
    relevantServices: ["employment-and-wage-loss-damages", "expert-rebuttal-and-report-review", "lost-earnings-and-earning-capacity"],
    faqs: [
      {
        question: "What is the first check on a time records damages model?",
        answer:
          "Reconciliation. Before any violation is counted, the hours and dollars the model says were paid should match the payroll register for the same people and weeks. If they do not, records are missing, duplicated, or misread, and every later figure inherits the error. A short table of what matched, what did not, and why gives both sides a common starting point.",
      },
      {
        question: "How does the model test whether time clock rounding was neutral?",
        answer:
          "It computes each shift twice, once from the exact punch and once from the rounded one, and adds the difference for each employee over the whole period. Gains and losses that come close to canceling point one way, and a pattern in which most people lose a little every day points the other. Attendance rules matter as well, since a penalty for late arrival pushes punches to one side of the rounding line.",
      },
      {
        question: "Should edited punches be included or excluded?",
        answer:
          "Neither by default. Many edits fix a forgotten punch and make the record more accurate. The economist compares original and edited values, groups the edits by editor, reason, and direction, and looks for patterns such as a supervisor who regularly moves clock-out times earlier. The model can then be run on the original and on the edited data, which shows how much of the claim depends on the answer.",
      },
      {
        question: "Can the same model be used by the employer's economist?",
        answer:
          "Yes, and often the two sides start from the same files. The defense economist may accept the structure and change the rules: a different list of pay codes, a longer allowance before a gap counts as work, or credit for paid breaks. When both experts use one reconciled data set, their difference comes down to a few stated choices, which is easier for a mediator or a court to resolve.",
      },
    ],
    sources: refsToSources(["CFR_29_516", "CFR_29_778", "CFR_29_785", "MT_CLEMENS", "TYSON_BOUAPHAKEO", "FRE_1006", "FRE_702"]),
  },
];

export function getMethod(slug: string): Methodology | undefined {
  return methods.find((m) => m.slug === slug);
}
