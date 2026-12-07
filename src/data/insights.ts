import type { Source } from "./types";
import type { RelatedItem } from "@/components/RelatedContent";
import { refsToSources } from "./references";

export interface InsightPost {
  slug: string;
  title: string;
  /** Shorter <title> form (target: under 60 chars with the brand suffix). The H1, cards, and the news sitemap keep `title`. */
  metaTitle?: string;
  /** Hero lead paragraph and hub card copy (not the meta description). */
  excerpt: string;
  /** Written meta description (110-160 chars, a complete sentence); never an auto-cut of `excerpt`. */
  metaDescription: string;
  category: string;
  /**
   * Body copy. Paragraphs are separated by blank lines. A paragraph that starts
   * with `## ` renders as an <h2> carrying a slug id (see insightBlocks), and
   * the headings feed the in-page contents list. Prose uses the inline-link
   * marker syntax from src/lib/richtext.tsx and is citation-free (case names
   * such as Daubert and Frye are proper nouns, not citations).
   */
  content: string;
  /** Registry-backed references, rendered by SourcesBlock at the foot of the post. */
  sources?: Source[];
  publishedDate: string;
  /** Defaults to publishedDate for E-E-A-T signaling; override when content is materially updated. */
  dateModified?: string;
  /** Team member slug for the AuthorByline. Falls back to the "<ORG_NAME> Editorial Team" byline when unset. */
  authorSlug?: string;
  /** Curated cross-links to the guide, method, service, and paper pages the post discusses. */
  related?: RelatedItem[];
}

// Related cards are built through this helper rather than object literals so
// the file carries no `title:` key text: scripts/prerender.mjs zips every
// `slug:` in this file with every `title:` positionally, and a second `title:`
// per entry would mis-pair the shells.
const link = (title: string, href: string, description: string): RelatedItem => ({ title, href, description });

// Each entry starts with `slug` (scripts/prerender.mjs and generate-sitemap.mjs
// split entries on that line and read dateModified/publishedDate per block).
export const insightPosts: InsightPost[] = [
  {
    slug: "daubert-vs-frye-expert-testimony-standards",
    sources: refsToSources(["DAUBERT", "FRYE", "FRE_702", "KUMHO_TIRE", "GE_JOINER"]),
    authorSlug: "christopher-skerritt",
    dateModified: "2026-09-02",
    title: "Daubert vs. Frye: Admissibility Frameworks for Economic Damages Testimony",
    metaTitle: "Daubert vs. Frye: Economic Damages Testimony",
    metaDescription:
      "Daubert asks if an expert's method is reliable and reliably applied; Frye asks if it is generally accepted. Neither routinely excludes economic testimony.",
    excerpt:
      "Daubert and Frye are the two framework families that govern expert testimony in U.S. courts: Daubert asks whether a method is reliable and reliably applied, and Frye asks whether it is generally accepted in the field. Neither framework routinely excludes forensic economic testimony; challenges target inputs the record does not support.",
    category: "Legal",
    publishedDate: "2025-02-18",
    related: [
      link("Daubert vs. Frye in Federal and State Court", "/guides/federal-vs-state-court-daubert", "Which framework a venue applies and what to ask before the report is final."),
      link("Expert Witness Testimony Guide", "/knowledge/expert-witness-testimony-guide", "The report, the deposition, and the trial presentation for economic testimony."),
      link("Building a Daubert-Ready Economic Damages Report", "/white-papers/daubert-ready-economic-damages-report", "How each input is stated, sourced, and made testable."),
    ],
    content: `Daubert and Frye are the names attorneys use for the two families of expert admissibility framework in U.S. courts. Under Daubert, which federal courts and most state courts follow, the trial judge decides whether an expert's method is reliable and reliably applied to the facts of the case. Under Frye, which a smaller number of states retain, the question is whether the method is generally accepted in the relevant professional community. Which framework applies shapes how an economic damages report is written, how the economist is prepared for deposition, and how an opposing report is challenged. Attorneys are responsible for confirming the governing framework against primary sources.

## Two framework families

The two families are not two settings of the same rule. The Daubert framework lists several factors and treats general acceptance as one of them; the Frye framework asks the general-acceptance question alone. Federal courts apply Daubert, most states apply it or a close variant, and the remaining states apply Frye or a hybrid. The [[/guides/federal-vs-state-court-daubert|federal versus state court]] guide lists the questions to ask about a venue before the report is finalized.

## The reliability framework

Under the Daubert framework, the trial judge acts as a gatekeeper with an affirmative obligation to ensure that expert testimony meets threshold requirements of reliability and relevance before the jury hears it. The non-exclusive factors include whether the method has been tested, whether it has been subjected to peer review and publication, its known or potential rate of error, the existence and maintenance of controlling standards, and whether the method is generally accepted in the relevant professional community. General acceptance is one factor among several rather than the sole criterion, and the inquiry applies to technical and other specialized knowledge, including economics, not only to laboratory science.

## The general-acceptance framework

The Frye framework asks a narrower question: whether the expert's method is generally accepted in the relevant community. Courts applying it do not separately evaluate testability, peer review, or error rates. The framework is sometimes described as more conservative toward novel methods and more permissive toward established ones, and for forensic economics the practical difference is small, because the discipline's core methods are established under either test.

## Why the discipline itself is rarely excluded

What those methods are matters for the analysis. Projection of earnings from documented history with published wage growth, [[/methods/worklife-expectancy|worklife expectancy]] from published tables, replacement cost valuation of household services from time-use and occupational wage data, personal consumption deductions from household expenditure data, and [[/methods/present-value-and-discounting|discounting at low-risk yields]] are taught in the field's literature, published in its journals, and applied by economists on both sides of the bar. Challenges to economic testimony therefore seldom argue that the discipline is unreliable. They argue that the economist's inputs are unsupported by the record or that the method was not reliably applied to the facts.

## The recurring grounds for challenge

The recurring grounds are familiar. An earnings base that departs from the tax returns without explanation. A growth rate drawn from one period and a discount rate from another. A worklife horizon that assumes work to an age no table supports, or a retirement age with no basis in the record. Post-event earnings that ignore a documented return to work, or that adopt a capacity opinion no vocational or medical evidence supports. A death claim without a personal consumption deduction. A lost profits projection for a business with no operating history and no comparable. Courts have held that an opinion connected to the data only by the expert's assertion may be excluded, and each of these gaps is an example.

## The report is the defense

The defense to those challenges is the report itself. A report that states every input, identifies its source, uses published series and tables the other side can check, shows the sensitivity of the result to the contested assumptions, and stays within the economist's field is positioned to be examined on the merits rather than excluded at the threshold. The [[/knowledge/expert-witness-testimony-guide|expert witness testimony guide]] describes how the report, the deposition, and the trial presentation fit together, and the [[/guides/how-to-rebut-an-economic-damages-report|rebuttal guide]] describes how the same gaps are found in an opposing report.

## Hybrid and codified state rules

Practitioners should be aware that several states apply modified or hybrid versions of these frameworks, and some have codified their admissibility rules in evidence statutes. Counsel preparing for expert litigation in an unfamiliar jurisdiction should research the applicable framework against primary sources and the case law applying it to economic testimony in particular.`,
  },
  {
    slug: "components-of-an-economic-damages-report",
    sources: refsToSources(["BLS_CPS", "BLS_ECEC", "BLS_ATUS", "BLS_CEX", "SKOOG_CIECKA_KRUEGER_2011", "TREASURY_YIELD", "NAFE_ETHICS"]),
    authorSlug: "christopher-skerritt",
    dateModified: "2026-09-02",
    title: "Components of an Economic Damages Report",
    metaDescription:
      "A damages report's components in order: records and assumptions, earnings base, horizon, benefits, offsets, household services, present value, and sensitivity.",
    excerpt:
      "An economic damages report is a set of schedules connected by stated assumptions. This post walks through the components in the order they appear in a well-organized report, what each one rests on, and where opposing economists usually disagree, so counsel can read a report critically in an hour.",
    category: "Economics",
    publishedDate: "2026-08-27",
    related: [
      link("How to Rebut an Economic Damages Report", "/guides/how-to-rebut-an-economic-damages-report", "The same components read from the reviewing side, input by input."),
      link("Present Value and Discounting", "/methods/present-value-and-discounting", "How the future portion of each schedule is reduced to a single sum."),
      link("Expert Rebuttal and Report Review", "/services/expert-rebuttal-and-report-review", "Applying this review to an opposing report."),
    ],
    content: `An economic damages report answers one question, what the loss is worth in present dollars, through a series of components that build on each other. Reading a report component by component, with attention to the source of each input, is the fastest way to evaluate it, whether it was prepared for your side or the other. The order below follows the structure of a [[/services/personal-injury-economic-damages|personal injury]] or [[/services/wrongful-death-economic-loss|wrongful death]] report; commercial reports follow a parallel structure with revenue, costs, and the loss period in place of earnings, benefits, and worklife.

## Records reviewed and assumptions adopted

The first component is the records reviewed and the assumptions adopted from other experts. The report lists the tax returns, pay records, benefit statements, medical and vocational opinions, and, where relevant, the life care plan it relied on, and it states which facts were taken from which source. This section tells the reader what the economist knew and what the economist assumed, and it is the first place to look for a gap: a missing year of returns, a medical opinion the economist did not have, or a capacity assumption without a stated basis.

## The earnings base and projection

The second component is the earnings base. The report shows the person's earnings for several years before the event, identifies the components carried forward, such as base wages, overtime, bonuses, or self-employment income, and explains any adjustment for an unusual year. For a self-employed claimant the report separates the owner's labor from the return on the business. The [[/methods/wage-growth-and-earnings-projection|earnings projection]] then carries the base forward with a stated growth rate from a published series over a stated horizon.

## The horizon: worklife and life expectancy

The third component is the horizon. Earnings run over a [[/methods/worklife-expectancy|worklife expectancy]] drawn from published tables for the person's age, sex, education, and labor force status, and the report names the table and the edition. Household services and future care run over life expectancy from the current published life tables. A report that uses a fixed retirement age instead should explain why the record supports it.

## Fringe benefits

The fourth component is [[/methods/fringe-benefits-valuation|fringe benefits]]. The report lists the benefits the person received, values each at the employer's cost from plan documents or, where those are unavailable, from published employer cost data, and states which benefits continue post-event. The common error is a percentage add-on applied on top of wages that already included the benefit, or a published average applied where plan documents were available.

## Post-event earnings and offsets

The fifth component is the post-event stream and the offsets. The report projects post-event earnings and benefits on the same basis as the but-for stream, using pay records where the person has returned to work and the vocational and medical evidence where the person has not, and nets the two streams year by year. In a death claim the report applies a personal consumption deduction from household expenditure data for a household of the same size and income and states the percentage. Collateral payments are shown separately so counsel can apply the venue's rule. The [[/methods/mitigation-and-offsets|mitigation and offsets]] page describes each deduction.

## Household services

The sixth component is [[/methods/household-services-methodology|household services]]: the hours the person performed before the event, from the household's account and time-use data; the hours the person can perform now, from the functional evidence; and the replacement wage rates for the area, from occupational wage data. The schedule shows hours and rates by task category and runs over life expectancy with the household's composition changing over time.

## Present value

The seventh component is present value. The report states the discount rate, the instruments and period it came from, and how it relates to the growth rates applied to each stream, and it discounts each year's future loss back to the valuation date. Past losses are shown separately, in the dollars of the years they occurred, and carried forward where the governing framework allows. The [[/compare/net-vs-gross-discount-rate|net versus gross discount rate]] comparison explains the two presentations.

## Summary and sensitivity analysis

The last component is the summary and the sensitivity analysis. The summary shows past loss, future loss, and the total by category. The sensitivity analysis shows how the total changes under the alternatives most likely to be contested, usually the growth rate, the discount rate, the worklife horizon, the post-event earnings, and the consumption percentage. A report that presents its sensitivity is harder to attack, because the economist has already shown what a different input does to the number.

## Where the disputes actually are

Most disputes between opposing economists come down to a few of these inputs, not to the framework. Reading a report in this order, and asking for the source of each input as you go, narrows the disagreement to the schedules that actually differ, which is where deposition and trial preparation should concentrate. The [[/services/expert-rebuttal-and-report-review|rebuttal service]] applies this review to an opposing report.`,
  },
  {
    slug: "what-a-w-2-adds-to-a-lost-earnings-claim",
    sources: refsToSources(["BLS_CPS", "BLS_ECEC"]),
    authorSlug: "christopher-skerritt",
    dateModified: "2026-09-07",
    title: "What a W-2 Adds to a Lost Earnings Claim",
    metaDescription:
      "A W-2 fixes an employee's gross wages, retirement deferrals, and health coverage cost for one year; the economist uses it to set and check the earnings base.",
    excerpt:
      "The W-2 is the first record an economist asks for in a lost earnings claim, because it fixes what an employer actually paid a person in a year, and it says more than the wage figure most readers stop at. This post explains what each box adds to the earnings base, what the form cannot tell you, and which records fill the gaps.",
    category: "Records",
    publishedDate: "2026-09-07",
    related: [
      link("How Lost Earnings Are Calculated", "/guides/how-lost-earnings-are-calculated", "Where the earnings base sits in the full calculation."),
      link("Fringe Benefits Valuation", "/methods/fringe-benefits-valuation", "Valuing the employer contributions a W-2 only hints at."),
      link("Lost Earnings and Earning Capacity Analysis", "/services/lost-earnings-and-earning-capacity", "The analysis the W-2 feeds."),
    ],
    content: `A W-2 is the annual wage and tax statement an employer issues to each employee and files with the government, and in a [[/services/lost-earnings-and-earning-capacity|lost earnings claim]] it is the first record the economist reads. It fixes, for one calendar year, what the employer paid the person in wages, what was withheld, what the person deferred into a retirement plan, and, in several of its boxes, what the employer contributed toward benefits. A run of W-2s across the years before an injury or a termination is the backbone of the earnings base, and the boxes beyond the wage figure are where the form earns its place.

## The wage figure is three figures

The form reports wages three ways, and they differ. The wage figure subject to income tax excludes what the person deferred into a retirement plan and what was paid for health coverage through a pre-tax arrangement. The Social Security wage figure includes the retirement deferral but is capped at the annual wage base, so for a higher earner it understates the year. The Medicare wage figure includes the deferral and has no cap, which makes it the closest of the three to gross compensation. The economist starts from the Medicare figure, adds back the pre-tax health premiums the form does not show, and reconciles the result to the pay stubs, so the earnings base is gross pay and not a tax concept.

## Deferrals show what the person chose to save

The coded entries at the foot of the form report elective deferrals into a retirement plan, and the amount says two things. It is part of the wages the person earned, so it belongs in the earnings base even though the taxable wage figure leaves it out. It is also evidence of the plan itself: an employee deferring into a plan usually had an employer match, and the [[/methods/fringe-benefits-valuation|fringe benefits valuation]] treats the match as compensation lost. The form does not report the match, so the deferral is the prompt to ask for the plan statement that does.

## The health coverage box hints at a benefit the form does not value

Many employers report the total cost of employer-sponsored health coverage on the form, and the figure combines the employer's share and the employee's share. It confirms that the person had coverage and roughly what the plan cost, which is enough to know that a benefit loss exists, but not enough to value it, because the loss is the employer's share alone. The pay stubs or the benefits statement separate the two, and the economist uses the form's figure to check that the separated figures add up rather than as the value itself.

## Several years of forms make a history

One form is a snapshot; five or more are a history. Read together, the wage figures show the growth in the person's own earnings, which the economist compares with published wage growth for the occupation to decide whether the person was tracking the market, outpacing it through promotion, or falling behind it. They show whether overtime and bonuses were a regular feature or a single year's event, since a year with unusual overtime stands out against its neighbors. They show job changes, because each employer issues its own form, and a year with two forms marks a transition the record should explain. The [[/methods/wage-growth-and-earnings-projection|earnings projection]] rests on this history.

## What the form cannot tell you

The form reports totals, not hours or rates. It cannot say whether a wage figure reflects full-time work at a modest rate or part-time work at a high one, and it cannot show a mid-year raise, so the hourly rate and the schedule come from the pay stubs and the employer's records. It says nothing about self-employment income, which arrives on other forms and is analyzed differently because it mixes labor income with the return on a business. It reports the employer's health coverage cost without splitting it, and it does not report the retirement match, paid leave, or the employer's legally required contributions at all. Each gap has a record that fills it, and the W-2 is the map to those records.

## Where the disputes start

Opposing economists rarely disagree about what a W-2 says; they disagree about which figure to use and which years to include. A report built on the taxable wage figure understates the base by the retirement deferral and the pre-tax premiums. A report that projects from the highest year rather than from a representative run overstates it. A report that carries a discontinued bonus forward, or drops a bonus the record shows was routine, has made a choice the forms alone cannot defend, and the [[/guides/how-to-rebut-an-economic-damages-report|rebuttal guide]] describes how the choice is tested.

## What to produce with it

The forms are most useful with their companions: the year-end pay stub for each year, which shows the hours, the rate, the employer's premium share, and the retirement match; the retirement plan statement; the benefits statement or summary plan description; and the tax returns, which carry the self-employment and investment income the form omits. Producing the set together lets the economist build the earnings base in one pass and reconcile every figure, and it removes the most common reason a damages report is revised after deposition, which is a record that arrived late. The [[/guides/how-lost-earnings-are-calculated|lost earnings guide]] shows where each record enters the schedules.`,
  },
  {
    slug: "what-tax-returns-add-to-a-lost-earnings-claim",
    sources: refsToSources(["BLS_CPS", "BLS_ECI"]),
    authorSlug: "christopher-skerritt",
    dateModified: "2026-09-14",
    title: "What Tax Returns Add to a Lost Earnings Claim",
    metaDescription:
      "A tax return shows every income source in a year, the self-employment income no wage form reports, and the other earners; here is how the economist reads it.",
    excerpt:
      "The tax return is the one record that shows all of a person's income in a year, from every employer and every business, alongside the income of a spouse and the deductions that reveal how a business was run. This post explains what each part of the return adds to the earnings base, where it misleads, and which records it points to next.",
    category: "Records",
    publishedDate: "2026-09-14",
    related: [
      link("How Lost Earnings Are Calculated", "/guides/how-lost-earnings-are-calculated", "Where the earnings base sits in the full calculation."),
      link("Wage Growth and Earnings Projection", "/methods/wage-growth-and-earnings-projection", "Carrying the base the returns establish forward."),
      link("Lost Earnings and Earning Capacity Analysis", "/services/lost-earnings-and-earning-capacity", "The analysis the returns feed."),
    ],
    content: `A tax return is the annual statement of everything a person, or a married couple filing together, reported as income, and in a [[/services/lost-earnings-and-earning-capacity|lost earnings claim]] it is the record the economist reads second, right after the wage forms. The wage form reports one employer's payments; the return reports them all, and it reports the income no wage form ever shows: the earnings of a business the person owned, the rent and the interest the household received, the pension already being drawn, and the earnings of the other spouse. A run of returns across the years before an injury, a death, or a termination is the frame the rest of the records fit into.

## Every source of income in one place

The first page of the return lists income by type: wages, interest, dividends, business income, capital gains, retirement distributions, rental income, unemployment compensation, and the rest. For the earnings base the economist wants the labor income, the money the person earned by working, and the return separates it from the income the household's assets produced. That separation matters because an injury or a death ends the labor income and leaves the asset income in place, so a base that quietly included dividends or rent would overstate the loss. The return also confirms that no employer was missed: a year with wages from three employers shows three wage forms should be in the file, and a gap between the wage line and the forms produced means a record is missing.

## Self-employment income comes only from the return

For a person who owned a business, the return is not one record among several but the primary one, because no employer issued a wage form. The business schedule reports gross receipts, each category of expense, and the net profit, and the economist reads all three. Gross receipts show the scale of the business and its trend. The expense lines show how the business was run: a large vehicle deduction, a home office, depreciation on equipment, and payments to family members are each a fact about what the net profit means. The net profit itself mixes two things, the value of the owner's own labor and the return on the money and equipment invested in the business, and only the first is lost earnings. The [[/guides/how-lost-earnings-are-calculated|lost earnings guide]] describes how the owner's labor is separated from the return on the business, and the return supplies the figures that separation starts from.

## Several years of returns make a history

One return is a snapshot and a run of them is a history. Read together, the labor income lines show the growth of the person's own earnings, which the economist compares with the published growth of wages for the occupation to see whether the person tracked the market, outpaced it, or fell behind. They show whether a business was growing, stable, or declining before the event, which is the single most contested question in a self-employed claim, because the projection carries the trend forward and a defense report will argue the trend was already turning. They show the years a business had losses and the years it had none, and they show a change in filing status, a move, or a new dependent, each of which dates a change in the household the projection has to reflect. The [[/methods/wage-growth-and-earnings-projection|earnings projection]] rests on this history.

## Income of the spouse and the household

A joint return reports the other spouse's income alongside the person's own, and it is relevant in two ways. In a wrongful death claim the household's total income sets the row the personal consumption tables are read from, so the spouse's earnings change the deduction even though they are not part of the loss. In an injury claim the spouse's earnings are not deducted, but a change in them after the event, a spouse who left work to provide care or one who took a second job to replace the lost income, is a fact the report notes and, where the framework recognizes it, values. The return also shows dependents, which fix the household's size on the date of the event and, with their ages, date the changes to come.

## What the return cannot tell you

The return reports what was taxable, not what was earned. Retirement deferrals, pre-tax health premiums, and other salary reductions leave the wage line before it reaches the return, so the wage line understates gross pay and the wage form's Medicare figure is the better base. Fringe benefits do not appear on the return at all, and the [[/methods/fringe-benefits-valuation|fringe benefits valuation]] draws on plan documents and published employer cost data instead. Cash income that was not reported is not on the return, and a claim that argues the person earned more than was reported has a problem the economist cannot solve with a projection. The business schedule shows expenses as the tax rules define them, so a depreciation deduction is a tax concept rather than a cash outlay, and the economist adjusts it before reading the net profit as the owner's income.

## Where the disputes start

Opposing economists rarely disagree about what the returns say; they disagree about which years to use and what to do with a trend. A report built on the best year of a run overstates the base, and one built on the worst year understates it, so a representative run of years is the usual answer and the choice of years is the usual argument. A self-employed claim divides on whether the business trend was rising or falling on the date of the event and on how much of the net profit was the owner's labor. A report that reads the returns selectively, ignores a loss year, or treats the whole net profit as lost earnings is exposed on each point, and the [[/guides/how-to-rebut-an-economic-damages-report|rebuttal guide]] describes how the choice is tested.

## What to produce with it

Complete returns with every schedule, for several years before the event and for every year since, are the request. The wage forms reconcile to the wage line; the business schedule reconciles to the business's own books, the general ledger, and the bank statements; the depreciation schedule explains the deduction; and the filing status and the dependents fix the household. Producing the set together lets the economist build the earnings base in one pass, separate the labor income from the rest, and reconcile every figure to a second record, which is what keeps a damages report from being revised after deposition when a late schedule changes a number.`,
  },
  {
    slug: "what-pay-stubs-add-to-a-lost-earnings-claim",
    sources: refsToSources(["BLS_CPS", "BLS_ECEC", "BLS_ECI"]),
    authorSlug: "christopher-skerritt",
    dateModified: "2026-09-21",
    title: "What Pay Stubs Add to a Lost Earnings Claim",
    metaDescription:
      "A pay stub shows the hourly rate, the hours, the overtime, and the deductions that a year-end wage form averages away; here is how the economist reads one.",
    excerpt:
      "The pay stub is the only record that shows how a year's wages were earned: the rate, the hours, the overtime and premium pay, the raise and its date, and the deductions that reveal which benefits the person carried. This post explains what each part of the stub adds to the earnings base, where it misleads, and which records it points to next.",
    category: "Records",
    publishedDate: "2026-09-21",
    related: [
      link("How Lost Earnings Are Calculated", "/guides/how-lost-earnings-are-calculated", "Building the base from the rate and the sustainable hours."),
      link("Fringe Benefits Valuation", "/methods/fringe-benefits-valuation", "Pricing the benefits the deductions reveal."),
      link("Lost Earnings and Earning Capacity Analysis", "/services/lost-earnings-and-earning-capacity", "The analysis the stubs feed."),
    ],
    content: `A pay stub is the statement an employer issues with each payment of wages, and in a [[/services/lost-earnings-and-earning-capacity|lost earnings claim]] it is the record that explains the year-end figures. The wage form reports what a year added up to; the stub reports how it was earned, pay period by pay period: the hourly rate or the salary, the regular hours, the overtime hours and the rate they were paid at, the shift differentials and premiums, the bonus paid in a particular week, and every deduction taken before the net pay was issued. A run of stubs across the periods before an injury, a death, or a termination is how the economist gets from an annual total to a rate of pay that can be projected.

## The rate and the hours are separate facts

The wage form gives one number for the year; the stub gives the two numbers that produced it. A person who earned a given annual figure by working a regular schedule at a modest rate is in a different position from one who earned the same figure through long overtime at a lower rate, because the projection has to decide what the person would have gone on earning, and the answer depends on which of the two would have continued. The stub shows the rate, the regular hours, and the overtime hours for the period, and a run of them shows whether the overtime was a steady feature of the job or a burst in one season. The [[/guides/how-lost-earnings-are-calculated|lost earnings guide]] describes how the base is built from the rate and the sustainable hours rather than from the annual total alone.

## Overtime and premium pay are visible only here

Overtime, shift differentials, holiday premiums, on-call pay, and hazard pay are folded into the wage form's gross figure without a trace. The stub itemizes each, and the itemization matters twice. It tells the economist how much of the base depends on hours beyond the regular schedule, which is the part most open to dispute, and it tells the economist what the rate for those hours was, so the projection can carry the premium forward at the terms the employer actually paid. A union contract or an employer policy usually fixes the premium rates, and the stub confirms the contract was applied as written.

## The deductions show the benefits the person carried

The deduction lines are the part of the stub that the earnings figures do not reach. Employee contributions to a retirement plan show the person was enrolled and at what rate, which in turn establishes the employer's matching contribution the plan document describes. Health, dental, and vision premiums show which coverage the person elected and at what tier, which is the starting point for valuing the employer's share. Union dues confirm the bargaining unit and point to the contract. Contributions to a flexible spending or health savings account, life and disability insurance premiums, and garnishments each tell the economist something about the compensation package or the household. The [[/methods/fringe-benefits-valuation|fringe benefits valuation]] draws on these lines together with the plan documents and the published employer cost data to put a value on the benefits the wage figures leave out.

## Year-to-date figures date the loss

Every stub carries year-to-date totals beside the current-period figures, and the last stub before the event fixes what the person had earned in the year to that date, which the wage form cannot do. The year-to-date column also dates a raise: the stub on which the rate changed, and the size of the change, are the evidence that the person was on a rising pay path and of how steep it was. In an employment matter the stubs on either side of a demotion or a change in hours show what the adverse action cost in the pay periods that followed, and in an injury matter the stubs after a return to light duty show the reduced hours or rate the restrictions produced. The [[/methods/wage-growth-and-earnings-projection|earnings projection]] uses the dated raises to place the person on the pay scale before the event, and the [[/services/employment-and-wage-loss-damages|employment damages]] analysis uses the post-event stubs for the interim earnings offset.

## Several stubs make a pattern

One stub is a snapshot and a run of them is a pattern. Read across a year or more, the stubs show whether the hours were stable or volatile, whether overtime clustered in a season, whether a bonus recurred, and whether the rate stepped up on a schedule the employer's pay scale would predict. The pattern is what lets the economist choose a representative base rather than the best or the worst period, and it is what a defense economist will examine when arguing the base was built on an unusual stretch. A run that reconciles to the year-end wage form, period by period, is the strongest foundation an earnings base can have.

## What the stub cannot tell you

The stub reports what the employee was paid and what was deducted from it, not what the employer spent. The employer's share of health premiums, the matching retirement contribution, and the payroll taxes the employer paid are absent, and the [[/insights/what-a-w-2-adds-to-a-lost-earnings-claim|W-2 post]] and the plan documents fill that gap. A bonus paid outside the regular payroll, an expense reimbursement, or income from a second employer will not appear, and the [[/insights/what-tax-returns-add-to-a-lost-earnings-claim|tax return]] is the record that shows every source. A stub also shows nothing about why the hours were what they were: whether a low-hours period reflected the employer's schedule, a leave, or a choice is a fact the record has to establish elsewhere.

## Where the disputes start

The disputes concern which periods to average, how much overtime to carry forward, and whether a raise shown on the stubs would have continued. A base built from the highest-overtime quarter overstates, and one built from a period of reduced hours understates, so the choice of periods is the argument, and the stubs are the evidence both sides read. Overtime that the employer has since eliminated, or that depended on a project that ended, is the defense's usual target, and a report that carries it forward without addressing the employer's own records is exposed. The [[/guides/how-to-rebut-an-economic-damages-report|rebuttal guide]] describes how the choice of periods is tested.

## What to produce with it

Every stub for at least a year before the event, and every stub since, is the request, together with the wage forms they reconcile to, the employer's pay scale or the collective bargaining agreement that sets the rates, and the plan documents behind the deductions. Producing the run complete, rather than a sample, lets the economist build the rate and the sustainable hours from the whole pattern, date the raises, value the benefits from the elections the deductions show, and reconcile the base to the year-end form, which is what keeps the number from moving when the missing periods surface at deposition.`,
  },
  {
    slug: "what-union-contracts-add-to-a-lost-earnings-claim",
    sources: refsToSources(["BLS_CPS", "BLS_ECEC", "BLS_ECI"]),
    authorSlug: "christopher-skerritt",
    dateModified: "2026-09-28",
    title: "What Union Contracts Add to a Lost Earnings Claim",
    metaTitle: "What a Union Contract Adds to a Wage Claim",
    metaDescription:
      "A union contract fixes the wage scale, the steps, the premiums, and the benefit contributions an economist would otherwise estimate; here is how it is read.",
    excerpt:
      "For a union member, the collective bargaining agreement is the one record that states in advance what the person would have been paid: the wage scale and its scheduled increases, the steps and the seniority that drive them, the overtime and shift premiums, and the employer's contributions to health, pension, and annuity funds. This post explains what each article of the contract adds to the earnings projection, what the contract cannot show, and which records it points to next.",
    category: "Records",
    publishedDate: "2026-09-28",
    related: [
      link("Fringe Benefits in a Lost Earnings Claim", "/guides/fringe-benefits-in-a-lost-earnings-claim", "Pricing the fund contributions the contract sets."),
      link("Wage Growth and Earnings Projection", "/methods/wage-growth-and-earnings-projection", "Projecting from a scale instead of a guess."),
      link("Lost Earnings and Earning Capacity Analysis", "/services/lost-earnings-and-earning-capacity", "The analysis the contract feeds."),
    ],
    content: `A collective bargaining agreement is the contract between an employer and the union that represents its workers, and for a member of that unit it is the record that states in advance most of what a [[/services/lost-earnings-and-earning-capacity|lost earnings claim]] would otherwise have to estimate. The wage forms and the pay stubs show what the person was paid; the agreement shows what the person was entitled to be paid, this year and in each year of its term, at each step of the classification, for each hour of overtime and each shift outside the day, and it shows what the employer was obliged to contribute on the person's behalf to the health, pension, and annuity funds. Read with the person's classification, seniority date, and hours, it turns the projection from an inference about raises into a reading of a schedule.

## The wage scale replaces the guess about raises

For an employee without a contract, the economist projects future earnings by choosing a growth rate from the published series for the occupation and the economy, and the choice is one of the most contested inputs in the report. A union scale removes the guess for the term of the agreement. The wage article states the hourly rate for each classification in each year of the contract, so the raises for those years are not projected but read, and the report grows the rate exactly as the agreement does. Beyond the term, the economist still needs a growth rate, but the history of the prior agreements, which the union and the employer keep, shows what the negotiated increases have been over a long period and is a better starting point than a series for all workers. The [[/methods/wage-growth-and-earnings-projection|earnings projection]] method describes how the negotiated history and the published series are combined past the contract's expiration.

## Steps and seniority date the path

Most scales are not a single rate but a ladder: an apprentice or probationary rate, a set of steps tied to months or hours of service, and a journeyman or top rate reached after a stated period. Where the person stood on the ladder at the event, and when the next step would have arrived, are facts the agreement fixes from the seniority date and the hours worked, and the report places the person on the scale and moves them up it on the contract's timetable. The difference between a projection that leaves an apprentice at the apprentice rate and one that carries them to the journeyman rate on schedule is the difference the agreement resolves, and the seniority article also governs layoff order, recall rights, and shift bidding, each of which bears on how steady the hours would have been.

## The premium provisions price the overtime and the shifts

The overtime article states when the premium rate applies, by the day or by the week, and at what multiple; the shift differential article states the addition for evening and night work; and the holiday, call-in, and travel provisions state the rest. The [[/insights/what-pay-stubs-add-to-a-lost-earnings-claim|pay stubs]] show how much premium pay the person actually received; the agreement shows the terms under which it was paid and confirms that the stubs applied them correctly. For the projection, the agreement tells the economist what a continuing pattern of overtime would have been worth at the contract rate rather than at an assumed multiple, and the hours provisions and any guaranteed-hours clause bear on whether the pattern was likely to continue.

## The benefit articles show what the employer paid

For a non-union employee the value of health coverage and retirement contributions is estimated from the plan documents and the published employer cost data. A union agreement usually states the employer's contribution to the health and welfare fund and to the pension or annuity fund as a dollar amount per hour worked or per month, and the figure is the employer's cost of the benefit, which is the number the [[/methods/fringe-benefits-valuation|fringe benefits valuation]] is trying to establish. The contribution rates change with each contract year, and the schedule is on the page. The [[/guides/fringe-benefits-in-a-lost-earnings-claim|fringe benefits guide]] explains why the employer's cost rather than the plan's payout is the measure in most claims, and the agreement is the direct evidence of that cost.

## Multi-employer pensions have their own arithmetic

Many union pension plans are multi-employer defined benefit plans in which the benefit accrues by the hour or the year of covered service, at a rate the plan document states, and the employer's contribution funds the plan rather than the person's account. For those plans the lost contributions and the lost benefit are two different measures, and which one the report should use depends on the framework the venue applies. The agreement gives the contribution rate; the plan document and the person's annual statement give the accrual rate and the credited service to date; and the report states which measure it adopts and shows the other. A person who was short of vesting at the event, or who had reached a service milestone that changed the accrual, is a case where the difference between the two measures is large.

## The term and the successor agreement

An agreement runs for a stated term, and the scale it fixes ends with it. The projection therefore has two regions: the contract years, where the raises are read, and the years beyond, where they are projected. Where a successor agreement has been signed by the time of the report, its scale extends the first region and the economist uses it; where negotiations are open, the report says so and projects from the negotiated history. An expired agreement whose terms continue in force by practice or by law is treated as the last known scale, and the report explains the assumption. In a [[/case-types/workers-compensation/illinois|Illinois workers' compensation matter]], as in any venue, the years the contract actually governs are the ones least open to dispute.

## What the contract cannot tell you

The agreement states entitlements, not events. It does not show how many hours the person actually worked, whether they were laid off and recalled, whether they took the overtime offered, or whether they moved between classifications, and the pay stubs, the employer's payroll records, and the union's dispatch or hours records supply those facts. It does not show the person's individual benefit elections, the pension credit accrued, or the vesting status, which the fund statements do. And for a hiring-hall trade where the person worked for many employers under one agreement, the agreement fixes the rate but the hours come from the union's records rather than any single employer's.

## Where the disputes start

The disputes concern the hours and the path, not the rate. Whether the person would have worked the hours the projection assumes, whether the overtime pattern would have continued, whether they would have reached the top step on schedule or been laid off in a downturn, and what the scale would have done after the contract expired are the arguments, and each is about a fact the agreement does not decide. A report that reads the rate from the scale and then assumes full-time hours in a trade with seasonal layoffs has answered the easy question and skipped the hard one, and the [[/guides/how-to-rebut-an-economic-damages-report|rebuttal guide]] lists the questions that follow.

## What to produce with it

The current agreement and every prior agreement covering the person's years in the unit, the successor agreement if one exists, the wage and contribution schedules incorporated by reference, the health and pension plan documents, the person's annual fund statements, and the union's hours or dispatch records for a hiring-hall trade, together with the pay stubs and wage forms they reconcile to. Producing the set lets the economist place the person on the scale, read the raises for the contract years, price the benefits at the employer's contribution rate, and project past the term from the negotiated history rather than from a series for all workers.`,
  },
  {
    slug: "what-benefit-summaries-add-to-a-lost-earnings-claim",
    sources: refsToSources(["BLS_ECEC","BLS_ECI","BLS_CPS"]),
    authorSlug: "christopher-skerritt",
    dateModified: "2026-10-05",
    title: "What Benefit Summaries Add to a Lost Earnings Claim",
    metaTitle: "What Benefit Summaries Add to a Wage Claim",
    metaDescription:
      "The benefits summary and the plan documents behind it show what coverage the person had and what the employer paid for it; here is how an economist reads them.",
    excerpt:
      "The benefits summary an employer hands a new hire, and the summary plan descriptions and annual statements behind it, are the records that show what coverage the person actually had and what the employer paid to provide it: the health plan and the share of the premium the employer carried, the retirement plan and its matching or contribution formula, the vesting schedule, the life and disability coverage, and the paid leave. This post explains what each part of the package adds to the fringe benefit component of a lost earnings claim, what the summaries cannot show, and which records they point to next.",
    category: "Records",
    publishedDate: "2026-10-05",
    related: [
      link("Fringe Benefits in a Lost Earnings Claim", "/guides/fringe-benefits-in-a-lost-earnings-claim", "Why the employer's cost is the usual measure and how each benefit is priced."),
      link("Fringe Benefits Valuation", "/methods/fringe-benefits-valuation", "The method the summaries feed."),
      link("Lost Earnings and Earning Capacity Analysis", "/services/lost-earnings-and-earning-capacity", "The analysis the benefit component belongs to."),
    ],
    content: `A benefits summary is the document an employer gives its employees to describe the package that comes with the job: the health, dental, and vision plans and what the employee pays toward each, the retirement plan and how the employer contributes to it, the life and disability insurance, and the paid time off. Behind it sit the summary plan descriptions the law requires for each plan and the annual statements each plan sends its participants. Together they are the records that turn the fringe benefit component of a [[/services/lost-earnings-and-earning-capacity|lost earnings claim]] from an estimate drawn from national averages into a figure built from what this person actually had and what this employer actually paid for it.

## The health plan and the premium the employer paid

The largest single benefit in most packages is health coverage, and its value to the claim is the employer's cost of providing it, not the coverage's worth to the person or the premium the person would pay to replace it. The benefits summary states the plan tiers offered and the employee contribution for each; the open enrollment materials or the payroll deduction history show which tier the person elected; and the employer's premium rate sheet or the plan's annual statement shows the total premium for that tier. The employer's share is the difference, and it is the number the [[/methods/fringe-benefits-valuation|fringe benefits valuation]] carries forward. A person who elected family coverage and a person who waived coverage because a spouse's plan covered them have very different benefit losses on the same job, and only the elections show which one applies.

## The retirement plan formula and the vesting schedule

The summary plan description for a defined contribution plan states the employer's formula: a match of a stated percentage of what the employee defers up to a cap, a fixed contribution regardless of deferral, a profit-sharing allocation, or some combination. The annual participant statement shows what the employer actually contributed in each year and what the person deferred, which together fix the match the person was earning. The vesting schedule in the same document states when the employer's contributions became the person's, and a person who left before full vesting forfeited a portion that the claim has to treat correctly. For a defined benefit pension the summary states the accrual formula and the normal retirement age, and the annual benefit statement shows the credited service and the accrued benefit to date, which are the inputs to a lost pension calculation that the [[/guides/fringe-benefits-in-a-lost-earnings-claim|fringe benefits guide]] describes.

## Life, disability, and the smaller coverages

Employer-paid life insurance, short- and long-term disability coverage, and the dental and vision plans are each a cost the employer carried, and the summary states who paid for each. Where the employer paid the full premium, the plan's rate schedule gives the cost per employee and the benefit is valued at that cost. Where the coverage was employee-paid through payroll deduction, it is not a lost employer benefit at all, though the deduction history still matters because it shows what the person was spending from gross pay. Disability coverage has a second role: a plan that is now paying the person a benefit may be an offset the venue requires or forbids, and the summary plan description states whether the plan has a right to be repaid from a recovery.

## Paid leave and the question of double counting

Vacation, sick leave, and holidays appear in every benefits summary, and whether they belong in the benefit component depends on how the earnings base was built. A person paid a salary received their leave as part of it, and the pay records already carry it; adding the value of the leave again counts it twice. A person paid by the hour who was paid for holidays and vacation days not worked received that pay in the wage forms as well. The leave provisions matter chiefly for the hours assumption: a projection that assumes the person would have worked every week of the year, and then adds paid vacation on top, has made the error, and the summary is what shows how many weeks the pay actually covered.

## The summary shows the offer, the statements show the take-up

The distinction that organizes all of this is between what was offered and what was taken. The benefits summary describes the package available to everyone in the person's class; it does not show whether the person enrolled, which tier they chose, how much they deferred, or whether they were vested. The enrollment forms, the payroll deduction history, and the annual plan statements show those facts, and the benefit component of the claim rests on them. A report that values the full package from the summary alone has valued the offer, and the first question on cross will be whether the person accepted it.

## The published cost data fill the gaps

Where the plan documents are incomplete, or the employer no longer exists, or the person was between jobs at the event and the claim concerns the benefits a future employer would have provided, the published series on what employers pay for benefits as a share of wages, by industry, occupation, and region, supply the estimate. The economist states which components came from the person's own documents and which from the published averages, and does not mix the two for a single benefit. The [[/insights/what-union-contracts-add-to-a-lost-earnings-claim|union contract]] post describes the one setting where the employer's contribution is written into a contract and no estimate is needed.

## What the summaries cannot tell you

The benefits summary is a description written for employees, not a plan document, and where the two differ the plan document governs. It is dated, and the package the person had at the event may differ from the one described in the summary produced; the open enrollment materials for the relevant years are the check. It shows nothing about the person's health, their dependents, or their expected use of the coverage, none of which bear on the employer's cost. And it does not show whether the person's post-event employment carries benefits of its own, which the mitigation analysis needs and which the new employer's summary and the person's new elections supply.

## Where the disputes start

The disputes are about the measure and the take-up. Whether the employer's cost or the person's replacement cost is the right measure is a question the venue's law and the [[/guides/fringe-benefits-in-a-lost-earnings-claim|fringe benefits guide]] address; whether the person had the coverage the report values is a question the elections and statements answer. A report that applies the national average benefit share to a person whose own documents show a richer or leaner package has substituted an estimate for evidence, and a report that values a benefit the person waived has valued something that was never lost. In a [[/case-types/wrongful-termination/pennsylvania|Pennsylvania wrongful termination matter]], as anywhere, both errors are visible once the plan documents are produced.

## What to produce with it

The benefits summary for each year in the claim, the summary plan description for each plan, the person's enrollment and election forms, the annual participant statements from the retirement and pension plans, the employer's premium rate sheets or the plan's cost schedule, the payroll deduction history, and, for a person who has found new work, the same set from the new employer. Producing the set lets the economist price each benefit at the employer's actual cost, carry only the coverage the person held, treat vesting and paid leave correctly, and state exactly where the person's records end and the published averages begin.`,
  },
  // Transfer pricing (owner request 2026-10-05): the Records series applied to
  // the first record a transfer pricing dispute turns on. No person, figure,
  // or outcome is named.
  {
    slug: "what-intercompany-agreements-add-to-a-transfer-pricing-dispute",
    sources: refsToSources(["TREAS_REG_1_482_1", "TREAS_REG_1_6662_6", "IRS_TP_DOCUMENTATION_FAQS"]),
    authorSlug: "christopher-skerritt",
    dateModified: "2026-10-05",
    title: "What Intercompany Agreements Add to a Transfer Pricing Dispute",
    metaTitle: "Intercompany Agreements in Transfer Pricing",
    metaDescription:
      "An intercompany agreement states the transaction, the price, and who bears which risk; here is how an economist reads it against the conduct and the records.",
    excerpt:
      "The intercompany agreement is the record that states what one company in a group agreed to provide another, at what price, and which of them was to bear which risks: the license and its scope, the distribution or manufacturing arrangement, the services and the costs they are charged from, the loan and its terms, and any clause that resets the price after the year ends. This post explains what each part of an agreement adds to a transfer pricing dispute, how the agreement is tested against what the companies actually did, what it cannot show, and which records it points to next.",
    category: "Records",
    publishedDate: "2026-10-05",
    related: [
      link("Transfer Pricing Disputes Explained", "/guides/transfer-pricing-disputes-explained", "Where transfer pricing disputes arise and how each forum decides them."),
      link("Transfer Pricing Methodology", "/methods/transfer-pricing-methods", "The methods applied to the transactions the agreement describes."),
      link("Transfer Pricing Documentation vs. Expert Report", "/compare/transfer-pricing-documentation-vs-expert-report", "Why the tax study written around the agreement does not end the inquiry."),
      link("Transfer Pricing Expert Witness", "/services/transfer-pricing-expert-witness", "The analysis the agreement feeds."),
    ],
    content: `An intercompany agreement is the contract between two companies in the same group that states what one will provide the other and on what terms: the goods a parent will sell to its distributor, the technology a subsidiary may use and the royalty it will pay, the services a shared service center will perform and how they will be charged, or the loan one affiliate makes to another. In a [[/guides/transfer-pricing-disputes-explained|transfer pricing dispute]] it is the first record the economist reads, because the Treasury regulations respect the written terms, including the allocation of risk between the parties, when they were agreed in writing before the transactions took place and are consistent with the economic substance of what the parties did. The agreement frames the delineation of the transactions that every method in the [[/methods/transfer-pricing-methods|transfer pricing methodology]] is applied to, and the gaps between its text and the parties' conduct are where the analysis looks first.

## The parties and the transactions it covers

The agreement names the legal entities, gives each a role, and defines the transactions: licensor and licensee, principal and limited-risk distributor, contract manufacturer and owner of the product, service provider and recipient, lender and borrower. Those roles carry economic consequences, since a limited-risk distributor is expected to earn a modest and stable return while the principal keeps the residual profit and absorbs the losses, and the economist checks each role against the legal-entity financial statements: whether the company the agreement calls the distributor actually records the sales, whether the manufacturer records the costs of production, and whether the flows on the books match the flows on paper. Master agreements with schedules, amendments, and side letters each change the picture, and the analysis needs every version in force during the years at issue.

## The pricing clause and the year-end adjustment

The pricing clause states how the price is set: a markup on the manufacturer's costs, a resale price less a distributor's margin, a royalty as a percentage of a defined base, a services charge at cost or at cost plus a markup, or an interest rate on a loan. Many agreements add a year-end adjustment clause that resets the price after the books close so that the tested party lands on a target margin or inside a range, which turns the tested party's profit into a fixed return and moves the remaining profit or loss to the other side. The economist reads the clause against the general ledger to see whether the adjustments were actually booked, in what amounts and when, and whether the method in the agreement matches the method in the documentation, since a cost plus pricing policy tested at year end on a distributor margin is a different arrangement from the one the agreement describes. The same adjustment can have consequences for the customs value declared on imported goods, which a separate body of rules governs.

## Risk allocation and the conduct that has to match it

Risk clauses allocate market, inventory, credit, currency, warranty, and product liability risk between the parties, and the allocation drives the expected return: the party that bears a risk earns the reward for bearing it. In testing whether a contractual allocation has economic substance, the regulations give the greatest weight to the parties' actual conduct, and they ask whether the pattern of conduct over time is consistent with the allocation, whether the party said to bear a risk had the financial capacity to absorb the losses it could produce, and which party exercised managerial or operational control over the activities that decide the outcome. A distributor the agreement calls limited-risk but that sets its own prices, holds inventory it cannot return, and absorbs bad debts bears more risk than its label, while a right to return unsold inventory to the supplier shifts risk the other way, which the IRS's own documentation guidance uses as an example of an allocation the analysis has to address.

## Intangibles: ownership, scope, and the royalty base

For a license the agreement fixes who owns the intangible, what rights are granted, and on what base the royalty is paid: the field of use, the territory, exclusivity, duration, rights to improvements, sublicensing, and the definition of net sales or whatever other measure the rate is applied to. The economist compares those terms with the comparable licenses the rate is benchmarked against, because a rate is comparable only to a rate on similar rights and a similar base, and with the functions the record shows, because a licensee that does its own development, marketing, or adaptation may hold intangibles of its own that the agreement never mentions. The [[/guides/intercompany-royalty-rates-in-litigation|intercompany royalty guide]] explains how the rate itself is tested.

## Services, cost bases, and intercompany loans

A services agreement defines the services, the pool of costs they draw on, the allocation key that spreads those costs among the affiliates, and whether the charge is at cost or carries a markup, and the analysis checks each element: whether the services were actually rendered and benefited the recipient, whether activities performed only in the parent's capacity as a shareholder were left out, and whether the allocation key tracks the benefit. A loan agreement states the principal, the interest rate, the maturity, the security, and the repayment terms, and the question is whether an independent lender would have extended the same credit on the same terms to the borrower as it actually stood, given its own credit standing and the support it enjoyed as a member of the group.

## When the agreement was signed

The date matters as much as the text. An agreement signed before the transactions began, and followed in practice, is the strongest evidence of the terms the parties intended. An agreement drafted years into the relationship, after an examination began, or after the results of a risky venture were known is weaker: the regulations treat an allocation of risk made after the outcome is known or reasonably knowable as lacking economic substance, and where there is no written agreement at all, terms can be imputed from the parties' course of conduct. The economist records when each agreement was executed and amended, compares the versions, and notes where the agreements filed in different countries describe the same transaction differently.

## What the agreement cannot tell you

The agreement states what the parties promised, not whether the price produced an arm's length result; that is the work of the method and the comparables. It does not show whether the conduct matched the text, which the invoices, the ledger, the operating records, and the testimony of the people who ran the business show. It does not value the intangibles it licenses or establish that the affiliate it names as owner performed the functions that created their value. And it says nothing about the commercial reality of a company with few employees to which the agreement assigns the most important decisions, a question the functional analysis answers from the record.

## Where the disputes start

In a [[/case-types/tax-and-transfer-pricing-dispute|tax case]] the disputes start where the label and the substance part: a limited-risk entity that bore real risk, a principal with no one to make its decisions, a year-end adjustment that moved profit after the fact, or a royalty base defined differently from the comparables'. In commercial litigation they start when an agreement drafted for tax purposes between affiliates comes to govern a relationship between companies that are no longer related, after a sale or a spin-off, and its pricing clause is asked to do work it was never written for. In a [[/case-types/partnership-and-shareholder-dispute|shareholder dispute]] they start with agreements the controlling owner caused the company to sign with entities it holds separately, and in a [[/case-types/divorce-and-marital-dissolution|divorce]] with agreements between the owner spouse's company and affiliates the owner controls. In each setting the agreement is where the analysis begins, and the [[/compare/transfer-pricing-documentation-vs-expert-report|documentation versus expert report]] comparison explains why the tax study written around it does not end the inquiry.

## What to produce with it

Every intercompany agreement in force during the years at issue, with its schedules, amendments, side letters, and the drafts and correspondence around its execution; the transfer pricing policy and the documentation reports for each year; the year-end adjustment calculations and the journal entries that booked them; the intercompany invoices and the general ledger detail of the intercompany accounts; the legal-entity and segmented financial statements; the board minutes and approvals for the agreements; the tax returns and the information returns that report transactions with related parties; any advance pricing agreement and its annual reports; and, for imported goods, the customs entries. Producing the set lets the economist delineate the transactions from the documents, test the terms against the conduct, and apply the method to the transactions the companies actually entered into.`,
  },
  // Intellectual property damages (owner request 2026-10-06): the Records
  // series applied to the first record a reasonable royalty turns on. No
  // person, figure, award, or outcome is named.
  {
    slug: "what-license-agreements-add-to-an-ip-damages-claim",
    sources: refsToSources([
      "GEORGIA_PACIFIC",
      "LUCENT_GATEWAY",
      "LASERDYNAMICS",
      "ECOFACTOR_GOOGLE",
      "COPYRIGHT_504",
      "ON_DAVIS_V_GAP",
      "LANHAM_ACT_1117",
      "SANDS_TAYLOR_WOOD",
      "ROMAG_FASTENERS",
      "DEWBERRY_GROUP",
      "DTSA_1836",
    ]),
    authorSlug: "christopher-skerritt",
    dateModified: "2026-10-06",
    title: "What License Agreements Add to an Intellectual Property Damages Claim",
    metaTitle: "License Agreements in IP Damages Claims",
    metaDescription:
      "A license states the rights, the royalty, and the base; here is how an economist reads one as evidence of a reasonable royalty in a patent or trade secret case.",
    excerpt:
      "A license agreement is the record of what someone actually agreed to pay for the right to use a patent, a trade secret, a trademark, or a copyrighted work: the rights granted, the royalty and the base it applies to, any lump sum, and the terms that changed the price. This post explains what each part of a license adds to an intellectual property damages claim, how a license is tested for comparability with the hypothetical license the claim requires, what it cannot show, and which records it points to next.",
    category: "Records",
    publishedDate: "2026-10-06",
    related: [
      link("Reasonable Royalty Methodology", "/methods/reasonable-royalty-analysis", "How the license evidence becomes a rate on a royalty base."),
      link("Patent Damages Explained", "/guides/patent-damages-reasonable-royalty-explained", "Lost profits, the hypothetical negotiation, and apportionment."),
      link("Lost Profits vs. Reasonable Royalty", "/compare/lost-profits-vs-reasonable-royalty", "When a royalty is the measure and when lost profits are."),
      link("Trade Secret Damages Explained", "/guides/trade-secret-damages-explained", "Actual loss, unjust enrichment, and the royalty for a misappropriated secret."),
      link("Intellectual Property Damages", "/services/intellectual-property-damages", "The damages analysis the license evidence feeds."),
    ],
    content: `A license agreement is the contract by which the owner of intellectual property grants another party the right to use it for a price: a patent license to make and sell a product, a trade secret or know-how license to use a process, a trademark license to sell goods under a brand, or a copyright license to reproduce or display a work. In an [[/services/intellectual-property-damages|intellectual property damages claim]] it is often the most direct evidence of what the use was worth, because the hypothetical negotiation behind a [[/methods/reasonable-royalty-analysis|reasonable royalty]] asks what a willing licensor and a willing licensee would have agreed to, and a real license shows what real parties did agree to. The first two factors the courts use to organize royalty evidence are the royalties the owner has received for licensing the patent in suit and the rates the licensee has paid for comparable patents, and the license is where the analysis of both begins. How much weight a license carries depends on how closely its terms and circumstances match the license the claim requires, and the gaps between the two are where the analysis looks first.

## The grant: rights, field, territory, and exclusivity

The grant states what the licensee may do: which patents, claims, secrets, marks, or works it covers; the products or field of use; the territory; whether the grant is exclusive, sole, or nonexclusive; the term and the termination rights; the right to sublicense; and any rights to improvements or future patents. Each of those terms moves the price. An exclusive worldwide license to a portfolio is a different asset from a nonexclusive license to one patent in one country, and a license that also transfers know-how, technical support, or the right to use a trademark bundles value that a hypothetical license to the patent alone does not include. The economist sets each term beside the corresponding term of the hypothetical license and records every difference that calls for an adjustment or limits the weight the license can carry.

## The royalty terms: rate, base, and lump sums

The royalty clause states the price: a running royalty as a percentage of a defined base or an amount per unit, a lump sum paid once for the whole term, an upfront fee followed by running royalties, minimum annual payments, caps, or rates that step down as volume rises. The base matters as much as the rate, since a rate on the selling price of a component and the same rate on the price of the finished product are different prices, and a comparable license's rate carries over only to a comparable base. A lump sum has to be converted before it can be compared with a running royalty, and the conversion depends on the sales the parties expected the licensee to make, which the agreement rarely records; the courts have recognized that a lump sum and a running royalty allocate the risk of future sales differently. The [[/guides/patent-damages-reasonable-royalty-explained|patent damages guide]] explains why the royalty base has to be tied to the patented feature.

## Portfolio, cross, and settlement licenses

Many licenses in the record are not clean comparables. A portfolio license covers many patents, and the value attributable to the patent in suit has to be separated from the rest with evidence of how the parties valued each, not divided equally by count. A cross license pays partly in the licensee's own patents, so its cash terms understate the price. A license granted to settle infringement litigation reflects the parties' views of validity and infringement, the cost of the case, and the risk of an injunction as much as the value of the rights, and the Federal Circuit has held that a settlement license should have been excluded where the circumstances of the settlement made it unreliable as evidence of the rate; how close the settlement came to trial and what the parties knew are part of the analysis. Sitting en banc in 2025, the court also held that a damages expert's opinion that a set of lump-sum licenses reflected an agreed per-unit rate was not based on sufficient facts or data, because the licenses did not show that the licensees had agreed to the rate; a recital in a license, such as the licensor's statement of the rate it believed reasonable, is tested against the payments and terms the parties actually agreed.

## The date and the parties

When a license was signed and between whom decide how close it comes to the hypothetical negotiation. A license signed near the date the infringement began, between parties in positions like the patentee's and the infringer's, is closer than one signed years earlier in a smaller market or years later, after the technology's value was proven. The relationship matters too: a license between competitors, between a licensor and a customer, with a university, or with a company whose business is licensing each reflects a different bargaining position, and a license between related companies reflects the group's tax and transfer pricing choices rather than an arm's length bargain unless it is shown to meet that standard, as the [[/guides/intercompany-royalty-rates-in-litigation|intercompany royalty guide]] explains. The economist records each license's date, parties, and circumstances and states which differences are adjusted and which limit the weight the license can carry.

## Licenses for trademarks, copyrights, and trade secrets

Outside patent cases a license plays a different role, because the statutes frame the remedies differently. The copyright statute awards the owner's actual damages and the infringer's profits attributable to the infringement that the actual damages do not already count, and the Second Circuit has held that the fair market value of a license covering the infringing use can be the owner's actual damages in appropriate circumstances, so the owner's own licensing history for comparable uses is often the evidence of that value. The trademark statute awards the defendant's profits, the owner's damages, and costs, subject to the principles of equity: a license fee the owner charged or would have charged is evidence of the damages, and courts have used a reasonable royalty to measure those damages or as the baseline for an award; the owner proves the defendant's profits by showing its sales while the defendant must prove its costs and deductions, and the Supreme Court has held that willfulness is not a precondition to a profits award, though the defendant's mental state remains a highly important consideration. Where the defendant's revenue sits with affiliates, the intercompany agreements decide what the defendant's own profits are, because the Supreme Court held in 2025 that only the named defendant's profits can be awarded, not those of affiliates that are not parties; the [[/insights/what-intercompany-agreements-add-to-a-transfer-pricing-dispute|intercompany agreements post]] explains how those agreements are read. In a trade secret case a license of the secret, or of similar know-how in the industry, is the evidence for the reasonable royalty the statutes allow in place of the owner's loss and the misappropriator's gain.

## What the license cannot tell you

A license shows what one licensee paid for one set of rights at one time; it does not show what the invention is worth to the infringer, which depends on the infringer's own products, margins, and alternatives. It cannot establish that the licensed patents are the ones the accused products use, which is for the technical experts, or that the licensee's products resemble the accused products, which the record has to show. A royalty rate drawn from a database summary of a license, without the agreement itself, cannot show the base, the bundled rights, the upfront payments, or the settlement circumstances that change what the rate means. And a recital of a reasonable rate states one party's position, not the price both parties agreed to, unless the payments bear it out.

## Where the disputes start

In a [[/case-types/intellectual-property-infringement|patent case]] the disputes start with comparability: one expert relies on licenses the other says cover different technology, a broader portfolio, or a settlement, and the other relies on low lump sums the first says were struck before the technology was proven or under the pressure of litigation. They continue with the conversion of lump sums into rates, the apportionment of portfolio licenses, and the base a comparable rate is applied to. In a [[/case-types/commercial-contract-dispute|license dispute]] they start with the agreement itself: the definition of royalty-bearing products, the base, the audit rights, and what happens after termination. In a trade secret case they start with whether any license of comparable know-how exists at all, and in copyright and trademark cases with whether the owner's licensing history matches the use the defendant made.

## What to produce with it

Every license and covenant not to sue for the patents, secrets, marks, or works in suit and for comparable technology, with all amendments, side letters, and exhibits; the negotiation files, term sheets, drafts, and correspondence behind each; the royalty reports and payment records showing what was actually paid, on which products and on what base; any settlement agreements and the pleadings they resolved; the parties' licensing policies and offers to license, including any offer made to the accused party; and any valuation or licensing analyses either side prepared. Producing the set lets the economist test each license against the hypothetical license, convert lump sums with evidence rather than assumption, and reconcile the royalty with any lost profits claim, as the [[/compare/lost-profits-vs-reasonable-royalty|lost profits versus reasonable royalty]] comparison explains.`,
  },
  // Wave 6 (2026-10-12), editorial batch 6: the Records series applied to the
  // return a business files, as distinct from the owner's personal return the
  // tax returns post covers. No person, figure, or outcome is named.
  {
    slug: "what-business-tax-returns-add-to-a-lost-profits-claim",
    sources: refsToSources(["AICPA_SSVS1","NACVA_STANDARDS","ACFE"]),
    authorSlug: "christopher-skerritt",
    dateModified: "2026-10-12",
    title: "What Business Tax Returns Add to a Lost Profits Claim",
    metaTitle: "Business Tax Returns in a Lost Profits Claim",
    metaDescription:
      "A business tax return shows revenue, expenses, owner pay, and depreciation as the business reported them to the government; here is how an economist reads one.",
    excerpt:
      "The return a business files each year is the one financial record prepared under penalty for a reader with no interest in making the business look good, and in a lost profits claim it is the record against which the financial statements, the projections, and the owner's account of the business are all tested. This post explains what each part of the return adds to the claim, where the tax figures differ from the economic ones, and which records the return points to next.",
    category: "Records",
    publishedDate: "2026-10-12",
    related: [
      link("Lost Profits for a New Business", "/guides/lost-profits-for-a-new-business", "What the projection rests on when the returns are few."),
      link("Lost Profits But-For Analysis", "/methods/lost-profits-but-for-analysis", "The projection the returns anchor and test."),
      link("Lost Profits and Commercial Damages", "/services/lost-profits-and-commercial-damages", "The analysis the returns feed."),
    ],
    content: `A business tax return is the annual statement of a company's revenue, costs, and income as the company reported them to the taxing authority, signed under penalty by an officer or the owner and prepared, in most cases, by an outside accountant. In a [[/services/lost-profits-and-commercial-damages|lost profits claim]] it is the record the economist reads first, before the internal financial statements and long before any projection, because it is the one account of the business that was not prepared for the litigation and that the business had every reason to keep conservative. What the return shows, what it hides by design, and how it reconciles to the books are the questions this post takes in order.

## The return the entity files and the one the owner files

Which return to ask for depends on how the business is organized. A sole proprietor reports the business on a schedule attached to the owner's personal return, and the [[/insights/what-tax-returns-add-to-a-lost-earnings-claim|tax returns post]] describes how that schedule is read. A partnership or a limited liability company taxed as one files an information return and issues each owner a statement of their share of the income; a corporation that has elected pass-through treatment does the same; and a corporation that has not files its own return and pays its own tax. The economist needs the entity's return in every case, with every schedule and statement attached, and for a pass-through entity the owners' statements as well, because the entity's income and the owner's share of it can differ when allocations, guaranteed payments, and distributions are involved. A business that changed its form during the period has two sets of returns, and the change itself is a fact about the business the claim has to account for.

## Revenue as reported, and the accounting method behind it

The first lines of the return state gross receipts, returns and allowances, cost of goods sold, and gross profit, and the first thing the economist establishes is the accounting method the return declares: cash or accrual. A cash-basis return reports revenue when it was collected, so a strong year of sales with slow collections looks weak and a weak year with a large collection looks strong, and a loss period measured on cash receipts can misdate the loss by months. An accrual return reports revenue when it was earned, which is closer to the economic measure but still subject to the year-end judgments the accountant made. The method matters most at the edges of the loss period, where a shift of revenue across a year-end can turn an apparent decline into an ordinary timing difference, and the economist tests the return's revenue against the sales ledger and the bank deposits before treating any year as the base.

## Expenses, owner compensation, and what is not a cost of the business

The expense lines show what it cost to produce the revenue, and the economist reads them for two things. The first is the cost structure: which costs rise and fall with sales and which do not, because a lost profits claim deducts only the costs the lost revenue would have carried, and the [[/methods/lost-profits-but-for-analysis|but-for analysis]] depends on that division. The second is the set of items that are deductible for tax but are not costs of running the business as a buyer or a court would see it: the owner's compensation set above or below a market salary, personal expenses run through the company, rent paid to an entity the owner also controls, salaries to family members, and vehicle, travel, and entertainment deductions that serve the owner more than the business. Each of these is a normalization adjustment, and the return is where the adjustments are found, because the return shows officer compensation, related-party transactions, and the owner's distributions on their own lines.

## Depreciation and the gap between tax income and economic income

Tax depreciation follows schedules and expensing elections that let a business deduct the cost of equipment far faster than it wears out, and a year in which the business bought a truck or a machine can show a tax loss for a business that was earning money. The depreciation schedule attached to the return lists each asset, its cost, the year it was placed in service, and the method and life applied, and the economist uses it to replace the tax deduction with an economic one that spreads the cost over the asset's useful life. The same schedule shows what the business invested in its own capacity and when, which is evidence of what the owner expected the business to do, and a company that stopped buying equipment two years before the event has told the reader something about its trend that the revenue line alone does not.

## The balance sheet and the schedules that explain the year

A corporate or partnership return carries a balance sheet at the beginning and end of the year, a reconciliation of the income reported on the books to the income reported for tax, and an analysis of the owners' capital or retained earnings showing distributions and contributions. These schedules are often skipped and are often the most useful part of the return. The book-to-tax reconciliation lists exactly where the accountant's income and the tax income diverged, which is a ready-made list of the adjustments the economist has to consider. The balance sheet shows loans to and from the owners, which can be compensation or capital in disguise, the level of receivables and inventory, which bears on the accounting method question, and the debt the business carried, which bears on whether the lost profits would have reached the owners at all. The distributions schedule shows what the owners actually took out, which is the plainest evidence of what the business was worth to them before the event.

## Several years of returns make the trend

One return is a snapshot; a run of returns is the history the projection is built on. Read together, the revenue lines show whether the business was growing, flat, or declining before the event, and at what rate; the expense lines show whether margins were stable; and the balance sheets show whether the business was investing in growth or drawing itself down. The trend is the single most contested fact in a lost profits claim, because the plaintiff's projection carries it forward and the defendant's economist will argue it had already turned, and the returns are the record both sides reach for first. For a business with only a year or two of returns, the history is too short to carry a projection on its own, and the [[/guides/lost-profits-for-a-new-business|new business guide]] describes what has to replace it.

## What the returns cannot tell you

A return is annual, so it cannot show the month the loss began or the seasonal pattern the loss interrupted; the monthly financial statements and the sales ledger show those. It reports the business as a whole, so it cannot isolate the product line, the location, or the customer the dispute concerns, and a claim about one part of a business needs the internal records that break the whole into parts. It reports what was taxable, not what was earned, so revenue that was not reported is not on it and a claim that argues the business earned more than it reported has a problem no projection can solve. It says nothing about the market, the competitors, or the capacity constraints that bound the but-for projection, and nothing about causation. And it was prepared to minimize tax within the law, so every judgment in it leans toward lower income, which is why the economist normalizes rather than adopts it.

## Where the disputes start

The disputes begin with the base year and the trend, as they do with every historical record, and continue with the normalization adjustments: whether the owner's salary should be restated, whether the related-party rent was at market, and whether the personal expenses were really personal. They continue with the accounting method at the edges of the loss period and with the treatment of depreciation. A report that extends the tax income without normalizing it, or that normalizes in one direction only, is exposed on each point, and the [[/compare/economist-vs-forensic-accountant-on-lost-profits|economist versus forensic accountant on lost profits]] comparison explains why the reconstruction of the returns and the projection built on them are often divided between two experts. In a [[/case-types/commercial-contract-dispute/texas|commercial contract dispute venued in Texas]], as anywhere, the returns are also the record the [[/services/business-valuation|valuation]] of the business rests on where the claim is for its lost value rather than its lost profits, and the same normalization serves both.

## What to produce with it

The entity's complete returns with every schedule, statement, and attachment for several years before the event and every year since; the owners' share statements for a pass-through entity; the depreciation schedules; any amended returns and the correspondence that prompted them; and the records the return reconciles to, the general ledger, the monthly financial statements, the sales ledger, and the bank statements. Producing the set together lets the economist establish the accounting method, normalize the income once, fix the trend from the full history, and tie every figure in the projection to a line on a return and a line in the books, which is what a lost profits analysis needs when the opposing expert reads the same returns and reaches a different number.`,
  },
  // Wave 7 (2026-10-19), editorial batch 7: the Records series applied to the
  // general ledger, the transaction-level record beneath the statements and
  // the returns. No person, figure, or outcome is named.
  {
    slug: "what-general-ledgers-add-to-a-lost-profits-claim",
    sources: refsToSources(["AICPA_SSVS1","NACVA_STANDARDS","ACFE"]),
    authorSlug: "christopher-skerritt",
    dateModified: "2026-10-19",
    title: "What the General Ledger Adds to a Lost Profits Claim",
    metaTitle: "General Ledgers in a Lost Profits Claim",
    metaDescription:
      "The general ledger records every transaction behind a company's statements and returns, and in a lost profits claim it is where the economist tests both.",
    excerpt:
      "The general ledger is the record of every transaction a business posted, by date, account, and amount, and it is the one record from which the financial statements and the tax returns were both built. In a lost profits claim it is where the economist goes to test the annual figures, to find the month the loss began, to isolate the part of the business the dispute concerns, and to see what was changed after the fact. This post explains what the ledger adds, what it cannot show, and which records to produce with it.",
    category: "Records",
    publishedDate: "2026-10-19",
    related: [
      link("Lost Profits for a New Business", "/guides/lost-profits-for-a-new-business", "What replaces the history when the ledger is short."),
      link("Lost Profits But-For Analysis", "/methods/lost-profits-but-for-analysis", "The projection the ledger's detail anchors."),
      link("Lost Profits and Commercial Damages", "/services/lost-profits-and-commercial-damages", "The analysis the ledger feeds."),
    ],
    content: `A general ledger is the complete record of a company's transactions, each one posted to an account on a date in an amount, with the balance of every account carried forward through the period. The financial statements summarize it, the tax returns restate it for the taxing authority, and the [[/insights/what-business-tax-returns-add-to-a-lost-profits-claim|business tax returns post]] explains what the return adds; the ledger is what both were built from. In a [[/services/lost-profits-and-commercial-damages|lost profits claim]] it is the record the economist uses to test the annual figures, to date the loss, to isolate the product, location, or customer the dispute concerns, and to see which entries were made in the ordinary course and which were made afterward. It is the most detailed financial record a business keeps and the one most often produced last.

## The chart of accounts and what the business chose to track

The ledger begins with the chart of accounts, the list of every account the business posts to, and the chart is itself evidence. A business that tracks revenue by product line, by location, or by customer has a ledger that can answer a question about one part of the business directly; a business that posts all sales to a single revenue account cannot, and a claim about one product line will have to be built from the sales ledger or the invoices instead. The chart also shows how the business classified its costs, which costs it treated as cost of goods sold and which as overhead, and whether it separated the owner's compensation, distributions, and personal items from the operating accounts. The economist reads the chart first, because it sets what the rest of the ledger can and cannot show.

## Revenue by date, and the month the loss began

The annual return and the annual statements give a year's revenue in one figure. The ledger gives every sale on the date it was posted, and from it the economist builds the monthly revenue series that a lost profits claim actually runs on. The series shows the seasonal pattern the loss interrupted, the trend in the months before the event, and the month the revenue departed from that trend, which is the date the loss period begins and is often contested. It also shows whether the accounting method's year-end judgments shifted revenue across a period boundary, since the ledger carries the posting date and, under accrual accounting, the invoice date behind it. A loss that the annual figures place in one year may begin in the last months of the prior one, and only the ledger shows that.

## Expenses, and the costs that would have been incurred

A lost profits claim deducts from lost revenue only the costs that the lost revenue would have carried, and the division of costs into those that vary with sales and those that do not is the central step of the [[/methods/lost-profits-but-for-analysis|but-for analysis]]. The ledger is where that division is made. Read account by account over several years, the expense entries show which costs rose and fell with revenue and which held steady, and a regression or a simple comparison across months of differing volume gives the variable share of each. The ledger also shows the costs the business actually avoided during the loss period, the materials not bought, the overtime not paid, the commissions not earned, which is the direct evidence of what the lost revenue would have cost to produce.

## Owner transactions and related parties

The ledger records what the owner took out and put in: salary, draws, distributions, loans to and from the company, and expenses paid by the business for the owner's benefit. These entries are the basis of the normalization adjustments a lost profits or [[/services/business-valuation|valuation]] analysis makes to restate the owner's compensation to a market level and to remove personal expenses from the operating results, and the ledger shows them at the transaction level where the return shows only a total. Payments to entities the owner also controls, rent, management fees, purchases, appear here with the counterparty named, and whether those payments were at market terms is a question the ledger raises and other records answer.

## Journal entries and what was changed after the fact

Every ledger carries manual journal entries alongside the transactions posted from sales, purchases, and payroll, and the journal entries are where the economist looks for what was changed by hand. Year-end adjustments made by the accountant are ordinary; entries dated after the dispute began that move revenue between periods, reclassify costs, or write off receivables are not, and the ledger's audit trail, where the software keeps one, shows when each entry was made and by whom. An entry that moves a sale from the loss period into the period before it changes the trend the projection rests on, and a ledger that was closed and reopened after the event has a history the economist has to read before any figure in it is adopted.

## The detail the statements and the returns cannot give

The annual records report the business as a whole. The ledger, where the chart of accounts allows, reports it in parts: the revenue and costs of the location that was closed, the product line that was displaced, or the customer that was lost, which is what a claim about part of a business needs. It also carries the balance sheet accounts through time, so the economist can see receivables rising or falling, inventory building or clearing, and debt drawn or repaid, each of which bears on whether the lost profits would have been collected and on what the business was doing with its capital before the event. A projection that extends the company's history, as the [[/guides/lost-profits-for-a-new-business|new business guide]] explains for the case where the history is short, is only as reliable as the detail beneath it, and the ledger is that detail.

## What the ledger cannot tell you

The ledger records what was posted, not what happened. Revenue that was never invoiced is not in it, cash that was not deposited is not in it, and a claim that the business earned more than its books show is a claim the ledger cannot support. It records transactions, not causes, so it cannot say why revenue fell in a given month; the market, the competitors, the weather, and the dispute all have to be established from other evidence. It carries the classifications the business chose, and a cost posted to the wrong account stays there until someone finds it. And it is only as complete as the business's bookkeeping: a ledger kept irregularly, or reconstructed after the fact, is a record of the reconstruction, and the bank statements are then the better evidence of what the business actually received and paid.

## Where the disputes start

The disputes begin with the date the loss began and the trend before it, which the monthly series from the ledger fixes more precisely than the annual records and which each side's economist will read differently. They continue with the variable cost share, with the normalization of the owner's transactions, and with the journal entries made after the event, where the question is whether a change was a correction or a revision. In a [[/case-types/commercial-contract-dispute/florida|commercial contract dispute venued in Florida]], or anywhere, a report that adopts the ledger's figures without reading the journal entries, or that builds a monthly series without reconciling it to the annual returns, is exposed on the first schedule, and the [[/compare/economist-vs-forensic-accountant-on-lost-profits|economist versus forensic accountant on lost profits]] comparison explains why the reconstruction of the ledger and the projection built on it are often divided between two experts.

## What to produce with it

The complete general ledger for several years before the event and every period since, exported from the accounting system with the account, date, amount, counterparty, memo, and posting date for each entry; the chart of accounts; the journal entry listing with the audit trail where the software keeps one; the trial balances at each period end; and the records the ledger reconciles to, the bank statements, the sales ledger and invoices, the payroll records, and the annual financial statements and returns. Producing the set together lets the economist build the monthly series, divide the costs, normalize the owner's transactions, and tie every figure in the projection to a posted entry and to a line on a return, which is what the analysis needs when the opposing expert reads the same ledger and reaches a different number.`,
  },
  // Wave 8 (2026-10-26), editorial batch 8: the record of what was actually
  // received and paid, beneath the forms, the returns, and the ledger. The
  // post spans the earnings, lost profits, tracing, and divorce claims the
  // statements serve, so its title names the damages claim generally.
  {
    slug: "what-bank-statements-add-to-a-damages-claim",
    sources: refsToSources(["ACFE","AICPA_SSVS1","BLS_CPS"]),
    authorSlug: "christopher-skerritt",
    dateModified: "2026-10-26",
    title: "What Bank Statements Add to an Economic Damages Claim",
    metaTitle: "Bank Statements in a Damages Claim",
    metaDescription:
      "Bank statements record what was actually received and paid, and in a damages claim they are where the economist tests the figures the forms and ledger report.",
    excerpt:
      "A bank statement is the record of what actually moved: every deposit, withdrawal, transfer, and payment, dated and in an amount, kept by a third party with no stake in the dispute. In a lost earnings claim it corroborates income the forms do not show, in a lost profits claim it tests the ledger and the return against the cash, in a tracing engagement it is the trail itself, and in a divorce it shows the spending the stated income has to explain. This post explains what the statements add to each, what they cannot show, and which records to produce with them.",
    category: "Records",
    publishedDate: "2026-10-26",
    related: [
      link("Tracing Commingled Funds", "/guides/tracing-commingled-funds", "The engagement in which the statements are the whole record."),
      link("Economic Damages for a Self-Employed Plaintiff", "/guides/economic-damages-for-a-self-employed-plaintiff", "The earnings claim the statements most often have to carry."),
      link("Fraud and Asset Tracing", "/services/fraud-and-asset-tracing", "The analysis built on the statements."),
    ],
    content: `A bank statement records every transaction that touched an account in a period: deposits, with their source where the bank captures it; withdrawals and payments, with the payee; transfers between accounts; and the balance after each. It is prepared by the bank, not by the account holder, and it cannot be revised after the fact by the person whose conduct is in question. That is what makes it the record an economist reaches for when the other records disagree or are missing. The wage forms report what an employer chose to report, the returns what a preparer chose to file, and the [[/insights/what-general-ledgers-add-to-a-lost-profits-claim|general ledger]] what the bookkeeper chose to post; the statement shows what arrived and what left. In a [[/services/lost-earnings-and-earning-capacity|lost earnings]] claim, a [[/services/lost-profits-and-commercial-damages|lost profits]] claim, a tracing engagement, or a divorce, the statements are where every other figure is tested.

## Deposits as the record of what was actually received

The deposit side of a personal statement is a history of income that no form had to report. Payroll deposits confirm the net pay on the stubs and, by their regularity, the continuity of the employment; a gap in them dates a layoff or a leave more precisely than the annual form can. Deposits that match no payroll show income from other sources, a second job, side work, rental receipts, or a business, and their pattern, weekly cash deposits of similar amounts for example, tells the economist what kind of income it was. For a person paid in cash, or paid under a name or number not the person's own, the deposits are often the only documentary record of the earnings, and the [[/guides/economic-damages-for-an-undocumented-worker|undocumented worker guide]] explains how the base is built from them when the forms are absent. The economist does not treat every deposit as income; transfers from another account, loan proceeds, gifts, and refunds are deposits too, and the statement usually shows enough of the source to separate them.

## Corroborating earnings the forms do not show

Where a claimant's earnings history is thin on paper, the statements fill it in both directions. Deposits larger than the reported wages suggest unreported income the claim may be entitled to count, if the record otherwise supports it and the venue allows it; deposits smaller than the claimed earnings suggest the claim rests on testimony the money does not corroborate. Either way, the economist builds a monthly deposit series over the years before the event, removes the non-income items, and compares it to the earnings base from the forms and the testimony. Where the series and the base agree, the base is corroborated by a third-party record; where they diverge, the report says so and states which figure it adopts and why. A [[/guides/economic-damages-for-a-self-employed-plaintiff|self-employed plaintiff]] is the usual case, because the owner's draws, the business's receipts, and the household's income run through accounts that the return summarizes in a single net figure.

## Testing the ledger and the return against the bank

For a business, the statements are the independent check on the books. Every receipt the ledger records should appear as a deposit, every expense as a payment, and the reconciliation between the two is where the economist finds the receipts that were never posted, the deposits that were never invoiced, and the payments to the owner that the books call something else. A ledger that was closed and reopened after the dispute began can be tested against statements that could not be; a return that reports a loss can be set against a year of deposits that says otherwise. The [[/insights/what-business-tax-returns-add-to-a-lost-profits-claim|business tax returns post]] explains what the entity return reports, and the statements are what it is reconciled to. In a lost profits claim the monthly deposit series is also a second measure of the revenue trend before the event and of the month the loss began, the trend the [[/methods/yardstick-and-before-and-after-methods|before-and-after method]] projects, built from a record the business did not keep, and a report that presents both the ledger series and the deposit series and shows that they agree has answered the first question the opposing expert will ask.

## Tracing where the money went

In a [[/services/fraud-and-asset-tracing|fraud or asset tracing]] engagement the statements are not a check on the record; they are the record. Each transfer out of an account is followed into the account that received it, each payment is identified to a payee, and the chain is extended until the funds reach a destination that can be named: an asset, a third party, or a withdrawal in cash. Commingled accounts, in which funds from different sources were mixed before they were spent, are allocated by one of the tracing conventions, and the [[/guides/tracing-commingled-funds|tracing guide]] explains the conventions and the record each needs. The statements supply the dates and amounts; the deposit slips, wire confirmations, and check images supply the counterparties the statement abbreviates; and the gap in the chain, where money leaves as cash or enters an account whose statements were not produced, is identified as a gap rather than bridged by assumption.

## Spending, lifestyle, and income determination in a divorce

In a divorce, the payment side of the statements answers a question the income side cannot. A spouse whose stated income does not cover the household's documented spending has income the statements show was spent, whether or not the return reports it, and the economist builds the spending series from the payments to measure the income the lifestyle implies. The [[/guides/income-determination-in-divorce|income determination guide]] explains the analysis and its limits; the statements are its principal record, together with the credit card statements that carry the spending the bank account paid in one line. The same payment series separates the household's ordinary spending from the business expenses the owner paid personally, from the transfers to accounts the other spouse did not know about, and from the payments made to third parties in the period before the filing, which are the beginning of a dissipation claim.

## What the statements cannot tell you

The statements record money that passed through the account and nothing else. Cash earned and spent without being deposited is not in them, and a claim that a person earned more than the deposits show is a claim the statements cannot support. They record amounts and counterparties, not purposes, so a payment to a supplier does not say what was bought or for whom, and a deposit from a customer does not say what was sold. They abbreviate: a wire shows the sending bank and a reference, not always the sender, and a check deposit shows the amount without the drawer until the image is pulled. They cover only the accounts produced, and the account that was not produced is often the one that matters. And a deposit is not income until the economist has excluded the transfers, loans, refunds, and gifts that look like income on the statement and are not.

## Where the disputes start

The disputes begin with the classification of the deposits, since the side that wants a larger earnings base will read ambiguous deposits as income and the side that wants a smaller one will read them as transfers, and the report that states its rule for each type and applies it consistently is the one that holds. They continue with the accounts not produced, with the cash that left the chain, and with the period covered, because a series that begins after the event cannot show the trend before it. In a [[/case-types/fraud-and-embezzlement/new-york|fraud and embezzlement matter venued in New York]], or anywhere, a tracing that bridges a missing statement with an assumption, or an earnings base that counts every deposit without excluding the transfers, is exposed on the first schedule, and the [[/compare/forensic-economist-vs-forensic-accountant|economist versus forensic accountant]] comparison explains why the reconstruction of the accounts and the damages built on them are often divided between two experts.

## What to produce with it

Every statement for every account the person or the business held, personal and business, checking and savings, for several years before the event and every period since, with the credit card statements and the loan statements that complete the picture of what was paid; the deposit slips, check images, and wire confirmations that identify the counterparties the statements abbreviate; the merchant processor and payment application records for a business that takes payment electronically; and the records the statements reconcile to, the pay stubs and wage forms for a person, the general ledger and the returns for a business. Producing the set together lets the economist build the deposit series, classify each item from its own evidence rather than from testimony, reconcile the result to the forms and the books, and follow every transfer to an account whose statements are in the file, which is what the analysis needs when the opposing expert reads the same statements and classifies them differently.`,
  },
  // Wave 9 (2026-11-30), editorial batch 9: the accounting file itself, with
  // its audit trail and its subledgers, beneath the general ledger report the
  // business prints from it. The post names the software because the record
  // is specific to it: the export carries detail no printed ledger does.
  {
    slug: "what-quickbooks-exports-add-to-a-lost-profits-claim",
    sources: refsToSources(["AICPA_SSVS1","ACFE","NAFE_JFE"]),
    authorSlug: "christopher-skerritt",
    dateModified: "2026-11-30",
    title: "What QuickBooks Exports Add to a Lost Profits Claim",
    metaTitle: "QuickBooks Exports in a Lost Profits Claim",
    metaDescription:
      "A QuickBooks export carries the transaction detail, audit trail, and edits behind a business's books; in a lost profits claim it is where the ledger is tested.",
    excerpt:
      "Most small and mid-sized businesses keep their books in QuickBooks or a similar accounting program, and the printed general ledger is a report the program generates, not the record itself. The export of the company file carries what the report leaves out: every transaction with the user who entered it and the date it was last changed, the audit trail of edits and deletions, the customer, item, and class detail behind each posting, the reconciliation history, and both the accrual and the cash view of the same entries. This post explains what each of those adds to a lost profits claim, what the export cannot show, and which records to produce with it.",
    category: "Records",
    publishedDate: "2026-11-30",
    related: [
      link("Lost Profits and But-For Analysis", "/methods/lost-profits-but-for-analysis", "The projection the export's series feed."),
      link("Yardstick and Before-and-After", "/methods/yardstick-and-before-and-after-methods", "The trend the monthly detail establishes."),
      link("Lost Profits and Commercial Damages", "/services/lost-profits-and-commercial-damages", "The analysis built on the books."),
    ],
    content: `A business that keeps its books in QuickBooks, or in one of the comparable small-business accounting programs, produces its general ledger, its profit and loss statement, and its balance sheet as reports from a single company file, and the reports are only as complete as the settings used to print them. The company file itself, exported in full or as the detailed transaction reports the program can generate, is a different record. It carries every transaction with the user who entered it and the dates it was created and last modified; an audit trail of the entries that were changed, voided, or deleted after they were posted; the customer, vendor, item, and class detail that the summary reports roll up; the history of bank reconciliations; and the same entries on both the accrual and the cash basis. The [[/insights/what-general-ledgers-add-to-a-lost-profits-claim|general ledger post]] explains what the ledger adds to a [[/services/lost-profits-and-commercial-damages|lost profits]] claim; this post is about what the file behind the ledger adds beyond it.

## The export is the ledger with its history attached

A printed general ledger shows the entries as they stand on the day it was printed. The export shows how they got there. Each transaction carries a created date and a last-modified date, and the two are rarely the same for an entry that was adjusted later, which is how the economist separates the books as they were kept in the ordinary course from the books as they were tidied for the dispute. A revenue entry dated in the month before the event but created a year after it, a cost reclassified from one account to another after the complaint was filed, a batch of entries posted on one day with dates spread across a prior year: each is visible in the export and invisible in the report. The [[/methods/yardstick-and-before-and-after-methods|before-and-after method]] rests on the revenue series before the event, and the series is only evidence of what happened if the entries that make it up were posted when they happened.

## The audit trail: who changed what, and when

The program keeps a log of edits, voids, and deletions, with the user, the date, and the before and after values of each change, and the log is the first thing a forensic accountant reads and the first thing a business that has cleaned up its books hopes was not produced. For the economist the audit trail answers a narrower question: whether the figures the projection rests on are the figures the business recorded at the time. A loss period in which the ordinary monthly bookkeeping stopped and was reconstructed later, a customer balance written off and reinstated, or a series of journal entries that moved revenue between periods are each a reason to build the series from the bank records instead, as the [[/insights/what-bank-statements-add-to-a-damages-claim|bank statements post]] explains, and the audit trail is what shows the economist which periods need that treatment. Where the trail is clean, it is equally useful, because it establishes that the books were kept in the ordinary course and lets the projection rest on them without the reconstruction.

## Customers, items, and classes: the detail the ledger summarizes

The summary reports post revenue to an income account; the export posts it to a customer, an invoice, an item, and, where the business uses them, a class or a location. That detail is what a lost profits analysis is built from. The revenue the defendant's conduct affected is usually a subset of the whole, one product line, one location, one group of customers, and the item and class detail isolates it where the account structure does not. Customer-level detail shows which customers stopped buying and when, which is the causation evidence a contract or a tortious interference claim turns on, and whether the revenue they took elsewhere reappeared under another name. Item-level detail separates the sales whose margin the claim recovers from the pass-through sales that carried little of it, which is where the cost analysis of the [[/methods/lost-profits-but-for-analysis|lost profits method]] begins. A business that used none of these fields has a thinner record, and the report says so rather than inferring the detail from the totals.

## Reconciliation reports and the bank feed

The program records each bank reconciliation: the statement balance, the book balance, the items cleared, and the items left outstanding, with the date it was performed. A business whose reconciliations were done monthly through the loss period has books that were tied to the bank as they went; one whose reconciliations stopped at the event and were caught up in a single session before production has books that were tied to the bank after the fact, and the economist weighs the series accordingly. Where the bank feed was used, each imported transaction carries the bank's description beside the account the bookkeeper assigned it to, which is the fastest route to the deposits that were posted as something other than revenue and the payments that were posted as something other than the expense they were. The reconciliation history is also where the gap between the books and the bank is measured directly, which is the reconciliation the economist would otherwise have to build from the statements.

## Accrual and cash basis views of the same file

The program can report the same entries on the accrual basis, with revenue when invoiced and expenses when incurred, and on the cash basis, with each when paid, and the two views of one year can differ materially for a business with slow-paying customers or large year-end purchases. The lost profits analysis is an accrual analysis, because the loss is the profit the business would have earned in each period, not the cash it would have collected; but the tax return may have been filed on the cash basis, and the [[/insights/what-business-tax-returns-add-to-a-lost-profits-claim|business tax returns post]] explains why the two have to be reconciled before either is used. The export supplies both views from one set of entries, so the reconciliation between the books and the return is a report rather than a reconstruction, and the choice of basis for the projection is stated rather than inherited from whichever report happened to be produced.

## What the export cannot tell you

The export records what was entered into the program and nothing else. Sales that were never invoiced and cash that was never deposited are not in it, and a business that ran part of its trade outside the books has a file that understates the revenue the claim may be entitled to count and a problem in proving it. The audit trail shows that an entry was changed, not why, and an edit that corrected an honest error looks the same in the log as one that moved revenue into the loss period. The customer and item detail is only as good as the discipline with which it was entered, and a file in which every sale was posted to one generic item carries no more detail than the summary report. The reconciliations prove the books match the bank, not that the bank activity was all the business's activity. And the file is the business's own record, kept by the people whose claim or defense it now serves, which is why the economist tests it against the bank statements and the returns rather than adopting it.

## Where the disputes start

The disputes begin with the production itself, because a business that produces printed reports and not the file has produced the summary and withheld the history, and the request for the file, in the program's own backup format or as the detailed transaction and audit trail reports, is the first thing the economist asks counsel to make. They continue with the modified dates, with the entries posted after the dispute began, and with the periods in which the bookkeeping was reconstructed, since each side will read those as either ordinary catch-up or as preparation for litigation. In a [[/case-types/commercial-contract-dispute/texas|commercial contract dispute venued in Texas]], or anywhere, a projection built on a revenue series whose entries were created after the event, without the bank series beside it, is exposed on the first schedule, and the [[/compare/economist-vs-forensic-accountant-on-lost-profits|economist versus forensic accountant on lost profits]] comparison explains why the reading of the file and the projection built on it are often divided between two experts. A file that shows the pattern of a [[/services/fraud-and-asset-tracing|fraud or asset tracing]] matter, entries deleted in bulk or an audit trail that was turned off, is a different engagement, and the economist says so.

## What to produce with it

The company file itself, as a full backup or a portable copy in the program's own format, for every year before the event the trend needs and every period since, rather than the printed reports alone; the audit trail report and the voided and deleted transactions report for the same span; the detailed transaction reports by customer, item, and class; the reconciliation reports for every bank and credit card account; the chart of accounts and the list of users with access; and the records the file reconciles to, the bank statements, the sales invoices, the payroll records, and the returns. Producing the set together lets the economist build the revenue series from entries posted in the ordinary course, isolate the revenue the conduct affected, reconcile the books to the bank and the return, and state which periods rest on the file and which on the bank, which is what the analysis needs when the opposing expert reads the same file and finds the entries that were changed.`,
  },
  // Wave 10 (2026-12-07), editorial batch 10: the employer's own record of
  // the employment, which fixes the earnings base, the path the pay was on,
  // and the dates that bound the back pay period. The last of the ten
  // Records posts the plan seeded.
  {
    slug: "what-personnel-files-add-to-an-employment-damages-claim",
    sources: refsToSources(["BLS_ECI","BLS_ECEC","BLS_CPS","NAFE_JFE"]),
    authorSlug: "christopher-skerritt",
    dateModified: "2026-12-07",
    title: "What Personnel Files Add to an Employment Damages Claim",
    metaTitle: "Personnel Files in an Employment Claim",
    metaDescription:
      "A personnel file holds the pay history, reviews, discipline, and benefit elections behind a back pay claim; here is what each adds and what it cannot show.",
    excerpt:
      "The personnel file is the employer's own record of the employment: the offer letter and the pay rate it set, every raise and the review that preceded it, the promotions and the ones passed over, the discipline and the warnings, the benefit elections, and the separation documents. In an employment damages claim it fixes the earnings base, the path the earnings were on, and the dates that bound the back pay period, and in an injury claim it supplies the career history the projection rests on. This post explains what each part of the file adds, what the file cannot show, and which records to produce with it.",
    category: "Records",
    publishedDate: "2026-12-07",
    related: [
      link("Back Pay vs. Front Pay", "/compare/back-pay-vs-front-pay", "The two periods the file's dates bound."),
      link("Mitigation in Employment Cases", "/guides/mitigation-in-employment-cases", "The earnings deducted from the back pay the file measures."),
      link("Employment and Wage-Loss Damages", "/services/employment-and-wage-loss-damages", "The analysis built on the file."),
    ],
    content: `An employer keeps a file on each employee, and when the employment ends in a dispute that file becomes the central record of the [[/services/employment-and-wage-loss-damages|employment damages]] claim. It holds the offer letter and the compensation it set, the pay change notices for every raise, the performance reviews, the promotion and transfer records, the written warnings and the discipline, the benefit enrollment forms, the attendance and leave records, and the separation paperwork with the reason the employer recorded. The [[/insights/what-pay-stubs-add-to-a-lost-earnings-claim|pay stubs post]] and the [[/insights/what-a-w-2-adds-to-a-lost-earnings-claim|W-2 post]] describe the records that show what the person was paid; the personnel file is the record that shows why, and where the pay was headed. This post explains what each part of it adds to the economist's work, what the file cannot show, and which records to produce with it.

## The compensation history: the rate, the raises, and the path

The pay change notices are the file's first contribution. Each one records the date, the old rate, the new rate, and usually the reason, a merit increase, a promotion, a market adjustment, or a cost of living change, and together they trace the path the person's earnings followed from hire to separation. The economist reads that path for two things. The first is the earnings base at the date of the adverse action, which the last notice fixes exactly, with the scheduled increase the person was due if one was pending. The second is the growth rate the person's own history supports, since a record of annual merit increases above the general wage trend is evidence that the projection should carry more than the trend, and a record of years without a raise is evidence the other way. The [[/methods/age-earnings-profile|age-earnings profile]] describes how the general pattern of earnings over a career is applied; the file is where the person's own pattern is read against it.

## Performance reviews and the promotion record

The reviews do two kinds of work. In the liability phase they are the employer's contemporaneous account of the person's performance, which is counsel's concern and not the economist's. In the damages phase they are evidence about the path: a sequence of strong reviews with increases to match supports a projection along the person's trajectory, and a review that recommended the person for promotion, or named the person as ready for a higher grade, supports a projection that includes the promotion where the position's pay is in the record. The promotion and transfer records show the grades the person held, the dates each began, and the pay range for each, and where the employer's pay structure is in the file the economist can read the range the person would have advanced through. A promotion the person was passed over for is a damages question as well as a liability one: where the claim is that the denial was itself the adverse action, the loss is the difference between the two positions' pay over the period, and the file holds both figures.

## Discipline, warnings, and the dates that bound the period

The back pay period runs from the adverse action to the judgment, or to the date the person would have left in any event, and the file supplies the dates on both ends. The separation documents fix the first: the date of termination, the last day paid, and whether accrued leave was paid out. The disciplinary record bears on the second, because an employer defending the claim will argue that the person would have been dismissed in any event, for the misconduct the warnings record or under a reduction in force that the file's reorganization notices show was coming, and the economist presents the loss under each termination date counsel identifies. The [[/compare/back-pay-vs-front-pay|back pay versus front pay]] comparison places the two periods around the judgment, and the [[/guides/front-pay-vs-reinstatement|front pay versus reinstatement]] guide explains why the front pay horizon depends on how long the employment would have lasted, which the file's attendance, leave, and tenure records inform. None of this is the economist deciding whether the dismissal was justified; it is the economist attaching a figure to each date the parties will argue.

## Benefit elections and the employer contributions

The enrollment forms show which benefits the person elected, the coverage tier, and the employee's contribution, and the employer's plan documents, often in the same file, show the employer's share of the premium, the retirement plan match, and the vesting schedule. Those are the inputs of the [[/methods/fringe-benefits-valuation|fringe benefits valuation]], which the [[/insights/what-benefit-summaries-add-to-a-lost-earnings-claim|benefit summaries post]] describes from the plan side; the personnel file supplies the person's side, the elections actually made, so that the report values the coverage the person had rather than the coverage the plan offered. The vesting schedule matters in a termination claim in a way it does not elsewhere: a person dismissed months before a retirement contribution vested lost the contribution, and the file shows the date it would have vested and the balance that was forfeited.

## The separation record and what replaced the earnings

The separation paperwork records the reason the employer gave, the final pay, the severance if any and the agreement it was paid under, the continuation of health coverage elected, and the unemployment claim the employer responded to. Each of those is an offset question. Severance paid under a release that the claim does not disturb may or may not be deducted from the back pay, depending on the venue and the terms; unemployment benefits are deducted in some frameworks and not in others; the health coverage continuation shows what the person paid for coverage the employer had provided, which is a loss rather than an offset. The [[/guides/mitigation-in-employment-cases|mitigation guide]] explains the earnings from new employment that are deducted from the back pay, and the file's separation date is where the mitigation period begins; the records of the search for work and the new employment come from the person, not the file, and the economist asks for them separately.

## What the personnel file cannot tell you

The file is the employer's record, kept by the party whose decision is in dispute, and it is complete and candid to the degree the employer's practices made it. It shows what the employer recorded, not everything that happened: a promotion discussed and never documented, a raise promised in conversation, a review softened or sharpened after the dispute began, are not in it or are in it in a form that has to be tested against the pay records and the testimony. It does not show the labor market the person entered after the separation, the earnings available in it, or the person's efforts to find them. It does not show the earnings the person had from other sources, which the returns show. And a file that is thin, with no reviews and no pay notices, is evidence about the employer's record keeping and not about the person's performance or pay path, which the economist then reconstructs from the pay stubs and the wage forms instead.

## Where the disputes start

The disputes begin with the path, since the side that wants a larger loss reads the reviews and the raises as a trajectory toward promotion and the side that wants a smaller one reads the warnings as a trajectory toward dismissal, and the report that presents the loss under each path counsel identifies, with the file pages each rests on, is the one that holds. They continue with the period, with the termination date the defense argues would have come anyway, and with the offsets, where severance and unemployment benefits are deducted or not by venue. In a [[/case-types/wrongful-termination/california|wrongful termination matter venued in California]], or anywhere, a back pay figure that carries the person to a promotion the file never mentions, or a defense figure that ends the period at a warning that led to nothing, is exposed against the file itself, and the [[/compare/plaintiff-economist-vs-defense-economist|plaintiff economist versus defense economist]] comparison explains why the two experts read the same pages toward different dates. In a [[/services/lost-earnings-and-earning-capacity|lost earnings]] claim after an injury, the same file serves a different purpose, the career history that supports the but-for projection, and the disputes there are about the path alone.

## What to produce with it

The complete file as the employer kept it, with the offer letter, every pay change notice, every review, the promotion and transfer records, the disciplinary record, the attendance and leave records, the benefit enrollment forms and the plan documents they refer to, and the separation paperwork with the severance agreement and the unemployment response; the employer's pay structure or salary ranges for the positions the person held and the ones at issue; the personnel files of the comparators the liability case names, where the claim is that others were treated differently, since their pay paths are the evidence of the path the person was denied; and the records the file reconciles to, the pay stubs, the wage forms, and the returns. Producing the set together lets the economist fix the earnings base and its growth from the employer's own record, bound the period with the dates the file states, value the benefits the person actually elected, and present the loss under each path and each date the parties will argue, which is what the analysis needs when the opposing expert reads the same file toward a different conclusion.`,
  },
];

export function getPostBySlug(slug: string): InsightPost | undefined {
  return insightPosts.find((p) => p.slug === slug);
}

/**
 * Posts to offer in the "Related Articles" sidebar. Same-category posts first;
 * when no other post shares the category (the two launch posts are Legal and
 * Economics), fall back to the other posts so the block never renders empty.
 */
export function getRelatedPosts(slug: string, category: string): InsightPost[] {
  const same = insightPosts.filter((p) => p.slug !== slug && p.category === category);
  return same.length ? same : insightPosts.filter((p) => p.slug !== slug).slice(0, 3);
}

export const insightCategories = ["All", "Legal", "Economics", "Records"];

/**
 * Human-readable publication date for an ISO `YYYY-MM-DD` string, e.g.
 * "February 18, 2025". Date-only ISO strings parse as UTC midnight, so the
 * formatting is pinned to UTC as well; otherwise every viewer west of
 * Greenwich would see the previous calendar day while the BlogPosting
 * datePublished, the byline, and the news sitemap all carried the ISO date.
 */
export function formatPublishedDate(dateStr: string): string {
  return new Date(`${dateStr}T00:00:00Z`).toLocaleDateString("en-US", {
    timeZone: "UTC",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export type InsightBlock =
  | { type: "heading"; id: string; text: string }
  | { type: "paragraph"; text: string };

/** Fragment id for an in-page heading: lowercase, alphanumerics and hyphens only. */
export function headingId(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Split a post body into renderable blocks: `## Heading` paragraphs become
 * headings with a fragment id; everything else is a paragraph. Shared by the
 * post template (which renders <h2 id> / <p>) and the contents list.
 */
export function insightBlocks(content: string): InsightBlock[] {
  return content
    .split("\n\n")
    .map((p) => p.trim())
    .filter((p) => p.length > 0)
    .map((p) => {
      if (!p.startsWith("## ")) return { type: "paragraph", text: p };
      const text = p.slice(3).trim();
      return { type: "heading", id: headingId(text), text };
    });
}

/** The post's H2 headings in document order (for the in-page contents list). */
export function insightHeadings(content: string): { id: string; text: string }[] {
  return insightBlocks(content).flatMap((b) => (b.type === "heading" ? [{ id: b.id, text: b.text }] : []));
}
