import type { Faq, Source, TableData, WorkedExampleData } from "./types";
import type { RelatedItem } from "@/components/RelatedContent";
import { refsToSources } from "./references";

export interface GuideSection {
  id: string;
  heading: string;
  bodyHtml: string;
  /** A table rendered under the body, with the section heading above both. */
  table?: TableData;
  workedExample?: WorkedExampleData;
}

export interface Guide {
  slug: string;
  title: string;
  /** Shorter <title> form (target: under 60 chars with the brand suffix). The H1, cards, and nav keep `title`. */
  metaTitle?: string;
  /** Written meta description (110-160 chars, a complete sentence); never an auto-cut of `tldr`. */
  metaDescription: string;
  tldr: string;
  authorSlug: string;
  datePublished: string;
  dateModified: string;
  image?: string;
  sections?: GuideSection[];
  faqs?: Faq[];
  sources?: Source[];
  related?: RelatedItem[];
}

// Attorney guides written from the economist's standpoint. Each entry keeps
// `slug` then `title` on consecutive lines (scripts/prerender.mjs extracts the
// pair positionally); the meta fields, the byline, and the dates follow.
// Section bodies are HTML in double-quoted strings with escaped attribute
// quotes, so the internal anchors are visible to src/citations.routes.test.mjs.
// Prose is citation-free (case names such as Daubert and Frye are proper
// nouns, not citations); sources render through the registry. FAQ answers
// render as plain text and must not restate a sibling method FAQ
// (src/data/editorial.test.ts caps the token overlap).
export const guides: Guide[] = [
  {
    slug: "what-is-a-forensic-economist",
    title: "What Is a Forensic Economist?",
    metaDescription: "A forensic economist measures litigation losses in dollars: lost earnings, household services, survivor support, future care, lost profits, and business value.",
    tldr:
      "A forensic economist measures economic losses for litigation: lost earnings and benefits, household services, support to survivors, the present value of future care, lost profits, and business value. The work is built from the records in the case and published government data, follows the methods published in the field's literature, and is presented so that every input can be traced and tested by the other side.",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-08-27",
    sections: [
      {
        id: "what-the-discipline-covers",
        heading: "What the discipline covers",
        bodyHtml:
          "<p>Forensic economics is the application of economic analysis to questions in litigation, almost always the question of what a loss is worth. The economist is retained to quantify economic damages: the money a person, a family, or a business did not receive and will not receive because of an injury, a death, a termination, a breach, or a fraud. The losses are measured in dollars over time and reduced to a single present value that a court can award.</p><p>The engagements fall into a few families. <a href=\"/services/lost-earnings-and-earning-capacity\">Lost earnings and earning capacity</a> compare what a person would have earned with what the person can now earn. <a href=\"/services/wrongful-death-economic-loss\">Wrongful death economic loss</a> measures the support and services a decedent would have provided to survivors. <a href=\"/services/household-services-valuation\">Household services valuation</a> puts a replacement cost on unpaid work at home. Life care plan cost projection reduces a clinician's plan for future care to present value. On the commercial side, <a href=\"/services/lost-profits-and-commercial-damages\">lost profits</a> measure what a business lost from an interruption, and <a href=\"/services/business-valuation\">business valuation</a> measures what an interest was worth on a given date.</p>",
      },
      {
        id: "how-the-work-is-done",
        heading: "How the work is done",
        bodyHtml:
          "<p>Every damages calculation has the same shape. The economist projects what would have happened but for the event, projects what will happen given the event, takes the difference year by year, and reduces the future portion to present value. What differs between engagements is which streams are in the comparison and what evidence supports each input.</p><p>The inputs come from two places. The records in the case, tax returns, pay and benefit records, medical and vocational opinions, financial statements, and contracts, establish the facts specific to the person or the business. Published government data supply what the records cannot: wage growth, labor force participation, hours spent on household work, the share of income a household spends on each member, and the yields at which an award can be invested. The <a href=\"/methods/wage-growth-and-earnings-projection\">earnings projection</a> and <a href=\"/methods/present-value-and-discounting\">present value</a> method pages show how those pieces are assembled, and the <a href=\"/knowledge/guide-to-economic-damages\">guide to economic damages</a> walks through the whole calculation.</p>",
      },
      {
        id: "training-and-professional-standards",
        heading: "Training and professional standards",
        bodyHtml:
          "<p>Forensic economists typically hold graduate training in economics, finance, or a closely related field, and the discipline maintains its own literature and professional bodies. The National Association of Forensic Economics and the American Academy of Economic and Financial Experts publish peer-reviewed journals in which the methods used in damages work are developed and tested, and each publishes an ethics statement that calls for the same method regardless of the retaining party, disclosure of assumptions and their sources, and opinions limited to the economist's field. Our economists follow those statements in every engagement. The <a href=\"/credentials/forensic-economist\">forensic economist</a> credential page describes the family of qualifications, and the <a href=\"/credentials/graduate-economics-degree\">graduate economics</a> page describes the training.</p>",
      },
      {
        id: "what-the-economist-does-not-do",
        heading: "What the economist does not do",
        bodyHtml:
          "<p>The economist does not opine on liability or on medical causation, does not decide what work a person can physically do, and does not author a life care plan. Those questions belong to other witnesses, and the economist adopts their findings as inputs and says so. The report is stronger for the discipline: a damages figure that rests on a medical opinion for the horizon and a vocational opinion for post-event capacity can be defended input by input, while a figure that rests on the economist's own guess about medicine or work cannot. The comparisons with the <a href=\"/compare/forensic-economist-vs-forensic-accountant\">forensic accountant</a>, the <a href=\"/compare/forensic-economist-vs-vocational-expert\">vocational discipline</a>, and the <a href=\"/compare/economist-vs-life-care-planner\">author of a life care plan</a> explain where each line is drawn.</p>",
      },
      {
        id: "when-to-retain",
        heading: "When to retain one",
        bodyHtml:
          "<p>Retain an economist whenever a claim includes a loss that runs over time: earnings, benefits, household services, support, future care, or profits. Early retention lets the economist identify the records the calculation will need and coordinate assumptions with the other experts before their reports are final. The <a href=\"/guides/when-do-you-need-an-economic-expert\">when to retain</a> guide lists the signals, and the <a href=\"/contact\">contact page</a> describes how an engagement begins.</p>",
      },
    ],
    faqs: [
      {
        question: "Is a forensic economist the same as an accountant?",
        answer:
          "No. The economist measures losses to people and households from records and published data; the forensic accountant works inside a company's books. The two disciplines meet on self-employed earnings, business owner death claims, and commercial damages, and some practitioners work in both.",
      },
      {
        question: "Does the economist need to examine the plaintiff?",
        answer:
          "No. The economist works from records and from the opinions of the medical and vocational witnesses. An interview with the person or the household is often useful for household services and for the earnings history, but it is not an examination.",
      },
      {
        question: "Does the economist work for plaintiffs or defendants?",
        answer:
          "Both. The method does not change with the retaining party. On the defense side the assignment is usually a review of the affirmative report and an alternative calculation.",
      },
    ],
    sources: refsToSources(["NAFE_ETHICS", "NAFE_JFE", "AAEFE_JLE", "FRE_702"]),
    related: [
      { title: "Guide to Economic Damages", href: "/knowledge/guide-to-economic-damages" },
      { title: "Forensic Economist vs. Forensic Accountant", href: "/compare/forensic-economist-vs-forensic-accountant" },
      { title: "Our Economists", href: "/team" },
    ],
  },
  {
    slug: "how-lost-earnings-are-calculated",
    title: "How Lost Earnings Are Calculated",
    metaDescription: "Lost earnings are the difference between but-for and post-event earnings streams, built from tax and pay records, grown over a worklife horizon, and discounted.",
    tldr:
      "Lost earnings are the difference between two projected streams: the earnings and benefits a person would have received but for the event, and the earnings and benefits the person can now expect. Each stream starts from documented records, grows at a stated rate over a published worklife horizon, includes fringe benefits, and the future difference is reduced to present value. This guide walks through the calculation input by input.",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-12-24",
    sections: [
      {
        id: "the-two-streams",
        heading: "The two streams",
        bodyHtml:
          "<p>A <a href=\"/services/lost-earnings-and-earning-capacity\">lost earnings analysis</a> is a comparison. The but-for stream is what the person would have earned, year by year, had the event not occurred. The post-event stream is what the person has earned since and can expect to earn going forward. The loss in any year is the difference, and the total loss is the sum of those differences, with the portion after trial discounted to present value. Past loss, from the event to the trial date, is stated in the dollars of the years it occurred. Future loss, after the trial date, is projected and discounted.</p>",
      },
      {
        id: "the-earnings-base",
        heading: "The earnings base",
        bodyHtml:
          "<p>The but-for stream starts from the earnings base: the person's actual compensation before the event, drawn from tax returns, W-2 and 1099 forms, pay stubs, and employer records over several years. The economist separates base wages from overtime, bonuses, and commissions, decides which components the record supports carrying forward, and addresses any unusual year. A self-employed person's returns mix labor income with the return on the business, and the economist separates the two before projecting. Where the history is short or the career had not started, the base is built from occupational earnings data for the work the person was trained for, as the <a href=\"/compare/lost-earnings-vs-lost-earning-capacity\">lost earnings versus earning capacity</a> comparison explains.</p>",
        workedExample: {
          heading: "How does a union wage increase change the earnings gap?",
          assumptions:
            "A collective bargaining agreement raises the hourly wage from $34 to $36 and the employer's benefit contribution from $7 to $8. Assume 800 eligible hours before the change and 1,000 afterward. The replacement job pays $60,000 in wages and $8,000 in employer benefits for the same year. Exclude overtime.",
          caption: "One year of union compensation compared with pay and benefits in the replacement job",
          columns: ["Compensation", "Contract calculation", "Annual difference"],
          rows: [
            { label: "Wages", cells: ["800 × $34 + 1,000 × $36", "$63,200 − $60,000 = $3,200"] },
            { label: "Employer contributions", cells: ["800 × $7 + 1,000 × $8", "$13,600 − $8,000 = $5,600"] },
            { label: "Total compensation", cells: ["$63,200 + $13,600", "$76,800 − $68,000 = $8,800"] },
          ],
          check:
            "Match the worker's classification and the raise date to the signed wage schedule. Reconcile payroll hours with fund remittances. If a benefit applies only to certain hours, recalculate that line using the eligible hours. Check whether a quoted package rate already includes the contributions.",
        },
      },
      {
        id: "growth-and-horizon",
        heading: "Growth and horizon",
        bodyHtml:
          "<p>The base is carried forward with a growth rate. General wage growth from published series is the usual choice; an age-earnings profile applies where the person was early in a career and would have seen earnings rise with experience; an occupation-specific path applies where the record documents it. The <a href=\"/methods/wage-growth-and-earnings-projection\">wage growth method</a> page describes the choice.</p><p>The stream runs over a <a href=\"/methods/worklife-expectancy\">worklife expectancy</a> drawn from published tables for the person's age, sex, education, and labor force status. Worklife is not a retirement age; it is an expected number of years of labor force activity that already reflects the probability of time out of the labor force. The report names the table and the edition, and explains any departure the record supports.</p>",
      },
      {
        id: "fringe-benefits",
        heading: "Fringe benefits",
        bodyHtml:
          "<p>Compensation is more than wages. Employer contributions to health insurance and retirement plans, legally required payroll contributions, and paid leave are valued from the person's own plan documents or, where those are unavailable, from published employer cost data by industry and occupation, and added to both streams. The <a href=\"/methods/fringe-benefits-valuation\">fringe benefits method</a> page explains the valuation and the double-counting errors to avoid.</p>",
      },
      {
        id: "post-event-earnings-and-offsets",
        heading: "Post-event earnings and offsets",
        bodyHtml:
          "<p>The post-event stream is built on the same basis. Where the person has returned to work, pay records fix the figure and the same growth rate carries it forward. Where the person has not, the report uses the earnings the medical and vocational evidence supports, and where that is contested, presents the loss under more than one scenario with the basis for each stated. Collateral payments such as disability benefits are shown separately so counsel can apply the venue's rule, and where the venue requires after-tax figures the report shows them. The <a href=\"/methods/mitigation-and-offsets\">mitigation and offsets</a> page describes each deduction.</p>",
      },
      {
        id: "present-value",
        heading: "Present value",
        bodyHtml:
          "<p>The future differences are discounted to the trial date at a rate tied to yields on low-risk instruments whose maturities match the horizon, with the growth and discount assumptions drawn on a consistent basis. The <a href=\"/methods/present-value-and-discounting\">present value method</a> page explains the mechanics and the <a href=\"/guides/present-value-explained-for-attorneys\">present value guide</a> explains the concepts. The report shows the undiscounted total, the present value, and a sensitivity table for the contested inputs.</p>",
      },
      {
        id: "the-structure-of-the-schedules",
        heading: "The structure of the schedules",
        bodyHtml:
          "<p>A well-organized report presents the calculation as a set of schedules: the earnings history and base; the but-for projection by year with growth applied; the fringe benefit schedule; the post-event projection by year; the year-by-year difference, split between past and future; the present value of the future difference; and the sensitivity analysis. Each schedule cites its inputs and each input cites its source, so that another economist could reproduce the result from the same records. Reproducibility is the measure of a sound calculation, and it is what allows the analysis to be examined on the merits rather than excluded as speculation.</p>",
      },
    ],
    faqs: [
      {
        question: "How far back does the earnings history go?",
        answer:
          "Usually three to five years before the event, and further where earnings were irregular or a career change is at issue. The report explains which years were used and why any year was excluded or adjusted.",
      },
      {
        question: "What if the person was planning a career change or promotion?",
        answer:
          "The projection reflects a change the record documents, such as a promotion already offered, a degree in progress, or a licensing exam passed, and shows the result with and without it where the evidence is contested. An undocumented expectation is not carried forward.",
      },
      {
        question: "Are lost earnings calculated before or after tax?",
        answer:
          "It depends on the venue. Some frameworks require after-tax figures, some prohibit tax evidence, and some leave it to the court. The report presents the figures the governing framework requires and, where that is unsettled, both.",
      },
    ],
    sources: refsToSources(["BLS_CPS", "BLS_ECI", "BLS_ECEC", "SKOOG_CIECKA_KRUEGER_2011", "TREASURY_YIELD"]),
    related: [
      { title: "Lost Earnings and Earning Capacity Analysis", href: "/services/lost-earnings-and-earning-capacity" },
      { title: "Worklife Expectancy", href: "/methods/worklife-expectancy" },
      { title: "Present Value Explained for Attorneys", href: "/guides/present-value-explained-for-attorneys" },
    ],
  },
  {
    slug: "wrongful-death-damages-explained",
    title: "Wrongful Death Damages, Explained",
    metaDescription: "Wrongful death damages measure the support, services, and benefits a decedent would have provided to survivors, net of personal consumption, at present value.",
    tldr:
      "In a wrongful death matter the question is what the decedent would have contributed over the rest of an expected life, measured to the survivors or to the estate as the governing framework provides. The analysis projects earnings and benefits, deducts the decedent's personal consumption, adds the replacement value of household services and other support, measures each survivor's loss over that survivor's period of dependency, and reduces the future portion to present value. The components are presented separately because states differ on which are recoverable and by whom.",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-12-24",
    sections: [
      {
        id: "whose-loss-it-is",
        heading: "Whose loss it is",
        bodyHtml:
          "<p>A <a href=\"/services/wrongful-death-economic-loss\">wrongful death economic loss</a> analysis does not ask what the decedent would have earned in isolation. It asks what the decedent would have contributed to the people who depended on the decedent: financial support, household services, and, where the governing framework allows, guidance and care. Some frameworks give the claim to the survivors, some to the estate, and some divide it, with a survival claim for the decedent's own losses before death alongside a wrongful death claim for the survivors. The report is organized to the framework counsel identifies and presents each component separately so it can be included or excluded as the law requires.</p>",
      },
      {
        id: "earnings-and-benefits",
        heading: "Earnings and benefits",
        bodyHtml:
          "<p>The analysis starts as an earnings projection: the decedent's earnings base from tax returns and pay records, carried forward with a growth rate over a <a href=\"/methods/worklife-expectancy\">worklife expectancy</a> for the decedent's age, sex, education, and labor force status, plus <a href=\"/methods/fringe-benefits-valuation\">fringe benefits</a> from plan documents or published employer cost data. Where the decedent was young or a career was interrupted early, the base is built from occupational earnings data for the path the record supports. Retirement income the decedent would have received and shared, such as a pension or Social Security benefits, is projected past worklife where the framework allows.</p>",
      },
      {
        id: "personal-consumption",
        heading: "The personal consumption deduction",
        bodyHtml:
          "<p>A decedent would have spent part of that income on personal needs rather than on the household, and the survivors' loss excludes that share. The personal consumption deduction is derived from published household expenditure data adjusted to the household's size and income: smaller households spend a larger share on each member, and the percentage typically falls as household income rises. Because the deduction scales the whole earnings figure it is the assumption most likely to be contested, and the report states the percentage, its source, and the result under the alternatives. The <a href=\"/methods/mitigation-and-offsets\">mitigation and offsets</a> page describes the deduction alongside the others.</p>",
      },
      {
        id: "household-services-and-support",
        heading: "Household services and other support",
        bodyHtml:
          "<p>To the net earnings the economist adds the replacement value of the <a href=\"/services/household-services-valuation\">household services</a> the decedent performed: cooking, cleaning, home and yard maintenance, household management, transportation, and care of children or other family members, measured from the household's account and time-use data and valued at local replacement wage rates. This component stands on its own and does not depend on the decedent having earned wages; for a homemaker or a caregiver it is often the largest component. Where the framework allows, the value of guidance, counsel, and care to minor children is presented as a separate component with its basis stated.</p>",
      },
      {
        id: "dependency-and-horizons",
        heading: "Dependency periods and horizons",
        bodyHtml:
          "<p>Each survivor's loss runs over that survivor's period of dependency. A spouse's loss of support typically runs through the decedent's expected life or worklife; a child's through majority or the completion of education, as the record and the framework support. Household services run over the decedent's life expectancy from the current published life tables, because household work does not stop at retirement. The report presents the periods separately so counsel can address each and so the trier of fact can see how the total changes with the horizon.</p>",
      },
      {
        id: "present-value-and-presentation",
        heading: "Present value and presentation",
        bodyHtml:
          "<p>The future components are reduced to present value at a rate tied to low-risk yields, with growth and discount assumptions on a consistent basis, as the <a href=\"/methods/present-value-and-discounting\">present value method</a> page describes. The summary shows past and future loss by component and by survivor, and the sensitivity analysis shows the effect of the consumption percentage, the horizon, and the discount rate. Where the estate's claim and the survivors' claims are separate, the report presents the components applicable to each so the same figures support both without double counting.</p>",
      },
    ],
    faqs: [
      {
        question: "Is the personal consumption deduction always taken?",
        answer:
          "It is taken whenever the claim measures the survivors' loss of support, which is the usual case. Some frameworks measure a different loss, such as the decedent's own lost earnings in a survival claim, where the deduction may not apply. The report follows the framework counsel identifies.",
      },
      {
        question: "What if the decedent was retired or not working?",
        answer:
          "The earnings component may be small or zero, but household services, retirement income the decedent shared, and support to dependents remain. The analysis measures what the decedent actually contributed, whatever its form.",
      },
      {
        question: "How is a decedent's future promotion or business growth handled?",
        answer:
          "Only where the record supports it: a promotion already offered, a degree in progress, or a business whose financial statements show the trajectory. The report shows the result with and without the contested element.",
      },
    ],
    sources: refsToSources(["BLS_CEX", "BLS_ATUS", "NCHS_LIFE_TABLES", "SKOOG_CIECKA_KRUEGER_2011", "TREASURY_YIELD"]),
    related: [
      { title: "Wrongful Death Damages by State", href: "/jurisdictions/wrongful-death-damages" },
      { title: "Wrongful Death Economic Loss", href: "/services/wrongful-death-economic-loss" },
      { title: "Wrongful Death Case Type", href: "/case-types/wrongful-death" },
      { title: "Household Services Methodology", href: "/methods/household-services-methodology" },
    ],
  },
  {
    slug: "household-services-in-personal-injury",
    title: "Household Services in Personal Injury Claims",
    metaDescription: "Household services damages are the hours an injured person can no longer perform at home, by task, priced at local replacement wages over life expectancy.",
    tldr:
      "Household services are the unpaid work an injured person can no longer perform at home. The loss is measured as the hours no longer performed, established from the household's account and time-use data, multiplied by the cost of replacing that work with paid labor in the local market, and projected over life expectancy as the household changes. This guide describes what counts, how hours and rates are established, and which records support the claim.",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-12-25",
    sections: [
      {
        id: "what-counts",
        heading: "What counts as household services",
        bodyHtml:
          "<p>Household services are the tasks a person performs for the household without pay: meal preparation, cleaning, laundry, shopping, home and yard maintenance, household management and bill paying, driving family members, and care of children, elderly parents, or a disabled family member. When an injury reduces a person's capacity for those tasks, the household either does without, redistributes the work to other members, or pays someone. Each is a loss with economic value, and the <a href=\"/services/household-services-valuation\">household services valuation</a> measures it as the cost of replacement.</p>",
      },
      {
        id: "measuring-hours",
        heading: "Establishing the pre-injury hours",
        bodyHtml:
          "<p>The starting point is what the person actually did. The household's own account, by task and by week, is the primary evidence, and it is corroborated by published time-use survey data, which report the hours people of the same sex, age, employment status, and household composition spend on each category of household work. Where the household's account is far from the survey averages, the report explains why: a parent of young children, a person maintaining a large property, or a caregiver for a disabled relative will differ from the average, and the record should show it. The <a href=\"/methods/household-services-methodology\">household services method</a> page describes the data.</p>",
      },
      {
        id: "post-injury-capacity",
        heading: "Determining post-injury capacity by task",
        bodyHtml:
          "<p>Capacity is assessed task by task from the medical and functional evidence, not as a single percentage. A person with a back injury may still cook and manage the household but no longer do yard work, carry laundry, or lift a child. The lost hours are the difference between pre-injury hours and post-injury capacity in each category, and the report shows the categories separately so the trier of fact can see where the loss falls. Where the medical evidence expects capacity to change over time, the projection changes with it.</p>",
      },
      {
        id: "replacement-rates",
        heading: "Selecting replacement wage rates",
        bodyHtml:
          "<p>Each task category is valued at the wage of the occupation that would perform it in the market where the household lives: cooks, housekeepers and maids, childcare workers, grounds maintenance workers, and similar occupations, from published occupational wage data by metropolitan area. Replacement cost is the mainstream measure and the report says so; where the household has actually hired help, the invoices corroborate both the hours and the rate. The rates are carried forward with wage growth on the same basis as the rest of the analysis.</p>",
      },
      {
        id: "horizon-and-household-changes",
        heading: "The horizon and changes in the household",
        bodyHtml:
          "<p>Household services run over life expectancy from the current published life tables, not over worklife, because household work continues after retirement. The projection reflects the household's composition changing over time, children reaching adulthood and leaving, for example, and the decline in hours with age that the time-use data show. The future portion is reduced to present value with the rest of the loss, as the <a href=\"/methods/present-value-and-discounting\">present value method</a> describes.</p>",
      },
      {
        id: "records-to-collect",
        heading: "Records that support the claim",
        bodyHtml:
          "<p>The claim is easier to prove with a few documents collected early: a written account from the household of who did which tasks before and after the injury, with approximate weekly hours; medical and functional evidence addressing physical capacity for household tasks, not only for work; invoices or receipts for any paid help since the injury; and information about the household's composition and any changes expected. The <a href=\"/guides/how-lost-earnings-are-calculated\">lost earnings guide</a> describes the parallel records for the earnings claim, and the <a href=\"/case-types/personal-injury\">personal injury</a> case type page describes how the components fit together.</p>",
      },
    ],
    faqs: [
      {
        question: "Can a person who worked full time claim household services?",
        answer:
          "Yes. Employed people spend fewer hours on household work than people not in the labor force, and the time-use data reflect that while still recording household work for them. The projection uses the hours for the person's actual employment status.",
      },
      {
        question: "Does the household have to hire someone to recover?",
        answer:
          "No. The loss is the value of the work no longer performed, measured at what it would cost to replace, whether or not the household has paid for replacement. Where help has been hired, the invoices strengthen the claim.",
      },
      {
        question: "Is household services a separate claim from lost earnings?",
        answer:
          "It is a separate component of economic damages, valued on its own evidence and presented on its own schedule. A person can have a household services loss with no earnings loss, and the reverse.",
      },
    ],
    sources: refsToSources(["BLS_ATUS", "BLS_OES", "NCHS_LIFE_TABLES"]),
    related: [
      { title: "Household Services Valuation", href: "/services/household-services-valuation" },
      { title: "Household Services Methodology", href: "/methods/household-services-methodology" },
      { title: "Personal Injury Economic Damages", href: "/services/personal-injury-economic-damages" },
    ],
  },
  {
    slug: "present-value-explained-for-attorneys",
    title: "Present Value, Explained for Attorneys",
    metaDescription: "Present value is the sum that, invested today at a stated rate, replaces future losses as they come due. How the discount and growth rates set the number.",
    tldr:
      "Present value is the single sum that, invested today at a stated rate, would replace a stream of future losses as they come due. The result depends on the loss stream, the growth rate applied to it, and the discount rate used to bring it back to the present. This guide explains each in plain terms, what a net rate and a gross rate are, what the total offset approach is, and how to read a present value schedule.",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-08-27",
    sections: [
      {
        id: "why-present-value",
        heading: "Why present value is required",
        bodyHtml:
          "<p>An award is paid once, in present dollars. The losses it compensates would have been received over many future years. A dollar received in ten years is worth less than a dollar received today, because a dollar today can be invested and grow. Present value is the arithmetic that makes the two comparable: it asks what sum, invested now on safe terms, would fund the projected future losses as each comes due. Without the step, future losses would be overstated by ignoring the return on the award, or understated by ignoring growth in wages and costs. The <a href=\"/methods/present-value-and-discounting\">present value method</a> page describes the mechanics.</p>",
      },
      {
        id: "the-discount-rate",
        heading: "The discount rate",
        bodyHtml:
          "<p>The discount rate is the return the award is assumed to earn when invested. The mainstream basis is the yield on low-risk instruments, such as Treasury securities, with maturities matched to the horizon of the loss, because the award is meant to be invested safely rather than speculatively. A higher rate produces a smaller present value; a lower rate produces a larger one. The rate's source and the period from which it was drawn matter more than the rate itself, and a report should state both and show the result across a reasonable range.</p>",
      },
      {
        id: "the-growth-rate",
        heading: "The growth rate",
        bodyHtml:
          "<p>Before discounting, each loss stream is projected forward at a growth rate appropriate to it. Wages grow with general wage inflation and, early in a career, with experience; household replacement costs grow with wages in the occupations that perform the work; medical costs grow at their own rate. The <a href=\"/methods/wage-growth-and-earnings-projection\">wage growth method</a> page describes the series used. The growth and discount rates must be drawn on a consistent basis, both nominal or both real, and from comparable periods; a projection that grows losses at an optimistic rate and discounts them at an unrelated rate is inconsistent whichever way it cuts.</p>",
      },
      {
        id: "net-versus-gross",
        heading: "Net rate versus gross rate",
        bodyHtml:
          "<p>Some reports combine the two rates into a single net discount rate, the difference between growth and discount, applied to a loss stated in today's dollars. Others show the two steps separately, growing the stream into future dollars and then discounting at the full rate. The presentations are arithmetically equivalent when the assumptions are consistent, and the choice is about transparency and venue convention. The <a href=\"/compare/net-vs-gross-discount-rate\">net versus gross discount rate</a> comparison sets out when each is used.</p>",
      },
      {
        id: "total-offset-and-venue-rules",
        heading: "The total offset approach and venue rules",
        bodyHtml:
          "<p>Under the total offset approach the growth rate and the discount rate are assumed to cancel, so the present value equals the sum of future losses stated in today's dollars. Some jurisdictions direct that approach by case law; elsewhere it is one assumption among several and must be justified like any other. Other venues have their own conventions, such as a rate fixed by statute or by the court, or a requirement that past losses carry interest to the trial date. The economist follows the venue's rule, states it in the report, and where the rule is unsettled presents the result under each alternative. Counsel confirms the governing rule against primary sources.</p>",
      },
      {
        id: "reading-the-schedule",
        heading: "Reading a present value schedule",
        bodyHtml:
          "<p>A present value schedule shows, for each future year, the projected loss in that year's dollars, the discount factor applied, and the resulting present value, with the column totals giving the undiscounted and discounted sums. Read it with four questions: what growth rate produced the yearly figures and from what series; what discount rate and what instruments and period; are the two consistent; and what does the sensitivity table show at the ends of a reasonable range. The <a href=\"/guides/how-to-rebut-an-economic-damages-report\">rebuttal guide</a> applies those questions to an opposing report, and the <a href=\"/knowledge/guide-to-economic-damages\">guide to economic damages</a> places the schedule within the full calculation.</p>",
      },
    ],
    faqs: [
      {
        question: "Why do opposing economists reach different present values from the same loss?",
        answer:
          "Usually because of the spread between growth and discount, not the loss itself. A one-point difference in the net rate compounds over decades. The sensitivity table in each report shows how much of the gap the rate explains.",
      },
      {
        question: "Does present value apply to past losses?",
        answer:
          "No. Past losses are stated in the dollars of the years they occurred and, where the framework allows, carried forward with interest to the trial date. Only future losses are discounted.",
      },
      {
        question: "Is a structured settlement the same as present value?",
        answer:
          "A structured settlement is a way of paying an award over time. Present value is the lump sum equivalent of a future stream. The two are related, and an annuity quote for a structure is one check on a present value calculation, but the economist's figure does not depend on how the award is ultimately paid.",
      },
    ],
    sources: refsToSources(["JONES_LAUGHLIN_PFEIFER", "KACZKOWSKI_V_BOLUBASZ", "TREASURY_YIELD", "BLS_CPI"]),
    related: [
      { title: "Present Value and Discounting", href: "/methods/present-value-and-discounting" },
      { title: "Net vs. Gross Discount Rate", href: "/compare/net-vs-gross-discount-rate" },
      { title: "How Lost Earnings Are Calculated", href: "/guides/how-lost-earnings-are-calculated" },
    ],
  },
  {
    slug: "expert-witness-disclosure-rules",
    title: "Expert Witness Disclosure: A Practitioner Overview",
    metaTitle: "Expert Witness Disclosure Rules for Attorneys",
    metaDescription: "What an expert disclosure must contain, when it is due, the duty to supplement, and the items specific to an economic damages report that draw challenges.",
    tldr:
      "Pre-trial expert disclosure typically requires a written statement of the expert's identity, opinions, the bases for those opinions, the facts or data considered, qualifications, prior testimony, and compensation. Content and timing vary by jurisdiction, and a missed requirement is a common basis for excluding an economist. This guide outlines the elements, the timing, the duty to supplement, and the points specific to economic damages reports.",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-08-27",
    sections: [
      {
        id: "what-is-disclosure",
        heading: "What pre-trial expert disclosure is",
        bodyHtml:
          "<p>Pre-trial expert disclosure is the formal statement to the opposing party of the expert's expected testimony before trial. Depending on the jurisdiction it takes the form of a written report signed by the expert, an interrogatory-style answer, or another format the governing framework sets. The purpose is to identify the expert, describe the opinions, and provide their bases in time for the other side to test them through deposition and, where warranted, a motion. For an economist the disclosure is the damages report itself, and the <a href=\"/knowledge/expert-witness-testimony-guide\">expert witness testimony guide</a> describes how the report, the deposition, and the trial presentation fit together.</p>",
      },
      {
        id: "common-content",
        heading: "Common content elements",
        bodyHtml:
          "<p>Most frameworks call for a complete statement of all opinions and the basis and reasons for them; the facts or data considered in forming them; any exhibits that summarize or support them; the witness's qualifications, including publications for a stated number of prior years; a list of cases in which the witness testified at trial or deposition for a stated number of prior years; and a statement of compensation. Federal trial-track engagements call for the full written report; many state frameworks accept a statement of the substance of the opinions instead, sometimes through interrogatories. The inventory varies, and counsel confirms it for the case.</p>",
      },
      {
        id: "timing",
        heading: "Timing",
        bodyHtml:
          "<p>Disclosure deadlines are set by the scheduling order or by the framework's default. The party with the burden usually discloses first, with rebuttal disclosures due a set period afterward. Counsel should pull the scheduling order at the outset, calendar the disclosure deadline and the close of expert discovery, and give the economist the records early enough that the report is complete by the deadline; a report that omits an opinion because a record arrived late invites a dispute over whether the opinion may be offered at all.</p>",
      },
      {
        id: "supplementation",
        heading: "Supplementation",
        bodyHtml:
          "<p>Most frameworks impose a continuing duty to supplement when the disclosing party learns that a prior disclosure is incomplete or incorrect. For an economic report the triggers are concrete: new pay records that change the post-event stream, an updated medical or vocational opinion that changes the horizon or capacity, a revised life care plan, or a change in the trial date that shifts the valuation date and the discount period. A supplemental schedule served promptly is far better than an amended opinion offered at deposition or trial.</p>",
      },
      {
        id: "economist-specific-points",
        heading: "Points specific to economic reports",
        bodyHtml:
          "<p>Three items deserve attention in an economist's disclosure. First, the facts or data considered include everything reviewed, not only what was relied upon, so the work file should be organized for production and the report should list the records. Second, the published data series, tables, and yield data used should be identified by source and edition, so the other side can check them; the <a href=\"/methods/present-value-and-discounting\">present value</a> and <a href=\"/methods/worklife-expectancy\">worklife</a> pages show the level of specificity expected. Third, where the economist adopted another expert's opinion, for example a vocational finding on post-event capacity or a life care plan, the report says so and identifies the source, because that opinion is part of the basis of the economist's own. The <a href=\"/guides/how-to-rebut-an-economic-damages-report\">rebuttal guide</a> shows how a missing element becomes a cross-examination theme.</p>",
      },
      {
        id: "verify",
        heading: "Verify the governing framework",
        bodyHtml:
          "<p>This page is a general overview and not legal advice. Disclosure rules vary by jurisdiction and change over time. Always confirm the governing framework, the court's scheduling order, and any local rule against primary sources for the specific case.</p>",
      },
    ],
    faqs: [
      {
        question: "Does every retained economist need to produce a written report?",
        answer:
          "It depends on the jurisdiction. Federal trial-track engagements typically require a comprehensive written report; many state frameworks accept a substance-of-opinions statement, sometimes through interrogatories. In practice the economist prepares a full report in either setting because the schedules are what allow the opinion to be tested.",
      },
      {
        question: "What counts as facts or data considered?",
        answer:
          "All materials the expert reviewed in forming the opinion, including those the expert chose not to rely on. Most jurisdictions read the category broadly.",
      },
      {
        question: "Can the economist change an opinion after disclosure?",
        answer:
          "New records or a changed assumption can support a supplemental report, served under the duty to supplement and within the deadlines. An undisclosed change offered for the first time at trial risks exclusion.",
      },
    ],
    sources: refsToSources(["FRCP_26"]),
    related: [
      { title: "Expert Witness Testimony Guide", href: "/knowledge/expert-witness-testimony-guide" },
      { title: "Daubert vs. Frye in Federal and State Court", href: "/guides/federal-vs-state-court-daubert" },
      { title: "How to Rebut an Economic Damages Report", href: "/guides/how-to-rebut-an-economic-damages-report" },
    ],
  },
  {
    slug: "federal-vs-state-court-daubert",
    title: "Daubert vs. Frye: Admissibility in Federal and State Court",
    metaTitle: "Daubert vs. Frye in Federal and State Court",
    metaDescription: "Daubert asks whether a method is reliable and reliably applied; Frye asks whether it is generally accepted. What each means for economic damages testimony.",
    tldr:
      "Federal courts apply the Daubert framework, a reliability-based gatekeeping test that considers testability, peer review, error rate, controlling standards, and general acceptance. State courts vary: many apply Daubert or a close variant, some retain the narrower Frye general-acceptance test, and several use hybrids. For economic testimony the frameworks rarely exclude the discipline; they exclude inputs the record does not support. Attorneys confirm the governing framework against primary sources.",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-12-24",
    sections: [
      {
        id: "federal-framework",
        heading: "The federal framework: Daubert",
        bodyHtml:
          "<p>Federal courts apply the Daubert framework, a reliability-based gatekeeping test. The trial judge decides whether the expert's method is reliable and reliably applied to the facts of the case, considering non-exclusive factors such as whether the method has been tested, whether it has been published and peer reviewed, its known or potential rate of error, the existence and maintenance of controlling standards, and its general acceptance in the relevant field. The inquiry extends to technical and other specialized knowledge, including economics, and the court may exclude an opinion connected to the data only by the expert's assertion. The <a href=\"/knowledge/expert-witness-testimony-guide\">expert witness testimony guide</a> describes the framework in more detail.</p>",
      },
      {
        id: "state-frameworks",
        heading: "State frameworks: Daubert, Frye, and hybrids",
        bodyHtml:
          "<p>Many states apply a Daubert-style reliability framework. A smaller number retain the Frye general-acceptance test, which asks only whether the method is generally accepted in the relevant professional community and does not separately weigh testability or error rates. Several states apply hybrids, some codified in evidence rules, and the frameworks continue to evolve. The <a href=\"/insights/daubert-vs-frye-expert-testimony-standards\">Daubert versus Frye post</a> compares the two families, and the <a href=\"/jurisdictions\">jurisdictions</a> hub collects the state pages.</p>",
      },
      {
        id: "what-is-challenged-in-economic-testimony",
        heading: "What is challenged in economic testimony",
        bodyHtml:
          "<p>The core methods of forensic economics, projection from documented earnings with published wage growth, <a href=\"/methods/worklife-expectancy\">worklife tables</a>, replacement cost valuation of household services, personal consumption deductions from expenditure data, and <a href=\"/methods/present-value-and-discounting\">discounting at low-risk yields</a>, are established under either framework. Challenges therefore target application: an earnings base that departs from the tax returns, a growth rate inconsistent with the discount rate, a horizon no table supports, post-event earnings that ignore a documented return to work, a death claim without a consumption deduction, or a lost profits projection for a business with no history and no comparable. Each is a gap between the data and the conclusion, and each is avoidable.</p>",
      },
      {
        id: "preparing-the-report",
        heading: "Preparing a report for the most demanding framework",
        bodyHtml:
          "<p>An economist cannot always know at the time of the report which court will hear the case, so the practical rule is to prepare for the most demanding framework that could apply: state every input and its source, use published series and tables the other side can check, show the sensitivity of the result to the contested assumptions, stay within the economist's field, and document the work file. A report built that way is positioned to be examined on the merits under any framework, and the <a href=\"/white-papers/documenting-an-economic-damages-report\">white paper on documenting a damages report</a> sets out the elements in order.</p>",
      },
      {
        id: "verify",
        heading: "Verify the governing framework",
        bodyHtml:
          "<p>Always confirm the governing admissibility framework for the specific case against primary sources before the report is finalized. The framework can vary by case type, by court within the same state, and over time as the law evolves, and the <a href=\"/guides/expert-witness-disclosure-rules\">disclosure guide</a> covers the procedural requirements that run alongside it.</p>",
      },
    ],
    faqs: [
      {
        question: "Do all federal courts apply the framework identically?",
        answer:
          "The framework is uniform, but application varies by circuit and by trial judge. Prior decisions in the same district and circuit on economic testimony are informative for preparation.",
      },
      {
        question: "Is an economist's discount rate a methodology question or a fact question?",
        answer:
          "It can be either. Under Rule 702, as amended in 2023, the proponent has to show that it is more likely than not that the opinion rests on sufficient facts and reflects a reliable application of the method, so a court may examine the basis for the rate before the testimony is heard. Once that showing is made, disagreement over the rate goes to weight. A rate with no stated source, or one inconsistent with the growth assumption, is exposed at the first stage.",
      },
    ],
    sources: refsToSources(["DAUBERT", "KUMHO_TIRE", "GE_JOINER", "FRYE", "FRE_702"]),
    related: [
      { title: "Admissibility Checklist for Lost Profits and Valuation Opinions", href: "/guides/admissibility-checklist-lost-profits-valuation" },
      { title: "Expert Witness Testimony Guide", href: "/knowledge/expert-witness-testimony-guide" },
      { title: "Daubert vs. Frye for Economic Damages Testimony", href: "/insights/daubert-vs-frye-expert-testimony-standards" },
      { title: "Documenting an Economic Damages Report", href: "/white-papers/documenting-an-economic-damages-report" },
    ],
  },
  {
    slug: "when-do-you-need-an-economic-expert",
    title: "When Do You Need an Economic Expert?",
    metaDescription: "An economic expert is warranted when a claim includes a loss that runs over time: earnings, benefits, household services, support, future care, or profits.",
    tldr:
      "An economic expert is warranted whenever a claim includes a loss that runs over time: earnings, benefits, household services, support to survivors, future care costs, lost profits, or the value of a business. Courts admit the testimony because the projection and discounting require specialized knowledge the trier of fact does not have. Retain early so the economist can identify the records and coordinate assumptions with the other experts.",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-08-27",
    sections: [
      {
        id: "the-governing-rule",
        heading: "The governing rule",
        bodyHtml:
          "<p>The federal admissibility framework and its state counterparts permit expert testimony where specialized knowledge will help the trier of fact, the testimony rests on sufficient facts or data, it is the product of reliable principles and methods, and the expert has reliably applied them to the case. Projecting earnings over a worklife, valuing household work, deducting personal consumption, and reducing future streams to present value are that kind of specialized knowledge, and a jury asked to do them without an economist is asked to guess. The <a href=\"/knowledge/expert-witness-testimony-guide\">expert witness testimony guide</a> describes the frameworks.</p>",
      },
      {
        id: "signals",
        heading: "Signals that an economist is warranted",
        bodyHtml:
          "<p>Consider retention when the person has lost earnings that will continue past the trial date; when the person was self-employed, a student, a homemaker, or between jobs, so that the earnings history alone does not describe the loss; when a death claim requires support, consumption, and household services to be measured for each survivor; when a life care plan must be reduced to present value; when a termination claim involves back pay, front pay, and lost benefits; when a business claims lost profits or must be valued in a shareholder dispute or a divorce; and when the other side has served an economic report that needs a <a href=\"/services/expert-rebuttal-and-report-review\">review and rebuttal</a>. The <a href=\"/case-types\">case types</a> hub describes how the loss is built in each kind of matter.</p>",
      },
      {
        id: "which-experts-work-together",
        heading: "Which experts work together",
        bodyHtml:
          "<p>In an injury case several experts address distinct questions that together establish damages. The treating or evaluating physicians supply the medical foundation for capacity and, where relevant, for a reduced horizon. A vocational witness may supply the post-injury earning capacity where it is contested. A clinician may prepare a life care plan for future care. The economist takes those findings as inputs, adds the earnings and household records and the published data, and produces the present value of the whole. The comparisons with the <a href=\"/compare/forensic-economist-vs-vocational-expert\">vocational discipline</a> and with the <a href=\"/compare/economist-vs-life-care-planner\">author of a life care plan</a> describe the hand-offs, and the <a href=\"/compare/forensic-economist-vs-forensic-accountant\">forensic accountant comparison</a> covers the commercial side.</p>",
      },
      {
        id: "when-to-retain",
        heading: "When to retain",
        bodyHtml:
          "<p>Retain as early as practical. An economist retained early can list the records the calculation will need so they are requested once, identify the assumptions that will drive the result so the other experts address them, and inform discovery on the opposing damages theory. Late retention risks a report built on an incomplete record and a schedule that leaves no time for a supplemental analysis when new records arrive. Timing also affects the <a href=\"/guides/expert-witness-disclosure-rules\">disclosure</a> deadlines.</p>",
      },
      {
        id: "what-to-send-first",
        heading: "What to send first",
        bodyHtml:
          "<p>For a personal claim: several years of tax returns and W-2 or 1099 forms, pay stubs and employer records, benefit statements, the medical and vocational evidence bearing on work capacity, and the household's account of the services the person performed. For a death claim: the same for the decedent, plus the household's composition and the survivors' ages. For a business claim: financial statements and tax returns for several years before and after the event, the contracts at issue, and any forecasts prepared before the dispute. The <a href=\"/schedule-consultation\">consultation page</a> describes the intake, and the <a href=\"/services\">services</a> pages list the records for each engagement.</p>",
      },
    ],
    faqs: [
      {
        question: "Is an economist needed if the plaintiff has returned to work?",
        answer:
          "Often, yes. A return to work at a lower wage, with fewer benefits, or with a shortened worklife still produces a loss, and the economist measures it. The analysis is simpler when post-event earnings are documented, not unnecessary.",
      },
      {
        question: "How many experts does a typical injury case need?",
        answer:
          "It varies. A serious injury case commonly involves the treating physicians, a vocational witness where capacity is contested, a clinician for a life care plan where future care is at issue, and an economist to value the whole. A smaller case may need only the medical evidence and the economist.",
      },
      {
        question: "Can the economist be retained for consultation without testifying?",
        answer:
          "Yes. A consulting engagement to evaluate a claim, review an opposing report, or support mediation is common, and the disclosure rules for consulting experts differ from those for testifying experts. Counsel decides whether and when to designate.",
      },
    ],
    sources: refsToSources(["FRE_702", "DAUBERT"]),
    related: [
      { title: "What Is a Forensic Economist?", href: "/guides/what-is-a-forensic-economist" },
      { title: "Expert Witness Disclosure Rules", href: "/guides/expert-witness-disclosure-rules" },
      { title: "Schedule a Consultation", href: "/schedule-consultation" },
    ],
  },
  {
    slug: "collateral-source-rule-explained",
    title: "The Collateral Source Rule, Explained",
    metaDescription: "The collateral source rule decides whether insurance and benefit payments reduce an award. The economist lists each payment separately for counsel to apply it.",
    tldr:
      "The collateral source rule governs whether payments the plaintiff received from insurance, public benefits, or other third parties reduce the defendant's liability for damages. Some jurisdictions preserve the traditional rule, under which the defendant gets no credit; many have modified it by statute for specific categories of payment. The economist does not decide the rule; the report presents each collateral payment on its own schedule so counsel can apply the venue's rule.",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-12-24",
    sections: [
      {
        id: "traditional-rule",
        heading: "The traditional rule",
        bodyHtml:
          "<p>Under the traditional rule, a wrongdoer does not benefit from payments the injured person received from sources independent of the wrongdoer, such as health insurance, disability insurance, or benefits the person earned through employment. Damages are measured without offsetting those payments, on the reasoning that the plaintiff, not the defendant, paid for the coverage and that any double recovery is better left with the injured person than with the party at fault. The rule also governs what the jury may hear about such payments.</p>",
      },
      {
        id: "modifications",
        heading: "Modifications and exceptions",
        bodyHtml:
          "<p>Many jurisdictions have modified the rule by statute, permitting or requiring offsets for specific categories: some for health insurance payments, some for public benefits, some for workers' compensation, and some only in particular kinds of cases such as medical malpractice. Some frameworks distinguish payments already received from payments expected in the future, and some allow the offset only net of the premiums the plaintiff paid. The specifics vary widely by state and by category, change over time, and are a legal question for counsel to resolve against primary sources.</p>",
      },
      {
        id: "what-the-economist-does",
        heading: "What the economist does",
        bodyHtml:
          "<p>The economist measures the loss and keeps each collateral payment visible and separate. The <a href=\"/services/lost-earnings-and-earning-capacity\">lost earnings</a> schedules show the gross loss; a separate schedule catalogs the disability benefits, workers' compensation indemnity, insurance payments, and other collateral sources in the record, with amounts and periods; and the summary shows the result with and without each offset. Counsel then applies the venue's rule, and the trier of fact sees a number built to that rule rather than one in which the offsets were silently netted or silently ignored. The <a href=\"/methods/mitigation-and-offsets\">mitigation and offsets</a> page describes the schedule alongside the other deductions.</p>",
      },
      {
        id: "collateral-payments-versus-mitigation",
        heading: "Collateral payments versus mitigation",
        bodyHtml:
          "<p>Collateral payments are distinct from post-event earnings. Wages the person earns after the event are part of the loss calculation itself, netted against but-for earnings in every framework, because the loss is the difference between the two streams. Insurance and benefit payments are not earnings; they are compensation from a third party for the same loss, and whether they reduce the award is what the collateral source rule decides. The <a href=\"/guides/how-lost-earnings-are-calculated\">lost earnings guide</a> shows where each sits in the calculation.</p>",
      },
      {
        id: "liens-and-reimbursement",
        heading: "Liens and reimbursement rights",
        bodyHtml:
          "<p>Separate from the collateral source rule, some payers have reimbursement or lien rights against a recovery: health insurers under plan terms, public programs under their own statutes, and workers' compensation carriers under state law. Those rights affect how a settlement is distributed rather than how the loss is measured, and the economist's schedules of collateral payments are often the starting point for counsel's analysis of them. The <a href=\"/case-types/workers-compensation\">workers' compensation</a> case type page discusses the interaction in that setting.</p>",
      },
      {
        id: "verify",
        heading: "Verify the governing rule",
        bodyHtml:
          "<p>This page is a general overview and not legal advice. The collateral source rule, its statutory modifications, and the related reimbursement rights differ by state and by case type. Counsel confirms the governing rule against primary sources, and the economist builds the schedules to it.</p>",
      },
    ],
    faqs: [
      {
        question: "Does the collateral source rule apply to future benefits?",
        answer:
          "It depends on the jurisdiction. Some frameworks address only payments already received; others allow offsets for benefits reasonably expected in the future, sometimes only where the entitlement is certain. The report can present expected future benefits on their own schedule where counsel requests it.",
      },
      {
        question: "Should the economist deduct disability payments from lost earnings?",
        answer:
          "Not on the economist's own initiative. The report shows the gross loss and the disability payments separately, and the offset is applied or not according to the venue's rule and counsel's instruction.",
      },
      {
        question: "Are employer-paid benefits collateral sources?",
        answer:
          "Benefits the person earned through employment, such as disability insurance provided by the employer, are generally treated as collateral in jurisdictions that follow the traditional rule, on the reasoning that they are part of the person's compensation. Statutory modifications vary, and counsel confirms the treatment.",
      },
    ],
    sources: refsToSources(["RESTATEMENT_TORTS_920A"]),
    related: [
      { title: "Collateral Source Rule by State", href: "/jurisdictions/collateral-source-rule" },
      { title: "Mitigation and Offsets", href: "/methods/mitigation-and-offsets" },
      { title: "How Lost Earnings Are Calculated", href: "/guides/how-lost-earnings-are-calculated" },
      { title: "Jurisdictions", href: "/jurisdictions" },
    ],
  },
  {
    slug: "business-valuation-in-litigation",
    title: "Business Valuation in Litigation",
    metaDescription: "A litigation valuation turns on the standard of value, the valuation date, normalized statements, the three approaches, and the discounts the interest supports.",
    tldr:
      "A litigation valuation begins with four decisions the governing framework shapes: the interest being valued, the valuation date, the standard of value, and the premise of value. The valuator then normalizes the financial statements, applies the income, market, and asset approaches as the company warrants, considers discounts and premiums appropriate to the standard and the interest, and reconciles the indications into a conclusion documented to professional standards. This guide walks through each decision and where valuations are attacked.",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-08-27",
    sections: [
      {
        id: "standard-of-value",
        heading: "The standard of value",
        bodyHtml:
          "<p>The standard of value defines whose perspective the valuation takes and therefore what the number means. Fair market value asks what a hypothetical willing buyer would pay a willing seller. Fair value, as defined by statute or case law for dissenting and oppressed shareholder matters, often excludes the discounts a hypothetical buyer would demand. Investment value asks what the interest is worth to a particular owner. The standard is a legal question the governing framework answers, and applying the wrong one is among the most common reasons a <a href=\"/services/business-valuation\">valuation</a> is rejected. The <a href=\"/compare/fair-market-value-vs-fair-value\">fair market value versus fair value</a> comparison explains the difference in detail.</p>",
      },
      {
        id: "valuation-date",
        heading: "The valuation date",
        bodyHtml:
          "<p>Value is measured as of a specific date using what was known or reasonably knowable then. In a divorce the date may be the filing, the separation, or the trial, depending on the state; in a shareholder matter it is often the day before the transaction the shareholder dissented from; in a damages matter it is usually the date of the wrongful act. Events after the date are generally excluded unless the framework directs otherwise, so the choice of date can change the conclusion materially, and the report states the date and its basis.</p>",
      },
      {
        id: "normalization",
        heading: "Normalizing the financial statements",
        bodyHtml:
          "<p>Closely held company statements rarely show sustainable earning power without adjustment. The valuator removes non-recurring gains and losses, restates owner compensation to what an outside manager would be paid, separates personal expenses run through the business, adjusts related-party rents and loans to market terms, and identifies non-operating assets to be valued separately. Each adjustment is listed with its basis, because the normalized earnings drive the income approach and the adjustments are where opposing valuators most often differ. The <a href=\"/guides/income-determination-in-divorce\">income determination guide</a> covers the owner compensation question from the support side.</p>",
      },
      {
        id: "three-approaches",
        heading: "The three approaches and reconciliation",
        bodyHtml:
          "<p>The income approach converts expected cash flows into value, either by discounting a projection or by capitalizing a normalized level of earnings, with a rate built from the company's risk profile. The market approach draws on prices paid for comparable companies or interests, adjusted for size, growth, and risk. The asset approach values the assets net of liabilities and serves as a floor or as the primary approach for holding companies and businesses being liquidated. The valuator applies the approaches the company warrants, explains why any was not used, and reconciles the indications with stated weights. The <a href=\"/methods/business-valuation-approaches\">business valuation approaches</a> page describes each.</p>",
      },
      {
        id: "discounts-and-premiums",
        heading: "Discounts and premiums",
        bodyHtml:
          "<p>A minority interest in a closely held company may be worth less than its proportionate share of the whole because the holder cannot control the company and cannot readily sell the interest. Discounts for lack of control and lack of marketability reflect those disadvantages, and they are the most litigated inputs in valuation because they can reduce the number substantially. Whether they apply depends on the standard of value and the interest being valued, and the magnitude must be tied to the specific company rather than applied by rote from a study. The report explains both decisions.</p>",
      },
      {
        id: "the-report-and-standards",
        heading: "The report and the professional standards",
        bodyHtml:
          "<p>Professional valuation standards prescribe the engagement definition, the approaches, the analysis, and the report content, including the standard and premise of value, the valuation date, the sources of information, the approaches applied and the reasons, the discounts considered, and the assumptions and limiting conditions. A report that follows them is positioned to meet a methodology challenge; a report that does not gives the other side its cross-examination outline. The <a href=\"/white-papers/business-valuation-standards-in-litigation\">white paper on valuation standards</a> sets out the elements, and the <a href=\"/guides/lost-profits-vs-lost-business-value\">lost profits versus lost business value</a> guide addresses when a valuation rather than a lost profits analysis is the right measure.</p>",
      },
    ],
    faqs: [
      {
        question: "Who chooses the standard of value?",
        answer:
          "The governing framework does, and counsel identifies it. The valuator applies the standard counsel identifies, states it in the report, and where the standard is unsettled presents the result under each alternative.",
      },
      {
        question: "Can a valuation rely on management's projections?",
        answer:
          "Only with scrutiny. Projections prepared before the dispute for business purposes carry weight; projections prepared for the litigation are tested against the company's history and the market, and the report explains what was accepted, adjusted, or rejected.",
      },
      {
        question: "How is goodwill handled in a divorce valuation?",
        answer:
          "Many states distinguish enterprise goodwill, which belongs to the business and is divisible, from personal goodwill, which attaches to the owner and in some states is not. The distinction is a legal one that varies by state, and the valuator allocates the goodwill according to the framework counsel identifies.",
      },
    ],
    sources: refsToSources(["AICPA_SSVS1", "NACVA_STANDARDS", "TREASURY_YIELD"]),
    related: [
      { title: "Business Valuation", href: "/services/business-valuation" },
      { title: "Business Valuation Approaches", href: "/methods/business-valuation-approaches" },
      { title: "Partnership and Shareholder Disputes", href: "/case-types/partnership-and-shareholder-dispute" },
    ],
  },
  {
    slug: "lost-profits-vs-lost-business-value",
    title: "Lost Profits vs. Lost Business Value",
    metaDescription: "Lost profits measure a surviving business over a loss period; lost business value measures a destroyed business at one date. Claiming both double counts.",
    tldr:
      "Lost profits measure what a continuing business would have earned but for the wrongful act over a defined loss period. Lost business value measures what the business or the owner's interest was worth on a valuation date when the act destroyed it. Both rest on projected cash flows, so claiming both for the same period counts the loss twice. This guide explains when each measure applies, where the boundary lies, and how the proof and the discounting differ.",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-12-24",
    sections: [
      {
        id: "two-measures",
        heading: "Two measures of the same harm",
        bodyHtml:
          "<p>A business harmed by a breach, a tort, or a fraud can lose profits for a period and then recover, or it can be destroyed. The first harm is measured as <a href=\"/services/lost-profits-and-commercial-damages\">lost profits</a>: the difference between the profits the business would have earned and the profits it did earn, over a loss period, net of avoided costs and mitigation. The second is measured as lost business value: what the business was worth on the date it was destroyed, developed through a <a href=\"/services/business-valuation\">valuation</a> under the standard of value the framework requires. The measures answer different questions, and the choice depends on what happened to the business.</p>",
      },
      {
        id: "which-measure-fits",
        heading: "Which measure fits which facts?",
        bodyHtml:
          "<p>Start with what happened to the business, not with which figure is larger. The table sets the common situations beside the measure that usually fits, the point at which the loss stops, and the overlap to remove. Which remedies the law allows is for counsel. The <a href=\"/compare/lost-profits-vs-business-valuation\">comparison page</a> sets out how the two calculations differ in form.</p>",
        table: {
          heading: "Lost profits or lost business value, by situation",
          caption: "Common commercial losses matched to lost profits or lost business value, with where the loss stops, the evidence that usually decides it, and the overlap to remove",
          columns: ["What happened", "Measure that usually fits", "Where the loss stops", "Evidence that usually decides it", "Overlap to remove"],
          rows: [
            {
              label: "Business was interrupted and recovered",
              cells: [
                "Lost profits",
                "The date sales returned to the level they would have reached",
                "Results before and after, and the reasons for the gap",
                "Sales made up later",
              ],
            },
            {
              label: "Business declined, then closed",
              cells: [
                "Lost profits to the closing date, then value at that date",
                "The valuation date",
                "Records that show why it closed, and its value apart from the wrong",
                "Profits after the valuation date, already inside the value",
              ],
            },
            {
              label: "Business closed at once or was taken",
              cells: [
                "Business value",
                "The valuation date",
                "History, forecasts made before the event, and market evidence",
                "Any separate claim for later profits, and what the assets brought when sold",
              ],
            },
            {
              label: "Business survives but is permanently smaller",
              cells: [
                "Lost profits, or the drop in value",
                "The end of the projection, or the valuation date",
                "Whether the change is lasting and what caused it",
                "The same future years counted in both",
              ],
            },
            {
              label: "One contract, license, or other asset was lost",
              cells: [
                "Profits under it, or its market value",
                "The end of its term, or the date it was lost",
                "Its terms, renewal history, and any offers to buy it",
                "Income from the asset and a price for the asset",
              ],
            },
            {
              label: "Business never opened",
              cells: [
                "Value of the venture, or lost profits if they can be proved",
                "The valuation date, or the last year the evidence supports",
                "Signed contracts, comparable start-ups, and financing terms",
                "Startup spending claimed on top of the profits it would have produced",
              ],
            },
          ],
        },
      },
      {
        id: "when-lost-profits-applies",
        heading: "When lost profits is the measure",
        bodyHtml:
          "<p>Lost profits apply when the business continued to operate through the harm. A breached supply contract, a lost customer, a period of closure, a diverted opportunity, or a defective input that disrupted production produces a loss with a beginning and an end. The <a href=\"/methods/lost-profits-but-for-analysis\">but-for analysis</a> establishes what revenue the business would have earned, deducts the costs it avoided, nets what it earned by mitigating, tests causation against the other events of the period, and discounts any future portion. The loss period ends when the business recovered or would have recovered, which may be the remaining term of a contract or the time needed to rebuild a customer base.</p>",
      },
      {
        id: "when-business-value-applies",
        heading: "When business value is the measure",
        bodyHtml:
          "<p>Business value applies when the harm ended the business or removed the owner's interest: a company forced to close, a franchise terminated, a partner frozen out, or an owner whose interest was taken. The measure is the value of the business or the interest as of the date of destruction, which already reflects the profits the business would have earned afterward, developed through the <a href=\"/methods/business-valuation-approaches\">income, market, and asset approaches</a> and adjusted for the standard of value and the interest. A lost profits projection running indefinitely is usually a business valuation in disguise and is better presented as one.</p>",
      },
      {
        id: "the-boundary",
        heading: "The boundary and double recovery",
        bodyHtml:
          "<p>Because a valuation as of the date of destruction incorporates all future profits, adding lost profits after that date counts the same cash flows twice. Where a business was harmed for a period and then destroyed, the analysis presents lost profits from the wrongful act to the date of destruction and the value of the business as of that date, with the boundary stated and the two schedules reconciled. The <a href=\"/compare/lost-profits-vs-business-valuation\">lost profits versus business valuation</a> comparison sets out the distinction side by side.</p>",
      },
      {
        id: "proof",
        heading: "Proof and reasonable certainty",
        bodyHtml:
          "<p>Most jurisdictions require the fact of a lost profits loss to be proved with reasonable certainty, with more latitude on the amount once the fact is shown. An established business proves the fact from its history; a new business has no history to rely on and proves it from signed contracts, comparable businesses, or pre-dispute performance. A valuation is proved by following the professional standards and grounding the projections in the company's history and market, as the <a href=\"/guides/business-valuation-in-litigation\">business valuation in litigation</a> guide describes. In both cases the report shows the basis for each projection so the trier of fact can weigh it.</p>",
      },
      {
        id: "discounting-differences",
        heading: "How the discounting differs",
        bodyHtml:
          "<p>Both measures discount future cash flows for time and risk, but the rate is built differently. In a valuation the rate is developed within the income approach from the company's risk profile and applied to all expected cash flows. In a lost profits analysis the rate reflects the risk of the specific projected profits, which can be lower where the profits were contractually assured and higher where they depended on winning new business. The <a href=\"/methods/present-value-and-discounting\">present value method</a> page explains the mechanics common to both.</p>",
      },
    ],
    faqs: [
      {
        question: "Can the market value of a lost contract be claimed when its profits are too uncertain?",
        answer:
          "Some courts allow it. A federal appeals court applying New York law rejected a start-up channel's lost profits as unproven but treated the market value of its lost supply agreements as a separate category of damages that had to be considered on its own evidence. A price a buyer had agreed to pay can support that value, because the buyer has already weighed the uncertainty.",
      },
      {
        question: "Can a plaintiff choose the larger of the two?",
        answer:
          "The measure follows the facts: whether the business survived or was destroyed. Where the facts are contested, the report can present both measures with the boundary stated, but they cannot be combined for the same period.",
      },
      {
        question: "What if the business was sold after the harm?",
        answer:
          "The sale price is evidence of value as of the sale date, and the analysis considers whether the harm reduced it. Lost profits may run from the harm to the sale, with the reduction in sale price as the measure of the loss after that.",
      },
      {
        question: "Does a start-up have a claim for lost business value?",
        answer:
          "Possibly, if it can be valued with reasonable certainty from evidence such as investment rounds, comparable transactions, or contracts in hand. The analysis is demanding, and the report addresses the risks the business faced directly.",
      },
    ],
    sources: refsToSources(["SCHONFELD_HILLIARD", "AICPA_SSVS1", "NACVA_STANDARDS", "TREASURY_YIELD", "AAEFE_JLE"]),
    related: [
      { title: "Lost Profits and Commercial Damages", href: "/services/lost-profits-and-commercial-damages" },
      { title: "Lost Profits and But-For Analysis", href: "/methods/lost-profits-but-for-analysis" },
      { title: "Commercial Contract Disputes", href: "/case-types/commercial-contract-dispute" },
      { title: "Franchise and Dealer Termination", href: "/case-types/franchise-and-dealership-termination" },
    ],
  },
  {
    slug: "income-determination-in-divorce",
    title: "Income Determination in Divorce",
    metaDescription: "Income for support is determined from cash flow, not taxable income: owner compensation, perquisites, retained earnings, and lifestyle, tied to the records.",
    tldr:
      "Support in a divorce depends on each spouse's income, and for a business owner or a high earner the tax return rarely tells the whole story. The economist determines income from cash flow rather than taxable income, normalizes owner compensation and perquisites, analyzes the marital lifestyle where the framework uses it, and addresses the earning capacity of a spouse who is not working. Where a business interest is marital property, the income analysis and the valuation are coordinated so the same dollars are not counted twice.",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-12-24",
    sections: [
      {
        id: "why-income-is-contested",
        heading: "Why income is contested",
        bodyHtml:
          "<p>Support formulas and equitable distribution both turn on income, and for a wage earner with a W-2 the number is rarely disputed. For a business owner, a professional with a practice, a commissioned salesperson, or a spouse with investment income, the tax return reflects choices about timing, deductions, and compensation that may not describe the money actually available to the household. The <a href=\"/services/divorce-and-marital-financial-analysis\">divorce and marital financial analysis</a> engagement determines the income the framework should use and documents how it was derived.</p>",
      },
      {
        id: "owner-compensation-and-perquisites",
        heading: "Owner compensation and perquisites",
        bodyHtml:
          "<p>An owner controls how the business pays them: salary, distributions, retained earnings, and expenses the business pays on the owner's behalf. The analysis restates the owner's income to include distributions and personal expenses run through the business, such as vehicles, travel, meals, insurance, and family members on the payroll, and considers whether retained earnings were a genuine business need or a way to hold income inside the company. Each adjustment is listed with its source in the general ledger or the bank records, so the resulting income can be traced. The same adjustments feed the normalization step in a <a href=\"/guides/business-valuation-in-litigation\">business valuation</a>.</p>",
      },
      {
        id: "cash-flow-versus-taxable-income",
        heading: "Cash flow versus taxable income",
        bodyHtml:
          "<p>Taxable income is reduced by depreciation, carryforwards, and elective deductions that do not reduce the cash available to the household, and it can be increased by items that produce no cash. The economist builds income from cash flow: what came in, from all sources, and what was actually spent on the business, over several years to smooth timing. Where the framework defines income for support purposes, the report presents the figure under that definition and shows the reconciliation to the tax return so the court can see the difference and its causes.</p>",
        workedExample: {
          heading: "How much of the owner's income reached the household?",
          assumptions:
            "For one year, assume an S corporation reports $40,000 of business income for its owner on Schedule K-1. The owner receives $60,000 in salary and $15,000 in distributions. The company also pays a $3,000 personal bill outside those amounts. Ignore taxes and withholding.",
          caption: "Reported income, cash received and a bill paid directly by the company",
          columns: ["Question", "Records to reconcile", "Amount"],
          rows: [
            { label: "What income appears on the forms?", cells: ["W-2 salary plus K-1 income", "$60,000 + $40,000 = $100,000"] },
            { label: "What cash reached the owner?", cells: ["Salary plus deposits from distributions", "$60,000 + $15,000 = $75,000"] },
            { label: "What did the household receive including the bill?", cells: ["Cash plus the separate personal payment", "$75,000 + $3,000 = $78,000"] },
          ],
          check:
            "The $40,000 allocation does not establish a second cash deposit. Compare the distribution ledger with bank records and verify that the personal bill appears only once. The $78,000 describes the resources traced here. It does not determine the amount to use for support.",
        },
      },
      {
        id: "the-business-interest",
        heading: "The business interest and double counting",
        bodyHtml:
          "<p>When a business interest is marital property, it is valued for division under the standard of value the state uses, and the owner's income from the same business is used for support. The two analyses must be coordinated. A valuation that capitalizes the owner's excess earnings and a support award based on those same earnings can count the same dollars twice; the report identifies the overlap and presents the alternatives so the court can decide how to treat it. The <a href=\"/methods/business-valuation-approaches\">business valuation approaches</a> page describes the valuation, and the <a href=\"/compare/fair-market-value-vs-fair-value\">standard of value</a> comparison explains why the state's standard matters.</p>",
      },
      {
        id: "lifestyle-analysis",
        heading: "Lifestyle analysis",
        bodyHtml:
          "<p>Some frameworks measure support against the marital standard of living. A lifestyle analysis reconstructs the household's spending from bank and credit card records over a representative period, categorizes it, separates recurring from one-time expenses, and identifies what was paid by the business rather than the household. The result is a documented picture of the marital lifestyle and, incidentally, a check on reported income: spending that exceeds reported income points to income the return does not show, which is where a <a href=\"/services/fraud-and-asset-tracing\">tracing analysis</a> may begin.</p>",
      },
      {
        id: "earning-capacity-of-a-non-working-spouse",
        heading: "The earning capacity of a spouse who is not working",
        bodyHtml:
          "<p>Where a spouse left the labor force during the marriage, support may turn on what that spouse could earn now. The economist projects earning capacity from education, prior work history, and published earnings for the occupations and the area, with an allowance for the time needed to re-enter the labor force and any retraining the record supports. The analysis parallels the <a href=\"/compare/lost-earnings-vs-lost-earning-capacity\">earning capacity</a> question in injury matters, and where capacity is contested a vocational opinion may supply the foundation.</p>",
      },
      {
        id: "records",
        heading: "Records that drive the analysis",
        bodyHtml:
          "<p>The analysis needs several years of personal and business tax returns with all schedules, business financial statements and general ledgers, bank and credit card statements for the household and the business, payroll records, loan applications and personal financial statements submitted to lenders, and any buy-sell or partnership agreements. Loan applications deserve particular attention because they state income to a lender under a different incentive than a tax return. The <a href=\"/case-types/divorce-and-marital-dissolution\">divorce and marital dissolution</a> case type page describes how the pieces fit together.</p>",
      },
    ],
    faqs: [
      {
        question: "Is the economist's income figure the same as the support formula's?",
        answer:
          "The economist determines income under the definition the framework uses and documents it. The formula or the court then applies that income. Where the framework's definition is unsettled, the report presents the figure under each reading.",
      },
      {
        question: "Can income be imputed to a spouse who is voluntarily underemployed?",
        answer:
          "Whether to impute is a legal question. The economist supplies the analysis: what the spouse could earn given education, history, and the labor market, and over what timeline. The court decides whether to use it.",
      },
      {
        question: "What if the other spouse controls all the records?",
        answer:
          "The analysis begins with what is available, identifies the specific records needed, and supports counsel's discovery requests with a list. Bank records and loan applications obtained by subpoena often fill the gaps.",
      },
    ],
    sources: refsToSources(["AICPA_SSVS1", "NACVA_STANDARDS", "BLS_OES", "CENSUS_ACS", "ACFE"]),
    related: [
      { title: "Divorce and Marital Financial Analysis", href: "/services/divorce-and-marital-financial-analysis" },
      { title: "Business Valuation in Litigation", href: "/guides/business-valuation-in-litigation" },
      { title: "Fraud Investigation and Asset Tracing", href: "/services/fraud-and-asset-tracing" },
    ],
  },
  {
    slug: "how-to-rebut-an-economic-damages-report",
    title: "How to Rebut an Economic Damages Report",
    metaDescription: "A rebuttal tests an opposing damages report input by input against the record, then presents an alternative calculation with its own stated foundation.",
    tldr:
      "A rebuttal tests an opposing economic report input by input against the record: the records considered and the assumptions adopted, the earnings base and growth rate, the worklife and life expectancy horizons, the fringe benefits and offsets, the consumption deduction in a death claim, the discount rate and its consistency with growth, and, in a commercial report, the but-for revenue, avoided costs, and causation. The findings organize the rebuttal report, an alternative calculation, and the deposition of the opposing economist.",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-12-24",
    sections: [
      {
        id: "what-a-rebuttal-is",
        heading: "What a rebuttal is and is not",
        bodyHtml:
          "<p>An <a href=\"/services/expert-rebuttal-and-report-review\">economic rebuttal</a> is an independent review of an opposing report by a qualified economist, applying the same methods the opposing economist was bound by. It is not a list of objections. A rebuttal that rejects a report without showing what the record does support is as vulnerable as a report that overstates the loss, and the trier of fact is left with one number and a complaint. The output is usually a written report that addresses the opposing analysis schedule by schedule and, where the record supports it, an alternative calculation that gives the trier of fact a second number with its own foundation. The <a href=\"/compare/plaintiff-economist-vs-defense-economist\">plaintiff versus defense economist</a> comparison explains why the method must hold constant.</p>",
      },
      {
        id: "records-and-assumptions",
        heading: "Records considered and assumptions adopted",
        bodyHtml:
          "<p>The review begins with what the opposing economist had and assumed. The list of records considered is compared with what has been produced: missing tax years, pay records after the event, updated medical or vocational opinions, and a revised life care plan are common omissions. The assumptions adopted from other experts are traced to their sources: a post-event capacity figure with no vocational or medical opinion behind it, or a horizon that departs from the medical evidence, is a foundation problem before it is a calculation problem.</p>",
      },
      {
        id: "earnings-base-and-growth",
        heading: "Earnings base and growth",
        bodyHtml:
          "<p>The earnings base is checked against the tax returns and pay records: which years were used, whether an unusual year was included or excluded without explanation, whether overtime and bonuses were carried forward at a level the history supports, and whether a self-employed claimant's return on capital was separated from labor income. The growth rate is checked for its series and period and for consistency with the discount rate. The <a href=\"/methods/wage-growth-and-earnings-projection\">earnings projection</a> page explains how to test the growth assumption. Ask which records support any projected promotion or change in occupation.</p>",
        workedExample: {
          heading: "Which assumption explains the difference between two reports?",
          assumptions:
            "Both reports use $62,000 in annual base wages and $45 per overtime hour. The first assumes 200 overtime hours and $46,000 in replacement wages. A competing schedule uses 120 hours and $50,000 in replacement wages. Compare one past year of gross wages only.",
          caption: "Effect of changing overtime hours and then replacement wages while holding base pay constant",
          columns: ["Step", "Gross wage calculation", "Annual gap"],
          rows: [
            { label: "Reproduce the first report", cells: ["$62,000 + 200 × $45 − $46,000", "$25,000"] },
            { label: "Change overtime hours only", cells: ["$62,000 + 120 × $45 − $46,000", "$21,400"] },
            { label: "Then change replacement wages", cells: ["$62,000 + 120 × $45 − $50,000", "$17,400"] },
          ],
          check:
            "The 80 disputed hours explain $3,600 of the $7,600 difference. The remaining $4,000 comes from replacement wages. Ask which time sheets support recurring overtime and whether the payroll records cover the same dates in both reports. The arithmetic alone cannot resolve those questions.",
        },
      },
      {
        id: "horizons",
        heading: "Worklife and life expectancy",
        bodyHtml:
          "<p>The horizon multiplies everything. The reviewer identifies the <a href=\"/methods/worklife-expectancy\">worklife table</a> and edition, whether the labor force status used matches the record, whether a fixed retirement age was substituted for the table without a basis, and whether household services and care costs run over life expectancy from the current life tables. A projection to a retirement age the record does not support, or a life expectancy the medical evidence contradicts, is presented with its effect on the total.</p>",
      },
      {
        id: "benefits-and-offsets",
        heading: "Benefits, offsets, and consumption",
        bodyHtml:
          "<p>Fringe benefits are checked for double counting and for whether a published average was applied where plan documents were available. Post-event earnings are checked against pay records and the capacity evidence, and the reviewer asks whether mitigation was addressed at all. In a death claim the personal consumption deduction is checked for its presence, its percentage, and its source, and collateral payments are checked for whether they were netted or presented separately as the venue's rule requires. The <a href=\"/methods/mitigation-and-offsets\">mitigation and offsets</a> page describes each deduction and the <a href=\"/guides/collateral-source-rule-explained\">collateral source guide</a> the legal overlay.</p>",
      },
      {
        id: "discounting",
        heading: "Discounting",
        bodyHtml:
          "<p>The discount rate is checked for its instruments, its period, and its consistency with the growth rate. A growth rate drawn from a high-inflation decade paired with a discount rate from a low-yield year, or a net rate with no visible components, is a consistency problem that changes the total materially over a long horizon. The reviewer recalculates present value under a consistent pair of rates and reports the difference, as the <a href=\"/methods/present-value-and-discounting\">present value method</a> and the <a href=\"/compare/net-vs-gross-discount-rate\">net versus gross</a> comparison describe.</p>",
      },
      {
        id: "commercial-reports",
        heading: "Commercial reports",
        bodyHtml:
          "<p>A lost profits or valuation report is tested on its own terms: whether the but-for revenue rests on the company's history, a valid yardstick, or pre-dispute projections; whether avoided costs were deducted and fixed and variable costs classified from the company's accounting; whether causation was analyzed against the other events of the period or assumed; whether the loss period has a stated end; whether the standard of value matches the framework; and whether discounts were tied to the interest actually valued. The <a href=\"/methods/lost-profits-but-for-analysis\">lost profits</a> and <a href=\"/methods/business-valuation-approaches\">valuation</a> method pages set out the standards.</p>",
      },
      {
        id: "deposition-themes",
        heading: "Deposition themes",
        bodyHtml:
          "<p>The findings organize the deposition of the opposing economist. Productive lines follow the review: which document supports each contested input and when it was produced; whether the economist asked the other experts the question or inferred the answer; which table and edition set the horizon and why any departure was made; where each rate came from, from what period, and whether the growth and discount rates were drawn together; whether the sensitivity of the result was tested and, if so, why it was not reported; and whether the economist has applied a different assumption on the same question in another matter. The goal is a transcript in which each contested input either has a foundation or does not. Counsel confirms the <a href=\"/guides/federal-vs-state-court-daubert\">governing admissibility framework</a> before deciding whether the findings support a motion or are better used at trial.</p>",
      },
    ],
    faqs: [
      {
        question: "Should the rebuttal include an alternative calculation?",
        answer:
          "Usually. An alternative calculation grounded in the same record gives the trier of fact a supported number rather than only a critique, and it demonstrates that the reviewer applied the method rather than simply rejecting the result. Where the record does not support any loss, the rebuttal says so and explains why.",
      },
      {
        question: "How quickly can a rebuttal be prepared?",
        answer:
          "Faster than an affirmative report, because the framework and most inputs are already on the table. The timeline depends on the length of the opposing report, the state of the record, and whether an alternative calculation is required.",
      },
      {
        question: "Can the rebuttal address the medical or vocational assumptions?",
        answer:
          "The economist identifies where the opposing report's assumptions depart from the medical and vocational evidence and shows the effect of using the evidence instead. Whether the underlying opinions are correct is for the medical and vocational witnesses.",
      },
      {
        question: "What if the opposing report has no schedules?",
        answer:
          "The absence of visible inputs is itself a finding. The reviewer reconstructs the calculation as far as the report allows, identifies what could not be verified, and recalculates from documented sources.",
      },
    ],
    sources: refsToSources(["FRE_702", "DAUBERT", "FRCP_26", "SKOOG_CIECKA_KRUEGER_2011", "TREASURY_YIELD"]),
    related: [
      { title: "Expert Rebuttal and Report Review", href: "/services/expert-rebuttal-and-report-review" },
      { title: "Plaintiff Economist vs. Defense Economist", href: "/compare/plaintiff-economist-vs-defense-economist" },
      { title: "Components of an Economic Damages Report", href: "/insights/components-of-an-economic-damages-report" },
    ],
  },
  {
    slug: "how-worklife-expectancy-is-chosen",
    title: "How Worklife Expectancy Is Chosen in a Lost Earnings Claim",
    metaTitle: "How Worklife Expectancy Is Chosen",
    metaDescription: "The economist reads the worklife horizon from published tables by age, sex, education, and labor force status, then explains any departure the record supports.",
    tldr:
      "Worklife expectancy is the number of years a person is expected to remain in the labor force from a given age, and it sets the horizon of a lost earnings projection. The economist reads it from published worklife tables for the person's age, sex, education, and labor force status, decides whether to apply it as a single figure or year by year, adjusts it only where the record supports an adjustment, and states the choice so that the other side can test it. This guide explains each of those decisions and where opposing reports go wrong.",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-09-07",
    dateModified: "2026-12-25",
    sections: [
      {
        id: "what-it-measures",
        heading: "What worklife expectancy measures",
        bodyHtml:
          "<p>Worklife expectancy is the expected number of additional years a person will spend in the labor force, employed or looking for work, over the rest of a lifetime. It is not an age. A person of forty with a worklife expectancy of twenty-two years is not expected to work to sixty-two and then stop; the figure is an average over many possible paths, some of which end early through illness, caregiving, or discouragement, and some of which run well past a conventional retirement age. The <a href=\"/methods/worklife-expectancy\">worklife expectancy method</a> page describes the tables in more detail.</p><p>The figure matters because it bounds the loss. In a <a href=\"/services/lost-earnings-and-earning-capacity\">lost earnings and earning capacity</a> claim, every year of projected earnings, and the fringe benefits that ride on them, runs only as far as the horizon. A horizon two years too long or two years too short moves the present value by a proportionate share of the future loss, which on a long projection is a large number, so the choice is examined closely on both sides.</p>",
      },
      {
        id: "the-tables",
        heading: "Where the figure comes from",
        bodyHtml:
          "<p>Forensic economists read worklife expectancy from published tables built from the labor force transition data the Current Population Survey collects. The tables observe how often people of each age move between working, looking for work, and being out of the labor force, and from those transition rates compute the expected years of activity remaining at each age. The most widely used tables are stratified by sex, by highest level of education completed, and by whether the person was active or inactive in the labor force at the starting age.</p><p>The report identifies the table, its edition, and the row it read, because the tables are revised as new survey years are added and because the row depends on facts the record has to establish: the person's age on the valuation date, the education completed at that date, and the labor force status immediately before the event. A report that gives a worklife figure without naming the table and the row cannot be checked, and an opposing economist will say so.</p>",
      },
      {
        id: "reading-the-row",
        heading: "Reading the right row",
        bodyHtml:
          "<p>Three facts fix the row. Age is the person's age at the valuation date, not at the event, because the projection starts at the valuation date and the past loss is tabulated separately. Education is the highest level completed, and the categories in the tables are broad, so a degree in progress at the time of the event is an argument about the record rather than a different row. Labor force status is the one most often disputed: a person who was working is read from the active table, a person who was between jobs is read from the active table if the record shows continued job search and from the inactive table if it does not, and the report says which and why.</p><p>Sex is a table variable because the underlying transition rates differ, and the report uses the row the tables provide. Where counsel prefers a projection that does not distinguish by sex, the economist can present the pooled figure alongside the sex-specific one and explain the difference, so the trier of fact sees what the choice does to the number.</p>",
      },
      {
        id: "fixed-horizon-or-year-by-year",
        heading: "A fixed horizon or a year-by-year probability",
        bodyHtml:
          "<p>The expected years can be applied in two ways. The simpler way treats the figure as a fixed horizon: earnings run at full value from the valuation date for that many years and then stop. The more complete way applies the probability of being active in each future year to that year's earnings, so the projection tapers rather than ending abruptly, and earnings in the later years are weighted by the smaller chance the person would still have been working. Both methods are published and both are used; they produce similar totals on a long horizon and can differ on a short one, and the report should say which it applied.</p><p>Whichever way the horizon is applied, it is applied to both streams. The but-for earnings and the post-event earnings run over the same horizon, and the fringe benefits that accrue with each stream stop when the stream stops, so the two sides of the comparison are measured over the same years. The <a href=\"/guides/how-lost-earnings-are-calculated\">lost earnings guide</a> shows where the horizon enters the schedules.</p>",
      },
      {
        id: "when-the-record-moves-the-horizon",
        heading: "When the record supports a different horizon",
        bodyHtml:
          "<p>The tables describe a population average, and the record can support a departure. A documented retirement plan, a mandatory retirement age in the occupation, a pension that vests at a stated age, or a medical opinion that the person will leave the labor force earlier than the population would are the usual examples. The economist can adopt the record's horizon, present the loss under both horizons, or apply the table and note the departure; what the economist does not do is move the horizon without a document behind the move.</p><p>A physically demanding occupation is the argument most often made against the table, and it cuts both ways: the tables already reflect the early exits of people in demanding jobs, and a specific finding about this person's body belongs to the medical witness, not the economist. A person's stated intention to work to seventy is evidence, and the report can present the loss under that assumption, but the report says it is the person's intention and shows the table figure beside it.</p>",
      },
      {
        id: "where-reports-go-wrong",
        heading: "Where opposing reports go wrong",
        bodyHtml:
          "<p>The recurring errors are a retirement age with no basis in the record in place of a table figure, a table applied to the wrong row because the labor force status was assumed rather than established, a horizon that runs earnings to life expectancy as if the person would never have stopped working, an edition of the tables that has been superseded, and a horizon applied to one stream but not the other. Each is visible on the face of the report, and each is a line of cross-examination. The <a href=\"/guides/how-to-rebut-an-economic-damages-report\">rebuttal guide</a> lists the questions to ask.</p><p>A horizon question is also a venue question. In a <a href=\"/case-types/wrongful-death/new-jersey\">New Jersey wrongful death claim</a>, for example, the decedent's earnings run over worklife while support and household services run over life expectancy, and a report that runs everything to one horizon has mixed the two. The report presents the horizons separately and states the source of each.</p>",
      },
      {
        id: "how-it-is-presented",
        heading: "How the choice is presented",
        bodyHtml:
          "<p>A sound report states the table, the edition, the row, the resulting expected years, the way the figure was applied, and any departure the record supported, and it shows the present value under the alternative horizon where the horizon is contested. That presentation lets the trier of fact see what the choice does to the number and lets counsel on either side test the choice against the record rather than against the economist's assertion. The <a href=\"/methods/wage-growth-and-earnings-projection\">earnings projection</a> page describes the growth rate that runs over the horizon, and the <a href=\"/methods/present-value-and-discounting\">present value</a> page describes how the horizon and the discount rate interact.</p>",
      },
    ],
    faqs: [
      {
        question: "Why does the worklife horizon end before life expectancy?",
        answer:
          "Because people leave the labor force before they die. Worklife expectancy counts only the years a person is expected to be working or looking for work; life expectancy counts every remaining year. Earnings run over the first horizon, while support to survivors and household services run over the second.",
      },
      {
        question: "Can the economist use the plaintiff's stated plan to work to seventy?",
        answer:
          "The report can present the loss under that assumption, labeled as the person's stated intention, with the table figure shown beside it. The economist does not substitute the intention for the table without a document such as a pension election or an employer agreement that supports it.",
      },
      {
        question: "Does the worklife horizon apply to fringe benefits and household services?",
        answer:
          "Fringe benefits stop when the earnings stop, so they run over the worklife horizon. Household services do not depend on employment and run over life expectancy from the current life tables, and the report keeps the two horizons separate.",
      },
    ],
    sources: refsToSources(["SKOOG_CIECKA_KRUEGER_2011", "BLS_CPS", "NCHS_LIFE_TABLES"]),
    related: [
      { title: "Worklife Expectancy", href: "/methods/worklife-expectancy" },
      { title: "Lost Earnings and Earning Capacity Analysis", href: "/services/lost-earnings-and-earning-capacity" },
      { title: "How Lost Earnings Are Calculated", href: "/guides/how-lost-earnings-are-calculated" },
    ],
  },
  {
    slug: "fringe-benefits-in-a-lost-earnings-claim",
    title: "Fringe Benefits in a Lost Earnings Claim",
    metaDescription: "Fringe benefits add employer-paid health, retirement, and leave costs to a lost earnings claim, valued from plan documents or from published employer cost data.",
    tldr:
      "Compensation is wages plus the benefits the employer pays for, and a lost earnings claim that stops at wages understates the loss. Fringe benefits are the employer's cost of health coverage, retirement contributions, legally required payroll contributions, and paid leave, valued from the person's own plan documents where they exist and from published employer cost data where they do not, added to both the but-for and the post-event streams, and carried over the worklife horizon. This guide explains what counts, where the value comes from, and the double-counting errors that show up in opposing reports.",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-09-07",
    dateModified: "2026-12-25",
    sections: [
      {
        id: "what-counts",
        heading: "What counts as a fringe benefit",
        bodyHtml:
          "<p>A fringe benefit, for damages purposes, is compensation the employer pays for that does not arrive as wages. The categories are the employer's share of health, dental, and vision premiums; employer contributions to a retirement plan, whether a defined contribution match or the funding of a defined benefit pension; the employer's legally required contributions for Social Security, Medicare, unemployment insurance, and workers' compensation coverage; paid leave, where it is not already inside the wage figure; and, less often, employer-paid life and disability insurance. Bonuses, overtime, and commissions are wages and belong in the earnings base, not here. The <a href=\"/methods/fringe-benefits-valuation\">fringe benefits method</a> page sets out the valuation step by step.</p><p>For health coverage, the employer's share of the premium measures the employer's cost. Medical bills paid by the plan answer a different question. For retirement, identify whether the analysis measures missed deposits or a reduction in future payments. Projecting account returns and discounting future payments are separate steps. Counting both a missed deposit and the balance it would have funded duplicates the loss.</p>",
      },
      {
        id: "where-the-value-comes-from",
        heading: "Where the value comes from",
        bodyHtml:
          "<p>The person's own records come first. A benefits statement, a summary plan description, a pay stub that shows the employer's premium share, a retirement plan statement that shows the match, and a union contract that fixes the benefit package establish what this employer paid for this person, and the report values each benefit from them. Request missing plan documents before relying on a published average.</p><p>Published employer cost data fills the gaps. The Bureau of Labor Statistics measures what employers pay per hour for each benefit category by industry, occupation group, region, and establishment size, so a person whose employer offered benefits but whose plan documents were not produced can be valued from the category that matches the job. The report says which series, which category, and which release it used, and it uses the same source on both streams so the comparison is consistent.</p>",
        workedExample: {
          heading: "What does one missed year of retirement benefits cost?",
          assumptions:
            "Compare two alternative plans for a worker with $60,000 in annual pensionable pay. In each, assume one missed year of service, full vesting and no replacement benefit. Hold the pension salary base constant. The worker meets the conditions for the full employer match.",
          caption: "One missed year changes an annual pension payment in one plan and an account deposit in the other",
          columns: ["Plan", "Assumed plan terms", "Effect of the missed year"],
          rows: [
            { label: "Defined benefit pension", cells: ["1.5% × $60,000 × 1 year of service", "$900 less per year in retirement"] },
            { label: "Defined contribution account", cells: ["4% employer match × $60,000", "$2,400 less deposited that year"] },
          ],
          check:
            "The amounts describe different plans and different payment dates. Never add them. For the pension, obtain benefit estimates with and without the service credit and check the start age and payment option. For the account, verify eligible pay, employee deferrals and actual deposits. Comparing the alternatives requires a common valuation date.",
        },
      },
      {
        id: "legally-required-and-discretionary",
        heading: "Legally required and discretionary benefits",
        bodyHtml:
          "<p>The employer's legally required contributions are included because they are part of what the employment was worth, but they are handled carefully. The Social Security contribution funds a retirement benefit the person may still receive in part, so the report either includes the contribution and stops the earnings stream at worklife, or projects the retirement benefit the lost earnings would have produced, and never both. The unemployment insurance and workers' compensation contributions are small and are included at the published rate. Discretionary benefits, health coverage and retirement contributions above all, are the larger part of the figure and depend on the employer, which is why the records matter more than the averages.</p>",
      },
      {
        id: "benefits-after-the-event",
        heading: "Benefits in the post-event stream",
        bodyHtml:
          "<p>The post-event stream carries benefits on the same basis. A person who has returned to work with a new employer receives that employer's benefits, valued from the new plan documents or the matching published category, and the loss is the difference year by year. A person who kept coverage under the old employer's plan for a period after the event has no health benefit loss for that period. A person who has not returned to work has no post-event benefits, and the whole benefit stream is lost over the horizon the medical and capacity evidence supports. The <a href=\"/methods/mitigation-and-offsets\">mitigation and offsets</a> page describes how the two streams are netted.</p><p>In an <a href=\"/services/employment-and-wage-loss-damages\">employment matter</a>, the benefit loss often exceeds the wage loss in the early years, because a terminated employee who finds work quickly may find it without comparable health coverage or a retirement match, and the report shows the benefit line separately so the trier of fact can see it.</p>",
      },
      {
        id: "the-double-counting-errors",
        heading: "The double-counting errors",
        bodyHtml:
          "<p>Three errors recur. The first is a percentage add-on applied to a wage figure that already included the benefit, usually paid leave that was inside the annual salary or a bonus that was inside the earnings base. The second is a published average applied where plan documents were available, or applied to a job category that does not match the work. The third is a benefit valued twice through different doors: the employer's Social Security contribution and a projected Social Security retirement benefit, or a pension contribution and the pension it would have funded. The report avoids each by listing the benefits, naming the source for each, and stating where each stream starts and stops.</p><p>The mirror-image error is omission. A report that projects wages alone, or that treats health coverage as a collateral source rather than as compensation, understates the loss by the employer's cost of the benefits, and a defense report that omits benefits from the post-event stream overstates it. The <a href=\"/guides/collateral-source-rule-explained\">collateral source guide</a> explains why an employer-paid benefit is compensation and not a collateral payment.</p>",
      },
      {
        id: "records-to-gather",
        heading: "Records to gather",
        bodyHtml:
          "<p>Counsel can shorten the analysis by producing the benefit records early: the summary plan description and the most recent benefits statement; year-end pay stubs, which show the employer's premium share and the retirement match; retirement plan statements; the union contract or employee handbook that fixes the benefit package; and, for the post-event stream, the same documents from the new employer. Where the employer will not produce them, a subpoena for the plan documents is worth the effort, because the difference between a documented benefit figure and an estimated one is the difference between a figure that is examined on the merits and one that is attacked at the threshold. The <a href=\"/guides/how-lost-earnings-are-calculated\">lost earnings guide</a> places the benefit schedule among the others, and the <a href=\"/case-types/personal-injury/texas\">Texas personal injury page</a> shows how the schedule reads in one venue.</p>",
      },
    ],
    faqs: [
      {
        question: "Is health insurance valued at the premium or at the employer's share?",
        answer:
          "At the employer's share. The employee's share was already deducted from the wages in the earnings base, so counting it again would double the benefit. Where the pay stubs do not separate the two, the summary plan description or the employer's benefits statement usually does.",
      },
      {
        question: "What happens to the benefit claim when the plaintiff keeps working for the same employer?",
        answer:
          "The benefit loss is limited to whatever changed: fewer hours that reduced the retirement match, a move to a part-time class that lost health coverage, or a lower wage that lowered a percentage-based contribution. The report values the benefits on both sides from the same plan and shows the difference year by year.",
      },
      {
        question: "Are stock options and bonuses fringe benefits?",
        answer:
          "No. Bonuses and commissions are wages and belong in the earnings base, where the record decides whether they are carried forward. Stock options and other equity compensation are valued separately, from the grant documents and the vesting schedule, and are not run through the benefit percentage.",
      },
    ],
    sources: refsToSources(["BLS_ECEC", "BLS_ECI", "BLS_CPS"]),
    related: [
      { title: "Fringe Benefits Valuation", href: "/methods/fringe-benefits-valuation" },
      { title: "Lost Earnings and Earning Capacity Analysis", href: "/services/lost-earnings-and-earning-capacity" },
      { title: "Employment and Wage Loss Damages", href: "/services/employment-and-wage-loss-damages" },
    ],
  },
  {
    slug: "personal-consumption-in-wrongful-death",
    title: "Personal Consumption in a Wrongful Death Claim",
    metaTitle: "Personal Consumption in Wrongful Death",
    metaDescription: "In a wrongful death claim the economist deducts the share of income the decedent would have spent personally, read from expenditure tables by household size.",
    tldr:
      "A wrongful death claim compensates the survivors for the support they lost, not for everything the decedent would have earned, and part of every earner's income goes to the earner's own needs. The personal consumption deduction is the share of income the decedent would have spent on food, clothing, transportation, and the other costs of one person, removed from the projected earnings so that what remains is the support the household actually lost. This guide explains where the percentage comes from, what it is applied to, how it changes over the projection, and where opposing reports go wrong with it.",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-09-14",
    dateModified: "2026-12-24",
    sections: [
      {
        id: "why-the-deduction-exists",
        heading: "Why the deduction exists",
        bodyHtml:
          "<p>A living earner spends part of every paycheck on himself or herself: the food eaten alone, the clothing worn, the share of the car and the phone and the insurance that served one person, the meals out and the hobbies. When that person dies, the survivors lose the income the decedent would have brought home, but they also stop bearing the cost of the decedent's own consumption, and a claim that ignored the second fact would compensate the household for money it never would have kept. The <a href=\"/services/wrongful-death-economic-loss\">wrongful death economic loss</a> analysis therefore measures support: the projected earnings less the share the decedent would have consumed personally.</p><p>The deduction is a feature of the survivors' claim, not of every death case. Where the governing framework measures the decedent's own lost earnings, as a survival action does for the period between injury and death, or measures the loss to the estate rather than to dependents, the deduction may not apply or may apply differently, and the <a href=\"/guides/wrongful-death-damages-explained\">wrongful death guide</a> describes how the two frameworks divide the components. Counsel confirms which measure governs; the economist builds the figure to that measure.</p>",
      },
      {
        id: "where-the-percentage-comes-from",
        heading: "Where the percentage comes from",
        bodyHtml:
          "<p>The percentage is not a guess and not a flat rule of thumb. Forensic economists read it from published personal consumption tables built on the household expenditure data the Bureau of Labor Statistics collects, which record how households of different sizes and income levels divide their spending among members. The tables report, for a household of a given size and income, the share of income a member would have consumed personally, and they distinguish the decedent's role, since an adult earner and a dependent child consume differently. The <a href=\"/methods/personal-consumption-tables\">personal consumption method</a> page describes the tables and the steps in detail.</p><p>Two patterns in the data explain most of what the tables say. The share falls as the household grows, because the same income supports more people and each member's personal slice is smaller. The share also falls as income rises, because a larger part of a high income is saved, spent on the home, or spent on the family as a whole rather than on one member's needs. A single earner with no dependents sits at the high end of the range; an earner in a large household with a modest income sits at the low end. The report names the table, the edition, and the row it read so the percentage can be checked.</p>",
      },
      {
        id: "what-it-is-applied-to",
        heading: "What the percentage is applied to",
        bodyHtml:
          "<p>The tables express consumption as a share of a defined income, and the report has to apply the percentage to the same definition. Some tables state consumption as a share of the decedent's own earnings; others state it as a share of the household's combined income, which matters when a surviving spouse also earned. Applying a household-basis percentage to the decedent's earnings alone, or the reverse, is the single most common error in the deduction, and it can move the figure by a wide margin in either direction. The report says which basis the table uses and shows the conversion where one is needed.</p><p>The deduction runs against earnings and the benefits that arrive as cash or as cash-equivalent, and it stops there. Household services are valued at the cost of replacing the work the decedent did for others, so the decedent's own share is already excluded by the way the hours are counted, and reducing that component again would deduct the same thing twice. Employer contributions to a retirement plan are a closer question: where the plan would have funded a pension the surviving spouse would have shared, the report treats the contribution as support, and where it would have funded the decedent's own retirement consumption, the deduction reaches it. The report states the treatment rather than leaving it implicit.</p>",
      },
      {
        id: "how-it-changes-over-time",
        heading: "How the percentage changes over the projection",
        bodyHtml:
          "<p>The household on the date of death is not the household of twenty years later. Children reach majority and leave, which makes the household smaller and the decedent's personal share larger; a spouse retires, which changes the income basis; and the decedent's own earnings grow, which moves the household along the income dimension of the table. A careful report applies the percentage year by year, changing it at the points where the household's composition would have changed, rather than fixing one figure on the date of death and carrying it across the whole horizon.</p><p>The horizon itself has two parts. Earnings, and the consumption deducted from them, run over the decedent's worklife expectancy, the years the decedent would have been working. Support to a surviving spouse from retirement income runs over the joint life expectancy of the two, and the consumption deduction applied to it reflects a two-person retired household. The <a href=\"/guides/how-worklife-expectancy-is-chosen\">worklife guide</a> explains the first horizon, and the current life tables supply the second.</p>",
      },
      {
        id: "what-the-record-supplies",
        heading: "What the record supplies",
        bodyHtml:
          "<p>The tables need three facts from the record: the household's size on the date of death, the ages of the dependents so the changes in size can be dated, and the household's income from all earners, which the tax returns establish. The family's own account of who lived in the household and who depended on the decedent fills in what the returns do not show. Where the household's spending was unusual in a way the record documents, for example a decedent who paid the costs of a dependent parent living elsewhere, or one whose employer covered the costs a table would count as personal, the report presents the table figure and explains the departure rather than substituting an undocumented percentage.</p><p>The state's framework also enters here. In a <a href=\"/case-types/wrongful-death/new-jersey\">New Jersey wrongful death claim</a>, for instance, the survivors' pecuniary loss is read to include the value of lost household services, advice, and guidance alongside support, and the report keeps the consumption deduction on the support component and away from the others. Counsel confirms which components the venue recognizes; the economist builds each on its own footing so the trier of fact can award them separately.</p>",
      },
      {
        id: "where-reports-go-wrong",
        heading: "Where opposing reports go wrong",
        bodyHtml:
          "<p>The recurring errors are a flat percentage with no table behind it; a percentage read from the right table but the wrong household size, usually because dependents were counted on one date and never updated; a basis mismatch between the table and the income the percentage was applied to; a deduction taken against household services or against a survivor's own earnings; and a projection with no deduction at all, which overstates the survivors' loss by the decedent's own share and is a reliable ground for challenge. Each is visible on the face of the report, and the <a href=\"/guides/how-to-rebut-an-economic-damages-report\">rebuttal guide</a> lists the questions that expose them.</p><p>Because the percentage scales the entire earnings figure, a difference of a few points moves the total materially, so a sound report shows the present value under the percentage it adopted and under the alternative the other side is likely to argue. That presentation lets the trier of fact see what the choice does to the number, and it lets counsel on either side test the choice against the record rather than against the economist's assertion. The <a href=\"/methods/present-value-and-discounting\">present value</a> page describes the schedule on which the alternatives are shown.</p>",
      },
    ],
    faqs: [
      {
        question: "Does the personal consumption deduction apply to a decedent's retirement income?",
        answer:
          "Where the claim includes support from retirement income to a surviving spouse, the deduction applies to that stream as well, read for a two-person retired household rather than for the household on the date of death. The report changes the percentage at the retirement date and carries the support over the joint life expectancy.",
      },
      {
        question: "What records fix the consumption percentage?",
        answer:
          "The tax returns, for the household's income and the number of earners; the family's account of who lived in the household and depended on the decedent, with the ages of the children; and the published table the percentage is read from. Receipts and bank statements are rarely needed unless the household's spending departed from the pattern the table assumes in a way the report has to explain.",
      },
      {
        question: "Can the percentage change during the projection?",
        answer:
          "It should. The household gets smaller as children reach majority and the income basis changes at retirement, and each change moves the row the table is read from. A report that fixes one percentage on the date of death and carries it across the whole horizon has ignored the changes the record already dates.",
      },
    ],
    sources: refsToSources(["BLS_CEX", "NCHS_LIFE_TABLES", "BLS_CPS"]),
    related: [
      { title: "Wrongful Death Damages by State", href: "/jurisdictions/wrongful-death-damages" },
      { title: "Personal Consumption Deduction", href: "/methods/personal-consumption-tables" },
      { title: "Wrongful Death Economic Loss", href: "/services/wrongful-death-economic-loss" },
      { title: "Wrongful Death Damages Explained", href: "/guides/wrongful-death-damages-explained" },
    ],
  },
  {
    slug: "valuing-a-homemakers-services",
    title: "Valuing a Homemaker's Services in an Economic Damages Claim",
    metaTitle: "Valuing a Homemaker's Services",
    metaDescription: "A homemaker's lost services are valued at the cost of replacing the hours of household work, from time-use data and local wages, over the years it would run.",
    tldr:
      "A person whose work was the household rather than the labor market has an economic loss when an injury or a death ends that work, and the loss is measured the same way an employer's payroll is: by the hours of work removed and what it costs to replace them. The economist establishes the hours a homemaker spent on each category of household work from the family's account and published time-use data, prices each category at the local wage for the occupation that does that work, and carries the value over the years the work would have continued, adjusting as the household changes. This guide explains each step and the arguments that recur on both sides.",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-09-14",
    dateModified: "2026-09-14",
    sections: [
      {
        id: "the-loss-is-real",
        heading: "Why a homemaker's loss is an economic loss",
        bodyHtml:
          "<p>A household runs on work. Meals are cooked, children are cared for and driven, the house is cleaned and repaired, the yard is kept, the bills are paid, the shopping is done, and the family's affairs are managed. When one member does most of that work full time, the household receives a stream of services that has a market value, because every one of those tasks is also sold by someone for a wage. An injury that ends the homemaker's ability to do the work, or a death that removes the homemaker from the household, imposes a cost the household did not bear before: the work is done by others who could have been doing something else, is bought from outside, or goes undone. The <a href=\"/services/household-services-valuation\">household services valuation</a> measures that cost.</p><p>The loss does not depend on a paycheck. A homemaker with no earnings history has no lost earnings claim, but the services claim stands on its own and is often the largest component of the household's economic loss. The <a href=\"/guides/household-services-in-personal-injury\">household services guide</a> describes the component in an injury case generally; this guide concerns the person for whom the household was the whole of the work.</p>",
      },
      {
        id: "counting-the-hours",
        heading: "Counting the hours",
        bodyHtml:
          "<p>The first input is the hours the homemaker spent on household work before the event, by category: meal preparation and cleanup, housekeeping and laundry, care of children or of an adult who needs it, shopping and errands, home and vehicle maintenance, yard work, household management, and travel connected to any of them. The family's own account supplies the household's pattern, and published time-use data supply the hours a person of the homemaker's sex, age, employment status, and household composition typically spends on each category. The two are read together: the survey figures keep the account within the range the data support, and the account explains where this household differed from the average and why.</p><p>A full-time homemaker's hours are high, and the time-use data confirm it, because a person who is not employed spends many more hours on the household than one who is. The report uses the row for a person who was not employed, not the row for the population as a whole, and it says so, because reading the wrong row understates the loss from the start. The <a href=\"/methods/household-services-methodology\">household services method</a> page sets out the categories and the survey the hours come from.</p>",
      },
      {
        id: "pricing-the-hours",
        heading: "Pricing the hours",
        bodyHtml:
          "<p>Each category is priced at what it costs to hire someone to do that work in the household's area: a cook's wage for meal preparation, a housekeeper's for cleaning and laundry, a childcare worker's for the care of children, a home health aide's for the care of an adult, a maintenance worker's for repairs, and so on. The wages come from the published occupational wage series for the metropolitan area or the state, and the report names the occupation and the series it used for each category. This is the replacement cost approach, and it values the work at what the household would have to pay to receive it, not at what the homemaker might have earned in some other job.</p><p>The alternative approach, valuing the hours at the wage the homemaker gave up by staying home, is sometimes argued for a person with a professional history, and it can produce a larger or a smaller figure. The economist can present it where the record supports a specific foregone wage, but the replacement cost figure is the one that measures what the household lost, and the report keeps the two apart. A generalist wage, a single blended rate for all categories, is a simpler alternative the report can show for comparison; it understates the categories that command a skilled wage and overstates the routine ones.</p>",
      },
      {
        id: "after-the-event",
        heading: "What changes after the event",
        bodyHtml:
          "<p>In a death case the entire stream is lost, and the question is how long it would have run. In an injury case the homemaker may still do some of the work, and the loss is the difference between the pre-event hours and what the person can now do, category by category. The medical evidence describes the physical and cognitive limits; the economist applies them to the categories, since a back injury may end yard work and heavy cleaning while leaving meal planning and household management intact. A person who can do a task slowly, or with help, or only on good days has a partial loss in that category, and the report states the reduction it applied and where the figure came from.</p><p>The <a href=\"/methods/mitigation-and-offsets\">mitigation and offsets</a> page describes how the post-event hours are treated. What the household has actually paid for help since the event is evidence of the loss and of the going rate, but it is not the ceiling, because a household that has gone without help has lost the services all the same.</p>",
      },
      {
        id: "the-horizon-and-the-household",
        heading: "The horizon and the changing household",
        bodyHtml:
          "<p>Household work does not stop at a retirement age, so the horizon is life expectancy from the current life tables rather than a worklife horizon, reduced in the later years by the decline in hours that the time-use data show for older people. The hours also change with the household. Childcare hours fall as children grow and end when they leave; the hours of a person caring for an aging parent end with the parent; a couple's housekeeping hours in an empty house are fewer than a family's. The report dates each change from the ages in the record and applies the hours that fit each period rather than freezing the household on the date of the event.</p><p>The value is then carried year by year, grown at the rate the replacement wages are expected to grow, and reduced to present value at a rate tied to low-risk yields, so the same conventions govern this component as the earnings component. The <a href=\"/methods/present-value-and-discounting\">present value</a> page explains the discounting, and a <a href=\"/case-types/wrongful-death/texas\">Texas wrongful death page</a> shows how the component sits inside a survivors' claim in one venue.</p>",
      },
      {
        id: "recurring-arguments",
        heading: "The arguments that recur",
        bodyHtml:
          "<p>Defense reports commonly argue that the hours are overstated, that the household has adapted so the work is being done, that the family has not hired anyone, or that a general laborer's wage should price every category. Plaintiff reports commonly overstate the hours by counting time the homemaker spent on personal activities, price routine tasks at a skilled wage, or run childcare hours past the age at which children need care. The reply to each is the same: the hours come from the family's account checked against the survey data for a person in the homemaker's circumstances, the categories are priced at the occupation that does the work, and the horizon follows the household as the record dates it. A report built that way can show the figure under the other side's assumptions as well as its own, which is the most persuasive answer to any of the arguments. The <a href=\"/guides/how-to-rebut-an-economic-damages-report\">rebuttal guide</a> collects the questions.</p>",
      },
    ],
    faqs: [
      {
        question: "Is a homemaker's loss measured by what the person could have earned in a job?",
        answer:
          "Not as the primary measure. The household lost services, and the services are valued at what it costs to replace them, category by category, from local wage data for the occupations that do the work. A foregone professional wage can be presented alongside where the record supports it, but it measures a different thing and the report keeps the two apart.",
      },
      {
        question: "Do the childcare hours run for the whole horizon?",
        answer:
          "No. Childcare hours are dated to the ages of the children in the record and fall as each child grows, ending when the youngest reaches the age at which the time-use data show the care ending. The other categories continue over life expectancy and taper in the later years.",
      },
      {
        question: "Why does the report use the time-use row for a person who was not employed?",
        answer:
          "Because the hours a person spends on the household depend heavily on whether that person also holds a job, and the survey reports the two groups separately. A full-time homemaker's hours are read from the row for a person who was not employed; reading the population average would understate the loss before any other question was reached.",
      },
    ],
    sources: refsToSources(["BLS_ATUS", "BLS_OES", "NCHS_LIFE_TABLES"]),
    related: [
      { title: "Household Services Methodology", href: "/methods/household-services-methodology" },
      { title: "Household Services Valuation", href: "/services/household-services-valuation" },
      { title: "Household Services in Personal Injury", href: "/guides/household-services-in-personal-injury" },
    ],
  },
  {
    slug: "mitigation-in-employment-cases",
    title: "Mitigation in Employment Cases: How the Economist Measures It",
    metaTitle: "Mitigation in Employment Cases",
    metaDescription: "In an employment claim the economist nets what the employee earned or could have earned after the termination against the pay lost, and shows each version.",
    tldr:
      "Mitigation in an employment case is the principle that a terminated or demoted employee's damages are reduced by what the employee earned, or with reasonable effort could have earned, after the adverse action. Whether the employee's efforts were reasonable is a question for the trier of fact; what the interim earnings were, what comparable work paid, and how the answer changes the loss are questions for the economist. This guide explains which earnings are netted, how a lower-paying or self-employed replacement is handled, what the defense's failure-to-mitigate argument looks like in numbers, and how the report presents the loss under each version so counsel on either side can argue the facts.",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-09-21",
    dateModified: "2026-09-21",
    sections: [
      {
        id: "what-mitigation-means-here",
        heading: "What mitigation means in an employment claim",
        bodyHtml:
          "<p>An employee who loses a job is expected to look for another one, and the damages for the lost job are measured net of what the search produced or should have produced. The principle divides into two questions that different people answer. Whether the employee made reasonable efforts, whether a particular position was comparable enough that turning it down was unreasonable, and who bears the burden of proving either point are legal questions for counsel and the trier of fact, and the answers differ by venue and by the statute the claim is brought under. What the employee actually earned after the termination, what the positions the parties point to actually paid, and what the loss is under each answer are economic questions, and the <a href=\"/services/employment-and-wage-loss-damages\">employment and wage loss damages</a> analysis answers them without taking a side on the legal ones.</p><p>The economist's discipline is to keep the two apart on the page. The report never states that the employee mitigated or failed to; it states the interim earnings the records show, the earnings the alternative positions would have produced, and the back pay and front pay figures under each, so that whichever finding the trier of fact makes, the number that follows from it is already on the schedule. The <a href=\"/methods/mitigation-and-offsets\">mitigation and offsets</a> method page describes the general mechanics; this guide concerns the employment setting, where the offset is usually the largest single deduction in the claim.</p>",
      },
      {
        id: "which-earnings-are-netted",
        heading: "Which earnings are netted",
        bodyHtml:
          "<p>The offset is earnings from replacement employment: the wages, bonuses, and benefits of the jobs the employee held after the termination, taken from the pay records and tax returns for each year of the loss period and matched year by year against the pay of the position lost. Earnings the employee would have had anyway, such as a second job held before the termination and continued afterward, are not an offset, because they do not replace the lost pay; the report identifies them and leaves them out. Earnings from a job the employee took only because the lost position was gone are the offset the principle contemplates, and they are deducted in full.</p><p>Some receipts are not earnings and are handled separately. Unemployment compensation, severance, and benefits paid under a plan are treated differently from venue to venue and statute to statute, and whether each reduces the award is a legal question the economist does not decide. The report lists each receipt on its own line with its dates and amounts so counsel can apply the rule that governs, and the <a href=\"/guides/collateral-source-rule-explained\">collateral source guide</a> explains why the answer is not the economist's to give.</p>",
      },
      {
        id: "lower-paying-and-self-employed-work",
        heading: "Lower-paying and self-employed replacement work",
        bodyHtml:
          "<p>A replacement job that pays less than the position lost does not end the claim; it reduces it. The loss in each year is the pay of the lost position less the pay of the replacement, and the gap may narrow as the employee gains seniority in the new job or widen as the raises the old position would have carried outpace the new one. The report projects both streams on their own growth paths, from the old employer's pay scale and the new employer's, and the difference is the continuing loss. A job that pays more than the lost position ends the loss in the year the crossover occurs, and the report shows the year.</p><p>An employee who went into business rather than back to work presents a harder measurement. The business's net income is the offset, but only after the owner's labor has been separated from the return on the money and equipment put into it, and only after start-up losses in the early years have been treated consistently with the rest of the schedule. The <a href=\"/insights/what-tax-returns-add-to-a-lost-earnings-claim\">tax returns post</a> describes how the business schedule is read; the report states whether the early losses were counted against the interim earnings and why.</p>",
      },
      {
        id: "the-failure-to-mitigate-argument",
        heading: "The failure-to-mitigate argument in numbers",
        bodyHtml:
          "<p>A defense that the employee did not look hard enough, or turned down comparable work, is an argument about what the interim earnings should have been rather than what they were. In most frameworks the employer carries the burden of showing that comparable positions were available and that the employee did not reasonably pursue them, and the argument arrives with evidence: postings, offers, or the wages of the occupation in the local labor market. The economist's task is to turn that evidence into an alternative interim earnings stream, from the wages the positions actually paid, and to compute the back pay and front pay that result. The report then shows the loss under the actual interim earnings and under the constructive ones, and the trier of fact chooses between them.</p><p>The constructive stream has a start date as well as a wage. An argument that comparable work was available is an argument about when the employee could have started it, and the loss between the termination and that date is unaffected by the argument. The report dates the constructive stream from the evidence, applies the wages the record supports, and grows it on the same terms as the actual one, so the only difference between the two schedules is the point in dispute.</p>",
      },
      {
        id: "benefits-during-the-gap",
        heading: "Benefits during the gap",
        bodyHtml:
          "<p>The lost position carried benefits, and the replacement job may carry fewer or none. Health coverage is the usual gap: an employee who paid for continuation coverage or bought a policy has a documented cost, and one who went without has lost a benefit whose value the employer's cost data establish. Retirement contributions the old employer would have made, and the vesting or accrual the termination interrupted, are a loss even where the replacement job has a plan of its own, because the two are netted, not ignored. The <a href=\"/methods/fringe-benefits-valuation\">fringe benefits valuation</a> page sets out how each benefit is priced; in the employment setting the point is that the benefit side of the lost position and the benefit side of the replacement are netted with the same care as the wages.</p>",
      },
      {
        id: "on-the-schedule",
        heading: "How the schedule presents it",
        bodyHtml:
          "<p>The back pay schedule runs year by year from the termination to the date of trial, with the lost position's pay and benefits in one column, the interim earnings and benefits in the next, and the difference in the third, in the dollars of each year. The front pay schedule continues from the trial date over the period the record supports, with both streams projected and the difference discounted to present value, and the <a href=\"/compare/back-pay-vs-front-pay\">back pay versus front pay</a> comparison explains the divide. Where the failure-to-mitigate argument is live, a second pair of schedules substitutes the constructive interim earnings, and a summary page shows the four totals side by side. Counsel in a <a href=\"/case-types/wrongful-termination/new-york\">New York wrongful termination matter</a>, or in any venue, can then argue the legal question with the economic consequence of each answer already in evidence.</p><p>Opposing reports go wrong in predictable ways: an offset that includes earnings the employee would have had anyway, a replacement stream frozen at its starting wage while the lost position's stream grows, a constructive earnings figure with no start date, unemployment compensation deducted in a venue that does not allow it, and a benefit gap ignored because the replacement job had a plan. Each is visible on the schedule, and the <a href=\"/guides/how-to-rebut-an-economic-damages-report\">rebuttal guide</a> lists the questions that expose them.</p>",
      },
    ],
    faqs: [
      {
        question: "Are unemployment benefits deducted from an employment award?",
        answer:
          "That depends on the venue and the statute, and the economist does not decide it. The report lists the unemployment compensation received, with dates and amounts, on its own line, so counsel can apply the governing rule and the trier of fact can see the figure with and without the deduction.",
      },
      {
        question: "Does a lower-paying replacement job end the back pay claim?",
        answer:
          "No. It reduces the loss to the difference between the two positions in each year. The report projects the lost position's pay and the replacement's pay on their own growth paths, and the loss continues until the replacement catches up, which the schedule shows as the crossover year, or until the period the framework allows has run.",
      },
      {
        question: "What does the economist do with a claim that the employee stopped looking for work?",
        answer:
          "The economist builds a second interim earnings stream from the wages of the work the employer says was available, dated from when the evidence says it could have started, and computes the loss under that stream beside the loss under the actual earnings. Whether the employee's search was reasonable is left to the trier of fact.",
      },
    ],
    sources: refsToSources(["BLS_CPS", "BLS_OES", "BLS_ECEC"]),
    related: [
      { title: "Employment and Wage Loss Damages", href: "/services/employment-and-wage-loss-damages" },
      { title: "Mitigation and Offsets", href: "/methods/mitigation-and-offsets" },
      { title: "Back Pay vs. Front Pay", href: "/compare/back-pay-vs-front-pay" },
    ],
  },
  {
    slug: "front-pay-vs-reinstatement",
    title: "Front Pay vs. Reinstatement: What the Economist Calculates",
    metaTitle: "Front Pay vs. Reinstatement",
    metaDescription: "Reinstatement restores the position and ends most of the future loss; front pay replaces it with a discounted projection over the period the record supports.",
    tldr:
      "When an employee wins an employment claim, the future loss can be remedied by putting the employee back in the position, by ordering front pay in its place, or by neither. Reinstatement ends the future wage loss on the day it takes effect but can leave a residual loss in seniority, pension accrual, and the gap before the return. Front pay is the discounted difference between the position lost and the employee's expected earnings without it, over a period the court fixes from the evidence. The choice between them belongs to the court; the economist's job is to calculate what each is worth so the choice is made with the numbers in view. This guide explains the inputs to the front pay figure, the residual loss that survives reinstatement, and how the report presents both.",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-09-21",
    dateModified: "2026-09-21",
    sections: [
      {
        id: "two-remedies-for-one-loss",
        heading: "Two remedies for the same future loss",
        bodyHtml:
          "<p>Back pay compensates the loss up to the trial; the loss after the trial is remedied in one of two ways. Reinstatement returns the employee to the position, or to one equivalent to it, and from that day the employee earns the pay the claim was built on, so the future wage loss ends. Front pay is the substitute ordered where reinstatement is not workable: the position has been eliminated, the relationship between the parties has broken down, or the employee has moved on and a return would be impractical. It is the projected difference between what the position would have paid and what the employee will earn without it, over a stated period, reduced to present value. The <a href=\"/compare/back-pay-vs-front-pay\">back pay versus front pay</a> comparison sets the two halves of the claim side by side; this guide concerns the choice between the two future remedies and what each is worth.</p><p>In most frameworks that choice is the court's, made as a matter of equity rather than by the jury, and the <a href=\"/services/employment-and-wage-loss-damages\">employment and wage loss damages</a> analysis supplies the figures for both so the court can weigh them. The economist does not recommend one remedy over the other; the report shows the value of each on the record's facts.</p>",
      },
      {
        id: "the-front-pay-inputs",
        heading: "What goes into the front pay figure",
        bodyHtml:
          "<p>Front pay is built from four inputs. The first is the pay of the position lost, projected forward from the employer's own pay scale, with the raises, step increases, and bonuses the record shows the employee would have received. The second is the pay of the position the employee holds or can be expected to hold instead, projected on its own path from the new employer's records or, where the employee has not yet found work, from the wages of the occupation in the local labor market. The third is the benefits on each side, netted as the <a href=\"/methods/fringe-benefits-valuation\">fringe benefits</a> page describes. The fourth is the period over which the difference runs, and it is the input that decides the size of the figure.</p><p>The period is not the employee's remaining worklife by default. It is the time the record shows the employee will need to reach earnings comparable to the position lost: a matter of a few years for a younger employee in an occupation with an active market, longer for an older employee in a specialized field, and potentially the full <a href=\"/methods/worklife-expectancy\">worklife horizon</a> where the evidence shows the gap will never close. The report presents the figure under each period the parties advance, with the year-by-year schedule behind each, and states the horizon beyond which the projection has no support in the record.</p>",
      },
      {
        id: "what-reinstatement-leaves",
        heading: "The loss that survives reinstatement",
        bodyHtml:
          "<p>Reinstatement is often described as ending the future loss, and for wages it does. Three components can survive it. The first is the gap between the judgment and the day the employee actually returns, which is measured like back pay in the dollars of the period. The second is seniority: an employee returned to the position without the seniority the intervening years would have carried may face a lower place in a layoff order, a slower path to the next step, or a smaller share of overtime, and where the framework does not restore seniority the difference is a continuing loss the report projects. The third is retirement: contributions the employer did not make and years of service that did not accrue reduce the pension or the account balance at retirement, and even where the employee is returned to the plan, the missed years are a loss unless the order restores them.</p><p>The report values each residual separately, so that a reinstatement order that restores seniority and plan service leaves only the return gap, while one that does not leaves all three. Counsel drafting the terms of a proposed order can see what each term is worth, which is the practical reason to have the calculation in hand before the remedy is argued.</p>",
      },
      {
        id: "when-the-employee-has-moved-on",
        heading: "When the employee has moved on",
        bodyHtml:
          "<p>An employee who has found comparable work, relocated, or retrained is unlikely to be reinstated and may not want to be, and the front pay calculation then turns on the new position. Where the new job pays as much as the old one, front pay is small or nil and the report says so; where it pays less, the schedule projects the gap and its closing. Where the employee left the labor force after the termination, the report addresses the question the framework asks, which is whether the departure was caused by the termination or chosen independently, by showing the front pay figure under each answer. The <a href=\"/guides/mitigation-in-employment-cases\">mitigation guide</a> explains how the replacement earnings are established, and the same records drive the front pay projection.</p>",
      },
      {
        id: "presenting-both",
        heading: "Presenting both remedies",
        bodyHtml:
          "<p>The report carries a front pay schedule under each period the parties advance and a reinstatement schedule showing the residual components, with a summary that puts the totals on one page. The present value of the front pay figures is taken at the judgment date at a rate tied to low-risk yields, as the <a href=\"/methods/present-value-and-discounting\">present value</a> page describes, and the reinstatement residuals are discounted the same way where they run into the future. A court weighing the remedies in an <a href=\"/case-types/employment-discrimination/illinois\">Illinois employment discrimination matter</a>, or in any venue, then has the cost of each option in comparable terms.</p><p>The recurring errors on the front pay side are a period equal to the remaining worklife with no evidence that the gap would persist that long, a replacement stream that never grows, benefits ignored on the replacement side, and a figure that is not discounted. On the reinstatement side the error is the assumption that the loss ends entirely on the day of return, with the seniority and pension residuals left out. The <a href=\"/guides/how-to-rebut-an-economic-damages-report\">rebuttal guide</a> lists the questions that test each.</p>",
      },
    ],
    faqs: [
      {
        question: "Is there any economic loss left after an employee is reinstated?",
        answer:
          "Often some. The wage loss ends on the day of return, but the gap between the judgment and that day, any seniority the intervening years would have carried, and the retirement contributions and years of service that were missed can each remain unless the order restores them. The report values each on its own line so the terms of the order can address them.",
      },
      {
        question: "Does front pay run to retirement age?",
        answer:
          "Only where the evidence shows the gap between the lost position and the employee's alternative would never close. The period is the time the record supports for reaching comparable earnings, and the report presents the figure under each period the parties advance, with the worklife horizon as the outer limit rather than the default.",
      },
      {
        question: "How does a pension change the front pay and reinstatement figures?",
        answer:
          "On the front pay side the lost contributions or accruals are projected over the period and netted against any plan the replacement job provides. On the reinstatement side the missed years of service are a residual loss unless the order restores them, valued as the difference in the benefit at retirement, and the report shows the figure both ways.",
      },
    ],
    sources: refsToSources(["BLS_CPS", "BLS_ECEC", "TREASURY_YIELD"]),
    related: [
      { title: "Employment and Wage Loss Damages", href: "/services/employment-and-wage-loss-damages" },
      { title: "Back Pay vs. Front Pay", href: "/compare/back-pay-vs-front-pay" },
      { title: "Mitigation in Employment Cases", href: "/guides/mitigation-in-employment-cases" },
    ],
  },
  {
    slug: "lost-profits-for-a-new-business",
    title: "Lost Profits for a New Business: How the Claim Is Built",
    metaTitle: "Lost Profits for a New Business",
    metaDescription: "A new business has no track record, so its lost profits are proven from contracts, comparable firms, and early results; here is how the economist builds them.",
    tldr:
      "A new or unestablished business can claim lost profits, but it cannot prove them from its own past results, because it has few or none. The economist builds the but-for projection from other evidence: signed contracts and orders, the early-year performance of comparable businesses, industry data for the market the business was entering, the financing the venture attracted and the terms it was offered on, and whatever operating history the business accumulated before or after the event. This guide explains which of those sources carry weight, how the projection is shaped for a business that had not reached steady state, how the risk of failure and the discount rate are handled together, when the right measure is the value of the venture rather than a stream of profits, and where opposing reports on new-business claims go wrong.",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-09-28",
    dateModified: "2026-12-24",
    sections: [
      {
        id: "why-a-new-business-is-different",
        heading: "Why a new business is treated differently",
        bodyHtml:
          "<p>The ordinary lost profits analysis starts with the business's own history: the revenue and margins of the years before the wrongful act are the base from which the but-for projection is built, and the departure of actual results from that base is the loss. A business that opened months before the event, or that never opened at all, has no such base. Older frameworks treated the profits of an unestablished business as too speculative to recover at all; most now ask instead whether the profits can be shown with reasonable certainty from the evidence available, which turns the question from a bar into a matter of proof. The <a href=\"/jurisdictions/new-business-rule\">new business rule by state</a> table shows how each state's cited source treats the question. Whether the proof meets the standard is a question for the court; what proof exists, what it supports, and what number follows from it are the questions the <a href=\"/services/lost-profits-and-commercial-damages\">lost profits and commercial damages</a> analysis answers.</p><p>The economist's method does not change. The <a href=\"/methods/lost-profits-but-for-analysis\">but-for analysis</a> still projects what the business would have earned, compares it with what it did earn, nets the costs avoided and the profits recovered by mitigating, and discounts any future portion to present value. What changes is where the inputs come from. Every figure that an established business would supply from its own ledger has to be drawn from a source outside it, and the report has to say which source, why it is comparable, and what it does not capture.</p>",
      },
      {
        id: "evidence-that-carries-weight",
        heading: "The evidence that carries weight",
        bodyHtml:
          "<p>The sources are not equal, and the report ranks them. Contracts, purchase orders, and signed leases with stated prices, quantities, and terms are the strongest evidence of revenue the business would have earned, because a counterparty had already committed to them; a letter of intent or a sales pipeline is weaker, and the report says how far it was from a binding commitment. Whatever operating history the business did accumulate, whether the months before the event or the period afterward if it survived, is the next source, and a business that reached its projected volume after a delay has itself proven what the projection assumed. Comparable businesses supply the yardstick: firms in the same line, of similar size, serving a similar market, whose early years show the ramp a new entrant in that trade actually experiences. Industry data on margins, turnover, and survival fill in what the comparables leave out.</p><p>The business plan and the financing sit last, and for different reasons. The plan's projections are the owner's expectations before the event and are useful as a statement of what the business intended to do, its capacity, and its cost structure, but they are not proof of what it would have earned, and a report that adopts them as the projection has assumed its conclusion. The financing is different: the amount lenders and investors put in, the terms they demanded, and the diligence they performed show what informed outsiders believed the venture was worth at the time, and the report uses those terms as a check on the projection rather than as its source. The <a href=\"/insights/what-tax-returns-add-to-a-lost-earnings-claim\">tax returns post</a> describes how a business's own filings are read where they exist.</p>",
      },
      {
        id: "building-the-projection",
        heading: "Building the projection without a track record",
        bodyHtml:
          "<p>A new business does not open at steady state, and the projection should not either. Revenue follows a ramp: the first months run below capacity while customers are found, staff are trained, and the operation settles, and the slope of the ramp comes from the early years of the comparable businesses, not from the plan's target. A projection that starts at the mature volume the plan hoped for overstates the loss by the whole difference between the ramp and the plateau, and it is the first thing an opposing economist looks for. Capacity caps the top of the ramp: the revenue cannot exceed what the location, the equipment, the staff, and the hours could produce, and the report states the constraint and the figure it implies.</p><p>Costs are built the same way. Fixed costs come from the leases, the loans, the insurance, and the contracts the business had signed; variable costs come from the industry margins and from whatever invoices the business incurred; and an owner who would have worked in the business is charged a market salary before any profit is counted, because the return to the owner's labor is not a profit of the business. The result is a year-by-year schedule of but-for revenue, costs, and net profit for the loss period, with each line tied to its source, so that a <a href=\"/case-types/commercial-contract-dispute\">contract dispute</a> over a supplier's breach or a landlord's default can be argued on the inputs rather than on whether a projection was possible at all.</p>",
      },
      {
        id: "risk-and-the-discount-rate",
        heading: "Risk, survival, and the discount rate",
        bodyHtml:
          "<p>An established business has already survived its early years; a new one has not, and the projection must reckon with the possibility that it would have failed for reasons unconnected to the wrongful act. There are two accepted ways to do it. The first weights each year's projected profit by the probability that a business of that age in that industry is still operating, drawn from published data on business survival, so the projection carries the risk in its expected values. The second discounts the unweighted profits at a rate high enough to reflect the risk of the venture, drawn from the returns investors require of businesses at that stage. Either can be supported; using both counts the risk twice, and using neither ignores it, and the report states which it adopted and why.</p><p>Past losses are stated in the dollars of each year and, where the venue allows, carry interest to the judgment date; future losses are reduced to present value at the judgment date as the <a href=\"/methods/present-value-and-discounting\">present value</a> page describes, at a rate that reflects the risk of the profits themselves rather than the risk-free rate a wage stream would carry. The loss period runs from the date the business would have opened or reached the interrupted milestone to the date it recovered or, where it never did, to the point where the evidence for the projection runs out, and the report says where that point is rather than projecting to a horizon no comparable supports.</p>",
      },
      {
        id: "when-the-business-never-opened",
        heading: "When the business never opened or did not survive",
        bodyHtml:
          "<p>A business that was prevented from opening, or that was destroyed before it could establish itself, presents a choice of measure. Lost profits describe a period of earnings that ended when the business recovered; a business with no recovery has no end to the period except the one the evidence imposes, and the more natural measure is often the value the venture would have had, which captures every future profit in a single figure at a single date. The <a href=\"/guides/lost-profits-vs-lost-business-value\">lost profits versus lost business value</a> guide works through the choice, and the <a href=\"/compare/lost-profits-vs-diminished-business-value\">diminished value comparison</a> draws the line where a business survived but was impaired. For a venture with no results to capitalize, the value rests on the same evidence the profits would have: the contracts, the comparables, and the terms of the financing, which are direct evidence of what investors paid for a share of the venture before the event.</p><p>Counsel sometimes frames the claim instead as the money spent in reliance on the contract or the venture: the build-out, the deposits, the inventory, the salaries paid before opening. That measure needs no projection, only the records of the expenditures and a showing that they were wasted, and the report can present it beside the lost profits or lost value figure so that a court in a <a href=\"/case-types/commercial-contract-dispute/texas\">Texas contract dispute</a>, or in any venue, can see what each theory is worth on the same record. The economist does not choose the theory; the report shows the number each one produces and the evidence each one rests on.</p>",
      },
      {
        id: "where-reports-go-wrong",
        heading: "Where new-business reports go wrong",
        bodyHtml:
          "<p>The recurring errors are visible on the schedule. A projection that begins at mature volume with no ramp. Revenue taken from the strongest comparable and costs taken from the plan, so the margin exceeds anything the industry shows. No salary for the owner's labor. A survival adjustment and a venture-level discount rate applied together, or neither applied at all. Comparables selected for their results rather than their similarity in size, market, and timing. A plan projection presented as evidence of what would have happened, when it is evidence only of what was intended. A loss period that runs to a distant horizon on the strength of a projection whose comparables cover a few years. Each of these is a question of inputs, not of whether the claim is possible, and each can be tested against the documents.</p><p>On the defense side the error runs the other way: a report that dismisses the claim as speculative without engaging the contracts and the comparables the plaintiff produced has left the projection unanswered rather than rebutted. The <a href=\"/guides/how-to-rebut-an-economic-damages-report\">rebuttal guide</a> lists the questions that expose the plaintiff-side errors, and the <a href=\"/services/expert-rebuttal-and-report-review\">report review</a> service describes how an opposing new-business projection is tested input by input.</p>",
      },
    ],
    faqs: [
      {
        question: "What evidence proves lost profits when the business has no operating history?",
        answer:
          "Contracts and purchase orders with stated terms, the early-year results of comparable businesses in the same line and market, industry data on margins and survival, and the terms on which lenders and investors financed the venture. The business plan's own projections are the owner's expectations and are tested against those sources rather than treated as proof.",
      },
      {
        question: "Does the projection for a new business begin at full capacity?",
        answer:
          "No. New businesses build volume over a ramp while customers are found and the operation settles, and the projection follows the ramp the comparable businesses show in their early years, capped by what the location, staff, and equipment could produce. Starting the projection at the plan's mature target overstates the loss by the difference between the ramp and the plateau.",
      },
      {
        question: "How does the report account for the chance the venture would have failed anyway?",
        answer:
          "By one of two methods, never both. The projected profits are weighted by the published survival rate for businesses of that age and industry, or they are discounted at a rate that carries the risk investors require of a venture at that stage. The report names the method it adopted, and a report that applies both has counted the risk twice.",
      },
    ],
    sources: refsToSources(["AICPA_SSVS1", "NACVA_STANDARDS", "TREASURY_YIELD"]),
    related: [
      { title: "New Business Rule by State", href: "/jurisdictions/new-business-rule", description: "One sourced row per state, with the date read." },
      { title: "Lost Profits and Commercial Damages", href: "/services/lost-profits-and-commercial-damages" },
      { title: "Lost Profits But-For Analysis", href: "/methods/lost-profits-but-for-analysis" },
      { title: "Lost Profits vs. Lost Business Value", href: "/guides/lost-profits-vs-lost-business-value" },
    ],
  },
  {
    slug: "goodwill-in-a-divorce-valuation",
    title: "Goodwill in a Divorce Valuation: Enterprise and Personal",
    metaTitle: "Goodwill in a Divorce Valuation",
    metaDescription: "In a divorce, a business's goodwill is split between the enterprise and the owner, and that split can move the marital estate more than any other input.",
    tldr:
      "Goodwill is the part of a business's value that exceeds the value of its identifiable tangible and intangible assets, and in a divorce involving a closely held business it is often the largest and most contested component of the marital estate. Most frameworks divide it into enterprise goodwill, which belongs to the business and would transfer to a buyer, and personal goodwill, which attaches to the owner's skill, reputation, and relationships and in many states is not divisible property. Which rule applies is a legal question for counsel and the court; measuring the total goodwill, allocating it between the two kinds on evidence rather than assertion, and keeping the allocation consistent with the income used for support are the economist's tasks. This guide explains how each is done and where opposing valuations diverge.",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-09-28",
    dateModified: "2026-09-28",
    sections: [
      {
        id: "what-goodwill-is",
        heading: "What goodwill is and how it is measured",
        bodyHtml:
          "<p>A business is worth what its future cash flows are worth to an owner, and that figure usually exceeds what its equipment, receivables, inventory, and identifiable intangibles such as patents or leases would fetch on their own. The excess is goodwill: the value of the business as a going concern, with its customers, its reputation, its workforce, and its systems in place. It is not measured directly. The economist values the enterprise under the <a href=\"/methods/business-valuation-approaches\">income or market approach</a>, subtracts the value of the net tangible assets and any identifiable intangibles, and the residual is the goodwill. The size of that residual depends on every input to the enterprise valuation, which is why the normalization of the owner's compensation and the choice of capitalization rate matter before the goodwill question is even reached.</p><p>In a <a href=\"/services/divorce-and-marital-financial-analysis\">divorce and marital financial analysis</a> the goodwill matters because the marital estate includes the business, or the marital share of it, at a value the court fixes, and the goodwill can be the larger part of that value for a service business or a professional practice with few hard assets. The <a href=\"/services/business-valuation\">business valuation</a> service page describes the valuation as a whole; this guide concerns the one component that the domestic relations framework treats differently from every other.</p>",
      },
      {
        id: "enterprise-vs-personal",
        heading: "Enterprise goodwill and personal goodwill",
        bodyHtml:
          "<p>Enterprise goodwill is the part that would stay with the business if the owner walked away: the location, the trade name, the trained staff, the operating systems, the contracts, and the customers who come to the business rather than to the person. Personal goodwill is the part that would leave with the owner: the reputation, the licensed skill, the referral relationships, and the client loyalty that attach to the individual and cannot be sold to anyone else without the individual's continued involvement. A buyer of the business would pay for the first; for the second, a buyer would pay only if the owner agreed to stay on or to stay out of competition, which is the practical test the allocation turns on.</p><p>States differ on what follows. Some treat all goodwill as marital property and divide it; some exclude personal goodwill as an attribute of the person rather than an asset of the marriage; some draw the line at whether the goodwill could be sold. The <a href=\"/guides/business-valuation-in-litigation\">business valuation in litigation</a> guide covers the standards of value the frameworks adopt. The valuator does not pick the rule. The report measures the total goodwill, states the allocation between enterprise and personal with the evidence for it, and presents the marital value under the rule counsel identifies, with the alternative shown where the rule is unsettled.</p>",
      },
      {
        id: "allocating-on-evidence",
        heading: "How the allocation is made on evidence",
        bodyHtml:
          "<p>An allocation stated as a percentage with nothing behind it is the weakest part of most goodwill opinions and the first target of the other side. The evidence that supports an allocation is specific. Revenue by producer shows how much of the business's income the owner personally generates against what the other professionals or the staff generate. Referral source records show whether the work comes to the firm through institutional channels or through the owner's personal relationships. Customer tenure and concentration show whether the business would keep its clients through a change of ownership. The owner's hours, the extent to which the owner is the face of the business, and whether the business has a trade name distinct from the owner's all bear on it.</p><p>Two methods put a number on the split. The first values the business twice, once with the owner in place and once as it would operate with a hired manager or professional at market compensation, and the difference is the personal goodwill; the replacement salary is the input that drives it, and it is drawn from the published wage data for the position rather than assumed. The second looks to what a buyer would pay for the owner's covenant not to compete in a sale of the business, from comparable transactions that allocate the price between the enterprise and the covenant, because the covenant is the price of the goodwill that would otherwise walk. The <a href=\"/guides/income-determination-in-divorce\">income determination guide</a> explains the normalization of owner compensation that both methods depend on.</p>",
      },
      {
        id: "professional-practices",
        heading: "Professional practices and owner-operated businesses",
        bodyHtml:
          "<p>The allocation runs to extremes in the settings that produce the most disputes. A solo professional practice with no associates, no trade name, and clients who followed the owner from a prior firm has goodwill that is largely personal, and the enterprise component may be no more than the value of an established location and a trained staff. A multi-owner firm with institutional referral sources, a firm name, and clients who are served by whoever is assigned has goodwill that is largely enterprise, and an individual partner's reputation is a small part of it. Most businesses fall between, and the evidence in the section above decides where.</p><p>A buy-sell or partnership agreement that fixes a price for a departing owner's interest is evidence of value but in many states does not bind the court in a divorce, because the spouse was not a party to it and the formula was written for a different purpose. Industry rules of thumb that price a practice at a multiple of revenue are a check on the result, not a method, and a report that rests the goodwill on one has not measured it. A court weighing a practice valuation in a <a href=\"/case-types/divorce-and-marital-dissolution/florida\">Florida dissolution</a>, or in any venue, is better served by a valuation that shows the allocation evidence and states the rule applied than by one that adopts an industry multiple and a customary percentage.</p>",
      },
      {
        id: "the-double-dip",
        heading: "Goodwill and the support calculation",
        bodyHtml:
          "<p>The same earnings can appear twice in a divorce. If the business is valued by capitalizing the income the owner earns above a market salary, and the owner's full income including that excess is then used to set support, the excess earnings have been divided once as property and paid again as support. Frameworks differ on whether that is permissible, whether it is a double count only for personal goodwill, and how it is cured, and the answer is counsel's. The economist's contribution is consistency: the market compensation deducted in the valuation and the income attributed to the owner for support are built from the same normalization, and the report states plainly which dollars are in the value, which are in the income, and where the two overlap, so the court can apply its rule to a figure it can see.</p><p>The <a href=\"/case-types/divorce-and-marital-dissolution\">divorce and marital dissolution</a> case-type page describes the analysis as a whole, from the valuation through the income determination, and the reason the two are prepared together is exactly this overlap: a valuation and a support analysis done by different people on different normalizations will not reconcile, and the inconsistency is what the other side will find.</p>",
      },
      {
        id: "where-valuations-diverge",
        heading: "Where the two sides' valuations diverge",
        bodyHtml:
          "<p>Opposing goodwill opinions diverge at predictable points. The allocation percentage is asserted rather than supported. The replacement compensation in the with-and-without method is set too low, which inflates the enterprise goodwill, or too high, which erases it. A covenant not to compete is treated as enterprise value when it is the price of the owner's personal goodwill. The valuation date is set where it favors one side and the goodwill measured as of a different date than the tangible assets. The standard of value is fair market value in a state whose case law applies a fair value concept, or the reverse, and the <a href=\"/compare/fair-market-value-vs-fair-value\">fair market value versus fair value</a> comparison explains what turns on the difference. The <a href=\"/guides/how-to-rebut-an-economic-damages-report\">rebuttal guide</a> lists the questions that test each of these, and the answers are usually in the business's own records.</p>",
      },
    ],
    faqs: [
      {
        question: "Is personal goodwill always left out of the marital estate?",
        answer:
          "No. Some states divide all of a business's goodwill, some exclude the portion that attaches to the owner personally, and some ask whether the goodwill could be sold to a buyer. The valuation reports the total goodwill and the evidence-based split between the enterprise and the owner so the court can apply whichever rule governs.",
      },
      {
        question: "How does a covenant not to compete bear on personal goodwill?",
        answer:
          "In a sale of the business, the price a buyer would pay for the owner's agreement not to compete is the price of the goodwill that would otherwise leave with the owner, so allocations of price to covenants in comparable transactions are evidence of the personal share. A valuation that treats the covenant value as enterprise goodwill has moved personal goodwill into the marital estate.",
      },
      {
        question: "Can the same business earnings count toward both the valuation and the support award?",
        answer:
          "Whether they may is a legal question that differs by state. The economist builds the market compensation deducted in the valuation and the income attributed to the owner for support from one normalization of the business's records and states where the two overlap, so the court can see the dollars in question and apply its rule.",
      },
    ],
    sources: refsToSources(["AICPA_SSVS1", "NACVA_STANDARDS", "BLS_OES"]),
    related: [
      { title: "Divorce and Marital Financial Analysis", href: "/services/divorce-and-marital-financial-analysis" },
      { title: "Business Valuation Approaches", href: "/methods/business-valuation-approaches" },
      { title: "Income Determination in Divorce", href: "/guides/income-determination-in-divorce" },
    ],
  },
  {
    slug: "discounts-for-lack-of-marketability",
    title: "Discounts for Lack of Marketability in a Litigation Valuation",
    metaTitle: "Discounts for Lack of Marketability",
    metaDescription: "A marketability discount lowers the value of an interest that cannot be sold readily; here is how it is sized and when the standard of value allows it.",
    tldr:
      "A discount for lack of marketability reduces the indicated value of an ownership interest to reflect that it cannot be converted to cash quickly, at a known price, through an established market. Shares of a closely held company have no exchange to sell on, often carry transfer restrictions, and may wait years for a buyer, and a hypothetical purchaser pays less for them than for an otherwise identical interest that could be sold tomorrow. This guide explains what the discount measures and what it does not, which standards of value permit it and which exclude it, the evidence the economist draws on to size it for the specific interest, how it is kept separate from the discount for lack of control, how it is handled in divorce, shareholder, and damages matters, and where opposing valuations go wrong when they apply it.",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-10-05",
    dateModified: "2026-12-24",
    sections: [
      {
        id: "what-the-discount-measures",
        heading: "What the discount measures",
        bodyHtml:
          "<p>Marketability is the ability to sell an interest quickly, at a price close to its indicated value, with little cost and little uncertainty about when the cash arrives. A share of a publicly traded company has it: the holder can sell at the quoted price within a day. An interest in a closely held company does not: there is no exchange, no quoted price, and no assurance that a buyer exists at any price, and the operating agreement or the shareholders' agreement may restrict to whom and on what terms the interest can be transferred. The discount for lack of marketability is the reduction a buyer demands for taking on that illiquidity, and it is applied after the <a href=\"/methods/business-valuation-approaches\">income, market, or asset approach</a> has produced a value for the interest as if it were freely tradable.</p><p>The discount is a feature of the interest, not of the company. A profitable, well run business can carry a large marketability discount on a minority block because the block cannot be sold, while the company as a whole could be sold in a transaction that takes months rather than minutes. That distinction is why the discount is applied at the level of the interest being valued, and why the report states the level of value the approaches produced before the discount was taken, so the reader can see what the discount is being applied to and whether that base already reflects some illiquidity.</p>",
      },
      {
        id: "where-the-standard-of-value-allows-it",
        heading: "Where the standard of value allows it and where it does not",
        bodyHtml:
          "<p>Whether the discount belongs in the valuation at all depends on the standard of value the law or the agreement imposes, and that is a legal question the <a href=\"/services/business-valuation\">business valuation</a> report takes from counsel rather than decides. Under fair market value, the price a hypothetical willing buyer would pay a hypothetical willing seller, the discount is ordinarily considered, because a real buyer of an illiquid interest would demand it. Under the fair value standard that many statutes set for dissenting shareholder appraisals and oppression buyouts, courts differ. Delaware rejects the discount at the shareholder level in an appraisal, New York can apply it, and New Jersey decides by fairness between the parties, as the <a href=\"/case-types/shareholder-oppression\">shareholder oppression</a> page sets out. The <a href=\"/compare/fair-value-vs-fair-market-value-in-shareholder-disputes\">fair value versus fair market value</a> comparison sets out the two standards in the shareholder setting.</p><p>Divorce courts split. Some treat the marital interest at fair market value and allow the discount; others reason that the owner spouse is keeping the business, not selling it, and exclude a discount for a sale that will not happen; a third group allows it only where a sale is actually contemplated or the restrictions are real. The <a href=\"/compare/fair-market-value-vs-fair-value\">general comparison of the two standards</a> covers the definitions. Where the governing standard is unsettled, the report shows the value with and without the discount, so that the court can apply whichever rule it adopts to a number built for that rule rather than argue the law from a figure built for the other one.</p>",
      },
      {
        id: "the-evidence-that-sizes-it",
        heading: "The evidence that sizes the discount",
        bodyHtml:
          "<p>The size of the discount is not a convention; it is an estimate for the specific interest, and the report shows the evidence it rests on. The empirical base comes from two kinds of studies: comparisons of the prices at which restricted shares of public companies, which could not be sold for a holding period, traded against the same company's freely traded shares; and comparisons of the prices paid for shares in private transactions before an initial public offering against the offering price. Both measure what buyers paid to accept a period of illiquidity, and both have known limits that the report acknowledges: the restricted stock studies measure a defined holding period that a closely held interest may not have, and the pre-offering studies include companies whose offering was already in prospect.</p><p>From that base the economist moves to the interest in hand. The factors that raise the discount are a long expected holding period, transfer restrictions in the governing agreement, no history of distributions, no prospect of a sale or a public offering, a small block, a company whose earnings are volatile, and a pool of buyers limited to the other owners. The factors that lower it are a put right or a buy-sell agreement that creates a buyer at a formula price, regular distributions that pay the holder while they wait, a company being marketed for sale, and a block large enough to influence a sale. Option pricing models, which price the cost of protecting against a decline in value during the holding period, give a second, independent read on the discount from the interest's own volatility and expected holding period, and a report that reconciles the two reads has shown its work.</p>",
      },
      {
        id: "marketability-and-control",
        heading: "Marketability and control are different discounts",
        bodyHtml:
          "<p>A minority interest in a closely held company often carries two discounts, and they measure different things. The discount for lack of control reflects that the holder cannot set compensation, declare distributions, sell the company, or change its direction, and it is applied when the approaches produced a value at the control level. The discount for lack of marketability reflects that the holder cannot sell, and it applies whether or not the holder has control, though a controlling owner, who can sell the whole company, usually bears a far smaller one. The two are applied in sequence, control first and then marketability on the reduced base, because a buyer decides what the block is worth to hold before deciding what to deduct for the difficulty of selling it.</p><p>Keeping them separate matters for two reasons. First, the evidence differs: control discounts are drawn from the premiums paid in acquisitions of public companies, marketability discounts from the restricted stock and pre-offering studies, and a report that cites one body of evidence for both has priced one of them twice or not at all. Second, the law treats them differently in some settings; a court applying fair value may reject a control discount on the ground that the shareholder is entitled to a proportionate share of the whole while allowing a marketability discount at the enterprise level, or the reverse, and the report has to be able to remove either one without disturbing the other. The <a href=\"/guides/business-valuation-in-litigation\">business valuation in litigation</a> guide describes where each adjustment sits in the valuation.</p>",
      },
      {
        id: "the-settings",
        heading: "Divorce, shareholder, and damages settings",
        bodyHtml:
          "<p>In a <a href=\"/case-types/divorce-and-marital-dissolution\">divorce</a>, the discount is contested because it moves the marital estate directly and because the sale it assumes will usually not occur. The economist states the standard the venue applies, values the interest with and without the discount, and ties the factors to the agreement and the distribution history in the record. Where the business carries personal goodwill, the <a href=\"/guides/goodwill-in-a-divorce-valuation\">goodwill allocation</a> is made before any discount is considered, so that the same illiquidity is not removed twice, once as goodwill that leaves with the owner and once as a discount on what remains.</p><p>In a shareholder dispute venued in a <a href=\"/case-types/partnership-and-shareholder-dispute/new-jersey\">New Jersey</a> court, or in any venue, counsel identifies whether fair value governs and whether the discount applies under it. A buy-sell agreement that fixed fair market value as its measure can change the answer, and the report presents both figures. In a damages matter, where an owner's interest was destroyed or impaired, the discount enters only if the measure of loss is the value of the interest rather than a stream of lost profits, and the <a href=\"/guides/lost-profits-vs-lost-business-value\">lost profits versus lost business value</a> guide explains how that choice is made. An estate or gift tax valuation applies fair market value by definition and nearly always carries the discount, but that setting lies outside litigation and is noted here only because its case law is the source of much of the evidence the litigation reports rely on.</p>",
      },
      {
        id: "where-reports-go-wrong",
        heading: "Where reports go wrong on the discount",
        bodyHtml:
          "<p>The errors fall into a short list. A discount applied under a standard of value that excludes it, or omitted under one that requires it, with no statement of the standard. A figure asserted from a range the studies report without tying it to the interest's holding period, restrictions, distributions, or prospects for sale. A marketability discount applied to a controlling interest at the same rate as a minority block. Control and marketability discounts drawn from the same evidence, or applied in parallel to the undiscounted base rather than in sequence. A discount taken against a value the market approach already produced from transactions in illiquid private companies, so the illiquidity was removed twice. A discount applied to an interest the agreement gives a put right at a formula price, which is a buyer the discount assumes does not exist.</p><p>Each of these is visible on the face of the report and each can be tested against the agreement, the distribution history, and the studies cited. On the other side, a report that rejects every discount as speculative without engaging the evidence of illiquidity the agreement and the record show has left the question unanswered. The <a href=\"/guides/how-to-rebut-an-economic-damages-report\">rebuttal guide</a> lists the questions that expose both failures, and the <a href=\"/services/expert-rebuttal-and-report-review\">report review</a> service describes how an opposing valuation's discounts are tested one factor at a time.</p>",
      },
    ],
    faqs: [
      {
        question: "Is a marketability discount applied to a controlling interest?",
        answer:
          "Sometimes, but at a much smaller rate than for a minority block. A controlling owner can sell the whole company, so the illiquidity is the time and cost of marketing a business rather than the absence of any buyer. Whether any discount applies at the control level depends on the standard of value and the venue's case law, and the report states the treatment it adopted.",
      },
      {
        question: "What evidence supports the size of a marketability discount?",
        answer:
          "Studies of the price difference between restricted and freely traded shares of the same public company, studies of private share sales before a public offering, and option pricing models that price the cost of waiting out the holding period. The economist then moves from that base to the interest at hand on the transfer restrictions, distribution history, expected holding period, and prospects for a sale shown in the record.",
      },
      {
        question: "Does a transfer restriction in the shareholders' agreement increase the discount?",
        answer:
          "Usually, because a right of first refusal, a consent requirement, or a bar on transfer to outsiders narrows the pool of buyers and lengthens the wait. A restriction paired with a put right or a buy-sell formula can cut the other way, since it creates a buyer at a stated price, and the report reads the agreement for both effects before sizing the discount.",
      },
    ],
    sources: refsToSources(["AICPA_SSVS1","NACVA_STANDARDS","CAVALIER_HARNETT","SIPKO_KOGER","FRIEDMAN_BEWAY"]),
    related: [
      { title: "Fair Value Buyout Standards by State", href: "/jurisdictions/fair-value-buyout-standards" },
      { title: "Business Valuation", href: "/services/business-valuation" },
      { title: "Fair Value vs. Fair Market Value in Shareholder Disputes", href: "/compare/fair-value-vs-fair-market-value-in-shareholder-disputes" },
      { title: "Business Valuation Approaches", href: "/methods/business-valuation-approaches" },
    ],
  },
  {
    slug: "tracing-commingled-funds",
    title: "Tracing Commingled Funds: How the Analysis Is Built",
    metaTitle: "Tracing Commingled Funds in Litigation",
    metaDescription: "When separate and shared or diverted and legitimate money sit in one account, tracing rebuilds the flows from the records; here is how the analysis is done.",
    tldr:
      "Tracing is the reconstruction of where identified money came from and where it went, through every account it passed, from the bank, brokerage, and accounting records that recorded each movement. Funds are commingled when money with one character, a spouse's premarital savings or a sum diverted from a company, is deposited into an account that also holds money of another character, so that the balance no longer shows which dollars are which. The analysis assigns the mixed balance and every withdrawal from it under a stated convention, follows the money into the assets it bought, and states where the trail breaks and what carries it across. This guide explains what tracing is and is not, the records it is built from, the conventions used to divide a mixed account and why the choice of convention is a legal question, how the analysis differs between divorce and fraud matters, and how the result is presented so it can be tested.",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-10-05",
    dateModified: "2026-10-05",
    sections: [
      {
        id: "what-tracing-is",
        heading: "What tracing is and what it is not",
        bodyHtml:
          "<p>Tracing follows specific money through a series of transactions by matching each withdrawal to a deposit and each deposit to its source, using the records that documented the transfers. It is documentary work: the analyst does not infer that money moved because it would have been convenient, but shows the deposit item, the wire detail, or the check image that moved it. The <a href=\"/services/fraud-and-asset-tracing\">fraud and asset tracing</a> service describes the engagement in which diverted funds are followed into the assets they bought, and the <a href=\"/services/divorce-and-marital-financial-analysis\">divorce financial analysis</a> service describes the same work applied to a spouse's claim that an asset was acquired with separate property.</p><p>Tracing does not decide what the money was. Whether a deposit was separate or marital, whether a transfer was authorized or a diversion, and whether a commingled account lost its separate character by the act of commingling are questions the governing law answers, and the report takes the legal framework from counsel and applies it. What the analysis supplies is the factual chain: this sum entered here on this date from this source, sat in this account alongside these other funds, and left in these amounts to these destinations. The characterization and the remedy are built on that chain, and the chain is what the opposing analyst will test.</p>",
      },
      {
        id: "the-records",
        heading: "The records the analysis is built from",
        bodyHtml:
          "<p>Bank statements are the spine, but a statement alone shows amounts and dates, not sources and destinations. The analysis needs the deposit detail behind each credit, which identifies the check or the wire that made up the deposit; the check images and the wire confirmations behind each debit, which identify the payee and the receiving account; and the account opening records, which fix who owned the account and when. Brokerage statements add the trade confirmations and the transfers between cash and securities. Closing statements for real estate, title records, loan applications, and vehicle purchase documents show what the money bought. The company's general ledger, its accounts payable detail, and its payroll register show where diverted funds left the business and under what description.</p><p>Tax returns and their schedules tie the accounts together and sometimes reveal accounts that were not produced, because interest and dividend income are reported by payer. In a <a href=\"/case-types/fraud-and-embezzlement\">fraud or embezzlement</a> matter the records come from the company, its banks, and the subpoenaed accounts of the person who took the money; in a divorce they come from both spouses and reach back to the date of marriage or the date the separate funds arrived. The request is for complete runs, not samples: a single missing statement in the middle of a chain is a gap the analysis has to bridge by assumption, and a complete run lets it bridge by evidence.</p>",
      },
      {
        id: "the-conventions",
        heading: "The conventions that divide a mixed account",
        bodyHtml:
          "<p>Once money of two characters shares one account, every withdrawal has to be assigned to one source or the other, and no rule of arithmetic makes the choice; a convention does, and the conventions give different answers. Direct tracing matches a specific withdrawal to a specific deposit by amount, timing, and stated purpose, and is the strongest where the records permit it. Where they do not, the alternatives are rules: that withdrawals for ordinary living expenses are presumed to come from marital or legitimate funds first, so that the separate or diverted balance is preserved; that the separate funds can never exceed the lowest balance the account reached after they were deposited, since money that left cannot return; that withdrawals are taken in the order deposits were made; or that each withdrawal is split in proportion to the mixture in the account at that moment.</p><p>Which convention governs is a question of law that varies by state and by the kind of claim, and the economist applies the one counsel identifies while showing what the others would produce, because the difference between them is often the whole dispute. A spouse in a <a href=\"/case-types/divorce-and-marital-dissolution\">divorce</a> who claims a down payment came from premarital savings will fare very differently under a convention that charges living expenses to marital funds first than under one that charges them in proportion, and the report that presents only the favorable one has argued rather than analyzed. Presenting the result under each convention also lets the court adopt a rule without sending the analysis back to be redone.</p>",
      },
      {
        id: "when-the-trail-breaks",
        heading: "When the trail breaks",
        bodyHtml:
          "<p>Every tracing eventually meets a point where the records stop showing where the money went. Cash withdrawals leave the banking system and reappear, if at all, as cash deposits elsewhere that cannot be matched by item. A transfer to an account that was never produced, a closed account whose statements the bank no longer holds, a payment to a third party who passed the money on, or a period of missing statements each leaves a gap. The analysis does not paper over these. It states where the trail ends, what the records show up to that point, what the money could have become, and what assumption, if any, the report makes to carry the balance forward, and it separates the portion of the conclusion that rests on documents from the portion that rests on inference.</p><p>Gaps are also evidence in their own right. A pattern of cash withdrawals that begins when the diversion is alleged to have begun, or a set of accounts that appear on the tax return but were not produced, points to where the next subpoena should go, and the report can say so without concluding what the subpoena would show. For the separate property claim, a gap usually means the separate character cannot be carried past it under the stricter conventions, and the report states that consequence so counsel can weigh the cost of pursuing the missing records against what they could recover.</p>",
      },
      {
        id: "divorce-and-fraud",
        heading: "Tracing in divorce and tracing in fraud matters",
        bodyHtml:
          "<p>The mechanics are the same in both settings; the question and the direction differ. In divorce, the analysis usually runs forward from a known separate source, an inheritance, a premarital account, a gift to one spouse, through the accounts it was mixed into and into the assets that remain at the date of division, to show how much of a present asset is attributable to the separate source. Appreciation, distributions, and the spouses' own contributions during the marriage each have a treatment under the state's law, and the report applies the one counsel identifies and shows the separate and marital portions of each asset on a schedule.</p><p>In a fraud matter the analysis usually runs in both directions: backward from a suspicious payment or asset to the company account it was drawn from, and forward from the point of diversion to the accounts, property, and third parties that received the money, to quantify the loss and to identify what can be recovered. The loss figure and the recovery figure are different numbers, and the report keeps them separate. A matter venued in a <a href=\"/case-types/fraud-and-embezzlement/florida\">Florida</a> court, or in any venue, may also need the analysis to distinguish the diverted principal from any gains it earned, because the remedies for each can differ. The <a href=\"/compare/forensic-economist-vs-forensic-accountant\">economist versus forensic accountant</a> comparison explains why this work sits at the boundary of the two disciplines and how a practice that fields both assigns it.</p>",
      },
      {
        id: "presenting-the-result",
        heading: "Presenting the tracing so it can be tested",
        bodyHtml:
          "<p>A tracing stands or falls on whether the reader can follow it, so the presentation is part of the method. The core exhibit is a schedule for each account, in date order, that lists every deposit and withdrawal in the relevant period, assigns each to a source under the stated convention, and carries a running balance for each character of funds beside the bank's own balance, which the two must reconcile to on every statement date. A source-and-use summary then collapses the account schedules into a flow from each origin to each destination, and an asset schedule shows, for each asset still in existence, how much of its cost came from each source. Every line cites the document it came from.</p><p>The narrative explains the convention applied, the alternatives and their results, the gaps and the assumptions that bridge them, and the portion of the conclusion that rests on inference. A report built this way can be checked line by line, which is what a court needs when the opposing analyst applies a different convention to the same records. The <a href=\"/guides/how-to-rebut-an-economic-damages-report\">rebuttal guide</a> lists the questions an opposing tracing will be asked, and most of them concern whether the schedules reconcile, whether the convention was applied consistently, and whether the gaps were disclosed.</p>",
      },
    ],
    faqs: [
      {
        question: "Which tracing convention does the economist apply when funds are mixed in one account?",
        answer:
          "The one the governing law prescribes for that kind of claim, which counsel identifies. Because the conventions assign the same withdrawals to different sources and can reverse the result, the report applies the governing rule and also shows what the alternatives produce, so the court can adopt a rule and read the answer off the same schedules.",
      },
      {
        question: "What happens to the tracing when a statement is missing or money leaves as cash?",
        answer:
          "The report marks the point where the documents stop, states what the records show up to it, and separates the conclusion that rests on documents from any portion carried forward by assumption. Under the stricter conventions a separate or diverted balance usually cannot be carried past an undocumented gap, and the report says so.",
      },
      {
        question: "Does a tracing analysis prove that a transfer was wrongful?",
        answer:
          "No. It establishes the chain of movements: the source, the accounts the money passed through, and the destinations, each tied to a record. Whether a movement was authorized, whether a deposit was separate or marital, and what remedy follows are legal questions decided on that chain by the court, not by the analyst.",
      },
    ],
    sources: refsToSources(["ACFE","NACVA_STANDARDS"]),
    related: [
      { title: "Fraud Investigation and Asset Tracing", href: "/services/fraud-and-asset-tracing" },
      { title: "Divorce and Marital Financial Analysis", href: "/services/divorce-and-marital-financial-analysis" },
      { title: "Forensic Economist vs. Forensic Accountant", href: "/compare/forensic-economist-vs-forensic-accountant" },
    ],
  },
  // Transfer pricing (owner request 2026-10-05). Written from the economist's
  // standpoint and neutral between taxpayer and government, plaintiff and
  // defense; no person is named and no figure, outcome, or engagement is
  // claimed. The regulations and the forums are described, never cited inline.
  {
    slug: "transfer-pricing-disputes-explained",
    title: "Transfer Pricing Disputes Explained: The Arm's Length Standard and Section 482",
    metaTitle: "Transfer Pricing Disputes and Section 482",
    metaDescription: "How transfer pricing disputes arise under section 482 and the arm's length standard, where they are heard, and what a transfer pricing expert witness does.",
    tldr:
      "A transfer pricing dispute is a disagreement over the price one company in a commonly controlled group charged another for goods, services, the use of intangibles, or financing, judged against what unrelated parties would have agreed to in the same transaction under the same circumstances. In the United States the governing rule is section 482 of the Internal Revenue Code and the Treasury regulations under it, which apply that arm's length standard through a best method rule, a comparability analysis, and an arm's length range; the tax administrations of many other countries apply or draw on the OECD Transfer Pricing Guidelines, which rest on the same principle. Disputes arise in IRS examinations and the U.S. Tax Court, in state tax audits, between the tax authorities of two countries, and in commercial, shareholder, and divorce litigation in which an intercompany price moved profit away from someone with a claim to it. This guide explains the standard, the forums, the economic analysis each side presents, what a testifying transfer pricing expert does, and where that analysis is contested.",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-10-05",
    dateModified: "2026-10-05",
    sections: [
      {
        id: "what-a-transfer-pricing-dispute-is",
        heading: "What a transfer pricing dispute is",
        bodyHtml:
          "<p>A <a href=\"/case-types/tax-and-transfer-pricing-dispute\">transfer pricing dispute</a> is a disagreement about whether the price charged in a transaction between related companies is the price unrelated companies would have agreed to. Members of a multinational group sell goods to one another, provide management, research, and distribution services to one another, license patents, trademarks, software, and know-how to one another, and lend to one another and guarantee one another's debts. Each of those intercompany transactions carries a price, the transfer price, and the price decides where the group's profit is reported: a higher price for the goods a foreign parent sells to its U.S. distributor moves profit out of the United States, and a lower royalty from a foreign subsidiary for the parent's technology leaves profit offshore. Because no market sets a price between affiliates, the group sets it, and the tax authority of each country in which the group operates can test the result.</p><p>The same price matters outside tax. Where a company that is not wholly owned buys from, sells to, or licenses from an affiliate of its controlling owner, the transfer price decides how much of the profit reaches the minority owners, a joint venture partner, a buyer whose earn-out depends on the unit's earnings, or a spouse whose share of the marital estate depends on what the business earns. The economic question is the same in every forum: what an independent party would have paid for the same thing on the same terms, and what difference the actual price made. The <a href=\"/methods/transfer-pricing-methods\">transfer pricing methodology</a> page describes the methods that answer it.</p>",
      },
      {
        id: "the-arms-length-standard",
        heading: "The arm's length standard and the best method rule",
        bodyHtml:
          "<p>Section 482 of the Internal Revenue Code allows the Secretary of the Treasury to distribute, apportion, or allocate income, deductions, credits, and allowances among organizations, trades, or businesses owned or controlled by the same interests when that is necessary to prevent evasion of taxes or clearly to reflect their income. The Treasury regulations under section 482 set the standard for every case: a controlled transaction meets the arm's length standard if its results are consistent with the results that would have been realized had uncontrolled taxpayers engaged in the same transaction under the same circumstances. Because identical transactions between independent parties can rarely be found, the test runs through comparable transactions under comparable circumstances, and the regulations name the factors comparability turns on: the functions each party performs, the contractual terms, the risks each party bears, the economic conditions of the markets involved, and the property or services transferred.</p><p>The regulations do not rank the methods. The best method rule requires the arm's length result to be determined under the method that, under the facts and circumstances, provides the most reliable measure, judged chiefly by the degree of comparability between the controlled transaction and the comparables and by the quality of the data and assumptions. When the comparables are not close enough for every difference to be identified and adjusted, the result is a range narrowed by a statistical method, ordinarily the interquartile range; a taxpayer whose results fall inside the range is not adjusted, and one whose results fall outside it is ordinarily adjusted to the median. For transfers and licenses of intangibles the statute adds that the income must be commensurate with the income attributable to the intangible, which the <a href=\"/guides/intercompany-royalty-rates-in-litigation\">intercompany royalty guide</a> explains. Outside the United States, the OECD Transfer Pricing Guidelines state the same arm's length principle with a most appropriate method standard in place of the best method rule, and the two frameworks share their core methods and comparability concepts while differing in terminology and in some details.</p>",
      },
      {
        id: "tax-forums",
        heading: "Tax forums: the IRS, the Tax Court, and the states",
        bodyHtml:
          "<p>Most federal <a href=\"/case-types/tax-and-transfer-pricing-dispute\">tax and transfer pricing disputes</a> begin in an examination. The IRS's published transfer pricing examination process describes a planning phase in which the examination team, which includes economists, reviews the taxpayer's documentation and financial data; an execution phase built on information document requests, interviews, and a functional analysis of what each related company does, owns, and risks; and a resolution phase in which the team's economist prepares a report supporting any proposed adjustment and the examiners issue a notice of proposed adjustment. A taxpayer who disagrees can take the issue to the IRS Independent Office of Appeals, and where the dispute is not resolved the IRS issues a statutory notice of deficiency. The taxpayer may then petition the U.S. Tax Court without first paying the tax, or pay it and sue for a refund in a federal district court or the Court of Federal Claims.</p><p>In the Tax Court the case is tried to a judge, without a jury, and the court's rules require each retained expert to prepare a written report that states every opinion with the basis and reasons for it, the facts or data considered, the exhibits, the expert's qualifications, recent publications, and prior testimony, and the compensation. The report is received in evidence as the expert's direct testimony. It is therefore not a preview of what the expert will say but the testimony itself, read closely by the court and by opposing counsel before the expert takes the stand. Penalties raise the stakes on both sides: a large net transfer pricing adjustment can carry a penalty unless the taxpayer maintained contemporaneous documentation of a reasonably selected and reasonably applied method, which the <a href=\"/compare/transfer-pricing-documentation-vs-expert-report\">documentation versus expert report</a> comparison explains.</p><p>State tax authorities bring their own disputes. Many states that tax corporate income have authority of their own to reallocate income among related companies, often patterned on the federal provision, and some require deductions for royalties or interest paid to a related company to be added back to income unless an exception applies. The questions an economist answers in a state audit or a state tax appeal are the federal questions applied to a different allocation: whether an intercompany royalty, management fee, or interest charge reflects what an unrelated party would have paid, and whether the affiliate that received it performed the functions and bore the risks the charge assumes.</p>",
      },
      {
        id: "cross-border-disputes",
        heading: "Cross-border disputes: mutual agreement and advance pricing agreements",
        bodyHtml:
          "<p>A transfer price has two sides, and an adjustment by one country's tax authority raises the income reported there without lowering the income reported by the affiliate on the other side of the same transaction, so the group is taxed twice on the same profit. U.S. income tax treaties let a taxpayer request the mutual agreement procedure, in which the U.S. competent authority and its treaty partner negotiate to relieve taxation inconsistent with the treaty, by withdrawing the adjustment in whole or in part or by a correlative reduction of income in the other country; the IRS's own overview of the process recognizes that some double taxation can remain when the two do not fully offset. The function sits in the IRS's Advance Pricing and Mutual Agreement program, which also negotiates advance pricing agreements: agreements, unilateral with the IRS or bilateral and multilateral with treaty partners, that fix the transfer pricing method for covered transactions in future years, and where agreed in earlier open years, so that the dispute does not arise.</p><p>Each of these proceedings is an economic negotiation between tax authorities, and the analysis behind the taxpayer's position is the analysis it would present to a court: the delineation of the transactions, the functional analysis, the method, the comparables, and the range. What changes is the audience. A competent authority or an advance pricing agreement team weighs the economics directly and can agree on a point, a range, or a mechanism for adjusting results that fall outside it, while a court decides between the experts' analyses on the record. The IRS publishes an annual statutory report on its advance pricing agreement program that describes the methods, tested parties, and ranges used in the agreements it executes, which gives a public view of how the methods are applied in negotiated agreements.</p>",
      },
      {
        id: "commercial-shareholder-and-divorce-disputes",
        heading: "Transfer pricing in commercial, shareholder, and divorce disputes",
        bodyHtml:
          "<p>Transfer pricing questions reach civil courts whenever a price set between related companies decides what a party to the lawsuit receives. A supply, services, or license agreement written between affiliates can survive a sale or a spin-off and then govern a commercial relationship between companies that are no longer related, and a dispute over its price or its royalty base is a <a href=\"/case-types/commercial-contract-dispute\">commercial contract dispute</a> with an intercompany history. A joint venture partner may allege that the other partner's affiliate overcharged the venture for inputs or services; a buyer and a seller may dispute whether intercompany charges imposed after closing depressed the earnings an earn-out is measured on; a trustee in an insolvency may challenge intercompany transfers as made for less than reasonably equivalent value; and customs authorities examine whether the relationship between an importer and its foreign affiliate influenced the declared price of imported goods.</p><p>In a <a href=\"/case-types/partnership-and-shareholder-dispute\">shareholder dispute</a>, a minority owner may allege that the controlling owner moved profit out of the company through purchases from, sales to, or licenses from entities the controlling owner holds separately. The arm's length analysis measures the profit that was diverted, year by year, and the restated earnings then feed the <a href=\"/services/business-valuation\">valuation</a> of the minority interest or the damages claim, in a <a href=\"/case-types/partnership-and-shareholder-dispute/delaware\">Delaware</a> court or any other. In a <a href=\"/case-types/divorce-and-marital-dissolution\">divorce</a>, an owner spouse whose company trades with affiliates abroad controls the prices that determine the income the company reports, and both the <a href=\"/guides/income-determination-in-divorce\">income determination</a> for support and the value of the business depend on whether those prices would have been agreed by an unrelated party.</p><p>Outside a tax forum the arm's length standard is not the rule of decision. The contract, the fiduciary duty, or the support statute governs, and the arm's length result is evidence of what an unrelated party would have paid: a benchmark the court may adopt as the measure, adjust, or set aside. The economist states that distinction in the report, and treats the company's own transfer pricing documentation as a record of the policy it applied and of what it told the tax authorities, not as an answer to the question the lawsuit asks.</p>",
      },
      {
        id: "what-the-expert-does",
        heading: "What a transfer pricing expert witness does",
        bodyHtml:
          "<p>A <a href=\"/services/transfer-pricing-expert-witness\">transfer pricing expert witness</a> reconstructs the intercompany transactions and measures them against the arm's length standard, and the work follows the same sequence whether the expert is retained by a taxpayer, the government, a plaintiff, or a defendant. It begins with the delineation of the transactions: the intercompany agreements, the invoices, and the ledger entries show what was transferred and at what price, and the expert tests the written terms against what the companies actually did, because the regulations respect a contractual allocation of risk only where the parties' conduct is consistent with it. The functional analysis follows, built from interviews, organization charts, and operating records, to establish which company performed the research, manufacturing, marketing, distribution, and support functions, which owned or controlled the valuable intangibles, and which bore and managed the market, inventory, credit, and currency risks.</p><p>The expert then selects the method under the best method rule and explains why the alternatives were rejected, chooses the tested party and the profit level indicator where a one-sided method such as the comparable profits method applies, searches for comparables with stated screens, makes the adjustments the data support, and computes the range and the position of the controlled result within it. In a tax case the output is the adjustment, or the absence of one, that the analysis supports. In a commercial case the restated price is carried into a damages schedule: the difference between the price charged and the arm's length price, applied to the volumes in the record over the period at issue, which the <a href=\"/services/lost-profits-and-commercial-damages\">commercial damages</a> analysis then completes, including the <a href=\"/methods/present-value-and-discounting\">discounting</a> of any future amounts.</p><p>Much of the work is responsive. The opposing expert has made the same choices differently, and the report has to show what the result is under the other side's method, tested party, comparable set, and adjustments, and why each was accepted or rejected. The expert's independence from the documentation also matters: an expert who prepared the study under examination is defending earlier work, while an expert who did not can test it the way the other side will. The <a href=\"/knowledge/expert-witness-testimony-guide\">expert witness testimony guide</a> describes how the report, the deposition, and the trial presentation fit together.</p>",
      },
      {
        id: "where-the-analysis-is-contested",
        heading: "Where the economic analysis is contested",
        bodyHtml:
          "<p>The disagreements between transfer pricing experts fall into a short list, and nearly all of them are visible on the face of the reports. The method: a profit-based method applied where reliable comparable prices existed, or a comparable price method applied to transactions that differ in volume, terms, or market level without adjustment. The tested party: a company chosen as the simpler party when it in fact develops or owns intangibles that no independent comparable has. The comparables: screens that admit companies with different functions, or that reject loss-making companies only when the rejection helps, and a set that places the tested party inside the range only because of a single company, which the IRS's own documentation guidance treats as a reason to reconsider the comparability analysis. The profit level indicator: an operating margin that looks reasonable beside a return on assets that does not. The years: comparables' results drawn from a single year, where the regulations generally call for at least the year under review and the two years before it, or a multi-year period chosen for the average it produces. The contracts: a risk allocation written after the outcome was known, or one the parties' conduct contradicts.</p><p>For intangibles the list grows: legal ownership treated as decisive where the functions that created the value were performed elsewhere, or the reverse; a royalty that leaves the licensee with losses its routine functions cannot explain; and a valuation that ignores the alternatives the parties realistically had. Each of these can be tested against the record, and the regulations themselves provide that unadjusted industry average returns cannot establish an arm's length result. The <a href=\"/guides/how-to-rebut-an-economic-damages-report\">rebuttal guide</a> lists the questions that expose an unsupported input in any economic report, and the <a href=\"/services/expert-rebuttal-and-report-review\">report review</a> service describes how an opposing analysis is examined one choice at a time.</p>",
      },
      {
        id: "when-to-retain",
        heading: "When to bring in the economist and what to gather",
        bodyHtml:
          "<p>The earlier the <a href=\"/services/transfer-pricing-expert-witness\">transfer pricing economist</a> reads the record, the more the analysis can shape the case rather than respond to it. In an examination, an economic review before a notice of proposed adjustment issues can show whether the issue turns on the method, the comparables, or the facts, and can put the taxpayer's position in a form an appeals officer or a competent authority can weigh. In litigation, the economist's first requests are the intercompany agreements and their amendments, the transfer pricing documentation for each year at issue, the legal-entity and segmented financial statements, the general ledger detail behind the intercompany accounts, any advance pricing agreement, and the tax returns and information returns that report the related-party transactions. The <a href=\"/insights/what-intercompany-agreements-add-to-a-transfer-pricing-dispute\">intercompany agreements post</a> explains what the first of those records shows and what it leaves out.</p>",
      },
    ],
    faqs: [
      {
        question: "What does the arm's length standard require in a transfer pricing dispute?",
        answer:
          "That the price between related companies produce the result unrelated companies would have reached in the same transaction under the same circumstances. Because identical transactions are rare, the result is measured from comparable transactions, adjusted for material differences, and expressed as a range, narrowed by a statistical method when the comparables are inexact; for tax purposes a controlled result inside the range is not adjusted.",
      },
      {
        question: "Does the arm's length standard decide a shareholder or divorce case involving related-party pricing?",
        answer:
          "Not by itself. The governing contract, fiduciary duty, or support statute decides the case, and the arm's length price is evidence of what an unrelated party would have paid. A court can adopt it as the measure, adjust it, or give it limited weight, so the economist presents it as a benchmark and shows how the restated profit changes the claim.",
      },
      {
        question: "Where are federal transfer pricing disputes litigated?",
        answer:
          "In the U.S. Tax Court, which a taxpayer can petition after a statutory notice of deficiency without paying the tax first, or in a federal district court or the Court of Federal Claims if the taxpayer pays the tax and sues for a refund. Before litigation the issue can go to the IRS Independent Office of Appeals, and a cross-border adjustment can be taken to the treaty partner through the mutual agreement procedure.",
      },
    ],
    sources: refsToSources(["IRC_482", "TREAS_REG_1_482_1", "TREAS_REG_1_482_5", "TREAS_REG_1_6662_6", "IRS_TP_EXAM_PROCESS", "IRS_TP_DOCUMENTATION_FAQS", "TAX_COURT_RULE_143", "IRS_MAP_OVERVIEW", "IRS_APMA", "IRS_APMA_REPORT_2025", "OECD_TP_GUIDELINES"]),
    related: [
      { title: "Transfer Pricing Methodology", href: "/methods/transfer-pricing-methods" },
      { title: "Intercompany Royalty Rates in Litigation", href: "/guides/intercompany-royalty-rates-in-litigation" },
      { title: "Transfer Pricing Documentation vs. Expert Report", href: "/compare/transfer-pricing-documentation-vs-expert-report" },
      { title: "Transfer Pricing Expert Witness", href: "/services/transfer-pricing-expert-witness" },
      { title: "Tax and Transfer Pricing Disputes", href: "/case-types/tax-and-transfer-pricing-dispute" },
    ],
  },
  {
    slug: "intercompany-royalty-rates-in-litigation",
    title: "Intercompany Royalty Rates in Litigation: How the Rate Is Benchmarked",
    metaTitle: "Intercompany Royalty Rates in Litigation",
    metaDescription: "An intercompany royalty is tested against comparable licenses, the licensee's routine return, or a profit split; here is how the rate is set and challenged.",
    tldr:
      "An intercompany royalty is the rate one company in a group pays another for the right to use a patent, a trademark, software, know-how, or another intangible, and in a dispute it is measured against what an unrelated licensor and licensee would have agreed to for the same rights on the same terms. The rate is benchmarked in three ways: directly, from licenses of comparable intangibles between unrelated parties; indirectly, by testing whether the licensee keeps the routine return its own functions would earn after paying the royalty; and, where both sides contribute unique intangibles, by splitting the combined profit according to each side's contribution. This guide explains how the licensed rights and their owner are identified, how each benchmark is built and where it fails, the commensurate-with-income rule and the realistic alternatives the parties had, how royalty rates arise in tax, commercial, shareholder, and divorce disputes, and where opposing analyses go wrong.",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-10-05",
    dateModified: "2026-10-06",
    sections: [
      {
        id: "what-is-licensed",
        heading: "What is licensed and who owns it",
        bodyHtml:
          "<p>An intercompany royalty is the payment one affiliate makes to another for the right to use an intangible, and the first task is to establish exactly what that intangible is. The Treasury regulations treat as intangibles patents, inventions, formulae, processes, designs, and know-how; copyrights; trademarks, trade names, and brand names; franchises, licenses, and contracts; methods, programs, systems, customer lists, and technical data; and similar items that derive their value from intellectual content rather than physical attributes and have substantial value independent of any individual's services. A license grants defined rights in one or more of them, and its terms set the scope a comparable has to match: the field of use, the territory, whether the grant is exclusive, its duration and termination rights, the right to sublicense, the right to improvements, and any technical support bundled with it. The royalty base matters as much as the rate, since a rate on gross sales and the same rate on net sales after returns, freight, and discounts are different prices.</p><p>Ownership is the second task. The regulations generally treat the legal owner under intellectual property law, or the holder of the rights under the license itself, as the owner, unless that ownership is inconsistent with the economic substance of the transactions. The OECD Guidelines ask, in addition, which companies perform and control the functions of developing, enhancing, maintaining, protecting, and exploiting the intangible, and allocate the return accordingly, so that legal title alone does not earn the profit the intangible produces. A royalty paid to an affiliate that holds the patents but employs no one who develops or defends them is where the two views are most likely to part, and the <a href=\"/guides/transfer-pricing-disputes-explained\">transfer pricing disputes guide</a> explains the forums in which the question is decided.</p>",
      },
      {
        id: "comparable-licenses",
        heading: "Benchmarking the rate from comparable licenses",
        bodyHtml:
          "<p>The most direct benchmark is the price unrelated parties agreed for the same or similar rights, which the regulations call the comparable uncontrolled transaction method. Its strongest form is internal: the group licenses the same intangible to an unrelated company under substantially the same circumstances, and the rate in that license is generally the most direct and reliable measure of the arm's length rate, after adjustment for any minor differences in terms. Where no internal license exists, the economist looks for licenses of comparable intangibles under comparable circumstances, and the regulations set two threshold tests: the intangibles must be used with similar products or processes in the same general industry or market, and they must have similar profit potential, which is most reliably measured by the net present value of the benefits the licensee expects from the license. Beyond the threshold, the factors that move a rate are the exclusivity and territory of the grant, the stage of development, including any regulatory approval still needed, the right to updates, the uniqueness of the intangible and how long its protection lasts, the duration and termination rights, the risks the licensee assumes, and the services or other dealings that come with the license.</p><p>The candidate licenses come from agreements between unrelated parties disclosed in public filings and collected in commercial licensing databases, and from the group's own licenses with third parties. Each candidate is read in full rather than taken from a database summary of its rate, because the summary does not show the base, the exclusivity, the bundled know-how, the minimum payments, or the upfront fees that change what the stated rate means. Licenses granted to settle infringement litigation are a weaker comparable, since their terms reflect each side's view of validity and the cost of the case as much as the value of the rights. The result is a set of rates that survive the review, adjusted where a difference can be measured, and a range against which the controlled rate is tested.</p>",
      },
      {
        id: "testing-the-licensee",
        heading: "Testing the rate through the licensee's profit",
        bodyHtml:
          "<p>Where reliable comparable licenses cannot be found, or as a check on those that were, the royalty is tested indirectly through the profit the licensee keeps. Under the comparable profits method, or its OECD counterpart, the transactional net margin method, the licensee is the tested party when it is the less complex participant: a distributor or manufacturer that performs routine functions and owns no valuable intangibles of its own. Its operating profit after paying the royalty is compared with the operating profit of independent companies that perform similar functions without licensed intangibles. If the licensee earns more than those comparables, the royalty may be too low; if it earns persistent losses its functions and markets cannot explain, the royalty may be too high. The IRS's annual report on its advance pricing agreement program describes this kind of post-royalty margin test being used to confirm a royalty set from comparable licenses.</p><p>The method works only where its premise holds. A licensee that built its own customer base, ran its own marketing, or adapted the technology to its market may hold local intangibles that the comparables lack, and treating it as routine hands the return on those intangibles to the licensor. The test also measures the whole profit of the licensee's business activity, so a downturn, a start-up phase, or a product failure moves the result for reasons unrelated to the royalty, which is one reason the comparables are measured over several years. The <a href=\"/methods/transfer-pricing-methods\">transfer pricing methodology</a> page describes the tested party and profit level indicator choices that drive the result.</p>",
      },
      {
        id: "profit-split",
        heading: "When both sides contribute unique intangibles: the profit split",
        bodyHtml:
          "<p>When licensor and licensee each contribute valuable, nonroutine intangibles, neither is a routine tested party and comparable licenses rarely capture the combination, so the profit split method takes their place. Under the residual profit split the regulations describe, the combined operating profit of the relevant business activity is allocated in two steps. First, each party receives a market return on its routine contributions, its manufacturing, distribution, and support functions, measured from comparable independent companies. Second, the residual that remains, the return to the unique intangibles, is divided according to the relative value of each party's nonroutine contributions, which the regulations allow to be measured by external market benchmarks or estimated from the capitalized cost of developing the intangibles, less amortization over their useful lives, such as accumulated research and development or marketing spending.</p><p>The method follows the economics of a joint contribution more closely than any one-sided test, but it asks more of the data. It needs reliable combined financial statements for the business activity, segmented from the parties' other operations and stated on consistent accounting and in a common currency, and its result is sensitive to the measure of relative contribution: the useful lives assigned to capitalized research and marketing spending, the years included, and the treatment of spending that created no lasting value. A royalty implied by a profit split is only as reliable as those choices, and the report shows the result under the alternatives the other side will press. The same useful-life and capitalization questions arise when the <a href=\"/methods/business-valuation-approaches\">valuation approaches</a> are applied to the intangibles themselves.</p>",
      },
      {
        id: "commensurate-with-income",
        heading: "Commensurate with income and the realistic alternatives",
        bodyHtml:
          "<p>Section 482 adds a rule for intangibles that has no counterpart for goods: the income from a transfer or license of intangible property must be commensurate with the income attributable to the intangible. Under the regulations, a royalty in an arrangement covering more than one year can be adjusted in later years so that it stays commensurate with the income the intangible actually produces, and a determination that the rate was arm's length in an earlier year does not prevent an adjustment in a later one, subject to exceptions that include a rate set from an unrelated license of the same intangible and results that stayed within a band around the projections the rate was based on. A royalty that was reasonable on the projections at signing can therefore be revisited in a tax dispute once the product's actual profitability is known.</p><p>The statute also directs that a transfer of intangibles be valued on an aggregate basis, or on the basis of the realistic alternatives to the transfer, where that is the most reliable means of valuation, and the regulations build the same principle into their unspecified methods: independent parties enter a transaction only if no realistic alternative is preferable. In economic terms, the licensor would not accept a royalty lower than what it could earn by exploiting the intangible itself, and the licensee would not pay one that leaves it less than it could earn without the license, so the arm's length rate lies within the range those two alternatives bound. The OECD Guidelines add an approach for hard-to-value intangibles under which, in defined circumstances, the outcomes actually realized can be used as evidence of what the pricing should have been at the outset. Commercial litigation sets a different question: the license agreement and the claim determine whether the parties' rate is enforced, reformed, or measured against an arm's length benchmark, which is a matter of contract and fiduciary law, and later profitability matters only to the extent the agreement or the claim makes it matter.</p>",
      },
      {
        id: "royalties-in-litigation",
        heading: "How royalty rates arise in tax, commercial, shareholder, and divorce disputes",
        bodyHtml:
          "<p>In a federal <a href=\"/case-types/tax-and-transfer-pricing-dispute\">tax dispute</a> the question is whether the royalty a U.S. company paid to a foreign affiliate, or received from one, shifted income across the border, and the analysis is presented in an examination, in the Tax Court, or to the competent authorities. State tax disputes turn on the same question at the state level, for example over royalties paid to an affiliate that holds the group's trademarks or patents, where the state disallows the deduction or requires it to be added back unless the charge is shown to be at arm's length or another exception applies.</p><p>In commercial litigation an intercompany license can outlive the relationship it was written for. A division is sold and keeps using its former parent's technology under a license drafted for tax purposes, or a joint venture partner contributes intangibles in exchange for a royalty the other partner later disputes, and a <a href=\"/case-types/commercial-contract-dispute\">contract dispute</a> over the rate, the royalty base, or the audit rights follows. The arm's length rate is then evidence of a reasonable rate where the agreement is silent, ambiguous, or terminated, and the <a href=\"/services/lost-profits-and-commercial-damages\">commercial damages</a> analysis carries the difference into the claim. A <a href=\"/guides/patent-damages-reasonable-royalty-explained\">reasonable royalty for patent infringement</a> is a different measure: it asks what the parties would have agreed in a hypothetical negotiation when the infringement began, with validity and infringement assumed, and while it draws on the same kinds of comparable licenses, it answers a question the transfer pricing analysis does not, the one an <a href=\"/services/intellectual-property-damages\">intellectual property damages</a> analysis answers.</p><p>In a <a href=\"/case-types/partnership-and-shareholder-dispute\">shareholder dispute</a> the claim may be that the controlling owner moved intangibles into an entity it holds separately and then charged the operating company to use them; the arm's length rate measures how much of the royalty exceeded what an independent licensor could have charged, and the excess restates the company's earnings for the valuation or the damages claim. In a <a href=\"/case-types/divorce-and-marital-dissolution\">divorce</a>, royalties that the owner spouse's company pays to an affiliate the owner controls, sometimes offshore, reduce the income the company reports, and the economist restates them at an arm's length rate for the income available for support and for the <a href=\"/services/divorce-and-marital-financial-analysis\">marital financial analysis</a> of the business.</p>",
      },
      {
        id: "where-royalty-analyses-go-wrong",
        heading: "Where royalty analyses go wrong",
        bodyHtml:
          "<p>The recurring errors are visible on the face of a report. A rate taken from a database summary without reading the agreement behind it. Comparables drawn from a different industry, or from intangibles with very different profit potential, adopted without the profit potential test the regulations call for. Exclusive and nonexclusive, worldwide and single-country, and early-stage and proven licenses mixed in one set without adjustment. Settlement licenses treated as ordinary market transactions. A royalty base that differs between the controlled license and the comparables. A post-royalty margin test applied to a licensee that holds local intangibles of its own, or a royalty that leaves the licensee with years of losses its routine functions cannot explain. A profit split that measures relative contribution with a choice of years or useful lives that happens to favor the retaining side. A trademark royalty charged on top of a distributor's purchase price that already pays for the brand, so that the same intangible is paid for twice.</p><p>On the other side, a report that rejects every comparable license as different without proposing a better benchmark has left the rate unanswered, and a report that relies on legal ownership alone, without engaging the functions the record shows, has answered a question the tribunal may not ask. The <a href=\"/guides/how-to-rebut-an-economic-damages-report\">rebuttal guide</a> lists the questions that expose an unsupported input, the <a href=\"/services/expert-rebuttal-and-report-review\">report review</a> service describes how an opposing royalty analysis is tested one comparable and one assumption at a time, and the <a href=\"/services/transfer-pricing-expert-witness\">transfer pricing expert witness</a> page describes the affirmative analysis a royalty benchmark is built from.</p>",
      },
    ],
    faqs: [
      {
        question: "Can a royalty rate from patent litigation benchmark an intercompany license?",
        answer:
          "Only with care. A litigated reasonable royalty assumes validity and infringement and is shaped by the facts of that case, and a settlement license reflects the cost and risk of the litigation. Either can inform the analysis as one data point, but a transfer pricing benchmark rests on licenses agreed between unrelated parties for comparable rights in the ordinary course of business.",
      },
      {
        question: "Does an intercompany royalty have to change if the licensed product earns far more than projected?",
        answer:
          "For tax purposes it can. The commensurate-with-income rule lets the rate in a license covering several years be adjusted in later years to track the income the intangible actually produces, subject to exceptions the regulations list. In a commercial or shareholder dispute, the agreement and the claim decide whether later profitability matters at all.",
      },
      {
        question: "Who earns the return on an intangible that one affiliate owns and another develops?",
        answer:
          "Under the U.S. regulations the legal owner is generally treated as the owner unless that is inconsistent with the economic substance, and the developer is compensated for the functions it performs. The OECD Guidelines look to which companies perform and control the development, enhancement, maintenance, protection, and exploitation functions, so the two frameworks can allocate the return differently.",
      },
    ],
    sources: refsToSources(["TREAS_REG_1_482_4", "TREAS_REG_1_482_5", "TREAS_REG_1_482_6", "IRC_482", "OECD_TP_GUIDELINES", "IRS_APMA_REPORT_2025"]),
    related: [
      { title: "Transfer Pricing Methodology", href: "/methods/transfer-pricing-methods" },
      { title: "Transfer Pricing Disputes Explained", href: "/guides/transfer-pricing-disputes-explained" },
      { title: "Business Valuation Approaches", href: "/methods/business-valuation-approaches" },
      { title: "Transfer Pricing Expert Witness", href: "/services/transfer-pricing-expert-witness" },
    ],
  },
  // Intellectual property damages (owner request 2026-10-06). Written from the
  // economist's standpoint and neutral between patentee and accused infringer,
  // trade secret owner and accused party; no person is named and no figure,
  // award, outcome, or engagement is claimed. Statutes and decisions are
  // described, never cited inline (the registry carries them); Panduit and
  // Georgia-Pacific are named as proper nouns, the way Daubert and Frye are.
  {
    slug: "patent-damages-reasonable-royalty-explained",
    title: "Patent Damages Explained: Reasonable Royalty, Lost Profits, and Apportionment",
    metaTitle: "Patent Damages and the Reasonable Royalty",
    metaDescription: "How patent damages are measured: lost profits on sales the patentee lost, a reasonable royalty from a hypothetical negotiation, and apportionment to the patent.",
    tldr:
      "Patent damages compensate the patent owner for infringement, and the Patent Act sets their floor: damages adequate to compensate for the infringement, but never less than a reasonable royalty for the use the infringer made of the invention, together with interest and costs. A patentee that would have made the infringer's sales can claim the profits it lost on them, including price erosion and certain related sales, if it proves it would have made them; every patentee can claim a reasonable royalty, the license fee a willing licensor and a willing licensee would have agreed to in a hypothetical negotiation on the date the infringement began. Both measures turn on apportionment, because the damages must reflect the value of the patented invention and not the unpatented features of the product it sits in. This guide explains where patent cases are heard and how the damages period is set, how lost profits and the reasonable royalty are built, how design patents differ, what a patent damages expert does for the patentee or the accused infringer, and where the analysis is contested.",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-10-06",
    dateModified: "2026-10-06",
    sections: [
      {
        id: "what-patent-damages-compensate",
        heading: "What patent damages compensate",
        bodyHtml:
          "<p>Section 284 of the Patent Act directs the court to award a patent owner who proves infringement damages adequate to compensate for the infringement, but in no event less than a reasonable royalty for the use made of the invention by the infringer, together with interest and costs as fixed by the court. The measure is the patentee's loss: the difference between its position after the infringement and the position it would have been in had the infringer not infringed. For a utility patent, which protects how a product or process works, the infringer's own profits are not a separate remedy; Congress amended the statute in 1946 so that only damages are recoverable, and the infringer's gains matter as evidence of what the patentee lost or of what a license would have been worth. A design patent, which protects how an article looks, carries an additional remedy, the infringer's total profit, which the design patent section below explains.</p><p>Within that floor the patentee chooses its theory, and the two measures can be combined. A patentee that competes in the market can claim the profits it lost on the sales it would have made but for the infringement and a reasonable royalty on the infringing sales it cannot show it would have made; a patentee that licenses rather than sells, or that cannot prove lost sales, ordinarily recovers a reasonable royalty on all of them. The court may increase the damages up to three times the amount found, but enhancement is a discretionary sanction the Supreme Court has described as generally reserved for egregious infringement behavior, decided by the court and separate from the economic measure of the loss. The economist measures the compensatory amount and the prejudgment interest on it, at the rate and compounding the court adopts, and the statute itself provides that the court may receive expert testimony as an aid to the determination of damages or of what royalty would be reasonable.</p>",
      },
      {
        id: "where-patent-cases-are-heard",
        heading: "Where patent cases are heard and when damages run",
        bodyHtml:
          "<p>A <a href=\"/case-types/intellectual-property-infringement\">claim for patent infringement</a> arises under federal law, and the federal courts have exclusive jurisdiction over it: no court of any state, the District of Columbia, or a territory may hear a claim for relief arising under the patent laws, and the same is true of copyright claims. A claim between private parties is heard in a federal district court, while the owner's remedy for an invention used or manufactured by or for the United States without a license is an action against the United States in the Court of Federal Claims for reasonable and entire compensation. Appeals go to the U.S. Court of Appeals for the Federal Circuit rather than to the regional circuit that covers the district, from the territorial district courts as well as the others, so the Federal Circuit's damages decisions govern patent cases in every district. A dispute over the royalties owed under a license is different: it is usually a contract claim governed by state law, which a state court can hear, and the economist measures it under the license's terms rather than under the patent statute, although once an infringement claim is joined with it the case belongs in federal court.</p><p>Three rules fix the period the damages can cover. No recovery is had for infringement committed more than six years before the complaint or counterclaim for infringement was filed. Where the patentee or its licensees sold patented articles without marking them with the patent number, or with an internet address that associates the article with the number, damages run only from the date the infringer was notified of the infringement and continued to infringe, and filing the lawsuit is itself notice. And the reasonable royalty is negotiated, hypothetically, as of the date the infringement began, which can fall before the period for which damages can be collected: the six-year limit and the marking rule restrict what is recoverable without moving the date on which the license would have been agreed. The economist builds the schedule of infringing sales for the recoverable period from the infringer's records, by product and by period, and keeps the start of the infringement, the notice date, and the six-year limit visible in it, since each is often disputed.</p>",
      },
      {
        id: "lost-profits",
        heading: "Lost profits: the sales the patentee would have made",
        bodyHtml:
          "<p>To recover lost profits, the patentee must show that but for the infringement it would have made some or all of the infringer's sales, or made its own sales at a higher price, and the loss must have been reasonably foreseeable. The usual proof follows four factors from the Panduit decision: demand for the patented product, the absence of acceptable noninfringing substitutes, the patentee's manufacturing and marketing capability to exploit the demand, and the amount of profit it would have made. The factors are a common route rather than the only one. Where acceptable substitutes exist and several competitors share the market, the Federal Circuit has accepted a market share approach, under which the patentee claims the share of the infringing sales that matches its share of the market and a reasonable royalty on the rest.</p><p>The but-for market has to be reconstructed as it would have been, not as either side would like it. An acceptable noninfringing alternative that the infringer could have adopted counts against the claim even if it was not on the market during the infringement, provided it was available, because a rational competitor facing the patent would have switched to it rather than leave the market. The lost sales must fit within the patentee's capacity to make and sell them, and the profit on them is incremental: the added revenue less the costs that would have risen with the added volume, such as materials, direct labor, commissions, and freight, with the fixed costs that would not have changed left out. Lost sales of the patentee's own competing product can be recovered even if that product does not practice the patent, where the infringement caused them and the loss was foreseeable, while unpatented items sold with the patented product count only if they function together with it as a unit, not merely because customers buy them together.</p><p>Price erosion is the profit the patentee lost because it charged less than it would have without the infringer's competition. The claim is an economic counterfactual: at the higher but-for price the patentee would have sold fewer units, so the analysis has to estimate how demand in the market responds to price, from the sales history, customer evidence, or pricing studies, rather than apply the higher price to every unit actually sold. The same discipline applies to accelerated market entry, lost follow-on sales, and other projected losses, and the <a href=\"/methods/lost-profits-but-for-analysis\">lost profits but-for analysis</a> page describes the before-and-after and yardstick methods that commercial damages share.</p>",
      },
      {
        id: "the-reasonable-royalty",
        heading: "The reasonable royalty: a hypothetical negotiation",
        bodyHtml:
          "<p>Every patentee is entitled to at least a reasonable royalty, and the courts measure it through a hypothetical negotiation: the license a willing licensor and a willing licensee would have agreed to just before the infringement began, had both been reasonably and voluntarily trying to reach an agreement. The negotiation is a construct with fixed premises. The parties are assumed to know that the patent is valid and infringed, so the discount a real licensee would demand for the risk that the patent fails is absent; they are presumed to know the facts surrounding the infringement as of its start; and the licensee is expected to keep a reasonable profit after paying the royalty. The courts also recognize an analytical method, which takes the infringer's own projections of profit for the infringing product at the time the infringement began, subtracts the infringer's usual or acceptable net profit from that projection, and treats the remainder as the royalty.</p><p>The framework courts commonly use to organize the evidence is the list of fifteen factors from the Georgia-Pacific decision. They include the royalties the patentee has received for licensing the patent in suit; the rates the licensee has paid for comparable patents; the nature and scope of the license, exclusive or not and restricted or not; the licensor's policy of licensing or of keeping the invention to itself; the commercial relationship between the parties, such as whether they compete; the effect of the invention on sales of other products; the duration of the patent and the term of the license; the profitability, commercial success, and popularity of products made under the patent; the advantages of the invention over earlier methods; the nature of the invention and the benefits to those who have used it; the extent of the infringer's use; the share of profit or price customary in the business for the use of comparable inventions; the portion of the profit attributable to the invention as distinguished from unpatented elements, the manufacturing process, business risks, or features the infringer added; the opinion testimony of qualified experts; and, finally, the amount the parties would have agreed upon in the negotiation itself. The factors are not a formula and carry no fixed weights. A report that recites all fifteen and labels each as raising or lowering the rate without tying it to evidence explains little; one that identifies the factors the record actually informs, usually the comparable licenses, the profit attributable to the invention, the parties' competitive relationship, and the alternatives available to the infringer, and quantifies each, can be tested.</p><p>The economics of the negotiation set a range. The licensor would not accept less than what licensing the infringer would cost it, which for a patentee that competes includes the profit it expects to lose to a licensed competitor; the licensee would not pay more than the invention is worth to it over its next-best alternative, often the cost and delay of designing around the patent or of switching to an acceptable noninfringing substitute. Where the infringer could have switched cheaply, the royalty is constrained by that cost; where no acceptable alternative existed, it can approach the incremental profit the invention made possible. The royalty can be a running rate per unit or a percentage of revenue, or a lump sum for the whole period, and the form matters when licenses are compared, since a lump sum allocates the risk of future sales between the parties differently than a running royalty does.</p>",
      },
      {
        id: "apportionment-and-comparable-licenses",
        heading: "Apportionment, the royalty base, and comparable licenses",
        bodyHtml:
          "<p>The royalty has to compensate for the patented invention and nothing else. When the accused product has many features and the patent covers one of them, applying a rate to the price of the whole product risks paying the patentee for features it did not invent, so the royalty is often built on the smallest salable patent-practicing unit, and where that unit itself carries valuable unpatented features, the analysis still has to separate their value, because the damages must be tied to the invention's footprint in the market. The base and the rate apportion together: the entire value of a multi-component product can be claimed without further apportionment only under the entire market value rule, a narrow exception that applies when the patented feature drives the demand for the whole product, and otherwise a whole-product base is acceptable only where the rate does the apportioning, as with comparable licenses priced on the same base. The Federal Circuit has rejected a rule that every damages model must begin with the smallest salable patent-practicing unit, and it has held that using the accused product as the royalty base and apportioning through the rate is an acceptable methodology, so long as the apportionment is adequate and reliable; a small rate applied to a large base without evidence tying the rate to the invention does not cure the problem. The Federal Circuit has also held that the 25 percent rule of thumb, which assigned the patentee a fixed share of the infringer's expected profit, is a fundamentally flawed tool whose results are inadmissible because it does not tie the royalty to the facts of the case.</p><p>Apportionment is done with evidence. The record may support it through the comparable licenses themselves, if they priced a similar technology in a similar product; through the infringer's own documents, such as feature-level cost, pricing, or engineering analyses; through consumer surveys, often a conjoint study designed by a survey expert, that estimate how much buyers value the patented feature relative to others; or through the price premium of products with and without the feature. Each method has weaknesses the other side will press, and the economist states which inputs come from other experts, such as the technical expert who testifies that a feature practices the claims or that an alternative was available and acceptable.</p><p>Comparable licenses are often the strongest evidence of the rate and the most contested. A license is probative only to the extent it is comparable in the technology, the rights granted, and the economic circumstances, and the report has to account for the differences: a portfolio license covering many patents, a cross license in which each side pays partly with its own patents, a lump sum that has to be converted into a rate with assumptions about the licensee's expected sales, or a license granted to settle litigation, whose terms can reflect the cost and risk of the case as much as the value of the patent. Sitting en banc in 2025, the Federal Circuit held that a damages expert's testimony that earlier lump-sum licenses reflected an agreed per-unit rate was not based on sufficient facts or data, because the licenses did not show that the licensees had agreed to that rate, and it described the court's reliability determination under Rule 702 as an essential prerequisite to the jury's weighing of the testimony. The <a href=\"/insights/what-license-agreements-add-to-an-ip-damages-claim\">license agreements post</a> explains what each license in the record can and cannot show.</p>",
      },
      {
        id: "design-patents",
        heading: "Design patents and the infringer's total profit",
        bodyHtml:
          "<p>A design patent protects the ornamental design of an article of manufacture rather than how the article works, and the Patent Act gives its owner a remedy a utility patentee does not have: whoever applies the patented design, or a colorable imitation of it, to an article of manufacture for sale, or sells such an article, is liable to the owner to the extent of its total profit. The calculation has two steps: identify the article of manufacture to which the design was applied, and compute the infringer's total profit made on that article. The Supreme Court has held that in a multi-component product the article can be the end product sold to the consumer or a component of it, so the identification of the article is often the central economic dispute, followed by which costs may be deducted in computing the profit. The owner keeps the general damages remedy as well, including a reasonable royalty or lost profits, but cannot recover the same profit twice, and the economist commonly computes each available measure so the choice can be made on the record.</p>",
      },
      {
        id: "what-the-expert-does",
        heading: "What a patent damages expert does",
        bodyHtml:
          "<p>A <a href=\"/services/intellectual-property-damages\">patent damages expert</a> builds the measure from the record, and the work follows the same sequence for the patentee and for the accused infringer. It begins with the products: which of the infringer's products are accused, which of the patentee's products practice the patent or compete with the accused products, and how each is sold. The infringer's sales, pricing, and cost data for the accused products, by unit, period, and customer, establish the royalty base and the volumes; the patentee's financial and capacity records establish what it could have sold and at what incremental profit; and the licenses each side has granted or taken, the files from any licensing negotiations, and the infringer's internal analyses of the technology's value supply the evidence for the rate. The expert relies on the technical expert for what the claims cover, which features practice them, and whether an alternative was acceptable and available, and says so in the report. The sales and cost data are usually produced under a protective order that limits who may see them, which shapes how the report presents them.</p><p>The expert then computes the measures the case supports, often lost profits on the sales the patentee can show it would have made and a royalty on the rest, carries them through the damages period with the notice and limitation dates applied, adds prejudgment interest on the basis the court adopts, and tests how sensitive the result is to the inputs the other side will contest. The disclosure rules require a written report that states every opinion and its basis, and in a patent case the schedule usually follows the court's construction of the claims, since the meaning of the claims decides which products infringe and which alternatives were noninfringing. Much of the work is responsive: the opposing expert has made the same choices differently, and the report has to show what the result is under the other side's base, rate, and alternatives, and why each was accepted or rejected. The <a href=\"/guides/expert-witness-disclosure-rules\">expert disclosure guide</a> and the <a href=\"/guides/federal-vs-state-court-daubert\">federal versus state court guide</a> describe the rules that govern the report and its admission.</p>",
      },
      {
        id: "where-the-analysis-is-contested",
        heading: "Where patent damages analyses are contested",
        bodyHtml:
          "<p>The disagreements between patent damages experts fall into a short list, and nearly all of them are visible on the face of the reports. The base: a royalty applied to the whole product when the patent covers one feature and nothing in the rate apportions it, or a smallest salable patent-practicing unit that still carries valuable unpatented features. The rate: licenses offered as comparable that differ in technology or terms, a lump sum converted to a running rate on unsupported volume assumptions, settlement licenses treated as ordinary market transactions, or a rate taken from a rule of thumb rather than the facts. The alternatives: a design-around the record does not show was available or acceptable, or, on the other side, a claimed absence of substitutes that ignores products customers actually bought. The lost sales: a market defined to exclude the substitutes, capacity assumed rather than shown, or profit computed on average rather than incremental costs. The period: damages counted before notice where the patentee's products were not marked, or beyond the six-year limit.</p><p>Each of these can be tested against the record, and the Federal Circuit's decisions make many of them questions of admissibility as well as weight. The <a href=\"/guides/how-to-rebut-an-economic-damages-report\">rebuttal guide</a> lists the questions that expose an unsupported input in any economic report, the <a href=\"/services/expert-rebuttal-and-report-review\">report review</a> service describes how an opposing analysis is examined one choice at a time, and the <a href=\"/compare/lost-profits-vs-reasonable-royalty\">lost profits versus reasonable royalty</a> comparison sets the two measures side by side.</p>",
      },
      {
        id: "when-to-retain",
        heading: "When to bring in the economist and what to gather",
        bodyHtml:
          "<p>The earlier the <a href=\"/services/intellectual-property-damages\">intellectual property damages economist</a> reads the record, the more the damages theory can shape discovery rather than react to it. The first requests are usually the infringer's unit sales, revenue, and cost data for the accused products and the patentee's for its own; the licenses each side has signed for the patent in suit and for comparable technology, with the negotiation files; the marking and notice records; the parties' business plans, forecasts, and market studies from around the date the infringement began; the documents on any design-around the infringer considered or adopted; and the technical expert's views on the alternatives. The <a href=\"/methods/reasonable-royalty-analysis\">reasonable royalty methodology</a> page lays out the steps the royalty analysis follows, and the <a href=\"/services/lost-profits-and-commercial-damages\">lost profits and commercial damages</a> service describes the related commercial work.</p>",
      },
    ],
    faqs: [
      {
        question: "Can a patent owner that does not sell products recover lost profits?",
        answer:
          "Ordinarily not, because lost profits require proof of sales the owner would have made but for the infringement. A licensing company, or an owner that neither practices the patent nor sells a competing product, recovers a reasonable royalty, which the statute sets as the floor for every patentee and which is measured by the license the parties would have agreed to when the infringement began.",
      },
      {
        question: "Is the reasonable royalty the same as what the parties discussed before the lawsuit?",
        answer:
          "Not necessarily. Earlier offers and negotiations are evidence, but the hypothetical negotiation assumes what real negotiators did not know: that the patent is valid and infringed. A rate offered while validity was uncertain, or in the shadow of litigation, can understate or overstate what that assumption produces, so the report explains how each real negotiation bears on the rate.",
      },
      {
        question: "How far back can patent damages reach?",
        answer:
          "No further than six years before the complaint or counterclaim was filed, and where patented products were sold unmarked, only from the date the infringer was notified, which the lawsuit itself provides. The date of the hypothetical negotiation can still be earlier, at the start of the infringement, because the limits restrict what is collected, not when the license would have been struck.",
      },
    ],
    sources: refsToSources([
      "PATENT_284",
      "PATENT_286",
      "PATENT_287",
      "PATENT_289",
      "JURISDICTION_1338",
      "FEDERAL_CIRCUIT_1295",
      "USPTO_PATENT_ESSENTIALS",
      "ARO_MANUFACTURING",
      "PANDUIT",
      "STATE_INDUSTRIES_MOR_FLO",
      "RITE_HITE",
      "GRAIN_PROCESSING",
      "GEORGIA_PACIFIC",
      "LUCENT_GATEWAY",
      "UNILOC",
      "LASERDYNAMICS",
      "CSIRO_CISCO",
      "EXMARK",
      "ECOFACTOR_GOOGLE",
      "SAMSUNG_V_APPLE",
      "HALO_ELECTRONICS",
      "GOVERNMENT_USE_1498",
      "FRE_702",
      "FRCP_26",
    ]),
    related: [
      { title: "Reasonable Royalty Methodology", href: "/methods/reasonable-royalty-analysis" },
      { title: "Lost Profits vs. Reasonable Royalty", href: "/compare/lost-profits-vs-reasonable-royalty" },
      { title: "Trade Secret Damages Explained", href: "/guides/trade-secret-damages-explained" },
      { title: "Lost Profits and Commercial Damages", href: "/services/lost-profits-and-commercial-damages" },
      { title: "Intellectual Property Damages", href: "/services/intellectual-property-damages" },
      { title: "Intellectual Property Infringement", href: "/case-types/intellectual-property-infringement" },
    ],
  },
  {
    slug: "trade-secret-damages-explained",
    title: "Trade Secret Damages Explained: Actual Loss, Unjust Enrichment, and Reasonable Royalty",
    metaTitle: "Trade Secret Misappropriation Damages",
    metaDescription: "Trade secret damages cover the owner's actual loss and the misappropriator's unjust enrichment, or a reasonable royalty instead; here is how each is measured.",
    tldr:
      "Trade secret damages compensate the owner of confidential business information that was acquired, used, or disclosed by improper means. Under the federal Defend Trade Secrets Act and the state statutes modeled on the Uniform Trade Secrets Act, the owner can recover its actual loss and the misappropriator's unjust enrichment to the extent the two do not overlap, or, in place of both, a reasonable royalty for the unauthorized use or disclosure, and exemplary damages of up to twice that award can be added where the misappropriation was willful and malicious. Every measure shares one limit: it runs only for the period the information deserved protection, plus any head start the misappropriator kept over competitors who did the work honestly. This guide explains where trade secret claims are heard, how each measure is built, how the period is set, what a trade secret damages expert does for the owner or the accused party, and where the analysis is contested.",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-10-06",
    dateModified: "2026-12-24",
    sections: [
      {
        id: "what-a-trade-secret-is",
        heading: "What a trade secret is and what misappropriation means",
        bodyHtml:
          "<p>A trade secret is financial, business, scientific, technical, economic, or engineering information, such as a formula, a process, source code, a customer list, pricing data, or a design, that derives independent economic value, actual or potential, from not being generally known to, or readily ascertainable through proper means by, others who could profit from it, and that its owner has taken reasonable measures to keep secret. Unlike a patent, it has no fixed term: protection lasts as long as those conditions hold and ends when any of them fails. Misappropriation is the acquisition of a trade secret by someone who knows or has reason to know it was acquired by improper means, such as theft, bribery, misrepresentation, breach of a duty to maintain secrecy, or espionage, or its disclosure or use without consent by someone who acquired it improperly or under a duty to keep it confidential. Reverse engineering and independent derivation are not improper means, which matters for damages as much as for liability: the time and cost an honest competitor would have needed to reach the same information bound the advantage the misappropriator gained.</p><p>Whether information qualifies, whether it was misappropriated, and by whom are questions for the fact finder on evidence the economist does not supply. The economist's question is what the misappropriation was worth, and the answer depends on which secrets are found to qualify, so the analysis is built secret by secret, or in groups that match how the claims will be decided, rather than as a single figure that fails if the fact finder accepts only some of them.</p>",
      },
      {
        id: "where-claims-are-heard",
        heading: "Federal and state law, and where the claims are heard",
        bodyHtml:
          "<p>An owner whose trade secret relates to a product or service used in, or intended for use in, interstate or foreign commerce can <a href=\"/case-types/intellectual-property-infringement\">sue under the Defend Trade Secrets Act</a>, and the federal district courts have original jurisdiction of those claims. The federal statute does not preempt or displace state law, and most states, along with the District of Columbia, Puerto Rico, and the U.S. Virgin Islands, have enacted a version of the Uniform Trade Secrets Act, so federal and state claims are often pleaded together; a state that has not enacted the uniform act applies its own statute or the common law. The uniform act displaces the state's conflicting tort and restitution claims for misappropriation but leaves contract remedies in place, so a claim for breach of a confidentiality or nondisclosure agreement can run alongside it, with damages measured under the contract.</p><p>A case with only state-law claims is usually heard in the state's courts, in a business or commercial division where the state has one, unless the parties' diverse citizenship brings it within federal jurisdiction, and federal and state claims together can be heard in federal court. Appeals follow the ordinary route, to the regional federal circuit or to the state's appellate courts; an appeal in a trade secret case brought in a district court goes to the Federal Circuit only when the case also includes a claim or compulsory counterclaim arising under the patent laws. A federal claim must be brought within three years after the misappropriation was discovered or reasonably should have been, the uniform act sets the same period, and under both a continuing misappropriation is a single claim. The uniform act also directs the court to preserve the secrecy of an alleged trade secret by reasonable means, such as protective orders and sealed records, and the economist usually works under a protective order that limits who may see the other side's financial and technical records.</p>",
      },
      {
        id: "actual-loss",
        heading: "Actual loss: what the owner lost",
        bodyHtml:
          "<p>Actual loss is measured from the owner's side. Its most common form is lost profits: the sales, customers, or contracts the owner would have kept or won but for the misappropriation, priced at the incremental profit they would have earned, with the causal link to the misappropriation shown rather than assumed, since a competitor's gains can have many sources. Price erosion, where the owner cut prices to meet a competitor using its own information, and lost licensing income, where the owner licensed or would have licensed the information, are measured the same way. Where the misappropriation destroyed the secret, by publishing it or putting it into general use, the loss can extend, where the governing law allows, to the value the secret had when it was destroyed, measured with the <a href=\"/methods/business-valuation-approaches\">valuation approaches</a> applied to an intangible asset, and future losses are reduced to <a href=\"/methods/present-value-and-discounting\">present value</a> at a rate that reflects their risk.</p><p>The analysis has to separate the effect of the misappropriation from the ordinary forces of competition. A former employee who joins a competitor brings general skill and knowledge along with any secrets, a competitor's products may succeed for reasons of their own, and the market may have moved. The before-and-after and yardstick methods of the <a href=\"/methods/lost-profits-but-for-analysis\">but-for analysis</a> apply, with the added task of tying each lost sale or customer to the secrets at issue, and the loss is limited to the period in which the information was entitled to protection plus any head start the misappropriator kept, which the section on the damages period below explains.</p>",
      },
      {
        id: "unjust-enrichment",
        heading: "Unjust enrichment: what the misappropriator gained",
        bodyHtml:
          "<p>Unjust enrichment is measured from the other side: the benefit the misappropriator obtained from the secret that the owner's actual loss does not already capture. Both statutes allow the two to be recovered together, but not for the same item, so the damages schedule shows where the measures overlap and removes the overlap: a sale the owner lost and the misappropriator made is counted once, as the owner's lost profit or as the misappropriator's profit, not as both. The forms of enrichment follow from how the secret was used. Where it went into products the misappropriator sold, the measure can be the profit on those sales attributable to the secret, which requires apportioning the profit between the secret and the misappropriator's own contributions, such as its other technology, its brand, and its sales force. Where it saved research and development, the measure can be the costs the misappropriator avoided and the time it saved, valued as of the misappropriation; the commentary to the uniform act cites liability imposed for development cost savings even for a product that was never marketed. Whether the federal statute allows avoided costs depends on the circuit: the Second and Seventh Circuits allow them as unjust enrichment only where the misappropriation harmed the owner beyond its actual loss, for example by diminishing the secret's value to the owner, while the Fifth Circuit has declined to require that showing and removes any overlap with an injunction against further use instead, so counsel confirms the rule that governs.</p><p>Avoided costs raise their own questions: whose costs are measured, the owner's actual development spending, dead ends included, or what the misappropriator would have had to spend, which is not always the same; whether the misappropriator would have spent them at all or would have taken a different path; how the time saved is valued, often as the earlier profits the misappropriator earned by reaching the market sooner; and whether the costs saved overlap with profits already claimed. The economist states the basis for each choice and presents the alternatives the record supports, since which measure fits depends on the governing law and on how the secret was used.</p>",
      },
      {
        id: "the-reasonable-royalty",
        heading: "The reasonable royalty in a trade secret case",
        bodyHtml:
          "<p>In place of the other measures, the owner can ask for a reasonable royalty for the misappropriator's unauthorized disclosure or use of the secret, and the commentary to the uniform act requires competent evidence of the amount. The royalty is usually built as a hypothetical negotiation between the owner and the misappropriator at the time of the misappropriation, organized by the factors developed in patent cases and adapted to the differences: the negotiation assumes the information is the protected secret the fact finder found it to be; the license would cover the period the secret would have stayed secret or the head start would have lasted, not a fixed statutory term; and the parties' realistic alternatives, including independent development and reverse engineering with their cost and time, set the bounds of the bargain. The royalty is often the measure where the secret was used but the owner's loss and the misappropriator's gain are hard to isolate, and the <a href=\"/methods/reasonable-royalty-analysis\">reasonable royalty methodology</a> page describes the steps.</p><p>The statutes also allow a royalty of a different kind. In exceptional circumstances that make an injunction inequitable, such as a material and prejudicial change of position by a user who acquired the secret in good faith before learning of the misappropriation, a court can let the use continue on payment of a reasonable royalty for no longer than the period for which the use could have been prohibited. That royalty order regulates future use; the damages royalty compensates for past use, and the commentary to the uniform act explains that the two cannot be awarded for the same conduct.</p>",
      },
      {
        id: "the-damages-period",
        heading: "The damages period, the head start, and exemplary damages",
        bodyHtml:
          "<p>Every measure is limited in time. The commentary to the uniform act places the recoverable period within the time the information was entitled to protection as a trade secret, plus any additional period in which the misappropriator kept an advantage over good-faith competitors because of the misappropriation. The end of that period is an economic question with factual inputs: when the information became public, for example through a patent publication or a product that revealed it; how long a competitor working honestly would have needed to develop or reverse engineer it; and how long the advantage the secret conferred would have lasted in the market. The economist presents the period the evidence supports, often with alternatives tied to the competing views of the technical experts, because the length of the period can move the result as much as the margin or the rate.</p><p>Where the misappropriation was willful and malicious, the court may award exemplary damages of up to twice the compensatory award and may award attorney's fees, under the federal statute and under the uniform act, though some state enactments, such as Texas's, give the exemplary award to the fact finder. Either way the award turns on the defendant's conduct and is not part of the economic measure; the economist's work is the compensatory amount, with prejudgment interest where the governing law provides it.</p>",
      },
      {
        id: "what-the-expert-does",
        heading: "What a trade secret damages expert does",
        bodyHtml:
          "<p>A <a href=\"/services/intellectual-property-damages\">trade secret damages expert</a> measures the value of the misappropriation for whichever side retains the expert, the owner or the party accused of taking the information, and the method is the same either way. The work starts with the definition of the secrets at issue, taken from the pleadings, the owner's identification of its secrets, and the technical experts, and with the timeline: when the information was developed, when and how it was taken, when the accused products or services were launched, and when the information became public, if it did. The owner's records show its investment in developing the secret, the products and customers the secret supports, and its sales and margins before and after the misappropriation; the accused party's records show its development history, its own spending on the same work, its sales of the accused products, and the costs of producing them. Licensing evidence, if the owner licensed the secret or the industry licenses similar know-how, supplies benchmarks for a royalty.</p><p>The expert computes each measure the claims support, actual loss, unjust enrichment net of any overlap, and a royalty in the alternative, for the secrets the fact finder may find and for the periods the evidence supports, so that the result does not fail if the fact finder accepts only part of the owner's case. The report has to engage the other side's analysis: for the owner, the alternative explanations for the competitor's success; for the accused party, the evidence of use the owner relies on. The <a href=\"/knowledge/expert-witness-testimony-guide\">expert witness testimony guide</a> describes how the report, the deposition, and the trial presentation fit together.</p>",
      },
      {
        id: "where-the-analysis-is-contested",
        heading: "Where trade secret damages analyses are contested",
        bodyHtml:
          "<p>The disputes recur. Scope: a damages figure computed for all the asserted secrets together, which cannot be adjusted when the fact finder finds that only some qualified or were used. Causation: lost sales attributed to the misappropriation without accounting for the competitor's own products, people, and prices, or, on the other side, an analysis that attributes nothing to information the record shows was used. Double counting: the owner's lost profits and the misappropriator's profits on the same sales both claimed, or avoided development costs claimed on top of profits that already reflect them. Avoided costs: the owner's full historical spending, dead ends included, treated as the cost the misappropriator saved, or the opposite, a claim that the misappropriator would have spent nothing. The period: a head start measured to the date of trial rather than to the date an honest competitor would have caught up, or a period cut short by assuming the information was readily ascertainable when the record shows otherwise. Apportionment: profits on a product that uses the secret claimed in full when the product's success rests on other features as well.</p><p>Each of these can be tested against the record. The <a href=\"/guides/how-to-rebut-an-economic-damages-report\">rebuttal guide</a> lists the questions that expose an unsupported input in any economic report, and the <a href=\"/services/expert-rebuttal-and-report-review\">report review</a> service describes how an opposing damages analysis is examined one assumption at a time.</p>",
      },
      {
        id: "when-to-retain",
        heading: "When to bring in the economist and what to gather",
        bodyHtml:
          "<p>Trade secret cases often begin with a request for a temporary restraining order or a preliminary injunction, and the economist's early work can address whether the harm can be measured in money, which bears on that request, as well as the damages the case will later require. The first records to gather are the owner's development files and spending on the secrets at issue; the timeline of access, departures, and launches; sales, customer, and margin data for the affected products on both sides; the accused party's development records and budgets; any licenses of the secrets or of similar know-how; the confidentiality, nondisclosure, and employment agreements; and the public disclosures that bear on how long the information stayed secret. The <a href=\"/compare/lost-profits-vs-reasonable-royalty\">lost profits versus reasonable royalty</a> comparison explains how the measures relate, and the <a href=\"/guides/patent-damages-reasonable-royalty-explained\">patent damages guide</a> describes the royalty framework the trade secret royalty borrows.</p>",
      },
    ],
    faqs: [
      {
        question: "Can a trade secret owner recover both its own lost profits and the defendant's profits?",
        answer:
          "Yes, to the extent they do not overlap. The federal statute and the uniform act both allow the owner's actual loss together with the misappropriator's unjust enrichment that the loss does not already account for, so a sale the owner lost and the defendant made counts once, while profits the defendant earned from customers the owner would never have served can be added.",
      },
      {
        question: "How long does a trade secret damages period last?",
        answer:
          "For as long as the information would have remained protected, plus any head start the misappropriator kept over honest competitors. The end date usually turns on when the information became public or how long independent development or reverse engineering would have taken, which is why the period is often presented under alternative assumptions.",
      },
      {
        question: "What happens to the damages if only some of the claimed trade secrets are found to qualify?",
        answer:
          "The damages have to follow the secrets actually found to qualify and to have been misappropriated. An analysis that values the asserted secrets only as a group can leave the fact finder with no supported figure, so the report should show the measure for each secret, or for groups that track how the claims will be decided.",
      },
    ],
    sources: refsToSources([
      "DTSA_1836",
      "DTSA_1838",
      "DTSA_1839",
      "UNIFORM_TRADE_SECRETS_ACT",
      "USPTO_TRADE_SECRET_POLICY",
      "FEDERAL_CIRCUIT_1295",
      "GEORGIA_PACIFIC",
      "SYNTEL_TRIZETTO",
      "MOTOROLA_HYTERA",
      "CSC_TATA",
      "TEXAS_UTSA_134A",
      "DIVERSITY_1332",
    ]),
    related: [
      { title: "Head Start Damages", href: "/methods/head-start-damages" },
      { title: "Reasonable Royalty Methodology", href: "/methods/reasonable-royalty-analysis" },
      { title: "Patent Damages Explained", href: "/guides/patent-damages-reasonable-royalty-explained" },
      { title: "Lost Profits vs. Reasonable Royalty", href: "/compare/lost-profits-vs-reasonable-royalty" },
      { title: "Lost Profits and Commercial Damages", href: "/services/lost-profits-and-commercial-damages" },
      { title: "Intellectual Property Damages", href: "/services/intellectual-property-damages" },
      { title: "Intellectual Property Infringement", href: "/case-types/intellectual-property-infringement" },
      { title: "Trade Secret and Unfair Competition Cases", href: "/case-types/trade-secret-and-unfair-competition" },
    ],
  },
  // Wave 6 (2026-10-12), editorial batch 6. Written from the economist's
  // standpoint for whichever side holds the opposing report; no person,
  // figure, or outcome is named.
  {
    slug: "how-to-read-an-opposing-economists-report",
    title: "How to Read an Opposing Economist's Report",
    metaDescription: "An opposing economist's report is read in a fixed order, schedules first, so every input can be traced to a source; here is that order and what to mark.",
    tldr:
      "Reading an opposing economist's report is a different task from rebutting it. The reading comes first, it is done by counsel or by the retained economist, and its product is a short list: the inputs that drive the total, the source each one rests on or lacks, the records the report did not consider, and the questions that follow. Done in a fixed order, from the summary schedule back through each input to the records list, the reading takes a report of any length apart into a handful of choices that can be tested one at a time. This guide sets out that order, what to mark at each step, how to separate the method from the inputs, and what the reading should produce before any decision about a rebuttal report is made.",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-10-12",
    dateModified: "2026-10-12",
    sections: [
      {
        id: "start-with-the-schedules",
        heading: "Start with the schedules, not the narrative",
        bodyHtml:
          "<p>The narrative of a damages report explains; the schedules calculate. A reader who starts at page one reads the economist's account of the case, the qualifications, and the method before reaching the numbers, and by then the framing has done its work. Start instead at the summary schedule, usually the last exhibit, which states the total and divides it into its components: past and future lost earnings, fringe benefits, household services, and whatever else the claim carries. Note which component is largest, because the inputs behind it are the ones that matter, and note the split between past and future loss, because the future portion is where the growth, worklife, and discount assumptions live and the past portion is where the record either supports the figures or does not.</p><p>From the summary, work back to the schedule that produces each component. A well built report has one schedule per component, each showing the year, the but-for earnings, the actual or expected earnings, the difference, and the present value factor, with a total that ties to the summary. The <a href=\"/insights/components-of-an-economic-damages-report\">components of an economic damages report</a> post lists what each schedule should contain. A report whose schedules do not tie to its summary, or that presents a total with no schedules at all, has told the reader the first thing worth knowing about it.</p>",
      },
      {
        id: "the-records-list-and-the-assumptions",
        heading: "The records list and the assumptions page",
        bodyHtml:
          "<p>Every report built for litigation lists the materials the economist considered, and federal practice requires that list in the written disclosure. Read it against the production. Records that were produced but do not appear on the list were not considered, and the report's figures cannot reflect them; records on the list that have not been produced to the other side are a discovery item before they are anything else. A list that names the complaint, a deposition transcript, and a few years of wage forms, for a claim that turns on a self-employed person's business, tells the reader where the earnings base came from before the base is examined.</p><p>The assumptions page is read the same way. Mark each assumption as one of three things: a fact the record supports, a fact the economist was told by counsel or the plaintiff, or a choice the economist made from published data. The report should say which, and where it does not, the deposition will have to. An assumed retirement age, a promotion that had not occurred, a return-to-work date, a household size, and a post-event earning level are the usual entries, and the <a href=\"/guides/expert-witness-disclosure-rules\">disclosure rules guide</a> explains why an assumption supplied by counsel is not improper but has to be identified as such.</p>",
      },
      {
        id: "trace-each-input-to-its-source",
        heading: "Trace each input to its source",
        bodyHtml:
          "<p>The core of the reading is a table the reader builds, one row per input: the earnings base, the growth rate, the worklife horizon, the discount rate, the fringe benefit rate, the post-event earnings, and, in a death case, the personal consumption percentage. For each row, record the figure the report used, the record or published series it came from, the year or edition of that series, and whether the report explains the choice. Most of the rows will be filled in from the report's own text; the rows that cannot be filled in are the findings.</p><p>Each input has a known set of acceptable sources and a known set of questions. The earnings base should come from the wage forms, tax returns, and pay records, and the question is which years were used and why. The growth rate should come from a published wage or earnings series, and the question is whether it is nominal or real and whether it matches the discount rate's treatment of inflation, as the <a href=\"/methods/earnings-growth-rate-selection\">growth rate selection</a> method explains. The worklife horizon should come from a published table for the person's age, sex, and education, and the question is whether the table value was adjusted and on what evidence, which the <a href=\"/methods/worklife-expectancy\">worklife expectancy</a> method covers. The discount rate should rest on a stated class of securities and a stated period, and the <a href=\"/methods/present-value-and-discounting\">present value</a> method lists the choices. Where a report gives a figure without a source, or a source without a figure, the row is marked and the question is written.</p>",
      },
      {
        id: "check-the-arithmetic-and-the-consistency",
        heading: "Check the arithmetic and the internal consistency",
        bodyHtml:
          "<p>Arithmetic errors are rarer than they once were, but they still occur, and a reader who recomputes one year of one schedule by hand, base times growth factor times discount factor, has either confirmed the schedule or found the most useful fact in the file. Beyond the arithmetic, the checks are for consistency. The growth rate and the discount rate must treat inflation the same way, both nominal or both real, and a report that grows earnings at a nominal rate and discounts at a real one has overstated the loss, while the reverse understates it; the <a href=\"/compare/net-vs-gross-discount-rate\">net versus gross discount rate</a> comparison shows what to look for. The valuation date, the date past loss ends and future loss begins, should be the same on every schedule and should match the expected trial date the report names.</p><p>Consistency extends to the facts. A report that assumes full-time work to the worklife horizon in the earnings schedule and a reduced household size in the consumption schedule, or that values employer health coverage at a family rate for a person the wage forms show as single, has made choices that do not fit together. Each such mismatch is a question, and the questions often matter more than any single input, because an opposing economist can defend a choice but cannot easily defend two choices that contradict each other.</p>",
      },
      {
        id: "separate-the-method-from-the-inputs",
        heading: "Separate the method from the inputs",
        bodyHtml:
          "<p>Nearly every dispute between economists is about inputs, not method. The method, projecting a but-for earnings stream, subtracting the expected actual stream, and discounting the difference, is the same in every competent report, and a challenge aimed at the method itself seldom succeeds under either the reliability framework or the general-acceptance framework, as the <a href=\"/guides/federal-vs-state-court-daubert\">federal versus state court admissibility</a> guide explains. What the frameworks do reach is an input with no support in the record or in published data, and that is what the reading has been looking for. A report that uses an accepted method with an unsupported earnings base is exposed on the base, not on the method, and the reading should say so plainly rather than describe the whole report as unreliable.</p><p>The one method question worth asking is whether the report used a method the venue does not permit or omitted one it requires: total offset where the venue has rejected it, gross earnings where the venue requires after-tax figures, a consumption deduction in an injury case, or no deduction in a death case. Those are legal framework questions, and the reader's note is that the framework was or was not followed, with the input that would change if it had been.</p>",
      },
      {
        id: "what-the-reading-produces",
        heading: "What the reading produces",
        bodyHtml:
          "<p>The product of the reading is three lists and a decision. The first list is the inputs with no source, no explanation, or no support in the record, each stated as a question for the opposing economist's deposition. The second is the records the report did not consider and the records it names that have not been produced, each a discovery request. The third is the sensitivities: for each contested input, what the total becomes if the input is replaced by the one the record supports, which a retained economist can compute in an afternoon from the report's own schedules and which tells counsel where the money is. In a <a href=\"/case-types/personal-injury/new-york\">personal injury matter venued in New York</a>, or in any venue, the sensitivities are what settle the question of whether the dispute is worth a second report.</p><p>The decision is whether a rebuttal report is needed, and the reading answers it. Where the opposing report's inputs are supported and its arithmetic is sound, the reading may show that the figure is supported by the record and that the dispute belongs elsewhere in the case. Where one or two inputs carry the total and the record does not support them, a <a href=\"/guides/how-to-rebut-an-economic-damages-report\">rebuttal report</a> that replaces those inputs and shows the result is the usual next step, and the <a href=\"/services/expert-rebuttal-and-report-review\">report review</a> service describes how that work proceeds from the lists the reading produced. The reading is the same whether the report under review was written for the plaintiff or for the defense; the questions do not change with the side that asks them.</p>",
      },
    ],
    faqs: [
      {
        question: "Which part of an opposing economist's report should be read first?",
        answer:
          "The summary schedule, then the schedule behind each component of the total. The schedules are the calculation, and reading them first shows which inputs carry the figure before the narrative frames them. The records list and the assumptions page come next, and the narrative is read last, as the economist's explanation of choices the reader has already identified.",
      },
      {
        question: "What should be marked while reading an opposing report?",
        answer:
          "Each input with no stated source or no support in the record, each assumption that was supplied by counsel or the plaintiff rather than drawn from a document, each produced record the report does not list, and each place where two schedules make choices that contradict each other. Those marks become the deposition questions, the discovery requests, and the sensitivities a retained economist computes.",
      },
      {
        question: "Does reading an opposing report require the economist's workpapers?",
        answer:
          "Usually not for the reading itself, because a complete report states its inputs and sources on its face and the reading tests whether it does. The workpapers matter afterward, to see how a schedule was computed where the report does not show it, to find a data series the report names without an edition, and to confirm which records were actually examined.",
      },
    ],
    sources: refsToSources(["FRCP_26","FRE_702","NAFE_ETHICS"]),
    related: [
      { title: "How to Rebut an Economic Damages Report", href: "/guides/how-to-rebut-an-economic-damages-report" },
      { title: "Expert Rebuttal and Report Review", href: "/services/expert-rebuttal-and-report-review" },
      { title: "Components of an Economic Damages Report", href: "/insights/components-of-an-economic-damages-report" },
    ],
  },
  {
    slug: "what-an-economic-damages-report-costs",
    title: "What an Economic Damages Report Costs and Why",
    metaTitle: "What an Economic Damages Report Costs",
    metaDescription: "An economic damages report costs what its hours cost, and the records, the loss components, and the testimony set the hours; here is what drives each one.",
    tldr:
      "An economic damages report is priced by the time it takes a qualified economist to build it, and that time is set by three things: the condition of the records, the number of loss components the claim carries, and the testimony the case will require. The fee is hourly, applied against a retainer, with a written estimate before the work begins and a disclosed compensation arrangement in the report itself; it is never contingent on the outcome. This guide explains what the hours are spent on, why one claim takes a fraction of the time another does, how testimony is priced and why it is the least predictable part, how the fee is structured, and what counsel can do to keep the cost in proportion to the claim.",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-10-12",
    dateModified: "2026-10-12",
    sections: [
      {
        id: "what-is-being-paid-for",
        heading: "What is being paid for",
        bodyHtml:
          "<p>The fee for an economic damages report buys professional hours, and the hours fall into five kinds of work. Records review is the reading of every wage form, tax return, pay record, benefit document, business statement, and deposition transcript the claim rests on, and the reconciling of each figure to a second record. Data collection is the gathering of the published series the projection needs: the wage growth series, the worklife tables, the life tables, the benefit cost data, the consumption tables, and the yields that fix the discount rate, each in the edition that fits the valuation date. Modeling is the building of the schedules that carry the but-for and actual streams to the horizon and discount them. Report preparation is the writing of the narrative, the assumptions page, the records list, and the exhibits in the form the venue's disclosure rules require. Testimony is the deposition and the trial, with their preparation.</p><p>Nothing in that list is the number itself. The figure a report reaches has no bearing on what the report costs, and a report that concludes the loss is small takes as long to build as one that concludes it is large, because the same records have to be read and the same schedules built either way. The cost of a <a href=\"/services/lost-earnings-and-earning-capacity/cost\">lost earnings engagement</a> or a <a href=\"/services/wrongful-death-economic-loss/cost\">wrongful death engagement</a> is described on the service pages in the same terms: scope, drivers, and billing structure.</p>",
      },
      {
        id: "the-records-set-the-first-block-of-time",
        heading: "The records set the first block of time",
        bodyHtml:
          "<p>The single largest variable in the cost of a report is the state of the records when they arrive. A wage earner with a run of wage forms and tax returns, a current pay stub, and a benefits summary gives the economist an earnings base that can be built and reconciled in a short pass. A self-employed person whose business returns, general ledger, and bank statements have to be read together to separate the owner's labor from the return on the business, or a person whose records are incomplete, inconsistent, or still being produced, can take several times as long to reach the same point. The time is spent reconciling, and reconciling is what keeps a report from being revised after deposition when a late record changes a number.</p><p>Records that arrive in pieces cost more than the same records produced at once, because each new production reopens the base and the schedules that depend on it. A report built on a partial production and then updated twice has been built three times. The <a href=\"/insights/what-tax-returns-add-to-a-lost-earnings-claim\">tax returns</a> post and its companions in the Records series describe what each record adds and, by implication, what its absence costs.</p>",
      },
      {
        id: "the-components-set-the-second",
        heading: "The loss components set the second",
        bodyHtml:
          "<p>Each component of a claim is its own model with its own records and its own published data. A claim limited to lost earnings has one stream to project. Adding fringe benefits adds the plan documents and the employer cost data; adding household services adds the time-use data and the replacement cost series; adding a future medical cost stream adds the cost projection of each item in a care plan prepared by another professional. A wrongful death claim multiplies the work again, because the support to each survivor runs for a different period and the personal consumption deduction has to be built for the household as it stood at the death. The <a href=\"/guides/wrongful-death-damages-explained\">wrongful death guide</a> lists the components that claim usually carries, and each one on the list is a block of hours.</p><p>Contested inputs add time in a different way. Where the worklife horizon, the growth rate, or the discount rate is in dispute, the report presents the result under more than one assumption so the reader can see what each contributes, and the sensitivity schedules are built and explained like any other. A report that will face an opposing economist is built to answer the questions the opposing report will raise, and that is more work than a report prepared for a settlement conference where no one will cross-examine it.</p>",
      },
      {
        id: "testimony-is-priced-separately",
        heading: "Testimony is priced separately and is the least predictable part",
        bodyHtml:
          "<p>The report can be estimated closely once the records are in hand. Testimony cannot, because it depends on decisions the economist does not make. A deposition that is noticed, prepared for, and then postponed costs the preparation twice. A trial that settles on the morning of the economist's appearance costs the preparation and the travel and nothing more; one that runs long costs days of waiting. Deposition and trial time are billed as they are incurred, with preparation and travel, and the estimate separates them from the report so that counsel can see what the written work will cost whether or not the case is tried.</p><p>In federal practice, and in the many state courts that follow it, the written disclosure states the compensation to be paid for the study and the testimony, so the fee arrangement is a disclosed fact of the case rather than a private one, and the <a href=\"/guides/expert-witness-disclosure-rules\">disclosure rules guide</a> explains what the statement has to contain. Opposing counsel will read it, and a fee that is out of proportion to the work described is a cross-examination theme in its own right, which is one more reason the hours are recorded against the tasks that consumed them.</p>",
      },
      {
        id: "how-the-fee-is-structured",
        heading: "How the fee is structured and why it is never contingent",
        bodyHtml:
          "<p>The fee is hourly, with a retainer established at the outset and applied against time as it is incurred, a written fee schedule, and a cost estimate before work begins. The estimate is revised when the records show the scope to be wider or narrower than the engagement letter assumed, and counsel is told before the revised estimate is exceeded. Records review, data collection, modeling, and report preparation are billed as the work is done; testimony is billed when it occurs. A consulting engagement, in which the economist reviews the claim or an opposing report and advises counsel without being disclosed as a witness, is billed the same way and usually costs less because no report in disclosure form is written.</p><p>The fee is never contingent on the outcome of the case or on the size of the figure, and the professional ethics statements of the forensic economics associations say so in terms. An economist paid a share of the recovery has a stake in the number, and an opinion built by someone with a stake in the number is not an opinion a court should rely on. The point is not a formality: the first question asked of any damages expert at deposition is who is paying and how much, and the only answer that protects the opinion is an hourly fee for work actually performed, disclosed in the report, the same for the plaintiff's economist and the defendant's.</p>",
      },
      {
        id: "how-counsel-keeps-the-cost-down",
        heading: "How counsel keeps the cost in proportion to the claim",
        bodyHtml:
          "<p>The cost of a report is mostly within counsel's control. Produce the records at once and in full: the wage forms, the returns with every schedule, the pay records, the benefit documents, and, for a business, the returns, the ledger, and the statements, so the base is built once. Define the question before the engagement begins, because a report asked to value every conceivable component and then narrowed at deposition has paid for the components it dropped. Retain early enough that the report is built in the ordinary course rather than against a disclosure deadline, since compressed work is not cheaper and is more often revised. Where the dispute is narrow, ask whether a consulting review or a critique of the opposing report will serve before commissioning a full affirmative report; the <a href=\"/guides/when-do-you-need-an-economic-expert\">when to retain an economist</a> guide and the <a href=\"/services/expert-rebuttal-and-report-review\">report review</a> service describe the narrower engagements.</p><p>Finally, weigh the cost against the claim. A <a href=\"/case-types/motor-vehicle-accident/new-jersey\">motor vehicle matter venued in New Jersey</a>, or anywhere, with a short period of lost wages and a documented return to work may need a letter report or a consultation rather than a full study; a claim that will carry a case to trial needs the full study and the sensitivities, and the cost of building it well is small beside the cost of a report that an opposing economist takes apart. The estimate exists so that counsel can make that judgment with the figures in front of them.</p>",
      },
    ],
    faqs: [
      {
        question: "Is a forensic economist's fee ever contingent on the outcome of the case?",
        answer:
          "No. The fee is hourly for the work performed, applied against a retainer, and it is the same whether the figure the report reaches is large or small and whether the case is won, lost, or settled. The professional ethics statements of the forensic economics associations prohibit contingent compensation, and the compensation arrangement is disclosed in the report itself.",
      },
      {
        question: "Why does a wrongful death report take more hours than a lost earnings report?",
        answer:
          "Because it carries more components, each with its own records and data: the decedent's earnings and benefits, the household services, the support to each survivor over a different period, and the personal consumption deduction built for the household as it stood at the death. Each component is a separate model, and the schedules have to reconcile to one another before they reconcile to the total.",
      },
      {
        question: "Can the cost of the report be estimated before all the records are produced?",
        answer:
          "A written estimate is given at the outset from what is known about the claim: the components, the person's employment, and the records expected. It is revised once the records arrive and show the scope, and counsel is told before a revised estimate is exceeded. Testimony is estimated separately, because its timing and length depend on decisions outside the economist's control.",
      },
    ],
    sources: refsToSources(["NAFE_ETHICS","FRCP_26","FRE_702"]),
    related: [
      { title: "When Do You Need an Economic Expert?", href: "/guides/when-do-you-need-an-economic-expert" },
      { title: "Expert Witness Disclosure Rules", href: "/guides/expert-witness-disclosure-rules" },
      { title: "Lost Earnings and Earning Capacity", href: "/services/lost-earnings-and-earning-capacity" },
    ],
  },
  // Wave 7 (2026-10-19), editorial batch 7: the timing question for a
  // medical malpractice claim, beside the general when-do-you-need-an-
  // economic-expert guide; the but-for path is the outcome proper care would
  // have produced, and the medical opinions, not the economist, define it.
  // No person, figure, or outcome is named.
  {
    slug: "when-to-retain-an-economist-in-a-medical-malpractice-case",
    title: "When to Retain an Economist in a Medical Malpractice Case",
    metaTitle: "An Economist in a Medical Malpractice Case",
    metaDescription: "An economist in a medical malpractice case is retained once the causation and prognosis opinions exist, and this guide explains why that timing matters.",
    tldr:
      "The economist in a medical malpractice case measures the earnings, benefits, household services, and care costs the injury added to the outcome the patient would have had with proper care, and the right time to retain one is the point at which the medical opinions that define that outcome exist in some form: after the causation and prognosis opinions are available, and before the expert disclosure deadline leaves no room to build the schedules on them. Retained earlier, the economist works from assumptions the physicians have not yet made; retained later, the report is compressed into the disclosure window and revised as the medical opinions settle. This guide explains what the economist needs from the medical record before the work can begin, how the claim differs from an ordinary injury or death claim, what changes when the patient has died, what the defense retains an economist to do, and how the engagement proceeds from retention to report.",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-10-19",
    dateModified: "2026-10-19",
    sections: [
      {
        id: "what-the-economist-measures",
        heading: "What the economist measures in a malpractice claim",
        bodyHtml:
          "<p>A medical malpractice economic claim is a personal injury or wrongful death analysis with one added layer. The loss is not measured against perfect health; it is measured against the outcome the patient would have had if the care had met the standard. A patient who came to treatment with a condition that would have limited work on its own, or shortened life on its own, had an expected path before the negligence, and the economist's task is to measure what the injury added to that path, not what it took from a healthy person. The <a href=\"/case-types/medical-malpractice\">medical malpractice case type</a> page sets out the components: lost earnings and earning capacity, lost fringe benefits, the replacement cost of household services, the present value of the incremental future care, and, where the patient has died, the survivor and estate components of a <a href=\"/services/wrongful-death-economic-loss\">wrongful death analysis</a>.</p><p>Every one of those components is a difference between two paths, and the economist does not define either path. The physicians do. The but-for path comes from the causation opinions, which say what the condition would have done with proper treatment; the injured path comes from the prognosis opinions, which say what the patient can now do and for how long. The economist builds the earnings, benefit, household, and care streams along each path and subtracts, which is why the question of when to retain the economist is really the question of when the medical opinions are far enough along to be built on.</p>",
      },
      {
        id: "what-must-exist-before-the-work-begins",
        heading: "What must exist before the economic work can begin",
        bodyHtml:
          "<p>Three things have to exist, at least in draft, before the economist can produce a report rather than a set of placeholders. The first is a causation opinion that separates the injury from the underlying condition: whether the patient would have returned to work, and when, had the care been proper; whether the condition itself would have shortened the worklife or the life; and what care the condition would have required regardless. The second is a prognosis for the injured path: the present work capacity, as the treating and retained physicians state it, and the life expectancy the medical evidence supports where the injury has changed it. The third, where the injury has produced permanent care needs, is a care plan prepared by the professional who authors such plans, listing each item of future care with its frequency and duration, so that the <a href=\"/services/life-care-plan-cost-projection\">cost projection</a> has something to price.</p><p>None of these has to be final. A draft causation opinion that states the apportionment in general terms is enough for the economist to build the earnings and household schedules and to set up the alternative scenarios; the figures are refined when the opinion is. What cannot be done is to build the but-for path from counsel's description of the case, because an earnings projection that assumes a return to work the physicians later rule out is a report that has to be rebuilt, and the opposing economist will have the first draft.</p>",
      },
      {
        id: "the-earnings-and-household-work-can-start-early",
        heading: "The earnings and household work can start before the medical opinions settle",
        bodyHtml:
          "<p>The part of the engagement that does not wait on the physicians is the financial record. The earnings history from the wage forms, tax returns, and pay records, the fringe benefits from the plan documents, and the household services from the household composition can all be assembled and reconciled while the causation opinions are being written, and the <a href=\"/guides/how-lost-earnings-are-calculated\">lost earnings guide</a> describes what that base consists of. An economist retained once the medical theory of the case is clear, even before the opinions are in final form, uses the interval to build the base and to identify the records still missing, so that when the opinions arrive the only work left is the two paths and the difference between them.</p><p>That sequencing also protects the disclosure schedule. In federal practice and in most state courts the economist's report is due on a fixed date with the other expert disclosures, and the <a href=\"/guides/expert-witness-disclosure-rules\">disclosure rules guide</a> explains what the written report has to contain. A report whose base was built months earlier can absorb a late change in the apportionment opinion in days; a report that starts from nothing when the opinions arrive cannot, and the result is a disclosure that is either late or built on inputs no one has checked.</p>",
      },
      {
        id: "how-the-claim-differs-from-an-ordinary-injury-claim",
        heading: "How the claim differs from an ordinary injury claim",
        bodyHtml:
          "<p>The apportionment between the injury and the pre-existing condition is the assumption that most changes the total, and it is the one assumption the economist does not make. Where the physicians agree, the report takes their opinion as its baseline and says so. Where they differ, the report presents the loss under each opinion, so that the fact finder can attach a figure to whichever finding it makes rather than being asked to interpolate. A report that adopts one side's causation opinion without presenting the other has made a medical judgment it is not qualified to make, and that is the first thing an opposing economist will say about it.</p><p>Life expectancy is the second difference. In an ordinary injury claim the economist draws the horizon for future care and household services from the published life tables for the person's age and sex, and the <a href=\"/methods/worklife-expectancy\">worklife expectancy</a> method describes how the earnings horizon is drawn separately. In a malpractice claim the condition being treated may have shortened life on its own, and the horizon for each stream has to be the one the medical evidence supports: the but-for life expectancy for the path with proper care, the injured life expectancy for the path without it, and each stream projected over its own horizon. A delayed-diagnosis case is the clearest example, since the loss there is often the difference between two outcome paths, each with its own earnings profile, care profile, and horizon, and the report has to carry both.</p>",
      },
      {
        id: "when-the-patient-has-died",
        heading: "When the patient has died",
        bodyHtml:
          "<p>Where the negligence caused or hastened a death, the analysis takes the structure of a wrongful death claim: the decedent's earnings and benefits, the household services, the support to each dependent over the period the dependent would have received it, and the personal consumption deduction built for the household as it stood at the death, as the <a href=\"/guides/wrongful-death-damages-explained\">wrongful death guide</a> explains. The malpractice layer sits on top. The decedent's life and worklife expectancy may already have been shortened by the condition being treated, and the analysis has to use the expectancy the medical evidence supports rather than the population tables alone; where the physicians disagree about how long the patient would have lived with proper care, the report presents the loss under each expectancy.</p><p>The timing question is the same as in an injury case, with one addition. The survivors' records, the household composition, and the dependency periods for each survivor can be assembled from the family's records at once, and the decedent's earnings base from the financial records, so the economist retained early has the whole of the support analysis built before the life expectancy opinions arrive. What waits on the physicians is the horizon, and the horizon is applied last.</p>",
      },
      {
        id: "what-the-defense-retains-an-economist-to-do",
        heading: "What the defense retains an economist to do, and when",
        bodyHtml:
          "<p>The defense economist's work is the same analysis from the other side, and the timing is driven by the plaintiff's disclosure. Once the plaintiff's economic report is served, the defense economist reads it in the order the <a href=\"/guides/how-to-read-an-opposing-economists-report\">reading guide</a> describes, traces each input to its source, and tests above all whether the but-for path in the report matches the causation opinions in the record or assumes a healthier patient than the physicians describe. Where the plaintiff's report has measured the loss against full health rather than against the outcome the patient would have had absent the alleged negligence, the defense report shows the difference, and that single correction is often the largest item in the case.</p><p>The defense economist should be retained before the plaintiff's report arrives, not after, for two reasons. The first is that the defense's own causation and prognosis experts are the source of the alternative but-for path, and the economist needs their opinions in the same form the plaintiff's economist needs the plaintiff's. The second is that the rebuttal report is usually due a short interval after the affirmative report, and an economist who already holds the financial records and the defense medical opinions can produce it in that interval; one retained on receipt of the plaintiff's report cannot. A consulting engagement, in which the economist advises counsel on the plaintiff's figures without being disclosed, is available on either side and is described in the <a href=\"/services/expert-rebuttal-and-report-review\">report review</a> service.</p>",
      },
      {
        id: "how-the-engagement-proceeds",
        heading: "How the engagement proceeds from retention to report",
        bodyHtml:
          "<p>The engagement begins with the records request: the earnings and benefit history, the tax returns, the household composition, the medical opinions in whatever form they exist, and the care plan if one has been prepared. The economist builds the base, states the assumptions the medical record supports and the ones that are still open, and returns a list of what is missing. When the causation and prognosis opinions settle, the two paths are built and the schedules are run under each scenario the physicians offer; the report presents the loss under each, with the apportionment, the horizon, and the discount rate stated so that any of them can be changed by the fact finder without rebuilding the analysis. In a <a href=\"/case-types/medical-malpractice/pennsylvania\">medical malpractice matter venued in Pennsylvania</a>, or anywhere, the venue's rules on discounting and on the measure of earnings are applied, and the <a href=\"/methods/present-value-and-discounting\">present value</a> method explains the choices a venue may direct.</p><p>What the economist does not do is read the medical record to decide what the condition would have done. That is the physicians' work, and a report that states clearly which medical opinion each path rests on is a report that survives the deposition question of where its assumptions came from. The economist's value in a malpractice case lies in converting the physicians' opinions into a loss figure that is traceable to them, and the earlier the economist is retained after those opinions take shape, the more of the report is built in the ordinary course rather than against the deadline.</p>",
      },
    ],
    faqs: [
      {
        question: "Can the economist be retained before the causation opinions are written?",
        answer:
          "Yes, and it is often useful, provided the economist is told which questions the physicians have not yet answered. The earnings base, the fringe benefits, the household services, and the records list can all be built from the financial record in the meantime. What waits is the but-for path and the injured path, which the economist builds only from the causation and prognosis opinions once they exist, in draft or final form.",
      },
      {
        question: "Does the economist measure the loss against perfect health?",
        answer:
          "No. The loss in a medical malpractice claim is measured against the outcome the patient would have had with proper care, as the causation opinions describe it. A patient whose condition would have limited work or shortened life on its own has that limitation on the but-for path, and the report measures only what the negligence added. Where the physicians disagree about the but-for outcome, the report shows the loss under each opinion.",
      },
      {
        question: "What happens to the economic report if the medical opinions change after it is served?",
        answer:
          "The schedules are rerun on the new opinion and a supplemental report is served, which is why the report is built with the apportionment, the horizon, and the care plan as stated inputs rather than buried assumptions. A report whose base was assembled early can absorb a changed opinion quickly; the disclosure rules in most venues require the supplement, and the opposing economist will have the earlier version in any event.",
      },
    ],
    sources: refsToSources(["NCHS_LIFE_TABLES","CDC_LIFE_TABLES","FRCP_26","BLS_CPS"]),
    related: [
      { title: "Medical Malpractice Economist", href: "/case-types/medical-malpractice" },
      { title: "When Do You Need an Economic Expert?", href: "/guides/when-do-you-need-an-economic-expert" },
      { title: "Wrongful Death Damages Explained", href: "/guides/wrongful-death-damages-explained" },
    ],
  },
  // Wave 7 (2026-10-19), editorial batch 7: the earnings projection for a
  // child with no earnings history, built from the education the record
  // supports and the published earnings by attainment. No person, figure, or
  // outcome is named.
  {
    slug: "economic-damages-for-a-minor-plaintiff",
    title: "Economic Damages for a Minor Plaintiff",
    metaDescription: "A minor plaintiff has no earnings history, so the lost earning capacity is projected from the education the record supports; here is how the claim is built.",
    tldr:
      "A minor plaintiff's economic claim is built without the record that anchors every adult claim, the earnings history, so the economist projects what the child would likely have earned from the education the record supports and the published earnings of people with that education, then carries the projection across a worklife that has not yet begun. The claim consists of the lost earning capacity, the fringe benefits that would have come with it, the household services the child will be unable to perform as an adult, and the present value of the incremental future care, each measured against the path the child was on before the injury. This guide explains how the educational path is established, how the earnings base is built from published data rather than from records, why the long horizon makes the growth and discount assumptions decisive, how the care costs and the parents' claims are separated from the child's, and what each side should expect to see in a report.",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-10-19",
    dateModified: "2026-12-24",
    sections: [
      {
        id: "what-is-different-about-a-child",
        heading: "What is different when the plaintiff is a child",
        bodyHtml:
          "<p>An adult's lost earnings claim starts from the wage forms, the tax returns, and the pay records, and the dispute is over how to project them. A child has none of those, and the claim is for lost earning capacity in its purest form: the stream of earnings the child was on course to earn over a working life that had not started, measured against whatever the child can now be expected to earn. The <a href=\"/compare/lost-earnings-vs-lost-earning-capacity\">lost earnings versus lost earning capacity</a> comparison explains why the distinction matters; for a minor plaintiff it is the whole claim, because there is no actual earnings history to lose.</p><p>The components are otherwise the familiar ones. The <a href=\"/services/personal-injury-economic-damages\">personal injury analysis</a> carries the lost earning capacity, the fringe benefits that attach to it, the household services the child will be unable to perform as an adult, and the present value of the incremental future care the injury requires over the child's life. What changes is the evidence each component rests on: published data in place of records for the earnings, the medical opinions for the horizon and the care, and the family's circumstances for the path the child was on.</p>",
      },
      {
        id: "establishing-the-educational-path",
        heading: "Establishing the educational path the child was on",
        bodyHtml:
          "<p>Ask which education and training paths the evidence supports before and after the injury. School records, coursework, grades and documented plans for further study may help. An educational or vocational assessment can explain how the injury affects access to training. For a young child there may be little evidence to distinguish the paths. A parent's occupation alone cannot establish the child's eventual degree or career.</p><p>Where more than one outcome remains plausible, present each separately. Specify the credential, time in training, age at first paid work and source of the earnings estimate. Explain what evidence would justify choosing among the paths. The <a href=\"/guides/how-lost-earnings-are-calculated\">lost earnings guide</a> describes the pay history available in many adult claims.</p>",
      },
      {
        id: "building-the-earnings-base-from-published-data",
        heading: "Building the earnings base from published data",
        bodyHtml:
          "<p>For each path, identify the earnings series, year, age range, geographic area and work schedule. The Bureau of Labor Statistics publishes educational attainment figures for wage and salary workers age 25 and older. A median for that group cannot establish what an 18-year-old would earn on entering the workforce. Check evidence for the entry wage separately. The <a href=\"/methods/age-earnings-profile\">age-earnings profile</a> describes how pay can vary over a career.</p><p>If a national series and a local estimate differ materially, explain which labor market fits the assumed path. Ask counsel which data restrictions apply in the venue before selecting demographic categories for wages or worklife. This question belongs early in the review of a <a href=\"/case-types/personal-injury/new-york\">New York personal injury case</a> or a claim in any other jurisdiction.</p>",
        workedExample: {
          heading: "How does the age at first employment affect a pediatric injury estimate?",
          assumptions:
            "Compare earnings from age 18 through age 25 inclusive. Without the injury, one path starts work at 18 and another starts at 22 after college. In both comparisons, assume the child could work after injury starting at 20 for $24,000 a year. Assume no wages before each start date. The figures are invented and omit tuition, benefits, growth and discounting.",
          caption: "Earnings through age 25 under two education paths with the same post-injury earnings",
          columns: ["Path", "Earnings in the period", "Gap through age 25"],
          rows: [
            { label: "After injury", cells: ["6 × $24,000 = $144,000", "Common comparison"] },
            { label: "Start at 18 without injury", cells: ["8 × $38,000 = $304,000", "$304,000 − $144,000 = $160,000"] },
            { label: "Start at 22 without injury", cells: ["4 × $55,000 = $220,000", "$220,000 − $144,000 = $76,000"] },
          ],
          check:
            "The higher annual wage produces a smaller gap over these eight years because the college path starts later. Extending the horizon can change the ordering. Check enrollment, training duration and the vocational evidence for each start date before projecting beyond age 25. Neither amount estimates lifetime damages.",
        },
      },
      {
        id: "the-horizon-and-the-long-projection",
        heading: "The horizon and why the long projection makes the rates decisive",
        bodyHtml:
          "<p>A child's worklife has not begun, so the horizon runs from the expected age of labor force entry, which follows from the educational path, to the worklife expectancy the published tables give for a person of that education, as the <a href=\"/methods/worklife-expectancy\">worklife expectancy</a> method explains. The fringe benefits run with the earnings over the same horizon; the household services and the care costs run over the life expectancy the medical evidence supports, which the injury may have changed. Each stream has its own start and end, and the report shows them.</p><p>The length of the horizon is what makes a minor plaintiff's claim sensitive to the growth and discount assumptions in a way an adult's claim is not. Earnings that begin in a decade or more and run for several decades after that are grown at a wage growth rate and discounted at an interest rate over the entire span, and a small change in the difference between the two rates changes the present value by a large proportion. The <a href=\"/methods/present-value-and-discounting\">present value</a> method and the <a href=\"/compare/present-value-vs-total-offset\">present value versus total offset</a> comparison explain the choices, and a report for a child should show the sensitivity of the total to the net discount rate so that the trier of fact can see what the assumption is worth.</p>",
      },
      {
        id: "care-costs-and-the-parents-claims",
        heading: "Care costs, household services, and the parents' claims",
        bodyHtml:
          "<p>Where the injury leaves permanent care needs, the care plan prepared by the professional who authors such plans lists each item with its frequency and duration, and the <a href=\"/services/life-care-plan-cost-projection\">cost projection</a> prices and discounts each item over the horizon the medical evidence supports. For a child the horizon is long, the items change as the child grows, and the plan usually sets out phases, childhood, adolescence, and adulthood, each with its own items; the economist projects each phase separately and the report shows them in sequence. The household services the child would have performed as an adult, for the child's own household, are valued from the time-use data and the replacement cost series like any other household services claim, beginning at the age the data show such work starting.</p><p>The parents' claims are separate from the child's and are kept separate in the report. The parents' lost earnings while caring for the child, the care they have provided themselves and will provide in place of paid care, and the past medical expenses they have paid belong to the parents under most frameworks, run until the child reaches majority or beyond as the venue allows, and are measured from the parents' records. The child's claim is for the child's own lost earning capacity, benefits, household services, and future care; a report that merges the two has made an error the opposing economist will find on the first schedule.</p>",
      },
      {
        id: "what-each-side-should-expect",
        heading: "What each side should expect in the report",
        bodyHtml:
          "<p>A report for a minor plaintiff cannot be tested against an earnings history, so it is tested against its own transparency. Each side should expect to see the educational outcomes considered and the evidence for the one the report favors; the published series behind each earnings profile, by name, year, and measure; the labor force entry age and the worklife horizon with the table they come from; the growth and discount rates with their sources; the medical opinions each horizon rests on; and the loss under each scenario the record supports. A report that presents a single educational outcome, a single set of rates, and a single total has made every contested choice silently, and the <a href=\"/guides/how-to-read-an-opposing-economists-report\">reading guide</a> explains how an opposing economist takes such a report apart.</p><p>The defense economist's work is the same analysis with the same evidence, and the usual differences are in the educational path, the choice of tables, and the net discount rate rather than in the method. Where the plaintiff's report has assumed a degree the record does not support, or applied a growth rate without a matching discount rate, the defense report shows the correction and its effect. Because a minor's settlement or judgment is usually subject to court approval and is often structured, both sides have reason to present the loss in a form the court can follow from the educational assumption to the present value, and the report is written for that reader.</p>",
      },
    ],
    faqs: [
      {
        question: "How is a child's future earning capacity estimated without any work history?",
        answer:
          "From the education the record supports and the published earnings of people with that education. The parents' education and occupations, the school records, and any expert opinions on the child's prospects establish the likely educational path; the published series on earnings by age and attainment supply the earnings profile for that path; and the worklife tables for that education supply the horizon. The report presents the loss under more than one educational outcome and states which the record favors.",
      },
      {
        question: "Why is a minor plaintiff's claim so sensitive to the discount rate?",
        answer:
          "Because the earnings begin years in the future and run for decades after that, so every dollar is grown and discounted over a long span. A small change in the difference between the growth rate and the discount rate compounds across the whole horizon and moves the present value by a large proportion, which is why a report for a child shows the total under more than one net rate.",
      },
      {
        question: "Are the parents' losses part of the child's economic claim?",
        answer:
          "They are separate claims and are reported separately. The parents' lost earnings while caring for the child, the value of the care they provide in place of paid care, and the medical expenses they have paid belong to the parents under most frameworks. The child's claim is for the child's own lost earning capacity, fringe benefits, household services, and future care.",
      },
    ],
    sources: refsToSources(["CENSUS_ACS","BLS_CPS","SKOOG_CIECKA_KRUEGER_2011","NCHS_LIFE_TABLES"]),
    related: [
      { title: "Age-Earnings Profile", href: "/methods/age-earnings-profile" },
      { title: "Personal Injury Economic Damages", href: "/services/personal-injury-economic-damages" },
      { title: "Lost Earnings vs. Lost Earning Capacity", href: "/compare/lost-earnings-vs-lost-earning-capacity" },
    ],
  },
  // Wave 8 (2026-10-26), editorial batch 8: the earnings claim where the
  // record is thin and the labor market the loss is measured in is itself a
  // question for the venue. The economist presents the loss under each path
  // the record and the venue support and does not decide the legal question.
  {
    slug: "economic-damages-for-an-undocumented-worker",
    title: "Economic Damages for an Undocumented Worker",
    metaDescription: "An undocumented worker's lost earnings claim turns on what the record proves was earned and which labor market measures the loss; here is how both are handled.",
    tldr:
      "An undocumented worker's economic claim is built from the same components as any other injury or death claim, lost earnings and earning capacity, fringe benefits, household services, and future care, but two questions that are settled in the ordinary case are open in this one. The first is evidentiary: the earnings history is often paid in cash, reported under another name, or not reported at all, so the base has to be proved from records other than the wage forms. The second is legal: whether the future loss is measured against the wages the person was earning in the United States or against the wages available in the country of origin, and that question belongs to the venue, not to the economist. This guide explains how the earnings base is documented when the usual forms are missing, how the two labor market paths are built, why the report presents the loss under each rather than choosing, how taxes, fringe benefits, household services, and the worklife horizon are treated, and what each side should expect to see in a report.",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-10-26",
    dateModified: "2026-10-26",
    sections: [
      {
        id: "what-is-different-about-the-claim",
        heading: "What is different about the claim",
        bodyHtml:
          "<p>An economic damages claim for an undocumented worker has the same structure as any <a href=\"/services/personal-injury-economic-damages\">personal injury</a> or wrongful death analysis: the earnings the person would have earned but for the event, less the earnings the person can still earn, plus the fringe benefits, household services, and care costs that follow from the injury, each reduced to present value. What differs is the evidence beneath the earnings base and the law that governs which earnings count. In most claims the wage forms and the tax returns fix the base and the dispute is over how to project it; here the base itself may have to be proved from other records, and the projection may have to be built along two labor market paths because the venue has not decided, or has decided differently from its neighbors, which one measures the loss.</p><p>The economist's role does not change. The report measures the loss under each set of assumptions the record and the venue support, states the source of every input, and leaves the legal question of which path applies to counsel and the court. A report that silently adopts one path, or that treats the person's status as a reason to apply a discount the published data do not contain, has made a legal judgment it is not qualified to make, and that is the first thing the opposing economist will say about it.</p>",
      },
      {
        id: "proving-the-earnings-base-without-the-usual-forms",
        heading: "Proving the earnings base without the usual forms",
        bodyHtml:
          "<p>The earnings base in an ordinary claim comes from the wage forms, the tax returns, and the pay records, and the <a href=\"/guides/how-lost-earnings-are-calculated\">lost earnings guide</a> describes how they are reconciled. An undocumented worker may have some of those records, filed under an individual taxpayer identification number or under a number that was not the person's own, or none of them. Where the records exist they are used, with the report noting whose name and number they carry and reconciling them to the other evidence; a return filed under another identity still records what was earned, and the tax reporting question is separate from the economic one.</p><p>Where the forms do not exist, the base is built from what does. Employer pay records and the testimony of the employer or a foreman establish the rate and the hours; bank deposits and remittance receipts establish the cash actually received over a period, as the <a href=\"/insights/what-pay-stubs-add-to-a-lost-earnings-claim\">pay stubs post</a> explains for the partial record; the person's own account of the rate, the hours, and the seasons worked is tested against those records and against the published wage data for the occupation and the area. The report states which records support each element of the base and how far the figure rests on testimony alone. A base that rests on testimony the records do not corroborate is presented as such, and the defense economist will test it against the published wage for the occupation.</p>",
      },
      {
        id: "the-two-labor-market-paths",
        heading: "The two labor market paths and who decides between them",
        bodyHtml:
          "<p>The question that distinguishes this claim from every other is which labor market measures the future loss. One path projects the earnings the person was earning in the United States, on the ground that the loss is measured by what the person was in fact earning and would have continued to earn. The other projects the earnings the person could lawfully earn, which in the ordinary case means the wages of the person's occupation in the country of origin, on the ground that the law should not award earnings the person had no legal right to receive. Venues differ: some direct one path, some leave the question to the fact finder on the evidence, some admit evidence of status only when the defense can show a likelihood that the person would have been removed, and some exclude the evidence altogether for the earnings question. The <a href=\"/services/lost-earnings-and-earning-capacity\">lost earnings and earning capacity</a> service describes the general analysis each path is built on.</p><p>The economist does not pick a path. The report builds the loss under each one the venue leaves open, with the inputs stated, so that whichever the court directs or the fact finder adopts has a figure attached to it. The United States path is built from the person's own earnings history and the published wage data for the occupation and the area. The country-of-origin path is built from the published wage data for the same occupation in that country, converted to United States dollars at the rate the report states and adjusted for the difference in price levels where the data allow, and the report is explicit that this path assumes a departure the record may or may not support and a date for it. Where the venue has settled the question, the report follows the venue and presents the alternative only on request, as it does in any other matter where the venue directs a convention. In a <a href=\"/case-types/personal-injury/california\">personal injury matter venued in California</a>, or anywhere, counsel should settle which paths the report must carry before it is written.</p>",
      },
      {
        id: "taxes-benefits-and-household-services",
        heading: "Taxes, fringe benefits, and household services",
        bodyHtml:
          "<p>Whether the loss is measured before or after income tax is the venue's rule, as it is in every earnings claim, and the report applies the venue's convention regardless of whether the person's earnings were reported. Where the venue requires after-tax figures, the economist computes the tax on the base as if it had been reported, and says so; the alternative, treating unreported earnings as untaxed and therefore larger, rewards the non-reporting and is not a measure of what the person would have kept. Where the earnings were reported and taxes and payroll contributions were withheld, the record shows it, and the fact that contributions were made toward benefits the person could not collect is a matter for counsel rather than an adjustment the economist makes.</p><p>Fringe benefits in such a claim are usually small, because the employment was often informal and carried no employer-paid health coverage or retirement contribution, and the report values only the benefits the record shows were provided, under the <a href=\"/methods/fringe-benefits-valuation\">fringe benefits method</a>. Household services are a different matter. The replacement cost of the work the person did for the household is measured from time-use data and the local wage for the replacement work, and it does not depend on the person's status in the labor market at all; the <a href=\"/services/household-services-valuation\">household services analysis</a> runs the same way for every household and is frequently a larger share of the total in this kind of claim than in others.</p>",
      },
      {
        id: "the-worklife-horizon-and-the-earnings-profile",
        heading: "The worklife horizon and the earnings profile",
        bodyHtml:
          "<p>The horizon for the earnings projection comes from the published worklife tables by age, sex, and education, as the <a href=\"/methods/worklife-expectancy\">worklife expectancy</a> method explains, and the tables do not carry a status dimension. The report applies the table value for the person's characteristics and adjusts it only for facts in the record, in either direction: a history of continuous full-time work in physically demanding occupations supports the table value or more, while the defense may argue for a shorter horizon on the United States path if the record supports a likelihood of departure. Either adjustment is stated as an assumption with the evidence for it, not folded into the table value.</p><p>The earnings profile follows the occupation. Many claims of this kind involve construction, agriculture, food service, and other occupations in which earnings rise early and flatten, and the <a href=\"/methods/age-earnings-profile\">age-earnings profile</a> method describes how the published series shape the stream. A projection that applies a general wage growth rate to a base that already sits at the occupation's plateau overstates the loss, and one that applies the occupation's profile to a person with a documented path to a trade license or supervisory role understates it; the record decides, and the report shows the choice.</p>",
      },
      {
        id: "when-the-worker-has-died",
        heading: "When the worker has died",
        bodyHtml:
          "<p>Where the event was fatal, the analysis takes the form of a <a href=\"/guides/wrongful-death-damages-explained\">wrongful death claim</a>: the decedent's earnings and benefits over the worklife, less the personal consumption deduction, as the support the dependents lost, plus the household services and, where the framework allows, the other components the venue recognizes. The two labor market paths carry through to the support analysis, since the support depends on the earnings, and the report presents the dependents' loss under each. The dependents themselves are often in the country of origin, which changes nothing in the method and one thing in the inputs: the remittances the decedent sent are the direct record of the support actually provided, and the bank and transfer records that document them become the center of the file.</p><p>The personal consumption deduction is built for the household as it stood, which for a worker living apart from the dependents and remitting a share of earnings is a household of one in the United States with a dependent household abroad. The report explains how the deduction was constructed for that arrangement rather than applying a table built for a co-resident household without comment, and the <a href=\"/methods/personal-consumption-tables\">personal consumption</a> method describes the tables and their limits.</p>",
      },
      {
        id: "what-each-side-should-expect",
        heading: "What each side should expect in the report",
        bodyHtml:
          "<p>Each side should expect a report that separates the evidentiary question from the legal one and answers only the first. On the evidence, the report lists every record that supports the earnings base, states how far the base rests on testimony, and reconciles the testimony to the published wage for the occupation and the area. On the law, the report presents the loss under each labor market path the venue leaves open, with the departure assumption and its date stated for the country-of-origin path, and shows the fringe benefits, household services, taxes, and horizon under each. A report that carries one path only, in a venue that has not directed it, has decided the case's central legal question in a schedule.</p><p>The defense economist's work is the same analysis from the other side: testing the base against the records and the published wage, building the country-of-origin path where the venue admits it and the plaintiff's report omits it, and checking that the household services and the consumption deduction were built for the household that actually existed. Where the plaintiff's report has applied a growth profile or a horizon the record does not support, or has valued benefits the employment never provided, the defense report shows the correction and its effect. The <a href=\"/guides/how-to-read-an-opposing-economists-report\">reading guide</a> explains how either side takes the other's report apart, and in this kind of claim the schedule to read first is the one that states which labor market each figure assumes.</p>",
      },
    ],
    faqs: [
      {
        question: "Can lost earnings be proved when the worker was paid in cash and filed no returns?",
        answer:
          "Yes, from the other records of what was earned: the employer's pay records and testimony about the rate and the hours, bank deposits and remittance receipts that show the cash received over a period, and the published wage data for the occupation and the area, against which the person's own account is tested. The report states how far the base rests on documents and how far on testimony, and the opposing economist will test the testimony against the published wage.",
      },
      {
        question: "Does the economist decide whether United States or home-country wages measure the loss?",
        answer:
          "No. That is a legal question the venue answers, and venues differ. The economist builds the loss under each path the venue leaves open, the person's own United States earnings and the published wage for the occupation in the country of origin, with the departure assumption stated for the second, so that whichever path the court directs or the fact finder adopts has a figure attached to it.",
      },
      {
        question: "Does the worker's status change the household services or the consumption deduction?",
        answer:
          "Not the household services, which are measured from time-use data and the local replacement wage for every household in the same way. The personal consumption deduction in a death claim is built for the household as it actually stood, and where the worker lived alone and remitted support to dependents abroad, the report constructs the deduction for that arrangement rather than applying a table built for a co-resident household without comment.",
      },
    ],
    sources: refsToSources(["BLS_OES","BLS_CPS","CENSUS_ACS","SKOOG_CIECKA_KRUEGER_2011"]),
    related: [
      { title: "Lost Earnings and Earning Capacity", href: "/services/lost-earnings-and-earning-capacity" },
      { title: "How Lost Earnings Are Calculated", href: "/guides/how-lost-earnings-are-calculated" },
      { title: "Valuing a Homemaker's Services", href: "/guides/valuing-a-homemakers-services" },
    ],
  },
  // Wave 8 (2026-10-26), editorial batch 8: the owner whose income mixes the
  // return on labor with the return on capital, and whose post-injury path is
  // the business's as much as the person's. The guide separates the two
  // returns and the three measures the record can support.
  {
    slug: "economic-damages-for-a-self-employed-plaintiff",
    title: "Economic Damages for a Self-Employed Plaintiff",
    metaTitle: "Damages for a Self-Employed Plaintiff",
    metaDescription: "A self-employed plaintiff's income mixes the return on labor with the return on capital, and the economist separates them before measuring the lost earnings.",
    tldr:
      "A self-employed plaintiff's economic claim starts from a figure that is not earnings at all. The net income on a sole proprietor's schedule, or the distributions from a closely held company, combine what the owner's labor earned with what the owner's capital, the equipment, the goodwill, and the employees earned, and only the first is a lost earnings claim. The economist separates the return on the owner's labor from the return on the business, documents it from the business's records rather than from a single return, and then measures the loss along the path the business actually took after the injury: it hired a replacement for the owner's work, it declined while the owner worked less, or it closed. Each path has its own measure, the cost of the replacement labor, the lost profits, or the lost value of the business, and the report has to choose the one the record supports and avoid counting the same dollar twice. This guide explains the separation, the records, the three post-injury paths, the treatment of self-employment taxes and benefits, the worklife horizon for an owner, and what each side should expect to see.",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-10-26",
    dateModified: "2026-12-25",
    sections: [
      {
        id: "why-business-income-is-not-earnings",
        heading: "Why business income is not the same as earnings",
        bodyHtml:
          "<p>An employee's earnings are what the employer paid for the employee's work, and the wage forms record them. A self-employed person's income is what was left after the business paid its costs, and it was produced by everything the business had: the owner's hours and skill, the capital invested in equipment and inventory, the goodwill that brings customers back, and the employees who did part of the work. An injury to the owner takes away the owner's labor and nothing else. The equipment still runs, the customers still call, and the employees still work, so the <a href=\"/services/lost-earnings-and-earning-capacity\">lost earnings</a> claim is for the return on the owner's labor alone, not for the whole of the income the business reported.</p><p>The first task is therefore to divide the business income into the part that paid for the owner's work and the part that paid for everything else. The usual method is to ask what the business would have had to pay someone else to do what the owner did, the hours, the skills, and the responsibility, and to take that reasonable compensation as the owner's earnings, with the remainder treated as the return on the business. The published wage data for the owner's occupation supply the benchmark, adjusted for the hours the record shows the owner worked, and the <a href=\"/compare/lost-earnings-vs-lost-earning-capacity\">lost earnings versus lost earning capacity</a> comparison explains why the claim is often framed as capacity when the owner's hours and roles were many.</p>",
      },
      {
        id: "the-records-the-claim-rests-on",
        heading: "The records the claim rests on",
        bodyHtml:
          "<p>The personal tax return is the starting record, and the <a href=\"/insights/what-tax-returns-add-to-a-lost-earnings-claim\">tax returns post</a> explains what the schedules for a proprietor, a partner, or a shareholder each report. It is not the ending record. A proprietor's schedule nets the owner's labor against depreciation, the home office, vehicle expenses, and whatever else the preparer deducted, so the net figure can be well below what the owner's work was worth; an owner of a closely held company may have taken a modest salary and large distributions, or the reverse, for reasons that have nothing to do with the value of the owner's labor. The economist reads the entity's own return and its books to see what the business earned and what it paid the owner in every form, and the <a href=\"/insights/what-business-tax-returns-add-to-a-lost-profits-claim\">business tax returns post</a> describes the entity return for that purpose.</p><p>Beneath the returns are the records that show the owner's actual work: the general ledger and the bank statements for the cash the business took in and paid out, the invoices and job records that show which work the owner performed personally, the payroll records for the employees whose work the owner did not do, and, where the owner has since hired a replacement, the replacement's pay. Several years of records are needed because a self-employed income is more variable than a salary, and the report explains which years were used and why an unusual year was included or excluded. A base built from one year of one return, without the business records, is the first thing the opposing economist will set aside.</p>",
      },
      {
        id: "the-three-post-injury-paths",
        heading: "The three post-injury paths and the measure for each",
        bodyHtml:
          "<p><strong>The business hired a replacement.</strong> Compare the new payroll or contractor expense with the duties the owner can still perform. If sales held steady and the only change in profit was the replacement expense, adding that same expense to the profit decline counts it twice.</p><p><strong>The business continued with reduced activity.</strong> Tie missed orders or lost billable hours to the owner's reduced role. The <a href=\"/methods/lost-profits-but-for-analysis\">lost profits method</a> compares the business's expected and actual results, allowing for expenses saved when sales fell.</p><p><strong>The business closed.</strong> Identify why it closed and what assets or proceeds remained. If counsel requests a business valuation, check whether the forecast already includes income from the owner's work. The <a href=\"/guides/lost-profits-vs-lost-business-value\">lost profits versus lost business value</a> guide explains how the same future income can appear in two estimates.</p>",
      },
      {
        id: "the-owners-lost-earnings-on-each-path",
        heading: "The owner's own lost earnings on each path",
        bodyHtml:
          "<p>To assess the owner's earning capacity, compare the market value of the work the owner would have performed with what the owner can now earn in the business or elsewhere. Counsel identifies which party can pursue each claim. The post-injury earnings are often the hardest input to fix, because an owner who still draws from the business may be drawing on the return to capital rather than earning the draw, and the report has to ask what the owner's reduced hours and roles would command if the business paid for them at market. Where the owner has moved into a supervisory or office role that the record shows the business needs, that work has a wage; where the owner is drawing a salary the business pays for reasons of its own, the draw is not earnings.</p><p>The interaction between the personal claim and the business claim is where the two have to be kept apart. On the replacement-labor path, the owner's personal lost earnings and the business's replacement cost are two views of the same dollar, and the report presents one of them. On the lost profits path, the owner's lost earnings are the reasonable compensation the business would have paid, and the lost profits are what the business lost beyond that, so the two can be added only if the compensation was deducted in computing the profits. The report shows the deduction so the reader can see that no dollar appears on both schedules.</p>",
        workedExample: {
          heading: "How much of the change in profit reflects the owner's work?",
          assumptions:
            "For one year, a business would have earned $145,000 before owner compensation. It earned $84,000 on the same basis after the injury. Assume the market value of the owner's duties fell from $90,000 to $49,000. Operating expenses already include all other payroll.",
          caption: "Separating the market value of the owner's labor from residual business profit",
          columns: ["Annual amount", "Without injury", "After injury"],
          rows: [
            { label: "Profit before owner compensation", cells: ["$145,000", "$84,000"] },
            { label: "Value of owner labor", cells: ["$90,000", "$49,000"] },
            { label: "Profit after owner labor", cells: ["$145,000 − $90,000 = $55,000", "$84,000 − $49,000 = $35,000"] },
          ],
          check:
            "The $41,000 labor difference and $20,000 residual profit difference reconcile to the original $61,000 change. Adding $41,000 to the entire $61,000 would count the labor difference twice. Verify the owner's duties and hours against payroll, invoices and comparable wages. Check changes in demand and costs before attributing any residual decline to the injury.",
        },
      },
      {
        id: "taxes-benefits-and-the-horizon",
        heading: "Self-employment taxes, benefits, and the horizon",
        bodyHtml:
          "<p>A self-employed person pays both halves of the payroll contribution an employee shares with an employer, and where the venue measures the loss after tax the report computes the tax on the owner's compensation as self-employment income, which differs from the wage case. Fringe benefits are usually self-provided: health coverage the owner bought, a retirement plan the owner funded, and no paid leave at all. The <a href=\"/methods/fringe-benefits-valuation\">fringe benefits method</a> values what the record shows the owner actually provided for the household, and a report that applies the employer-paid benefit rate from the published series to an owner who had no such benefits has overstated the claim. Where the business itself paid for the owner's coverage and plan, those payments are part of the owner's compensation and are moved to the labor side of the division.</p><p>The worklife horizon comes from the published tables for the owner's age, sex, and education, as the <a href=\"/methods/worklife-expectancy\">worklife expectancy</a> method explains, and self-employment is a fact in the record that can support an adjustment. Owners of businesses often work past the age at which employees in the same occupation retire, and a documented history of the owner's parents or predecessors doing so, or a succession plan with a stated date, is evidence; a table value adopted without considering it, or extended without evidence, is equally open to challenge. In a <a href=\"/case-types/motor-vehicle-accident/texas\">motor vehicle accident matter venued in Texas</a>, or anywhere, the report states the horizon and the evidence that moved it from the table.</p>",
      },
      {
        id: "household-services-and-the-family-business",
        heading: "Household services and the family business",
        bodyHtml:
          "<p>Many self-employed plaintiffs run family businesses, and the family's unpaid work in the business complicates both the earnings claim and the household services claim. A spouse who kept the books or worked the counter without pay was contributing labor the business did not buy, which means the business income overstates the return to the owner's labor alone, and the report divides the compensation among the family members who earned it. After the injury, a spouse who took over the owner's work has supplied the replacement labor at no cost to the business, and that work is a loss to the household that belongs in the claim at its replacement value, even though the business's books show no expense for it.</p><p>The <a href=\"/methods/household-services-methodology\">household services method</a> measures the work the owner did at home before the injury and can no longer do, from the time-use data and the local replacement wage, and it is separate from the business claim. The two can be confused when the owner worked from home or when the business and the household shared a vehicle, a building, or a bank account, and the report keeps them apart by asking, for each hour and each dollar, whether it served the business or the household.</p>",
      },
      {
        id: "what-each-side-should-expect",
        heading: "What each side should expect in the report",
        bodyHtml:
          "<p>Each side should expect to see the division of the business income between the owner's labor and the return on the business, with the reasonable compensation benchmark named and the hours it assumes; the records behind the base, over several years, with the unusual years explained; the path the business took after the injury and the measure chosen for it; the owner's personal lost earnings with the post-injury earnings fixed at what the owner's remaining work commands; the deduction that keeps the personal and the business claims from overlapping; the tax, benefit, and horizon treatment; and the alternative measures where the path is contested. The <a href=\"/guides/how-to-read-an-opposing-economists-report\">reading guide</a> explains how to trace each of those inputs to its source.</p><p>The defense economist's usual corrections are to the division, where the plaintiff's report has treated the whole business income as the owner's earnings; to the overlap, where lost earnings and lost profits have been added without the deduction; and to the post-injury earnings, where the owner's draw has been treated as earnings or as nothing when the owner still contributes work the business needs. The plaintiff's economist, for the same reasons, documents the division, states the deduction, and fixes the post-injury earnings from the owner's actual roles, so that the figure survives the cross-examination that begins, in these claims, with the question of what the business would have paid someone else to do the owner's job.</p>",
      },
    ],
    faqs: [
      {
        question: "Is a self-employed plaintiff's lost earnings claim the net income on the tax return?",
        answer:
          "No. The net income combines the return on the owner's labor with the return on the business's capital, goodwill, and employees, and the injury took away only the labor. The economist measures the owner's earnings as the reasonable compensation the business would have paid someone else to do the owner's work, benchmarked to the published wage for the occupation and the hours the record shows, and treats the remainder as the return on the business.",
      },
      {
        question: "Can a self-employed plaintiff recover both lost earnings and the business's lost profits?",
        answer:
          "Only if the two are measured so that no dollar appears in both. The owner's lost earnings are the reasonable compensation for the owner's work; the business's lost profits are what the business lost beyond that compensation, computed after deducting it. Adding the full business income as lost earnings and then adding lost profits on top counts the same income twice, and the report shows the deduction that prevents it.",
      },
      {
        question: "How are a self-employed plaintiff's post-injury earnings measured when the owner still draws from the business?",
        answer:
          "By asking what the owner's remaining hours and roles would command if the business paid for them at market. A draw that continues because the owner still owns the business is a return on capital, not earnings; a salary for supervisory or office work the business actually needs is earnings at the wage that work commands. The report fixes the post-injury figure from the owner's actual roles rather than from the amount drawn.",
      },
    ],
    sources: refsToSources(["BLS_OES","BLS_CPS","AICPA_SSVS1","SKOOG_CIECKA_KRUEGER_2011"]),
    related: [
      { title: "Lost Profits vs. Lost Business Value", href: "/guides/lost-profits-vs-lost-business-value" },
      { title: "Lost Profits and But-For Analysis", href: "/methods/lost-profits-but-for-analysis" },
      { title: "Business Valuation", href: "/services/business-valuation" },
    ],
  },
  // Wave 9 (2026-11-30), editorial batch 9: the horizon that bounds every
  // loss that continues as long as the person does. The medical opinion
  // supplies any reduction; the economist applies it, stream by stream, and
  // never derives it.
  {
    slug: "life-expectancy-adjustments-after-injury",
    title: "Life Expectancy Adjustments After Injury",
    metaDescription: "A reduced life expectancy after injury shortens the care horizon, not the but-for projection; here is how the economist applies the medical opinion.",
    tldr:
      "Life expectancy is the number of additional years a person is expected to live from a given age, and in a damages report it sets the horizon for every loss that continues as long as the person does: household services, future care, retirement income, and the support a decedent would have provided. The economist reads it from the current published life tables and departs from the table only on a medical opinion in the record that the injury, or a condition unrelated to it, has shortened the person's life. This guide explains which streams run over life expectancy and which over worklife, how the table value is read, how a medical opinion of reduced expectancy is applied without the economist making a medical judgment, why the but-for and post-injury streams can carry different horizons, how a survival-weighted stream differs from a single horizon, and where opposing reports go wrong.",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-11-30",
    dateModified: "2026-11-30",
    sections: [
      {
        id: "what-life-expectancy-sets",
        heading: "What life expectancy sets in a damages report",
        bodyHtml:
          "<p>Life expectancy is the expected number of additional years of life for a person of a given age and sex, an average over many possible lifespans rather than a prediction for the one person in the case. In a damages report it is the horizon for every loss that does not stop at retirement. The replacement cost of <a href=\"/services/household-services-valuation\">household services</a> runs over it, because the work at home continues after the paid work ends. The cost of future care runs over it, because care is needed as long as the person lives. In a death claim, the support a decedent would have provided from retirement income, and the services the decedent would have performed, run over the decedent's expectancy and the survivors' own. Earnings do not: they run over the <a href=\"/methods/worklife-expectancy\">worklife expectancy</a>, which ends earlier because people leave the labor force before they die, and the <a href=\"/guides/how-worklife-expectancy-is-chosen\">worklife guide</a> explains that horizon separately.</p><p>Because several of the largest streams in an injury report run over it, a change in life expectancy of a few years moves the present value of the care and services components by a proportionate share of their future portion, and on a long projection for a young person that is a material part of the total. The horizon is therefore examined closely by both sides, and the report states its source for each stream rather than running everything to one date.</p>",
      },
      {
        id: "reading-the-table",
        heading: "How the table value is read",
        bodyHtml:
          "<p>The economist reads life expectancy from the current national life tables published by the federal vital statistics agency, which report, for each age and sex, the expected years of life remaining among people of that age in the population. The report names the table, its edition, and the row it read, because the tables are revised as each year's mortality data are compiled and because the row depends on facts the record has to fix: the person's age on the valuation date and the sex the table is stratified by. Where the tables are published separately by population group, the report states which table it used and why, and presents the alternative where counsel asks for it.</p><p>Two conventions exist for carrying the table forward. A period table reports the expectancy under the mortality rates observed in a single recent year, as if those rates would persist; a cohort projection adjusts them for the improvement in mortality that a person born in a given year is expected to see over a lifetime. Most reports use the period table as published, which is the convention the opposing economist will expect, and a report that adjusts for projected improvement states the adjustment and its source. Either way, the table supplies an expectancy for a person with no information beyond age and sex, and the next question is whether the record supports a departure from it.</p>",
      },
      {
        id: "when-the-record-supports-an-adjustment",
        heading: "When the record supports an adjustment",
        bodyHtml:
          "<p>The economist is not a medical expert and does not decide whether an injury has shortened a life. A reduced life expectancy enters the report from one place only: a medical opinion in the record, from a treating or retained medical expert, that the injury, a spinal cord injury or a severe brain injury for example, is expected to shorten the person's life to a stated age or by a stated number of years, or that a condition unrelated to the injury does so. The economist applies the opinion as stated, identifies its source and date, and does not substitute a figure derived from the medical literature for an opinion the record does not contain. Where the record holds differing medical opinions, the report presents the horizon under each, so that the fact finder's choice between the experts has a figure attached to it.</p><p>The form of the opinion matters. An opinion stated as a number of years lost, as an expectancy to a stated age, or as a proportion of the normal expectancy each converts to a horizon differently, and an opinion that says only that the person's life will be shortened, without a measure, gives the economist nothing to apply. Counsel should ask the medical expert for the opinion in a form the economist can use before the economic report is written, and the <a href=\"/services/personal-injury-economic-damages\">personal injury economic damages</a> analysis treats the medical horizon as an input it adopts, not a conclusion it reaches. The same discipline applies on the defense side: a shortened expectancy argued from the diagnosis alone, without a medical opinion in the record, is not an adjustment the defense economist can make either.</p>",
      },
      {
        id: "different-horizons-for-different-streams",
        heading: "Why the but-for and post-injury streams can carry different horizons",
        bodyHtml:
          "<p>The but-for projection describes the life the person would have lived without the injury, and the household services the person would have provided over that life are what the household lost. They run over the uninjured expectancy, read from the table, because the injury is what took them. The cost of future care describes the life the person will actually live, and it is incurred only while the person is alive, so where the record supports a reduced expectancy the care projection runs over the reduced horizon. A report that applies the reduced expectancy to the but-for services stream has understated the loss the injury caused, and a report that runs the care projection over the uninjured expectancy when a reduction is in the record has overstated the care the person will need; each error is visible on the schedule, and each is the first question the other side's economist will ask.</p><p>The <a href=\"/services/life-care-plan-cost-projection\">life care plan cost projection</a> is where the second horizon does its work: each item of care is priced and projected over the years the medical opinion supports, and the present value depends on that horizon as much as on the prices. The <a href=\"/guides/household-services-in-personal-injury\">household services guide</a> describes the first. Where the injury itself took years of life, some frameworks allow the survivors or the estate to recover the earnings or the services of the years that were lost, and whether the venue does is a question for counsel; the report presents that component separately where counsel asks for it, with the horizon it rests on stated, so that it can be included or excluded as the law requires.</p>",
      },
      {
        id: "single-horizon-or-survival-weighted",
        heading: "A single horizon or a survival-weighted stream",
        bodyHtml:
          "<p>There are two accepted ways to carry a loss over life expectancy. The first runs the stream to the expectancy and stops, treating the expectancy as a fixed horizon. The second weights each year's loss by the probability, from the same life table, that the person survives to that year, so that the stream tapers rather than ending; the expected total is the same for a level stream, but the distribution over time differs, and once the stream is discounted or grows at its own rate the two conventions do not give the same present value. Both are accepted, the report states which it adopted, and the <a href=\"/methods/present-value-and-discounting\">present value method</a> describes how either stream is discounted.</p><p>A reduced expectancy complicates the second convention, because the medical opinion supplies a horizon and not a survival curve. The economist has to state how the reduction was applied: by scaling the table's survival probabilities so that the expectancy matches the opinion, or by reading the table at an older age whose expectancy equals the opinion's, and the two produce different tapers. Neither is wrong; what is wrong is applying a reduction without saying how, and a report that shows the method can be reproduced by the other side from the same table and the same opinion.</p>",
      },
      {
        id: "where-opposing-reports-go-wrong",
        heading: "Where opposing reports go wrong",
        bodyHtml:
          "<p>The recurring errors are the ones the sections above anticipate. A reduction in life expectancy derived by the economist from the medical literature, or from the diagnosis, with no medical opinion in the record to support it. A reduction applied to the but-for services stream as well as to the care stream. A care projection run over the uninjured expectancy when the record holds a reduction. A superseded edition of the tables, or a row read at the age at injury rather than the age at the valuation date. An opinion stated as a proportion applied as a number of years. A survival-weighted stream with no statement of how the reduction was built into the curve. And the most common of all, earnings run to life expectancy as if the person would never have retired, which mixes the two horizons the <a href=\"/guides/how-to-read-an-opposing-economists-report\">reading guide</a> says to separate first.</p><p>In a <a href=\"/case-types/spinal-cord-injury/florida\">spinal cord injury matter venued in Florida</a>, or anywhere, the horizon is a venue question as well as a medical one, since the frameworks differ on whether the lost years are themselves recoverable and on whether care is measured over the reduced or the normal expectancy. The <a href=\"/guides/how-to-rebut-an-economic-damages-report\">rebuttal guide</a> lists the questions that expose each error, and the first of them is which horizon each schedule assumes and where it came from.</p>",
      },
      {
        id: "what-each-side-should-expect",
        heading: "What each side should expect in the report",
        bodyHtml:
          "<p>Each side should expect a report that names the life table and the row, states the horizon for each stream separately, identifies the medical opinion behind any reduction and applies it as stated, and shows the convention used to carry the stream, a fixed horizon or a survival-weighted taper. Where the record holds more than one medical opinion, the report presents the care and services components under each, and where the venue leaves the lost-years question open, the report shows that component on its own line so counsel can argue it and the fact finder can exclude it.</p><p>The defense economist's work is the same analysis from the other side: confirming that the table is current and the row is right, that the reduction rests on a medical opinion and not on the economist's reading of the literature, that it was applied to the care stream and not to the but-for services stream, and that the taper, where one was used, was built in a way the report explains. Where the plaintiff's report has run care over the full expectancy against a reduction in the record, or has run earnings to life expectancy, the defense report shows the correction and its effect, and the <a href=\"/services/expert-rebuttal-and-report-review\">report review</a> service describes how the horizon schedules are tested input by input.</p>",
      },
    ],
    faqs: [
      {
        question: "Who decides whether an injury has shortened a plaintiff's life expectancy?",
        answer:
          "The medical experts. A reduced expectancy enters the economic report only from a medical opinion in the record, stated as years lost, as an expectancy to a stated age, or as a proportion of the normal expectancy, and the economist applies it as stated and names its source. An economist who derives a reduction from the diagnosis or from the medical literature has offered a medical opinion the economist is not qualified to give.",
      },
      {
        question: "Does a reduced life expectancy shorten the lost earnings projection?",
        answer:
          "Usually not, because earnings run over worklife expectancy, which ends before life expectancy for most people, so a reduction in the years of life rarely reaches the years of work. It reaches the streams that continue after retirement: future care, household services, and retirement income, and those are the schedules a reduction moves. Where the medical opinion shortens life to an age inside the worklife horizon, the earnings projection ends there too, and the report says so.",
      },
      {
        question: "Should future care costs run over the uninjured or the reduced life expectancy?",
        answer:
          "Over the reduced expectancy where the record supports one, because care is incurred only while the person lives. The but-for household services run over the uninjured expectancy, because they describe the life the person would have lived without the injury, and the two streams carry different horizons in the same report. Whether the lost years themselves are recoverable is a question for counsel, and the report shows that component separately where it is claimed.",
      },
    ],
    sources: refsToSources(["NCHS_LIFE_TABLES","CDC_LIFE_TABLES","SKOOG_CIECKA_KRUEGER_2011","BLS_ATUS"]),
    related: [
      { title: "Worklife Expectancy", href: "/methods/worklife-expectancy" },
      { title: "Household Services in Personal Injury", href: "/guides/household-services-in-personal-injury" },
      { title: "Personal Injury Economic Damages", href: "/services/personal-injury-economic-damages" },
    ],
  },
  // Wave 9 (2026-11-30), editorial batch 9: the category of loss the economist
  // does not compute, and why the calculation once offered for it does not
  // measure what it claims to. The guide keeps the boundary between the
  // economic components and the fact finder's award visible on both sides.
  {
    slug: "why-hedonic-damages-are-not-an-economic-calculation",
    title: "Why Hedonic Damages Are Not an Economic Calculation",
    metaTitle: "Hedonic Damages: Not an Economic Calculation",
    metaDescription: "Hedonic damages compensate the lost enjoyment of life, a non-economic loss the fact finder values without a formula; here is why no economist computes them.",
    tldr:
      "Hedonic damages compensate the loss of the enjoyment of life: the pleasure of living, the activities and relationships an injury takes away, apart from the earnings, benefits, services, and care that an economist measures. They are non-economic damages, valued by the fact finder from the evidence about the person's life rather than from records and data, and the calculation once offered for them, which scaled studies of what populations pay to reduce small risks of death into a value for one person's enjoyment, does not measure what it claims to and has generally been excluded where the reliability framework governs. This guide explains what the category is, what the proposed calculation did and why it fails, how courts have treated the testimony, what the economist measures instead and how the boundary is kept, and what each side should expect in a report.",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-11-30",
    dateModified: "2026-11-30",
    sections: [
      {
        id: "what-hedonic-damages-are",
        heading: "What hedonic damages are",
        bodyHtml:
          "<p>Hedonic damages are compensation for the loss of the enjoyment of life, the diminished capacity to take pleasure in the ordinary and particular activities of living that an injury causes, and, in a death case under some frameworks, the value of the life itself apart from what the decedent would have earned or provided. The word comes from the branch of philosophy concerned with pleasure, and the category is older than the attempts to compute it. Some venues recognize it as a separate element of damages, some treat it as part of pain and suffering, and some do not recognize it in a death claim at all; counsel identifies which, as with every element of the framework.</p><p>Whatever the venue calls it, the category belongs to the non-economic side of the line the <a href=\"/knowledge/guide-to-economic-damages\">guide to economic damages</a> draws. Economic damages are the losses that can be measured in dollars from records and data: earnings, benefits, household services, support, care, profits, and business value. Non-economic damages, pain, suffering, disfigurement, and the loss of enjoyment of life, are valued by the fact finder from the testimony about the person, without an economic calculation, because there is no record of what the enjoyment of a life was worth and no market in which it was priced. A forensic economist addresses the economic side only.</p>",
      },
      {
        id: "the-proposed-calculation",
        heading: "The calculation that was proposed and why it does not hold",
        bodyHtml:
          "<p>The attempt to compute hedonic damages borrowed a number from a different question. Economists who study safety estimate how much a population is willing to pay to reduce a small risk of death, from the extra wages workers accept for riskier jobs and from what people pay for safety devices, and divide that willingness by the size of the risk reduction to express it as the value of a statistical life, a figure regulators use to compare the cost of a safety rule with the lives it is expected to save across a population. The proposed hedonic calculation took that figure, subtracted the economic components already in the claim, and, for an injured person, multiplied the remainder by a proportion of enjoyment lost, usually supplied by a psychologist's rating, to produce a dollar value for the loss of enjoyment of one person's life.</p><p>The calculation fails at each step. The underlying studies measure what people pay at the margin to make a small risk a little smaller; they do not measure what anyone would pay to avoid certain death, what a particular life was worth to the person living it, or what the enjoyment of that life was worth, and the authors of the studies have said so. The figures differ widely from study to study, so the choice of study drives the result. And the proportion of enjoyment lost is not an economic quantity at all: it is a judgment about the quality of a life, dressed in a percentage, that the fact finder is already charged with making. The method, in short, applies a population average built for public policy to an individual loss the fact finder values without a formula, and the arithmetic does not turn the one into the other.</p>",
      },
      {
        id: "how-courts-have-treated-the-testimony",
        heading: "How courts have treated the testimony",
        bodyHtml:
          "<p>Where the reliability framework governs, federal courts have generally excluded expert testimony that places a dollar value on the enjoyment of life, on the ground that the method does not reliably measure the thing it is offered to prove and that the fact finder needs no expert to value a loss the law commits to its judgment. Some state courts admitted the testimony in some periods, and a few have left it to the fact finder to weigh, so the question is a venue question, and the <a href=\"/guides/federal-vs-state-court-daubert\">federal versus state court guide</a> and the <a href=\"/insights/daubert-vs-frye-expert-testimony-standards\">admissibility post</a> explain the frameworks the answer depends on.</p><p>Two things stay distinct. Whether the venue recognizes hedonic damages as a category is one question, answered by the venue's damages law; whether an expert may put a number on them is another, answered by its admissibility rules. A venue can recognize the category and exclude the testimony, which is the usual position: the fact finder may award for the loss of enjoyment of life on the evidence about the person, and no witness computes it. The consequence for the economic report is that a hedonic figure in it invites a challenge not only to that figure but to the report that carried it, since a reliability challenge that succeeds against one schedule is argued against the economist's judgment on the rest.</p>",
      },
      {
        id: "what-the-economist-measures-instead",
        heading: "What the economist measures instead, and where the boundary runs",
        bodyHtml:
          "<p>The economist measures the components that have records and data behind them. In a <a href=\"/services/personal-injury-economic-damages\">personal injury claim</a>: the earnings and benefits the person would have received and can no longer earn, the household services the person can no longer perform, priced at the local cost of replacing them, and the future care the medical plan calls for, each reduced to present value. In a <a href=\"/services/wrongful-death-economic-loss\">wrongful death claim</a>: the support the decedent would have provided from earnings and retirement income, less personal consumption, and the services the decedent would have performed. None of these is the enjoyment of life, and the report does not call any of them that.</p><p>The boundary matters because some of what an injured person has lost casts an economic shadow. A person who can no longer garden, cook, or care for children has lost the pleasure of those activities and has also lost work the household must now pay someone to do; the second loss is measured as <a href=\"/services/household-services-valuation\">household services</a>, at replacement cost, and the first is left to the fact finder. The report says which it has measured, so that the economic award and the non-economic award do not both compensate the same hours. A report that values the replacement cost of the garden work and also offers a hedonic figure for the loss of gardening has counted the activity twice, and a report that leaves the replacement cost out because the activity was a pleasure has counted it not at all.</p>",
      },
      {
        id: "what-each-side-should-expect",
        heading: "What each side should expect in the report",
        bodyHtml:
          "<p>Plaintiff counsel should expect an economic report that measures the economic components fully, states the boundary with the non-economic award, and offers no hedonic figure; the loss of enjoyment of life is argued from the testimony of the person, the family, and the treating providers, and a number from an economist adds a challenge without adding proof. Defense counsel should expect the same report from the other side and should not read the absence of a hedonic figure as a concession that the category is unavailable; where the venue recognizes it, the fact finder may award it on the evidence, and the defense economist's work is to test whatever economic figures were offered, not to value the enjoyment of life from the other direction.</p><p>Where an opposing report does carry a hedonic calculation, the questions are the ones this guide has set out: which study supplied the value of a statistical life and what that study measured, how the economic components were subtracted, who supplied the proportion of enjoyment lost and on what basis, and whether the venue admits the testimony at all. The <a href=\"/guides/how-to-rebut-an-economic-damages-report\">rebuttal guide</a> lists the general questions, and in a <a href=\"/case-types/personal-injury/new-york\">personal injury matter venued in New York</a>, or anywhere, counsel should settle before the report is written whether the venue recognizes the category, whether it is separate from pain and suffering, and who may speak to it.</p>",
      },
    ],
    faqs: [
      {
        question: "Can a forensic economist put a dollar value on the loss of enjoyment of life?",
        answer:
          "Not reliably, and in the venues that apply the reliability framework the testimony has generally been excluded. The figure once offered came from studies of what populations pay to reduce small risks of death, which measure a marginal willingness to pay and not the worth of a particular life or of its pleasures, scaled by a proportion of enjoyment lost that is a judgment rather than a measurement. The economist measures the economic components and leaves the enjoyment of life to the fact finder.",
      },
      {
        question: "Are hedonic damages the same as pain and suffering?",
        answer:
          "They are related but not identical, and the frameworks differ on whether they are separate elements. Pain and suffering compensate what the person feels; the loss of enjoyment of life compensates what the person can no longer do and take pleasure in. Some venues award them separately, some fold the second into the first, and some do not recognize the second in a death claim. Both are non-economic, valued by the fact finder without a calculation, and neither appears in the economist's schedules.",
      },
      {
        question: "Does leaving hedonic damages out of the economic report reduce the claim?",
        answer:
          "No. The category, where the venue recognizes it, is argued to the fact finder from the testimony about the person's life, and the economic report neither adds to nor subtracts from it. What the report does is keep the boundary visible: the household work the person can no longer do is measured at replacement cost, the pleasure of doing it is left to the fact finder, and the two awards compensate different losses rather than the same hours twice.",
      },
    ],
    sources: refsToSources(["DAUBERT","KUMHO_TIRE","FRE_702","NAFE_JFE","AAEFE_JLE"]),
    related: [
      { title: "Guide to Economic Damages", href: "/knowledge/guide-to-economic-damages" },
      { title: "Daubert vs. Frye in Federal and State Court", href: "/guides/federal-vs-state-court-daubert" },
      { title: "Personal Injury Economic Damages", href: "/services/personal-injury-economic-damages" },
    ],
  },
  // Wave 10 (2026-12-07), editorial batch 10: the time-value correction on the
  // past side of the valuation date, kept apart from the discounting on the
  // future side and from the wage growth and inflation it can double count.
  // The rate, the start date, and the elements it reaches are the venue's.
  {
    slug: "prejudgment-interest-in-damages",
    title: "Prejudgment Interest in a Damages Claim",
    metaDescription: "Prejudgment interest compensates for the delay between a past loss and the judgment; here is how the economist keeps it apart from discounting and growth.",
    tldr:
      "Prejudgment interest is the amount added to a damages award to compensate for the time between the date a loss was suffered and the date of the judgment that pays for it, and it is the mirror image of present value discounting: discounting brings future losses back to the valuation date, and prejudgment interest brings past losses forward to it. Whether it is awarded, from what date, at what rate, and on which elements of the damages are questions of law the venue answers, and counsel identifies the rule; the economist's work is to build the past-loss schedule so that the interest can be applied to it without counting the time value of money twice. This guide explains what prejudgment interest compensates, how past and future losses are treated on each side of the valuation date, who sets the rate and what the economist does with it, where double counting hides, how the past-loss schedule is built, how commercial and employment claims differ, and what each side should expect in the report.",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-12-07",
    dateModified: "2026-12-24",
    sections: [
      {
        id: "what-it-compensates",
        heading: "What prejudgment interest compensates",
        bodyHtml:
          "<p>Prejudgment interest is compensation for delay. A person who lost earnings three years before trial has been without that money for three years, and a judgment that pays the earnings in the nominal amount lost, with nothing for the interval, pays less than the loss, because money received later is worth less than the same sum received when it was due. The interest is the law's correction for that interval, and it belongs to the damages side of the case rather than to the costs: it is part of making the plaintiff whole, not a penalty for the defendant's delay, although some frameworks also use it to discourage delay in settlement.</p><p>It is a creature of the venue. Some frameworks award it as of right on liquidated sums, some leave it to the court's discretion, some provide it by statute at a fixed rate from a fixed date, and some exclude it from particular categories of damages, personal injury awards or non-economic damages for example. The rate, the date it begins to run, whether it is simple or compounded, and whether it reaches the whole award or only the past economic loss are each decided by the venue's law, and counsel identifies the rule before the report is written. The economist does not decide any of those questions; what the economist does is present the past losses in a form the rule can be applied to.</p>",
      },
      {
        id: "the-two-directions-of-time",
        heading: "Past losses are brought forward, future losses are brought back",
        bodyHtml:
          "<p>A damages report fixes a valuation date, usually the expected date of trial or judgment, and every loss is expressed as of that date. Losses that will occur after it are reduced to present value, because a sum paid now can be invested and will grow to the future amount by the time the loss would have occurred; the <a href=\"/methods/present-value-and-discounting\">present value method</a> describes the discounting that does this. Losses that occurred before the valuation date are the other case: the plaintiff has already been without the money, and the sum that makes the plaintiff whole is the loss plus what it would have earned in the interval. Prejudgment interest is that addition, and it is applied to the past losses only, because the future losses have not yet been suffered and the discounting already accounts for the time between the judgment and each future year.</p><p>The symmetry is the point to hold on to. A report that discounts the future stream to the valuation date and also brings the past stream forward to it has treated time consistently on both sides, and the total is a single sum as of one date. A report that discounts the future but leaves the past in nominal amounts has treated the two sides differently, understating the past by the interest the plaintiff did without, and a report that brings the past forward with interest but does not discount the future has overstated the future. Each side of the valuation date gets its own correction, and the correction runs in the direction the date requires.</p>",
      },
      {
        id: "who-sets-the-rate",
        heading: "Who sets the rate, and what the economist does with it",
        bodyHtml:
          "<p>The rate is a legal question before it is an economic one. Where the venue fixes the rate by statute, at a stated percentage or by reference to a published yield, the economist applies the statutory rate where counsel asks for the computation and otherwise leaves it to the court, since in many venues the clerk computes the interest on the judgment and the report should not present a figure the court will recompute. Where the venue leaves the rate to the court's discretion, or to the evidence, the economist can offer an economic rate: the yield the plaintiff could have earned on a safe investment over the interval, read from the published government securities yields for the relevant period, or a rate that reflects the cost the plaintiff bore in going without the money. The report states which rate it applied, where it came from, and that the choice is the court's.</p><p>Simple or compound is the next question, and again the venue answers it. A statutory rate is usually simple unless the statute says otherwise; an economic rate is compound by nature, since an investor earns interest on reinvested interest, and a report that applies a market rate on a simple basis has understated the time value it claims to measure. The report says which it used. Where counsel instructs that interest is to be left to the court entirely, the report presents the past losses by year, in the dollars of the year in which they occurred, with the date each accrued, so that the court or the clerk can apply whatever rate and basis the law provides without a new calculation from the economist.</p>",
      },
      {
        id: "where-double-counting-hides",
        heading: "Where double counting hides",
        bodyHtml:
          "<p>Interest and inflation overlap, and the overlap is where errors enter. A past loss can be stated in the dollars of the year it occurred, which is the historical amount the plaintiff did not receive, or restated in the dollars of the valuation date, which is the historical amount adjusted for the change in prices since. A nominal interest rate, the kind a statute states or a government security pays, already contains compensation for expected inflation; applying it to a past loss stated in historical dollars compensates for both the inflation and the real return the plaintiff forwent, which is correct. Applying the same nominal rate to a past loss that has already been restated in current dollars compensates for the inflation twice, once in the restatement and once inside the rate, and the schedule is overstated by that amount. The <a href=\"/compare/nominal-vs-real-discount-rates\">nominal versus real discount rates</a> comparison describes the same consistency rule on the future side; it applies to the past side with the same force.</p><p>The second overlap is between interest and growth. The earnings a plaintiff would have received in past years are projected from the earnings base at the growth rate the record supports, and the growth already carries each year's earnings to the level that year would have paid; the interest then carries each year's amount forward to the valuation date. The two are different adjustments and both belong on the schedule, but a report that grows the past earnings to the valuation date's wage level and then also applies interest from each year has carried the wage growth twice, because wage growth over a period contains the inflation that the interest rate also contains. The <a href=\"/methods/wage-growth-and-earnings-projection\">wage growth method</a> describes the first adjustment; the past-loss schedule applies it to the year the earnings would have been paid, not to the valuation date, and lets the interest do the rest.</p>",
      },
      {
        id: "building-the-past-loss-schedule",
        heading: "How the past-loss schedule is built",
        bodyHtml:
          "<p>The schedule runs year by year from the date of loss to the valuation date. For each year it states the earnings the person would have received, built from the base and the growth rate the <a href=\"/guides/how-lost-earnings-are-calculated\">lost earnings guide</a> describes; the earnings the person actually received, from the pay records, the wage forms, and the returns; any offset the venue requires, such as benefits received in place of earnings where the collateral source rule does not exclude them; and the net loss for the year. Fringe benefits are carried on the same lines where they are part of the claim, and the <a href=\"/services/lost-earnings-and-earning-capacity\">lost earnings and earning capacity</a> analysis treats the past period as the part of the claim the record can prove most exactly, since the earnings that were and were not received are documented rather than projected.</p><p>Interest, where the economist computes it, is then applied to each year's net loss from the date it accrued. A loss spread across a year is conventionally treated as accruing at the midpoint of the year, so that the interest runs for half the year on that year's loss and for the full intervening years thereafter, and the report states the convention. The result is a column of past losses with interest beside a column without, and a total of each, so that the court can adopt the figure the venue's rule allows. The future stream, discounted to the same valuation date, is shown separately, and the report's total is the sum of the two, each stated as of the one date.</p>",
      },
      {
        id: "commercial-and-employment-claims",
        heading: "Lost profits, contract, and employment claims",
        bodyHtml:
          "<p>In a <a href=\"/services/lost-profits-and-commercial-damages\">lost profits</a> or contract claim the interest question is often answered by the contract itself, which may state a rate for sums overdue, or by a statute that provides interest on liquidated commercial debts from the date each fell due. Where the claim is for profits the business would have earned, the losses accrue over the loss period as the profits would have been earned, and the schedule runs by month or quarter rather than by year where the records support it; the interest then runs from each period to the judgment. In a <a href=\"/case-types/commercial-contract-dispute/new-jersey\">commercial contract dispute venued in New Jersey</a>, or anywhere, whether the lost profits are liquidated enough to carry interest as of right, or carry it only in the court's discretion, is a question counsel settles and the report accommodates by presenting the past profits by period with the dates.</p><p>In an <a href=\"/services/employment-and-wage-loss-damages\">employment claim</a> the back pay period runs from the adverse action to the judgment, and interest on back pay is awarded under most frameworks to make the award whole, often at a rate the statute or the agency's practice supplies. The <a href=\"/compare/back-pay-vs-front-pay\">back pay versus front pay</a> comparison places the two periods on either side of the judgment: back pay is the past stream, carried forward with interest, and front pay is the future stream, discounted back. Mitigation earnings reduce the back pay in the year they were earned before any interest is applied, as the <a href=\"/guides/mitigation-in-employment-cases\">mitigation guide</a> explains, and a report that applies interest to the gross back pay and deducts the mitigation afterward has given the plaintiff interest on earnings the plaintiff received.</p>",
      },
      {
        id: "what-each-side-should-expect",
        heading: "What each side should expect in the report",
        bodyHtml:
          "<p>Each side should expect a past-loss schedule by year, in the dollars of each year, with the dates of accrual stated, the actual earnings and the offsets deducted in the year they occurred, and the future stream discounted separately to the same valuation date. Where interest is computed, the report names the rate and its source, states whether it is simple or compound and from what date it runs, and shows the past total with and without it. Where interest is left to the court, the report says so and presents the schedule in the form the court's computation needs. The report does not take a position on whether the venue allows the interest; that is counsel's and the court's.</p><p>The defense economist's review asks the same questions from the other side: whether the past losses are in historical dollars or restated ones, and whether the rate applied matches that choice; whether the growth and the interest overlap; whether the mitigation and the offsets were deducted before the interest ran; whether the interest reaches elements the venue excludes; and whether the rate is the one the venue provides. The <a href=\"/guides/how-to-rebut-an-economic-damages-report\">rebuttal guide</a> lists the general questions, and the interest schedule is one of the places a precise-looking report can carry a quiet overstatement, since an extra percentage point compounded over several years of past loss moves the total without changing a single input the reader is looking at.</p>",
      },
    ],
    faqs: [
      {
        question: "Does the forensic economist calculate prejudgment interest?",
        answer:
          "Only where the venue allows it and counsel asks. Whether interest is awarded, from what date, at what rate, and on which elements are legal questions the venue answers, and in many venues the clerk computes it on the judgment. The economist's part is the past-loss schedule by year, in the dollars of each year with the dates of accrual, so that the interest can be applied to it, and where counsel asks for the computation the report names the rate, its source, and whether it is simple or compound.",
      },
      {
        question: "Is prejudgment interest applied to future damages?",
        answer:
          "No. Future losses have not yet been suffered, and the discounting that reduces them to present value already accounts for the time between the judgment and each future year. Prejudgment interest runs on the past losses, from the date each accrued to the judgment, and the two adjustments meet at the valuation date: the future stream is brought back to it and the past stream is brought forward to it, so the total is a single sum as of one date.",
      },
      {
        question: "Can adding prejudgment interest to past lost earnings count inflation twice?",
        answer:
          "It can, where the past earnings have been restated in the dollars of the valuation date and a nominal interest rate is then applied to them. A nominal rate already contains compensation for inflation, so the restatement and the rate compensate for the same price change twice. The schedule avoids it by stating each year's loss in the dollars of that year and applying the nominal rate from that year, or by restating the losses and applying a real rate, but not by mixing the two conventions.",
      },
    ],
    sources: refsToSources(["TREASURY_YIELD","BLS_CPI","BLS_ECI","JONES_LAUGHLIN_PFEIFER"]),
    related: [
      { title: "Present Value and Discounting", href: "/methods/present-value-and-discounting" },
      { title: "Nominal vs. Real Discount Rates", href: "/compare/nominal-vs-real-discount-rates" },
      { title: "Lost Earnings and Earning Capacity", href: "/services/lost-earnings-and-earning-capacity" },
    ],
  },
  // Wave 10 (2026-12-07), editorial batch 10: the before-tax and after-tax
  // measures of lost earnings, which the venue and the kind of claim choose
  // between, and the consistency the choice imposes on the benefits and the
  // discount rate. The economist applies the published rules and offers no
  // tax opinion.
  {
    slug: "taxes-in-lost-earnings-claims",
    title: "Taxes in a Lost Earnings Claim",
    metaDescription: "Whether lost earnings are measured before or after tax is a venue question; here is how the economist builds each measure and keeps the rate consistent with it.",
    tldr:
      "Taxes enter a lost earnings claim through one question: whether the earnings the plaintiff lost are measured before or after the income and payroll taxes that would have been withheld from them. An award for a personal physical injury is generally not taxed as income, so an award measured on gross earnings replaces income the plaintiff would have paid tax on with a sum the plaintiff keeps whole, while an award measured after tax replaces only what the plaintiff would have taken home. Which measure governs is a question of law that differs by venue and by the kind of claim, and counsel identifies it; the economist builds the measure the venue requires, states the tax assumptions behind it, and keeps the discount rate and the fringe benefits on the same basis as the earnings. This guide explains why the question arises, what each measure contains, how an after-tax projection is built, how fringe benefits and the discount rate interact with it, why employment awards are treated differently, where opposing reports go wrong, and what each side should expect.",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-12-07",
    dateModified: "2026-12-07",
    sections: [
      {
        id: "why-the-question-arises",
        heading: "Why taxes come up in a lost earnings claim",
        bodyHtml:
          "<p>Earnings are taxed and most damages awards for personal injury are not. Under the federal income tax, damages received on account of a personal physical injury or physical sickness are excluded from gross income, and most states follow the federal rule, so the plaintiff who receives an award for lost earnings keeps the whole of it, while the earnings it replaces would have arrived net of income tax and the employee's share of payroll tax. An award measured on gross earnings therefore gives the plaintiff more purchasing power than the earnings would have provided, by the amount of the tax that would have been withheld, and an award measured on after-tax earnings gives the plaintiff what the earnings would actually have put in hand.</p><p>Which measure the law requires is the question, and the frameworks answer it differently. In claims under certain federal statutes, the Supreme Court has held that the measure is after-tax earnings and that the jury may be told the award is not taxable, reasoning that the plaintiff is to be made whole and not more than whole. Most state courts, by contrast, measure the loss on gross earnings and do not instruct the jury on the tax treatment of the award, on the view that the tax consequences are too speculative or that the exclusion is a benefit the legislature meant the plaintiff to have; a minority require an after-tax measure or allow evidence of it. Counsel identifies the rule for the venue and the claim, and the <a href=\"/guides/how-lost-earnings-are-calculated\">lost earnings guide</a> treats the choice as one of the framework decisions made before the calculation begins.</p>",
      },
      {
        id: "the-two-measures",
        heading: "The before-tax and the after-tax measure",
        bodyHtml:
          "<p>The before-tax measure is the gross earnings: wages, salary, overtime, bonuses, and commissions as the employer paid them, read from the wage forms and the pay records, projected forward at the growth rate the record supports. It is the measure the <a href=\"/compare/gross-vs-net-earnings\">gross versus net earnings</a> comparison describes on its first side, and it has the virtue of resting on figures the records state directly. The after-tax measure starts from the same gross figure and deducts the federal income tax, the state and local income tax where the person would have paid them, and the employee's share of the payroll taxes that fund the federal retirement and health programs, leaving the amount the person would have taken home before any voluntary deductions.</p><p>The deduction is of taxes the person would have paid, not taxes anyone will pay on the award, and the two are different. The employer's share of payroll tax is not deducted, because the employee never received it; it is a cost of employment that belongs, where it is claimed at all, in the fringe benefit analysis. Deferrals the person elected, to a retirement plan or a health account, are not taxes and are not deducted in arriving at after-tax earnings; they are part of the earnings the person chose to save, and the <a href=\"/insights/what-tax-returns-add-to-a-lost-earnings-claim\">tax returns post</a> explains how the return separates the taxes paid from the elections made.</p>",
      },
      {
        id: "building-an-after-tax-projection",
        heading: "How an after-tax projection is built",
        bodyHtml:
          "<p>An after-tax projection applies the tax law to each year's projected gross earnings. The economist states the filing status and the dependents the record supports, applies the standard deduction or the itemized deductions the returns show, computes the federal income tax under the rate schedule in force, adds the state and local income tax under the rules of the state the person would have worked in, and adds the employee's share of payroll tax at the rates and wage ceilings that apply. The result for each year is the earnings the person would have kept, and the projection carries that figure forward in place of the gross one.</p><p>Two conventions govern the future years. The first applies the tax law as it stands on the valuation date to every future year, indexing the brackets and the deductions as the law provides, on the ground that the economist cannot predict future legislation and should not try. The second applies scheduled changes the law already contains, where a provision is set to expire or a rate to change on a stated date. Either can be supported if stated; what cannot be supported is a projection that assumes a tax law no statute contains. The economist is not offering a tax opinion and says so: the computation applies the published rules to the projected figures under stated assumptions about the person's circumstances, and a change in those assumptions, a marriage or a move to a state without an income tax, changes the result and is shown where the record supports it.</p>",
      },
      {
        id: "fringe-benefits-and-taxes",
        heading: "Taxes and fringe benefits",
        bodyHtml:
          "<p>Fringe benefits complicate the after-tax measure because most of them were never taxed. The employer's contribution to health insurance, its contribution to a retirement plan, and its share of payroll tax are each a cost of employing the person that the person never saw as taxable income, so an after-tax earnings figure that deducts tax from the wages and then adds the untaxed benefits at their full cost is consistent, and one that applies a tax rate to the benefits as well as the wages has deducted a tax the person would not have paid. The <a href=\"/methods/fringe-benefits-valuation\">fringe benefits method</a> values the employer contributions separately for this reason, and the report states, for each component, whether it is a taxed wage or an untaxed benefit.</p><p>Retirement contributions carry a further wrinkle, since the contribution is untaxed when made and the distribution is taxed when received, often at a lower rate in retirement. A full after-tax treatment either values the contribution net of the tax that would eventually be paid on it or states that the deferral has been treated as untaxed; the report chooses one and says which. On the before-tax side none of this arises, which is one reason most state frameworks have stayed with the gross measure, and a report that mixes the two, gross wages with after-tax benefits or the reverse, has produced a figure that is neither measure.</p>",
      },
      {
        id: "employment-awards",
        heading: "Employment awards are taxed differently",
        bodyHtml:
          "<p>The exclusion for personal physical injury awards does not reach an award for lost wages in an employment claim. Back pay and front pay recovered for discrimination, retaliation, or wrongful discharge are taxable to the plaintiff as wages in the year the award is received, and the employer withholds on them as it would on a paycheck. The measure in an <a href=\"/services/employment-and-wage-loss-damages\">employment claim</a> is therefore the gross earnings, because the plaintiff will pay the tax on the award as the plaintiff would have paid it on the wages, and an after-tax measure would tax the plaintiff twice.</p><p>The lump sum creates its own problem. Several years of back pay received in one year can push the plaintiff into a higher bracket than the wages would have reached if paid year by year, so the plaintiff pays more tax on the award than on the earnings it replaces and is not made whole. Some courts have allowed an additional sum to offset that difference, and where the venue allows it and counsel asks, the economist computes it by comparing the tax on the lump sum with the tax the wages would have borne in each year. The <a href=\"/compare/back-pay-vs-front-pay\">back pay versus front pay</a> comparison places the two periods, and the <a href=\"/guides/mitigation-in-employment-cases\">mitigation guide</a> describes the earnings deducted before either is taxed; the tax component, where it is computed at all, is applied to the net award and presented on its own line so the court can include or exclude it.</p>",
      },
      {
        id: "taxes-and-the-discount-rate",
        heading: "Taxes and the discount rate",
        bodyHtml:
          "<p>The discount rate has to match the earnings measure. A plaintiff who invests an award earns interest or dividends, and that investment income is taxed; so where the earnings are measured after tax, the rate at which the future stream is discounted should also be an after-tax rate, the yield on a safe investment less the tax the plaintiff would pay on it, since the plaintiff's actual return is the after-tax one. The Supreme Court's decisions adopting the after-tax measure for the federal claims before it made the same point about the discount rate, and the <a href=\"/methods/present-value-and-discounting\">present value method</a> describes the rate on both bases.</p><p>Where the earnings are measured before tax, the gross yield is the consistent rate, and a report that discounts gross earnings at an after-tax rate has lowered the rate without lowering the stream, overstating the present value. The reverse error, after-tax earnings discounted at the gross yield, understates it. The rule is the same as for inflation: the stream and the rate are stated on one basis, and the report says which. In a <a href=\"/case-types/personal-injury/texas\">personal injury matter venued in Texas</a>, where there is no state income tax and the state frameworks have their own rule on the measure, the after-tax computation is simpler and the venue rule is the question counsel resolves first.</p>",
      },
      {
        id: "where-opposing-reports-go-wrong",
        heading: "Where opposing reports go wrong",
        bodyHtml:
          "<p>The recurring errors follow from the sections above. An after-tax measure applied in a venue that requires the gross one, or the reverse, which is a framework error the economist cannot cure by the quality of the arithmetic. A tax rate applied to untaxed fringe benefits. The employer's share of payroll tax deducted from the employee's earnings. Elective deferrals treated as taxes. A tax law assumed for future years that no statute contains, or a marginal rate applied where the average rate on the person's whole income is the one that measures the tax actually paid. Gross earnings discounted at an after-tax rate. In an employment claim, an after-tax measure applied to an award that will itself be taxed. And the quietest of them, a report that states its result as net without saying net of what, so that the reader cannot tell whether taxes, deferrals, or both have been removed.</p><p>The <a href=\"/guides/how-to-rebut-an-economic-damages-report\">rebuttal guide</a> lists the general questions, and the tax questions are among the first to ask of any report whose venue leaves the measure open: which measure it used, whether the venue requires that measure, what the tax assumptions were and where they came from, and whether the benefits and the discount rate sit on the same basis as the wages.</p>",
      },
      {
        id: "what-each-side-should-expect",
        heading: "What each side should expect in the report",
        bodyHtml:
          "<p>Each side should expect a report that states the measure it applied and the venue rule it rests on, as identified by counsel; where the measure is after tax, the filing status, the deductions, the rate schedules, and the payroll tax rates applied, with the year's law they come from; the treatment of each fringe benefit as taxed or untaxed; and a discount rate stated on the same basis as the earnings. Where the venue leaves the measure open, or where counsel asks, the report presents both measures so that the court can adopt the one the law requires without a new calculation.</p><p>The defense economist's review tests the same points: the venue rule, the consistency of the stream and the rate, the treatment of the benefits, and the tax assumptions against the returns in the record. Where the plaintiff's report has applied a gross measure in a venue that requires after tax, the defense report shows the after-tax figure and the difference; where it has applied after tax in a venue that does not allow evidence of it, the defense report says so and leaves the correction to counsel and the court. The <a href=\"/services/expert-rebuttal-and-report-review\">report review</a> service describes how the tax assumptions in an opposing report are traced to the returns and the law, and in a <a href=\"/services/wrongful-death-economic-loss\">wrongful death claim</a> the same question arises for the decedent's earnings, where the after-tax measure, if the venue requires it, is taken before the personal consumption deduction, not after.</p>",
      },
    ],
    faqs: [
      {
        question: "Is a lost earnings award taxable to the plaintiff?",
        answer:
          "For a personal physical injury, generally not: the federal income tax excludes damages received on account of such an injury, and most states follow. That exclusion is why the measure matters, since gross earnings would have been taxed and the award replacing them is not. An award of back pay or front pay in an employment claim is different: it is taxed as wages in the year received, so the gross measure is the one that makes the plaintiff whole there.",
      },
      {
        question: "Should an after-tax earnings projection use an after-tax discount rate?",
        answer:
          "Yes. The plaintiff who invests the award pays tax on the interest or dividends it earns, so the return the plaintiff actually receives is the after-tax yield, and a stream measured after tax is discounted at that yield. Gross earnings pair with the gross yield. Mixing the two, after-tax earnings discounted at the gross yield or gross earnings at the after-tax rate, moves the present value in a direction that has nothing to do with the loss, and the report states which basis it used for both.",
      },
      {
        question: "Does the economist add a sum for the extra tax on a lump-sum back pay award?",
        answer:
          "Only where the venue allows it and counsel asks. Several years of back pay received in one year can be taxed in a higher bracket than the wages would have reached year by year, and some courts have allowed an offsetting amount so the plaintiff is not left short by the tax on the award. The economist computes it by comparing the tax on the lump sum with the tax the wages would have borne in each year, applies it to the net award after mitigation, and shows it on its own line.",
      },
    ],
    sources: refsToSources(["JONES_LAUGHLIN_PFEIFER","BLS_CPS","BLS_ECEC","BLS_ECI"]),
    related: [
      { title: "Gross vs. Net Earnings", href: "/compare/gross-vs-net-earnings" },
      { title: "Fringe Benefits Valuation", href: "/methods/fringe-benefits-valuation" },
      { title: "Employment and Wage-Loss Damages", href: "/services/employment-and-wage-loss-damages" },
    ],
  },
  // Admissibility checklist (2026-12-24). The one topic on which the site cites
  // the evidence rule by number (owner decision, 2026-12-24). It adds the 2023
  // amendment and a requirement-by-requirement table for commercial opinions;
  // the Daubert and Frye pages own the frameworks themselves.
  {
    slug: "admissibility-checklist-lost-profits-valuation",
    title: "Admissibility Checklist for Lost Profits and Business Valuation Opinions",
    metaTitle: "Lost Profits Admissibility Checklist",
    metaDescription:
      "A checklist that applies each requirement of Rule 702, as amended in 2023, to lost profits models and business valuations, with what the report should show.",
    tldr:
      "Under Rule 702 as amended in 2023, the party offering an expert must show the court that it is more likely than not that each requirement is met: a qualified witness, help to the fact finder, sufficient facts or data, reliable methods, and an opinion that reflects a reliable application of those methods to the case. For a lost profits model or a business valuation that means the base period, the projections, the comparables, the causation analysis, and the discount rate each need support that the court can find in the report. The checklist below takes them one at a time.",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-12-24",
    dateModified: "2026-12-24",
    sections: [
      {
        id: "what-the-2023-amendment-changed",
        heading: "What did the 2023 amendment to Rule 702 change?",
        bodyHtml:
          "<p>It put the burden and the standard of proof into the text of the rule. The proponent must demonstrate to the court that it is more likely than not that the requirements are met. The amendment also reworded the last requirement, which now asks whether the expert's opinion reflects a reliable application of the principles and methods to the facts of the case.</p><p>The advisory committee explained why. Many courts had held that the sufficiency of an expert's basis and the application of the expert's method were questions of weight for the jury. The committee called those rulings an incorrect application of the rules. It also set limits on its own point. The proponent does not have to prove that the opinion is correct, only that it is reliable. Once the court finds a requirement met, any remaining attack goes to weight, and where experts reach different conclusions because the facts are contested, the rule does not necessarily require the exclusion of either one.</p><p>For the frameworks behind the rule, and for the states that use a general acceptance test, see <a href=\"/guides/federal-vs-state-court-daubert\">Daubert and Frye in federal and state court</a>. This page is about applying the federal text to two kinds of commercial opinion.</p>",
      },
      {
        id: "checklist",
        heading: "The checklist, requirement by requirement",
        bodyHtml:
          "<p>Each row takes one requirement of the rule and asks how a <a href=\"/services/lost-profits-and-commercial-damages\">lost profits</a> model and a <a href=\"/services/business-valuation\">business valuation</a> meet it. The last column says where a reader can look for the answer. Not every item applies to every engagement. If the answer is only in the expert's head, or appears for the first time at the hearing, treat the item as open.</p>",
        table: {
          heading: "Rule 702 checklist for lost profits and valuation opinions",
          caption: "Each Rule 702 requirement applied to a lost profits model and to a business valuation, with where a reader can look",
          columns: ["Requirement and question", "In a lost profits model", "In a business valuation", "Where a reader can look"],
          rows: [
            {
              label: "Qualified: is this the witness's field?",
              cells: [
                "Training and work in projecting revenue and cost, not only knowledge of the industry",
                "Training in valuation methods and standards for the kind of interest at issue",
                "Education, publications, and testimony list, with opinions borrowed from others marked as theirs",
              ],
            },
            {
              label: "Helpful: does it answer the legal question?",
              cells: [
                "Net profit over the period and for the wrong that counsel has pleaded",
                "The standard of value and the date the law or the agreement sets",
                "Counsel's legal instructions, quoted, with the measure matched to each claim",
              ],
            },
            {
              label: "Sufficient facts: is the base representative?",
              cells: [
                "Several years of results, or a stated reason for a shorter base",
                "Normalized earnings, with each adjustment tied to a record",
                "The result with other base periods, and why the chosen one was preferred",
              ],
            },
            {
              label: "Sufficient facts: who made the projections?",
              cells: [
                "Forecasts made before the dispute, tested against history and capacity",
                "Management's forecast at the valuation date, with its purpose and past accuracy",
                "What the expert did to test the forecast, beyond receiving it",
              ],
            },
            {
              label: "Sufficient facts: are the comparables comparable?",
              cells: [
                "Yardstick businesses matched on size, market, product, and stage",
                "Guideline companies and transactions matched on size, growth, margin, and risk",
                "The selection rule, the candidates rejected, and the differences that remain",
              ],
            },
            {
              label: "Reliable method: is cause separated from everything else?",
              cells: [
                "Other causes of the decline identified, and measured or ruled out",
                "Value effects of the alleged wrong kept apart from market movement",
                "A list of the other causes considered and how each was handled",
              ],
            },
            {
              label: "Reliable method: can someone else repeat it?",
              cells: [
                "A named method, such as before-and-after or yardstick, with working files",
                "Recognized approaches, with a reason for any approach left out",
                "Formulas, data, and sources sufficient to reproduce each figure",
              ],
            },
            {
              label: "Reliable application: are avoided costs deducted?",
              cells: [
                "Costs that would have risen with the lost sales, tested by account",
                "Cash flow after the reinvestment and working capital that growth would need",
                "The classification of each cost and the evidence for the judgment calls",
              ],
            },
            {
              label: "Reliable application: does the rate fit the cash flow?",
              cells: [
                "A rate that reflects the risk of these profits, with risk counted once",
                "A rate built for the same cash flow, date, and capital structure",
                "The source of each component, and the result at other supported rates",
              ],
            },
            {
              label: "Reliable application: is anything counted twice?",
              cells: [
                "Profits after the date of a claimed loss of value left out",
                "A discount or premium not already in the comparables or the rate",
                "A reconciliation of the schedules, by period and by claim",
              ],
            },
          ],
        },
      },
      {
        id: "what-courts-have-looked-at",
        heading: "What have courts looked at in these opinions?",
        bodyHtml:
          "<p>Published decisions show the same few faults. The Fifth Circuit set aside an award that rested on the average return of other indoor sports arenas, because the only evidence that they were comparable was common ownership. The Eighth Circuit upheld the exclusion of an economist who assigned the whole of a price difference between two markets to one event when the record showed other causes at work. The Seventh Circuit upheld the exclusion of a growth projection whose author, when asked for his method, pointed to his expertise. California's high court, applying state law, upheld the exclusion of a lost profits opinion that compared a small company with the leaders of its industry.</p><p>Exclusion is not automatic when an input is debatable. The Seventh Circuit reversed the exclusion of an accountant's business interruption opinion where the dispute was over the period used to select a growth rate, and treated that choice as one for cross-examination. That decision came before the 2023 amendment. More recently the Federal Circuit, sitting with all its judges, held that a patent damages expert's reading of license agreements was not based on sufficient facts or data. Counsel should read the two together with the committee note when deciding whether a dispute over data is about weight or admissibility.</p>",
      },
      {
        id: "how-each-side-uses-it",
        heading: "How do the proponent and the opponent use the checklist?",
        bodyHtml:
          "<p>The proponent works through it before the report is served, while records can still be requested and a weak input replaced. For each row, note the page of the report and the exhibit that answers it. An open row is a reason to change the model or narrow the opinion. The same notes become the outline of the response if a motion is filed, because the proponent has to show the court where each requirement is met.</p><p>The opponent works from the other end. Ask first whether the fault goes to a requirement of the rule or only to the persuasiveness of the result. A projection with no source is a different matter from a projection whose source is disputed. Then ask whether correcting the fault would remove the opinion or only change the figure, since a court may allow the rest of an opinion to stand. The guide to <a href=\"/guides/how-to-rebut-an-economic-damages-report\">rebutting a damages report</a> covers the report that answers on the merits, which is needed whether or not a motion succeeds.</p>",
      },
      {
        id: "state-courts",
        heading: "Does the checklist work in state court?",
        bodyHtml:
          "<p>As a method of preparation, yes. As a statement of law, only where the state has adopted the same test. States differ on the framework and on the proof they require for lost profits, which is a separate rule of damages law. Whether a state has taken up the 2023 wording is something to check and not assume. An opinion can be admissible and still fail to prove the loss with reasonable certainty. For businesses without a track record, the <a href=\"/guides/lost-profits-for-a-new-business\">new business guide</a> explains the evidence that takes the place of history. Counsel confirms the governing rule for the court in question.</p>",
      },
    ],
    faqs: [
      {
        question: "Who has the burden of proof on a Rule 702 motion?",
        answer:
          "The party offering the expert, even though the other side usually files the motion. That party has to show the court that each requirement is more likely than not satisfied. The advisory committee also noted that the rule does not make a court enter a finding on reliability when nobody has objected.",
      },
      {
        question: "Does relying on management's projections make a lost profits opinion inadmissible?",
        answer:
          "Not by itself. Evidence rules let an expert use facts supplied by others if experts in the field would reasonably rely on them. The difficulty comes when the expert adopts a forecast without testing it. Comparing the forecast with earlier results, with capacity, with orders in hand, and with what the company told its lenders shows that the expert did independent work.",
      },
      {
        question: "Can a court exclude part of a valuation and allow the rest?",
        answer:
          "A court can rule on each opinion separately, so a report should let one be removed without losing the others. If the market approach is struck because the transactions were not comparable, the income approach should stand on its own support. A single blended figure, with weights that are not explained, is harder to rescue than three conclusions shown side by side.",
      },
      {
        question: "Is a Rule 702 challenge the same as an argument that lost profits are speculative?",
        answer:
          "They overlap but are decided under different law. One asks whether the witness may give the opinion. The other asks whether the evidence proves the loss with the certainty the governing damages rule requires, and it can be raised after the opinion has been admitted. A well-supported model helps with both, and counsel should prepare for each on its own terms.",
      },
      {
        question: "When should the checklist be run?",
        answer:
          "Three times: when the scope is set, so that missing records can be requested; when the draft is complete, so that a weak input can be fixed or dropped; and when the opposing report arrives, so that both reports are judged by the same questions. Running it only after a motion is filed leaves few choices, because the report has already been served.",
      },
    ],
    sources: refsToSources(["FRE_702", "FRE_703", "DAUBERT", "KUMHO_TIRE", "GE_JOINER", "ELEVEN_LINE", "BLUE_DANE", "ZENITH_WHTV", "SARGON", "MANPOWER_ISOP", "ECOFACTOR_GOOGLE"]),
    related: [
      { title: "Business Courts Compared", href: "/jurisdictions/commercial-courts", description: "Thresholds, decision maker, and expert disclosure in four state courts." },
      { title: "Federal Districts by Circuit", href: "/jurisdictions", description: "Each circuit's own decisions on economic and damages testimony." },
      { title: "Daubert vs. Frye in Federal and State Court", href: "/guides/federal-vs-state-court-daubert" },
      { title: "Documenting an Economic Damages Report", href: "/white-papers/documenting-an-economic-damages-report" },
      { title: "How to Rebut an Economic Damages Report", href: "/guides/how-to-rebut-an-economic-damages-report" },
      { title: "Yardstick and Before-and-After Methods", href: "/methods/yardstick-and-before-and-after-methods" },
      { title: "Expert Rebuttal and Report Review", href: "/services/expert-rebuttal-and-report-review" },
    ],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug);
}
