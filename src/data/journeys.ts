import type { Faq, Source } from "./types";
import { refsToSources } from "./references";

/**
 * Attorney journeys: four stages x every case type, written from the
 * economist's standpoint. Each stage answers the question counsel is actually
 * asking at that point: whether the loss justifies an economist and what to
 * gather first (considering), how to scope the engagement and what to send
 * (retaining), how the report is built and which assumptions will be attacked
 * (preparing for deposition), and how the number is presented to a jury and
 * defended against the opposing economist (trial).
 *
 * Copy rules: citation-free prose (sources only through references.ts),
 * hyphens only, no dollar figures or invented statistics, no claim that a
 * named person holds a credential. Opinions on what an injured person can
 * still do come from the medical record or from vocational findings supplied
 * by other experts; the economist prices them. Keep the four stage banners
 * below: src/pages/off-brand-copy.test.mjs splits this file on them and
 * allows at most one sister-practice hand-off line per stage.
 *
 * Dates: `datePublished` is the day the entry first shipped and
 * `dateModified` is a literal on each entry, not a shared constant. An edit
 * to one entry bumps only that entry's `dateModified`; the visible byline,
 * the Article schema, and (once wired) the sitemap lastmod all read it, so a
 * family-wide bump on an unchanged page is a false freshness signal.
 * `authorSlug` names the reviewer in src/data/team.ts.
 */
export type JourneyStageSlug = "considering" | "retaining" | "preparing-deposition" | "trial";

export interface JourneyStage {
  stage: JourneyStageSlug;
  caseTypeSlug: string;
  /** Reviewer slug in src/data/team.ts (byline + Article author). */
  authorSlug: string;
  /** ISO date the entry first shipped. */
  datePublished: string;
  intro: string;
  checklist: string[];
  questionsToAsk: string[];
  timeline: string;
  requiredDocuments: string[];
  pitfalls: string[];
  faqs: Faq[];
  sources: Source[];
  /** ISO date of the last edit to THIS entry. Bump it with the edit. */
  dateModified: string;
}

export const journeys: JourneyStage[] = [
  // ── Considering stage ─────────────────────────────────────────
  {
    stage: "considering",
    caseTypeSlug: "personal-injury",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-09-02",
    intro:
      "A personal injury claim needs an economist once the loss runs past what the pay records show on their face. A few weeks of documented lost wages can be presented from the pay stubs alone. When the person has not returned to the prior job, has returned at reduced hours or pay, faces future treatment, or can no longer do the household work they did before, the projection, growth, and present value questions call for an economic analysis. The decision turns on the size and duration of the loss, not on the severity label attached to the injury.",
    checklist: [
      "Confirm how long the person was out of work and whether they have returned at the same or a lower level of earnings",
      "Gather three to five years of tax returns, W-2s or 1099s, and recent pay stubs so the pre-injury earnings base can be judged",
      "Identify the fringe benefits that came with the job: employer retirement contributions, health insurance, and any pension accrual",
      "Determine whether a treating provider has projected future treatment or whether a life care plan exists or is planned",
      "Note who did the household work before the injury and what the person can no longer do at home",
    ],
    questionsToAsk: [
      "At what size and duration of loss do you recommend an economic analysis rather than a pay-records presentation?",
      "Which records do you need first to tell us whether the claim is large enough to justify a full report?",
      "How do you handle a case where the post-injury work capacity opinion has not been written yet?",
      "Can you provide a preliminary range before the full engagement so we can evaluate the claim?",
    ],
    timeline: "One to two weeks from the first call to a preliminary view of the loss, once the earnings records are in hand. A full report follows the retention and records phases described on the services pages.",
    requiredDocuments: [
      "Tax returns for the years before and after the injury",
      "W-2s, 1099s, or pay stubs showing earnings history and any post-injury earnings",
      "Employer benefit summaries or plan documents",
      "Medical opinions describing current work restrictions, if any exist yet",
    ],
    pitfalls: [
      "Waiting until the disclosure deadline to ask whether an economist is needed, which compresses the records request and the analysis",
      "Assuming a modest injury means a modest claim when the person's occupation cannot accommodate the restrictions",
      "Overlooking household services and fringe benefits, which can rival the wage loss for some households",
    ],
    faqs: [
      {
        question: "Is there a minimum loss that justifies retaining an economist?",
        answer:
          "There is no fixed threshold. The practical test is whether the loss extends into the future or involves components that must be projected, grown, and discounted. A short, fully documented past wage loss rarely needs an expert; a loss that continues past the date of trial almost always does.",
      },
      {
        question: "Can the economist work from partial records at this stage?",
        answer:
          "Yes. A preliminary range can be built from tax returns and a description of the injury's effect on work. The full report needs the complete earnings and benefit records, and the post-injury path needs the medical or work-capacity opinions in the record. When no such opinion exists, that gap is coordinated with a vocational specialist rather than filled by the economist.",
      },
      {
        question: "What does a preliminary economic analysis cost relative to a full report?",
        answer:
          "A preliminary range is a limited engagement built from the tax returns and a description of the injury's effect on work, so it costs far less than a full report. The full report adds the records review, the projection of each component, the sensitivity tables, and the written opinion, and the engagement letter states the fee basis for each phase. Counsel can stop after the preliminary range if the loss does not justify going further.",
      },
    ],
    sources: refsToSources(["BLS_CPS", "BLS_ECEC", "NAFE_ETHICS"]),
  },
  {
    stage: "considering",
    caseTypeSlug: "wrongful-death",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-09-02",
    intro:
      "Nearly every wrongful death claim with a working-age decedent or a decedent who supported a household justifies an economist, because the loss is a stream of future contributions that must be projected over an expected life and reduced to present value. The claim measures what the decedent would have provided to the survivors in earnings, benefits, and household work, less what the decedent would have consumed personally where the venue requires that deduction. Counsel considering an economist should first establish who the survivors are and what the decedent was contributing at the time of death.",
    checklist: [
      "Identify the survivors entitled to recover and the framework the venue applies to their claim",
      "Gather the decedent's tax returns, W-2s, and benefit records for the years before death",
      "Document the household: who lived with the decedent, their ages, and the decedent's share of the household work",
      "Note whether the decedent was the primary earner, a secondary earner, or a homemaker whose contribution was mainly household services",
      "Confirm the decedent's age, health history, and education so worklife and life expectancy can be addressed",
    ],
    questionsToAsk: [
      "How do you treat personal consumption, and does the venue's framework require the deduction?",
      "How do you value household services for a decedent who did most of the unpaid work in the home?",
      "What do you need to project earnings for a decedent who was early in a career or between jobs at death?",
      "Do you separate the loss by survivor when the framework requires it?",
    ],
    timeline: "One to two weeks to a preliminary view once the earnings records and household information are available. The full report follows the retention and records phases.",
    requiredDocuments: [
      "Tax returns and W-2s or 1099s for several years before death",
      "Employer benefit statements, pension or retirement plan documents",
      "Household composition and the ages of dependents",
      "Death certificate and the decedent's date of birth and education history",
    ],
    pitfalls: [
      "Treating the decedent's gross earnings as the loss without addressing consumption, benefits, and household services",
      "Overlooking a homemaker decedent because there were no wages to lose, when household services can be the largest component",
      "Delaying the household inventory until memories fade and the survivors' accounts become harder to document",
    ],
    faqs: [
      {
        question: "Does a wrongful death claim for a retired decedent need an economist?",
        answer:
          "Often, yes. A retired decedent may have provided household services, pension or Social Security income that ended or reduced at death, and financial support to survivors. Each of those is a future stream that must be projected over the remaining life expectancy and discounted to present value.",
      },
      {
        question: "How soon after the death should counsel involve the economist?",
        answer:
          "Early enough to capture the household's account of the decedent's work at home and financial support while the survivors can still describe it in detail. The earnings records can be gathered at any time, but the household services inventory depends on memories that fade, and the economist's questionnaire is easiest to complete in the first months. Retention itself can follow once the claim is framed.",
      },
      {
        question: "Who decides which survivors' losses are included?",
        answer:
          "Counsel does, based on the framework the venue applies. The economist measures the loss for each survivor counsel identifies and presents the components separately, so a survivor or a component can be included or excluded without rebuilding the analysis. The economist does not opine on who is entitled to recover.",
      },
    ],
    sources: refsToSources(["CDC_LIFE_TABLES", "BLS_CEX", "BLS_ATUS"]),
  },
  {
    stage: "considering",
    caseTypeSlug: "medical-malpractice",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-09-02",
    intro:
      "A medical malpractice claim needs an economist when the injury has changed what the patient can earn, created ongoing care costs, or ended the patient's ability to do household work. The added feature of these matters is the comparison: the loss is measured against the outcome the patient would have had with proper care, not against perfect health. Counsel considering an economist should be prepared to describe both paths, because the economist needs the causation opinions to define what the patient would have earned and needed regardless of the negligence.",
    checklist: [
      "Confirm the expected outcome with proper care from the causation opinions so the but-for path can be defined",
      "Gather the patient's earnings history: tax returns, W-2s or 1099s, and pay stubs",
      "Identify any pre-existing condition that affected work or life expectancy independently of the injury",
      "Determine whether a life care plan or treating recommendations will define the incremental future care",
      "Note the patient's role in household work before the injury",
    ],
    questionsToAsk: [
      "How do you apportion the loss between the injury and the underlying condition?",
      "What do you need from the causation and treating opinions before you can build the two paths?",
      "How do you handle life expectancy when the underlying condition shortened it independently?",
      "Can you give a preliminary range before the medical opinions are final?",
    ],
    timeline: "Two to three weeks to a preliminary view, because the but-for path depends on causation opinions that may still be in progress. The full report follows the retention and records phases.",
    requiredDocuments: [
      "Tax returns and wage records for the years before and after the injury",
      "Employer benefit summaries",
      "Causation and treating opinions describing the expected outcome with proper care",
      "Medical records bearing on the pre-existing condition and its effect on work",
    ],
    pitfalls: [
      "Retaining the economist before the causation opinions define the but-for path, so the report must be rebuilt later",
      "Ignoring the pre-existing condition's own effect on earnings, which the opposing economist will raise",
      "Assuming the incremental care will be small when the underlying condition already required substantial treatment",
    ],
    faqs: [
      {
        question: "Why does the economist need the causation opinions before starting?",
        answer:
          "Because the loss is the difference between two paths, and the but-for path in a malpractice case is not full health but the outcome the patient would have had absent the alleged negligence. Without a medical opinion on that outcome, the economist cannot state what earnings, care, and life expectancy the patient would have had regardless of the alleged negligence.",
      },
      {
        question: "Is the economic analysis different when the patient survived with a permanent injury rather than died?",
        answer:
          "The structure differs, not the method. For a surviving patient the components are lost earnings and earning capacity, fringe benefits, household services, and incremental future care, each measured as the difference between the two paths. For a death the analysis becomes a wrongful death loss to the survivors, still measured against the outcome the patient would have had absent the alleged negligence. Both use the causation opinions to define the but-for path.",
      },
      {
        question: "Can a preliminary range be prepared before the causation opinions are written?",
        answer:
          "A limited one. The economist can establish the earnings base, the fringe benefit rate, and the household services baseline from the financial and household records, and can show what the loss would be under stated assumptions about the two outcomes. The figures are labeled as provisional, and the full report waits for the medical opinions that fix the but-for path.",
      },
    ],
    sources: refsToSources(["BLS_CPS", "CDC_LIFE_TABLES", "NAFE_ETHICS"]),
  },
  {
    stage: "considering",
    caseTypeSlug: "motor-vehicle-accident",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-09-02",
    intro:
      "Motor vehicle accident claims span the full range of economic loss, and the need for an economist scales with the injury. A short absence from work with a documented return can be presented from the pay records. Once the person cannot return to the prior occupation, needs future surgery or treatment, or has lost the ability to do household work, the loss becomes a projection over a worklife and requires growth and present value assumptions that counsel should not be left to argue without an expert. The first step is to establish the work timeline: date of injury, date of any return, and the level of earnings on return.",
    checklist: [
      "Establish the dates the person left work and returned, and whether the return was at full or reduced earnings",
      "Gather tax returns, W-2s or 1099s, and pay stubs for the years before the crash and every period since",
      "Identify fringe benefits lost during the absence or reduced on return",
      "Determine whether future treatment has been projected by a treating provider or in a life care plan",
      "Document the household work the person did before the crash and cannot do now",
    ],
    questionsToAsk: [
      "How do you decide whether a return to work at reduced earnings represents a permanent loss?",
      "What records do you need to distinguish a bounded past loss from a future loss?",
      "How do you treat overtime, seasonal work, or a second job in the earnings base?",
      "Can you provide a preliminary range for settlement discussions before the full report?",
    ],
    timeline: "One to two weeks to a preliminary view from the earnings records and the work timeline. The full report follows the retention and records phases.",
    requiredDocuments: [
      "Tax returns and W-2s or 1099s for the years before and after the crash",
      "Pay stubs or employer statements showing the absence and any return to work",
      "Benefit plan summaries",
      "Medical opinions on work restrictions, if any have been written",
    ],
    pitfalls: [
      "Presenting the claim from pay records alone when the person's return to work is at reduced hours and the gap will continue",
      "Overlooking self-employment or gig income that does not appear on a W-2",
      "Leaving household services out of a claim for a person who did most of the unpaid work in the home",
    ],
    faqs: [
      {
        question: "The injured person is back at work. Is there still an economic loss?",
        answer:
          "Possibly. If the return is at lower pay, fewer hours, or in a job with less growth or fewer benefits, the gap between the prior path and the current path continues over the remaining worklife. The economist measures that gap; a return to work does not end the claim by itself.",
      },
      {
        question: "What drives the cost of the economic analysis in a motor vehicle case?",
        answer:
          "The number of components in scope and the condition of the records. A past-loss calculation from pay stubs and employer attendance records is a short engagement; a projection of future earnings, fringe benefits, household services, and a life care plan is a full report with sensitivity tables. Counsel can scope the engagement to the injury and expand it if the medical picture changes.",
      },
      {
        question: "Does the economist need the police report or the medical records?",
        answer:
          "Not to start. The economist works from the earnings and benefit records, the employer's account of the absence and any return, and the medical or work-capacity opinions that describe what the person can do now. Liability documents are not part of the economic analysis, and treatment records matter only where they bear on work restrictions or on a future care projection.",
      },
    ],
    sources: refsToSources(["BLS_CPS", "BLS_ECEC", "BLS_ATUS"]),
  },
  {
    stage: "considering",
    caseTypeSlug: "traumatic-brain-injury",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-09-02",
    intro:
      "Traumatic brain injury claims almost always justify an economist, because cognitive and behavioral effects can end a career even when physical function returns, and because the care and supervision costs can extend over a lifetime. The economic claim combines lost earnings and earning capacity, lost fringe benefits, the replacement cost of household services, and the present value of the future care documented in a life care plan or treating recommendations. Counsel considering an economist should understand that the size of the claim depends on inputs prepared by others: the medical and work-capacity opinions define the post-injury path, and the economist prices it.",
    checklist: [
      "Gather the person's earnings history and, for a young person, the educational and occupational path they were on",
      "Determine whether the record contains an opinion on what work, if any, the person can do now",
      "Identify whether a life care plan is planned and who will author it, since its present value is often the largest figure",
      "Document the household work and supervision the family now provides without pay",
      "Note the person's age, because a long remaining worklife drives the earnings component",
    ],
    questionsToAsk: [
      "How do you build the but-for earnings path for a student or a young worker with a short earnings history?",
      "How do you treat a return to work with supports or at a lower level as a partial loss?",
      "How do you reconcile attendant care in the life care plan with a household services claim to avoid double counting?",
      "What do you need from the neuropsychological and treating opinions to define the post-injury path?",
    ],
    timeline: "Two to three weeks to a preliminary view, because the post-injury path depends on medical and work-capacity opinions that may not yet exist. The full report follows the retention and records phases.",
    requiredDocuments: [
      "Tax returns, W-2s or 1099s, and pay stubs, or school records for a student",
      "Employer benefit summaries",
      "Neuropsychological and treating opinions bearing on work capacity and supervision",
      "The life care plan, if one exists, with its item-level cost tables",
    ],
    pitfalls: [
      "Retaining the economist before anyone has addressed what the person can do now, so the post-injury path has no basis in the record",
      "Assuming a mild injury means a small claim when persistent symptoms keep the person out of skilled work",
      "Claiming both attendant care hours and household services for the same tasks without reconciling them",
    ],
    faqs: [
      {
        question: "Can the economist estimate what the injured person can still earn?",
        answer:
          "No. That opinion comes from the medical record or from vocational findings supplied by other experts. The economist takes the post-injury capacity as given, prices it with occupational earnings data, and measures the gap against the but-for path. Retaining the economist alone does not close that gap in the record.",
      },
      {
        question: "How long does it take to reach a preliminary view in a brain injury case?",
        answer:
          "Longer than in a straightforward injury case, because the post-injury path depends on neuropsychological and treating opinions that may not exist yet. The earnings base and the fringe benefit rate can be established from the financial records in the first weeks; the gap measurement waits for an opinion on what work the person can do. Counsel should expect a provisional range first and a full analysis after the medical picture settles.",
      },
      {
        question: "Who supplies the supervision and care hours the economist prices?",
        answer:
          "The life care plan or the treating providers supply the care and supervision items, and the family's account documents the unpaid hours now being provided at home. The economist prices those hours at replacement rates, reconciles them with the household services claim so no hour is counted twice, and states the source of every input. The economist does not decide how much supervision the person needs.",
      },
    ],
    sources: refsToSources(["BLS_CPS", "BLS_OES", "BLS_CPI_MEDICAL"]),
  },
  {
    stage: "considering",
    caseTypeSlug: "spinal-cord-injury",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-09-02",
    intro:
      "Spinal cord injury claims justify an economist in nearly every case. The person's prior occupation has usually ended, attendant care and equipment recur for life, and the household work the person did before the injury now has to be replaced. Each of those components is a future stream with its own growth rate and duration, and the present value of the whole can only be built by an economist working from the medical, care, and earnings records. Counsel considering an economist should start by assembling the earnings history and identifying who will author the life care plan, because the plan's items and the person's post-injury work capacity are the inputs the economist prices.",
    checklist: [
      "Gather the earnings history and the fringe benefits that came with the prior job",
      "Identify the life care plan's author and timing, since the plan supplies the care and equipment items to be valued",
      "Determine whether the record addresses what sedentary or part-time work, if any, the person can do",
      "Document the household work the person performed before the injury and the hours now supplied by family",
      "Note the neurological level and age, because they drive life expectancy, care hours, and the length of the earnings loss",
    ],
    questionsToAsk: [
      "How do you apply life expectancy when the medical opinions address the injury's effect on it?",
      "Which growth rate do you apply to attendant care as opposed to equipment and supplies?",
      "How do you treat home and vehicle modifications that recur on replacement cycles?",
      "How do you keep the household services claim from overlapping the attendant care hours in the plan?",
    ],
    timeline: "Two to three weeks to a preliminary earnings view; the care component waits for the life care plan. The full report follows the retention and records phases.",
    requiredDocuments: [
      "Tax returns, W-2s or 1099s, and pay stubs for the years before the injury",
      "Employer benefit summaries or plan documents",
      "The life care plan or the treating recommendations for future care",
      "Medical opinions on life expectancy and post-injury work capacity",
    ],
    pitfalls: [
      "Retaining the economist before the life care plan is scheduled, leaving the largest component with no source",
      "Applying a single growth rate to every care category when medical and non-medical costs move differently",
      "Overlooking the fringe benefits of a trade or union job, which can be a substantial share of compensation",
    ],
    faqs: [
      {
        question: "Which component of a spinal cord injury claim is usually the largest?",
        answer:
          "The present value of attendant care over the person's lifetime is usually the largest figure, followed by future lost earnings for a person injured early in a working life. Equipment, supplies, and modifications recur on replacement cycles and are sensitive to the cost growth rate applied. The economist values each on a consistent basis so the total can be examined item by item.",
      },
      {
        question: "Should the economist be retained before or after the life care plan is written?",
        answer:
          "The retention can come first, but the care component cannot be valued until the plan exists. The economist can build the earnings, benefit, and household services components from the financial records while the plan is being prepared, then price the plan item by item when it is delivered. What matters is that the plan's delivery date falls before the economic report's deadline.",
      },
      {
        question: "How does life expectancy enter the analysis?",
        answer:
          "It sets the duration of the care stream and, with worklife, the length of the earnings loss. Where the medical opinions address the injury's effect on life expectancy, the economist applies the opinion in the record and shows the result under the general population tables as an alternative. The choice is stated so the fact finder can see how much of the total it moves.",
      },
    ],
    sources: refsToSources(["BLS_CPI_MEDICAL", "CDC_LIFE_TABLES", "BLS_ECEC"]),
  },
  {
    stage: "considering",
    caseTypeSlug: "workers-compensation",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-09-02",
    intro:
      "Workers' compensation matters call for an economist at specific points rather than in every claim: valuing a stream of future indemnity or medical benefits for a settlement, measuring the economic loss in a third-party action arising from the same injury, and quantifying the wage loss where the benefit itself turns on loss of earning capacity. Counsel considering an economist should identify which of those questions the matter presents, because the analysis is structured to the question the compensation system actually asks and the records needed differ for each.",
    checklist: [
      "Identify the question: settlement value of future benefits, third-party economic loss, or the wage loss that sets the benefit",
      "Gather the pre-injury wage records from the employer and the claimant's tax returns",
      "Obtain the carrier's payment history for indemnity and medical benefits paid to date",
      "Determine whether a treatment projection exists if future medical liability is being valued",
      "For a third-party action, note the fringe benefits and household services the compensation system does not pay",
    ],
    questionsToAsk: [
      "How do you value a stream of future indemnity payments, and which mortality and discount assumptions do you state?",
      "In a third-party action, how do you present the benefits already paid so the lien and offset questions can be answered?",
      "Can you express a loss of earning capacity as a percentage or a dollar figure as the compensation system requires?",
      "Do you prepare the medical treatment projection, or does that come from others?",
    ],
    timeline: "One to two weeks to a preliminary present value of a benefit stream once the payment history and schedule are in hand. A third-party damages report follows the retention and records phases.",
    requiredDocuments: [
      "Employer wage records and the claimant's tax returns for the years before the injury",
      "The carrier's indemnity and medical payment history",
      "The applicable benefit schedule and any settlement proposal",
      "Post-injury earnings records and the work-capacity opinions in the record",
    ],
    pitfalls: [
      "Negotiating a settlement from a rule of thumb when a present value with stated assumptions would document the number",
      "Netting paid benefits against the loss in a third-party report before counsel has resolved the lien and offset questions",
      "Treating the compensation system's measure of loss as if it were the civil measure, or the reverse",
    ],
    faqs: [
      {
        question: "Does a routine workers' compensation claim need an economist?",
        answer:
          "Usually not. The economist adds value when a long stream of future benefits is being settled, when a third-party claim adds components the compensation system does not pay, or when the benefit turns on a contested loss of earning capacity. In those settings a documented present value replaces an estimate.",
      },
      {
        question: "Who prepares the future medical projection in a compensation claim?",
        answer:
          "The treating providers, or a projection prepared by others from their recommendations. The economist takes the items, frequencies, and unit costs as given, applies medical cost growth, and reduces the stream to present value with the mortality and discount assumptions stated. The economist's testimony is confined to the valuation.",
      },
      {
        question: "How quickly can the present value of a benefit stream be prepared for a settlement conference?",
        answer:
          "Quickly, once the carrier's payment history, the applicable benefit schedule, and the claimant's date of birth are in hand. The calculation is a defined stream with stated mortality and discount assumptions, so it moves faster than a full damages report. A third-party damages analysis follows the longer retention and records phases.",
      },
    ],
    sources: refsToSources(["BLS_CPS", "TREASURY_YIELD", "CDC_LIFE_TABLES"]),
  },
  {
    stage: "considering",
    caseTypeSlug: "employment-discrimination",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-09-02",
    intro:
      "An employment discrimination claim needs an economist when the loss extends beyond a short, documented period of back pay. Once front pay is claimed, once the lost compensation includes bonuses, equity, or benefit accruals that must be reconstructed, or once mitigation is contested, the analysis requires a year-by-year comparison of the but-for compensation path and the actual path that counsel should not present without an expert. The first step is to assemble the employee's compensation history and the employer's pay practices, because the but-for path is built from both.",
    checklist: [
      "Gather the employee's pay history: W-2s, pay stubs, bonus and commission statements, and equity award records",
      "Obtain the employer's compensation policies, raise schedules, and benefit plan documents",
      "Document the employee's job search and any replacement earnings since the adverse action",
      "Identify comparators whose pay progression shows what the employee's path would have been",
      "Note the employee's age and tenure, which bear on the front pay period and on pension losses",
    ],
    questionsToAsk: [
      "How do you bound the front pay period, and what evidence do you rely on for it?",
      "How do you treat replacement earnings that are lower, higher, or from a different kind of work?",
      "How do you value lost equity awards, bonuses, and retirement contributions?",
      "Can you provide a preliminary back pay figure quickly for mediation?",
    ],
    timeline: "One to two weeks to a preliminary back pay figure from the pay records. A full back pay, front pay, and benefits report follows the retention and records phases.",
    requiredDocuments: [
      "W-2s, pay stubs, and bonus or commission statements for the years before and after the adverse action",
      "Employer compensation policies and benefit plan documents",
      "Records of the job search and any replacement employment",
      "Personnel file entries bearing on pay, promotion, and performance",
    ],
    pitfalls: [
      "Claiming back pay from the last pay rate alone, without the raises, bonuses, and benefit accruals the employee would have received",
      "Leaving the front pay period unsupported, which is the assumption the opposing side attacks first",
      "Ignoring the mitigation record until the deposition, when the economist must explain it",
    ],
    faqs: [
      {
        question: "What is the difference between back pay and front pay in the economic analysis?",
        answer:
          "Back pay covers the period from the adverse action to the date of trial or analysis and is built from records of what the employee would have earned. Front pay covers the future period needed to reach comparable compensation and must be projected and discounted. Both are measured against the compensation the employee actually received or should reasonably have received from replacement work.",
      },
      {
        question: "When is an economist worth the cost in a discrimination claim?",
        answer:
          "When the loss extends past a short, documented period of back pay: when front pay is claimed, when bonuses, equity, or benefit accruals must be reconstructed, or when mitigation is contested. For a short back pay period built from pay stubs, counsel can present the figure without an expert. The engagement letter can scope a preliminary back pay figure first so the cost stays proportionate.",
      },
      {
        question: "Does the economist need the employer's records before an analysis can begin?",
        answer:
          "A preliminary back pay figure can be built from the employee's own pay records and the last rate of pay. The but-for path beyond that, with raises, promotions, and bonuses, depends on the employer's compensation policies and comparator data, which usually come through discovery. Counsel should time the full report after those records are produced.",
      },
    ],
    sources: refsToSources(["BLS_CPS", "BLS_OES", "BLS_ECEC"]),
  },
  {
    stage: "considering",
    caseTypeSlug: "wrongful-termination",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-09-02",
    intro:
      "A wrongful termination claim needs an economist when the gap between the compensation the employee would have received and the compensation they have replaced runs into the future, or when the lost compensation includes pension accruals, retiree health coverage, or equity that cannot be read off a pay stub. For a long-tenured employee the benefit losses can rival the wage loss, and for an older employee the front pay period can be the largest and most contested component. Counsel considering an economist should first assemble the compensation history and the benefit plan documents that show what the employee was accruing.",
    checklist: [
      "Gather W-2s, pay stubs, and bonus statements for the years before and after the termination",
      "Obtain the pension, retiree health, and equity plan documents that define what the employee was accruing",
      "Document the job search and any replacement employment, including its pay and benefits",
      "Identify the employer's practices for raises and promotions to support the but-for path",
      "Note the employee's age, tenure, and occupation, which bear on the front pay period",
    ],
    questionsToAsk: [
      "How do you value the loss of pension accruals and retiree health coverage for a long-tenured employee?",
      "What evidence supports the length of the front pay period for an employee of this age and occupation?",
      "How do you treat replacement work that pays less or carries fewer benefits?",
      "Can you produce a preliminary range before the full engagement?",
    ],
    timeline: "One to two weeks to a preliminary back pay and benefits view from the pay and plan records. The full report follows the retention and records phases.",
    requiredDocuments: [
      "W-2s, pay stubs, and bonus or commission records",
      "Pension, retiree health, and equity plan documents and account statements",
      "Records of the job search and replacement employment",
      "Personnel records bearing on pay progression and expected tenure",
    ],
    pitfalls: [
      "Overlooking the benefit losses of a long-tenured employee, which can exceed the wage loss",
      "Asserting a front pay period with no support in the employee's age, occupation, or local job market",
      "Failing to document the job search, which leaves the mitigation question to the opposing economist",
    ],
    faqs: [
      {
        question: "How does the economist decide how long front pay should run?",
        answer:
          "From the employee's age, occupation, tenure, and the time comparable work reasonably takes to find, supported by the job search record and by data on how long similar workers stay in a position. The economist states the period and the reason for it, and can show the number under alternative periods so the fact finder sees what the assumption moves.",
      },
      {
        question: "What makes a wrongful termination loss larger than the wage gap?",
        answer:
          "The benefit accruals that ended with the employment: defined benefit pension credits, retiree health eligibility, employer retirement contributions, and unvested equity. For a long-tenured employee those items can rival or exceed the wage loss, and they are valued from the plan documents rather than the pay stubs. Counsel considering an economist should gather the plan documents early because the employee usually does not hold them.",
      },
      {
        question: "Can the economist address mitigation at this stage?",
        answer:
          "The economist can describe what the mitigation record needs to contain and can show how replacement earnings at different levels would change the loss. Whether the employee's search was reasonable is a question for the fact finder. Documenting the search from the start keeps the question from being answered by the opposing side's assumptions.",
      },
    ],
    sources: refsToSources(["BLS_CPS", "BLS_ECEC", "TREASURY_YIELD"]),
  },
  {
    stage: "considering",
    caseTypeSlug: "commercial-contract-dispute",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-09-02",
    intro:
      "A commercial contract dispute needs an economist when the claimed loss is profits that would have been earned had the contract been performed, because that figure has to be reconstructed from the contract terms, the business's history, and the costs that would have been incurred to earn the revenue. A claim limited to a liquidated amount or an invoice may not require an expert. Once lost profits, lost related business, or the value of a destroyed business line are claimed, the but-for analysis and the incremental cost treatment call for an economist. Counsel should first gather the financial statements and the contract, because the analysis starts there.",
    checklist: [
      "Gather the contract, amendments, and any projections or budgets prepared before the dispute",
      "Assemble financial statements and tax returns for the years before and after the breach",
      "Identify the revenue attributable to the contract and any related business that depended on it",
      "Document what the business did after the breach to replace the lost volume",
      "Note whether the claim is lost profits, reliance costs, or the value of a business line, since the method differs",
    ],
    questionsToAsk: [
      "How do you separate incremental costs from fixed costs so only the lost margin is claimed?",
      "What do you rely on for but-for revenue when the contract had a variable term or volume?",
      "How do you treat revenue the business replaced after the breach?",
      "Can you provide a preliminary range from the financial statements before a full engagement?",
    ],
    timeline: "Two to three weeks to a preliminary lost profits range from the financial statements and the contract. The full report follows the retention and records phases.",
    requiredDocuments: [
      "The contract, amendments, and correspondence bearing on performance and volume",
      "Financial statements and tax returns for several years before and after the breach",
      "General ledger detail or management reports for the affected revenue and costs",
      "Pre-dispute projections, budgets, or business plans",
    ],
    pitfalls: [
      "Claiming lost revenue rather than lost profit, which the opposing side corrects at the first opportunity",
      "Treating fixed costs as avoided, or variable costs as fixed, without support in the business's own records",
      "Ignoring the revenue the business replaced after the breach",
    ],
    faqs: [
      {
        question: "Is lost profits the same as the value of the business?",
        answer:
          "No. Lost profits measure the margin the business would have earned over a defined period; lost business value measures what the business or a business line was worth when it was destroyed. The two are alternative measures for the same harm in some matters and claiming both for the same period double counts. The economist identifies which measure fits the claim.",
      },
      {
        question: "How long does a preliminary lost profits range take?",
        answer:
          "A few weeks once the contract and the financial statements are available, because the economist has to identify the revenue tied to the contract and separate the costs that would have been incurred to earn it. A full report follows the records request for general ledger detail and management reports. The timeline depends more on the condition of the business's records than on the size of the claim.",
      },
      {
        question: "Who decides which damages measure applies?",
        answer:
          "Counsel does, from the contract and the governing law; the economist measures the loss under the measure counsel identifies and can present alternatives where the pleadings preserve them. Lost profits, reliance costs, and the value of a destroyed business line are built from different records and cannot be added together for the same period. Fixing the measure before the engagement keeps the report aligned with the claim.",
      },
    ],
    sources: refsToSources(["AICPA_SSVS1", "TREASURY_YIELD", "AAEFE_JLE"]),
  },
  {
    stage: "considering",
    caseTypeSlug: "partnership-and-shareholder-dispute",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-09-02",
    intro:
      "A partnership or shareholder dispute needs an economist when the value of an ownership interest is at issue, when distributions or compensation are alleged to have been diverted, or when a buyout formula in the governing agreement has to be applied to normalized financial statements. The valuation date and the standard of value control the result, and the gap between fair value and fair market value can be substantial for a minority interest in a closely held company. Counsel considering an economist should start with the agreements, because they define the date, the standard, and any formula the analysis must follow.",
    checklist: [
      "Gather the partnership, shareholder, or operating agreement and any buy-sell provisions",
      "Assemble financial statements, tax returns, and general ledger detail for several years",
      "Identify the valuation date the claim or the agreement requires and the standard of value that applies",
      "Document owner compensation, related-party transactions, and distributions to each owner",
      "Note any prior valuations, offers, or transactions in the company's interests",
    ],
    questionsToAsk: [
      "How do you approach a fair value standard as opposed to a fair market value standard for a minority interest?",
      "How do you normalize owner compensation and related-party items before valuing the interest?",
      "Which of the income, market, and asset approaches do you expect to carry the most weight for this company, and why?",
      "How do you quantify diverted distributions or excess compensation?",
    ],
    timeline: "Two to three weeks to a preliminary value range from the financial statements and agreements. The full valuation follows the retention and records phases.",
    requiredDocuments: [
      "Governing agreements, amendments, and any buy-sell or valuation formula provisions",
      "Financial statements and tax returns for several years around the valuation date",
      "General ledger detail, owner compensation records, and related-party transaction records",
      "Prior valuations, offers, or transactions in the company's equity",
    ],
    pitfalls: [
      "Retaining an economist before the valuation date and standard of value are pinned down from the agreements and the claim",
      "Assuming a minority discount applies when the standard of value for the claim may exclude it",
      "Overlooking related-party transactions that change the normalized earnings materially",
    ],
    faqs: [
      {
        question: "Why does the standard of value matter so much in a shareholder dispute?",
        answer:
          "Because fair market value assumes a hypothetical sale between willing parties and may apply minority and marketability discounts, while a fair value standard in an oppression or dissenters' setting may exclude them. For a minority interest in a closely held company the difference can be a large share of the result. The economist identifies the standard the claim requires and states how it was applied.",
      },
      {
        question: "What drives the cost and timing of a valuation in a shareholder dispute?",
        answer:
          "The condition of the company's records, the number of years to be normalized, and whether the engagement includes a separate quantification of diverted distributions or excess compensation. A company with clean statements and few related-party items can be valued more quickly than one whose books need reconstruction. The engagement letter scopes the work in phases so counsel can see the cost of each.",
      },
      {
        question: "Can the valuation date be changed after the analysis starts?",
        answer:
          "It can, but much of the work is date-specific: the financial statements normalized, the market data, and the rate applied all belong to the valuation date. A change after the analysis is under way means revisiting each of those, which adds time and cost. Fixing the date from the agreements and the claim before retention avoids that.",
      },
    ],
    sources: refsToSources(["AICPA_SSVS1", "NACVA_STANDARDS", "FRE_702"]),
  },
  {
    stage: "considering",
    caseTypeSlug: "divorce-and-marital-dissolution",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-09-02",
    intro:
      "A divorce or marital dissolution matter needs an economist when a closely held business or professional practice must be valued, when a self-employed spouse's income for support purposes differs from the reported compensation, when separate and marital property must be traced through commingled accounts, or when a lifestyle analysis is needed to support or contest a support claim. Counsel considering an economist should gather the business records and the personal financial statements first, because the valuation, the income determination, and the tracing all start from them.",
    checklist: [
      "Gather the business's financial statements, tax returns, and general ledger detail for several years",
      "Assemble the parties' personal tax returns, bank and brokerage statements, and loan applications",
      "Identify the valuation date the governing framework requires and whether personal goodwill is treated separately",
      "Document owner compensation, personal expenses run through the business, and distributions",
      "Note whether tracing of separate property or a lifestyle analysis is needed in addition to the valuation",
    ],
    questionsToAsk: [
      "How do you determine the income available for support from a business beyond the owner's reported compensation?",
      "How do you address personal and enterprise goodwill when the framework requires the distinction?",
      "What records do you need to trace separate property through commingled accounts?",
      "Can you provide a preliminary value range for mediation before the full engagement?",
    ],
    timeline: "Two to three weeks to a preliminary value and income view from the business and personal records. The full report follows the retention and records phases.",
    requiredDocuments: [
      "Business financial statements, tax returns, and general ledger detail",
      "Personal tax returns, bank, brokerage, and retirement account statements",
      "Loan applications and personal financial statements submitted to lenders",
      "Documents bearing on the acquisition of assets claimed as separate property",
    ],
    pitfalls: [
      "Accepting the owner spouse's reported compensation as income for support without analyzing the business's cash flow",
      "Valuing the business as of the wrong date for the framework that governs the division",
      "Waiting to request the general ledger, which is the record that reveals personal expenses paid by the business",
    ],
    faqs: [
      {
        question: "Does every divorce with a business interest need a valuation?",
        answer:
          "Not always, but most contested ones do. Where the parties agree on value or the interest is minor relative to the estate, a valuation may not be worth its cost. Where the business is the largest marital asset, where one spouse controls its records, or where income for support is in dispute, an independent valuation and income analysis usually decides the outcome.",
      },
      {
        question: "Can one economist be retained jointly by both spouses?",
        answer:
          "Yes, where counsel and the court agree. A joint neutral engagement produces one valuation and income analysis both sides can examine, which often reduces cost and narrows the dispute to specific adjustments. The engagement letter states that the economist reports to both parties and applies the same method regardless of who retained the expert.",
      },
      {
        question: "How long does a business valuation in a divorce take?",
        answer:
          "A preliminary value range can follow within weeks of receiving the financial statements and tax returns. The full valuation depends on the general ledger detail, the owner compensation records, and the personal financial statements, and on whether tracing or a lifestyle analysis is also in scope. The records request, not the arithmetic, sets the schedule.",
      },
    ],
    sources: refsToSources(["AICPA_SSVS1", "NACVA_STANDARDS", "BLS_OES"]),
  },
  {
    stage: "considering",
    caseTypeSlug: "fraud-and-embezzlement",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-09-02",
    intro:
      "A fraud or embezzlement matter needs an economist or forensic accountant as soon as the amount taken, the period it ran, and where the funds went have to be established from the records rather than from an admission. The direct loss is reconstructed transaction by transaction, the consequential losses such as lost profits or penalties are measured separately, and the diverted funds are traced forward to the accounts and assets that received them. Counsel considering an expert should preserve the bank records, general ledger, and supporting documents immediately, because the reconstruction depends on them and they are easiest to obtain early.",
    checklist: [
      "Preserve bank statements, cancelled checks, wire records, and the general ledger for the suspected period",
      "Identify the suspected mechanism: fictitious vendors, payroll manipulation, skimming, or unauthorized transfers",
      "Gather the documents that support each transaction type: vendor files, payroll registers, invoices, and approvals",
      "Note the consequential effects: missed payments, penalties, lost business, or borrowing to cover the shortfall",
      "Determine whether a restitution figure, a civil damages figure, or both are needed, since the presentation differs",
    ],
    questionsToAsk: [
      "How far back can the loss be reconstructed with the records available, and what happens beyond that point?",
      "How do you confirm amounts against third-party records rather than the internal books alone?",
      "How do you trace diverted funds forward to assets that might be recovered?",
      "How do you separate the direct loss from consequential losses in the report?",
    ],
    timeline: "Two to four weeks to a preliminary loss estimate once bank records and the general ledger are available; the length of the scheme drives the schedule. The full reconstruction follows the retention and records phases.",
    requiredDocuments: [
      "Bank statements, cancelled checks, and wire and deposit records for the suspected period",
      "General ledger detail, payroll registers, and vendor master files",
      "Invoices, approvals, and supporting documents for the suspected transactions",
      "Records of the consequential effects: penalties, lost contracts, or borrowing",
    ],
    pitfalls: [
      "Relying on the internal books, which the scheme may have altered, instead of confirming against bank and third-party records",
      "Delaying the records preservation until accounts are closed or retention periods lapse",
      "Combining the direct loss and the consequential losses into one figure the fact finder cannot separate",
    ],
    faqs: [
      {
        question: "What is the difference between quantifying the loss and tracing the funds?",
        answer:
          "Quantifying the loss determines from the transaction record whether funds were diverted and, if so, how much, when, and by what mechanism, and states any resulting loss. Tracing follows the funds at issue forward to the accounts, purchases, and assets that received them. The two use the same records but answer different questions, and counsel should decide early whether both are needed.",
      },
      {
        question: "Who should be involved before the forensic accountant is retained?",
        answer:
          "Counsel, so that the engagement and the records the expert receives are structured with privilege and the possible criminal or insurance proceedings in mind. The victim entity's bookkeeper or controller may be needed to explain the accounting system, unless that person is a subject of the investigation. The bank and third-party records should be requested by counsel in parallel.",
      },
      {
        question: "How is the cost of a loss reconstruction controlled?",
        answer:
          "By fixing the period and the suspected mechanisms at the outset and by phasing the work: a preliminary estimate from the bank records first, then the full transaction-level reconstruction, then tracing if recovery is realistic. Each phase is scoped in the engagement letter so counsel can weigh the next step against the amount at stake. The length of the scheme and the volume of transactions drive the schedule.",
      },
    ],
    sources: refsToSources(["ACFE", "FRCP_26", "DAUBERT"]),
  },
  {
    stage: "considering",
    caseTypeSlug: "product-liability",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-09-02",
    intro:
      "A product liability claim needs an economist under the same conditions as any injury or death claim: when the loss extends into the future, when future care has been projected, or when household work the person did before the injury must be replaced. The distinctive feature is the claimant. Product cases often involve children, students, homemakers, and retirees, whose but-for earnings path cannot be read from a wage history and must be built from educational attainment, occupational earnings data, or the household work the person performed. Counsel considering an economist should be ready to describe the claimant's circumstances, not just the injury.",
    checklist: [
      "Gather the earnings history if there is one, or the school and training records for a child or student",
      "Document the household work performed by a homemaker or retiree claimant",
      "Determine whether future care has been projected by a treating provider or in a life care plan",
      "Identify the fringe benefits attached to any prior employment",
      "Note the claimant's age and expected life and worklife, which set the duration of each stream",
    ],
    questionsToAsk: [
      "How do you build a but-for earnings path for a child or student with no earnings history?",
      "How do you value the lost household services of a homemaker or retired claimant?",
      "How do you apply life expectancy when the medical opinions address the injury's effect on it?",
      "Can you provide a preliminary range before the full engagement?",
    ],
    timeline: "One to three weeks to a preliminary view depending on whether an earnings history exists. The full report follows the retention and records phases.",
    requiredDocuments: [
      "Tax returns and wage records, or school records and any training history",
      "Household composition and the claimant's role in the home before the injury",
      "Medical opinions on work restrictions and, where relevant, life expectancy",
      "The life care plan or treating recommendations for future care, if any",
    ],
    pitfalls: [
      "Assuming a claimant without wages has no economic loss, when household services and future earning capacity can both be substantial",
      "Building a child's earnings path on an optimistic assumption without support in the family and school record",
      "Overlooking the future care component until the disclosure deadline approaches",
    ],
    faqs: [
      {
        question: "How is a child's lost earning capacity measured?",
        answer:
          "From the educational path the record supports, the earnings associated with that level of attainment in occupational and survey data, and a statistically expected worklife, compared against the path the injury leaves open. The economist states the attainment assumption and shows the result under alternatives so the fact finder sees what drives the figure.",
      },
      {
        question: "Does a claim for a homemaker or retiree need an economist?",
        answer:
          "Often, yes. A homemaker's loss is the replacement cost of the household work over the years it would have continued, and a retiree's loss can include household services, pension or Social Security income that ended, and support provided to others. Each is a future stream that must be projected and discounted, which is the economist's work whether or not the claimant earned wages.",
      },
      {
        question: "How long does the analysis take when the claimant is a child?",
        answer:
          "Somewhat longer than for an adult with an earnings history, because the but-for path has to be built from school records, family history, and occupational earnings data by educational level rather than read from tax returns. The economist can state the attainment assumptions and show a preliminary range early; the full report follows the records request and any life care plan. The timing of the care projection usually controls the schedule.",
      },
    ],
    sources: refsToSources(["BLS_CPS", "CENSUS_ACS", "BLS_ATUS"]),
  },
  {
    stage: "considering",
    caseTypeSlug: "tax-and-transfer-pricing-dispute",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-10-05",
    dateModified: "2026-10-05",
    intro:
      "A tax or transfer pricing dispute needs an economist once the question is whether an intercompany price, or the profit it left in each company, matches what unrelated parties would have agreed to. That question arises when an examination team proposes an adjustment supported by its own economist, when an appeal or a Tax Court petition is in view, when a state challenges related-party royalties or fees, and when a commercial, shareholder, or divorce claim turns on a price set between affiliates. Counsel considering an economist should start with the intercompany agreements and the documentation for the years at issue, because the analysis starts there.",
    checklist: [
      "Identify the controlled transactions at issue: sales of goods, services, licenses of intangibles, or intercompany loans",
      "Gather the intercompany agreements, their amendments, and the transfer pricing documentation for each year at issue",
      "Establish the forum and its stage: examination, appeals, a Tax Court petition, a refund suit, a state tax appeal, or a civil case",
      "Note any notice of proposed adjustment, examination report, or opposing analysis already in hand",
      "Confirm whether an advance pricing agreement or a mutual agreement request covers any of the years",
    ],
    questionsToAsk: [
      "Does the dispute turn on the method, the comparables, or the facts of what each company did?",
      "Can the group's own documentation be defended as written, or does the analysis need to be rebuilt?",
      "Which records do you need first to give a preliminary view of the arm's length range?",
      "How would the analysis differ if the case goes to the Tax Court rather than a refund suit or a commercial court?",
    ],
    timeline: "Two to three weeks from the first call to a preliminary view of the issues, once the agreements, the documentation, and the opposing position are in hand. A full analysis follows the retention and records phases described on the services pages.",
    requiredDocuments: [
      "Intercompany agreements, amendments, and side letters for the years at issue",
      "Transfer pricing documentation and the transfer pricing policy for each year",
      "Legal-entity financial statements and general ledger detail of the intercompany accounts",
      "Any notice of proposed adjustment, examination report, or opposing expert analysis",
    ],
    pitfalls: [
      "Treating the group's transfer pricing documentation as the answer to the question the dispute asks, rather than as one record to be tested",
      "Waiting until the disclosure deadline, when there is no longer time to rebuild the delineation and the comparables",
      "Overlooking the consequences of the same adjustment in a foreign jurisdiction or a state, which can change how the dispute is resolved",
    ],
    faqs: [
      {
        question: "When does a transfer pricing issue justify a testifying economist?",
        answer:
          "When the dispute will be decided on an economic analysis rather than on a reading of the documents alone: an adjustment the examiners support with their own economist's report, an appeal or a petition in which the method or the comparables are contested, or a civil claim in which an intercompany price decides the amount at issue. A narrow dispute over whether a payment was made can often be resolved from the records without an expert.",
      },
      {
        question: "Can the economist review the documentation before a dispute becomes formal?",
        answer:
          "Yes. A review during the examination can show where the record supports the documentation and where it does not, and which records would answer the questions, and it can be done as consulting work before any decision about a testifying expert is made.",
      },
      {
        question: "What does a preliminary transfer pricing review cost relative to a full report?",
        answer:
          "A preliminary review is a limited engagement built from the agreements, the documentation, and the financial statements, so it costs far less than a full analysis, which adds the functional analysis, the comparables search, the range, and the written report. The engagement letter states the fee basis for each phase, and counsel can stop after the review.",
      },
    ],
    sources: refsToSources(["IRS_TP_EXAM_PROCESS", "TREAS_REG_1_482_1", "IRS_TP_DOCUMENTATION_FAQS"]),
  },
  {
    stage: "considering",
    caseTypeSlug: "intellectual-property-infringement",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-10-06",
    dateModified: "2026-10-06",
    intro:
      "An intellectual property case needs an economist once the damages will be decided on a reconstruction rather than read from the records: a reasonable royalty that has to be built from licenses and the profit the invention made possible, lost profits that depend on what buyers would have done without the infringing product, an infringer's profits claim whose deductions and apportionment are contested, or a trade secret claim whose value runs to the end of a head start. Counsel considering an economist should start with the accused products' sales data, the licenses in the record, and the dates that set the damages period, because the measure is built from them and each is often disputed.",
    checklist: [
      "Identify the rights asserted, the accused products, and the remedies the claims seek: a royalty, lost profits, the infringer's profits, or unjust enrichment",
      "Note the dates that set the damages period: the start of the infringement or misappropriation, any marking or notice, and the filing of the complaint",
      "Gather the licenses to the rights in suit and any licenses for comparable technology the parties have signed",
      "Ask for the accused products' unit sales, revenue, and cost data in the first discovery requests",
      "Identify the technical and survey questions, such as design-arounds and the value of the patented feature, that other experts will answer",
    ],
    questionsToAsk: [
      "Which measures does the record support, and which one is likely to carry the claim?",
      "Which licenses in the record are likely to be treated as comparable, and what adjustments will they need?",
      "What sales and cost data do you need first to give a preliminary view of the damages?",
      "How will the court's construction of the claims affect the accused products and the schedule?",
    ],
    timeline: "Two to three weeks from the first call to a preliminary view of the measures and the issues, once the pleadings, the licenses, and the first sales data are in hand. A full analysis follows the retention and records phases described on the services pages.",
    requiredDocuments: [
      "The complaint, the asserted claims or the identified trade secrets, and any infringement contentions",
      "Licenses to the rights in suit and to comparable technology, with the negotiation files",
      "Unit sales, revenue, and cost data for the accused products and the owner's competing products",
      "Marking, notice, and public disclosure records that bear on the damages period",
    ],
    pitfalls: [
      "Serving damages discovery before the economist has identified the sales, cost, and license records the measures need",
      "Assuming lost profits are available without evidence of demand, substitutes, and the owner's capacity to make the added sales",
      "Treating a royalty rate from an industry survey or a rule of thumb as a substitute for the licenses and the record of the case",
    ],
    faqs: [
      {
        question: "When does an intellectual property case justify a testifying damages economist?",
        answer:
          "When the damages will be decided on a reconstructed measure rather than read from the records: a reasonable royalty built from licenses and the profit the invention made possible, lost profits that depend on the market without the infringer, or an infringer's profits claim with contested deductions and apportionment. A dispute over royalties owed under a license that the contract's own rate settles may need only an accounting of the licensee's sales.",
      },
      {
        question: "Can an economist give a view of the damages before discovery is complete?",
        answer:
          "Yes, as consulting work. A preliminary review of the licenses, the public information on the accused products, and any sales data already produced can show which measures the record is likely to support, which records to request first, and where the other side is likely to press, before any decision about a testifying expert is made.",
      },
      {
        question: "What does a preliminary damages review cost relative to a full report?",
        answer:
          "A preliminary review is a limited engagement built from the pleadings, the licenses, and the sales data in hand, so it costs far less than a full analysis, which adds the market and license analysis, the apportionment, the damages period, and the written report. The engagement letter states the fee basis for each phase, and counsel can stop after the review.",
      },
    ],
    sources: refsToSources(["PATENT_284", "GEORGIA_PACIFIC", "PANDUIT"]),
  },
  {
    stage: "considering",
    caseTypeSlug: "trade-secret-and-unfair-competition",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    intro:
      "Bring in an economist when the case will turn on why customers or sales moved, not only on whether they did. A departing sales team, a competitor's sudden launch, or a disputed covenant can all produce a drop in revenue that looks like damages and may be ordinary competition. An early review costs little compared with a full report and answers the questions that shape the pleading: which accounts are plausibly tied to the conduct, how long the advantage could have lasted, and whether the loss, the defendant's gain, or a royalty is the measure the records can support. It is most useful before an injunction hearing, because evidence that harm can be measured in money, or cannot, bears on that motion too.",
    checklist: [
      "List the customers, bids, or products believed to have been affected, with the date each one changed",
      "Mark the dates of the departure, the disclosure, the competing launch, and any public release of the information",
      "Collect every agreement that restricts the former employee or partner and note the term of each covenant",
      "Compare the owner's customer retention in the years before the events with its retention afterward",
      "Ask counsel which state's law governs each claim, since enforceability and the available measures vary",
    ],
    questionsToAsk: [
      "Is the revenue decline large enough, and concentrated enough, to separate from normal customer turnover?",
      "Which measure do the records in hand favor: our lost profits, the defendant's gain, or a royalty?",
      "What would you need from the defendant to test whether these accounts moved because of the information?",
      "How would your view change if the covenant is held unenforceable?",
    ],
    timeline: "One to three weeks for a first view of the affected accounts and the likely measures, once customer sales data and the agreements are available. Emergency injunction schedules can call for a narrower review in days.",
    requiredDocuments: [
      "Sales and margin by customer for at least three years before the events and to date",
      "The confidentiality, non-compete, and non-solicitation agreements at issue",
      "The complaint or demand letter, with the identified secrets or the statements challenged",
      "Resignation notices, customer transfer requests, and messages about the move",
    ],
    pitfalls: [
      "Counting every account that left after a resignation as an account that was taken",
      "Pleading a loss period that runs past the covenant, or past the time an honest competitor would have needed, without a legal and factual basis for the longer period",
      "Waiting to preserve customer relationship data until after the departing employee's records are overwritten",
    ],
    faqs: [
      {
        question: "Is an economist useful before a preliminary injunction hearing in a trade secret case?",
        answer:
          "Often. The court will hear argument on whether the harm can be repaired with money, and an economist can explain which losses are measurable from sales records and which, such as the spread of the information to others, are hard to price. The work is limited to the records available at that stage, and the economist says so, because an early estimate given too confidently can be used against the final report.",
      },
      {
        question: "How large should a customer loss be before damages work is worthwhile?",
        answer:
          "There is no set size. What matters is whether the profit on the accounts at issue, over a realistic head start or covenant period, is meaningful beside the cost of proving it. A few customers with high margins and long relationships can justify the work when hundreds of small one-time buyers do not. A short review of customer-level margins usually answers the question before either side commits to a full analysis.",
      },
    ],
    sources: refsToSources(["DTSA_1836", "UNIFORM_TRADE_SECRETS_ACT", "EDWARDS_ARTHUR_ANDERSEN"]),
  },
  {
    stage: "considering",
    caseTypeSlug: "business-interruption",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    intro:
      "An economist belongs in a business interruption matter as soon as the parties disagree about what the business would have earned, how long it should have taken to recover, or which expenses really stopped. Small, short closures with steady sales can often be resolved from the books by an accountant or an adjuster. Growth, seasonality, a new location, a partial shutdown, a supplier's failure, or a staged system recovery calls for a model. Early involvement also protects the evidence, because daily sales, staffing decisions, and restoration logs are easier to capture during the recovery than to reconstruct a year later. Whether the policy responds to the event is for coverage counsel, and the economist's first question is which terms to assume.",
    checklist: [
      "Get from counsel the event, the coverage or liability theory, and the terms the measurement should assume",
      "Fix the dates that matter: the event, partial reopening, full reopening, and the return of normal sales",
      "Preserve daily sales, system logs, and staffing records from the recovery period now",
      "Open a separate ledger code for each extra expense and keep the reason with the invoice",
      "Check the policy's notice, proof of loss, and suit deadlines with counsel",
    ],
    questionsToAsk: [
      "Do our sales history and the market support the growth we are claiming?",
      "Which of our costs would you expect to have continued, and which should have fallen?",
      "How would the loss change if the restoration period is shorter than the actual closure?",
      "What should we be recording today that we will wish we had later?",
    ],
    timeline: "About two weeks for a preliminary range once monthly financial statements and the event timeline are available. A claim with several locations or a long cyber recovery takes longer to scope.",
    requiredDocuments: [
      "Monthly profit and loss statements for three or more years before the event",
      "Sales records at the most detailed level available through the recovery period",
      "The policy and correspondence with the insurer, or the contract and notice of claim against the responsible party",
      "A dated timeline of the event, the repairs or system restoration, and the reopening",
    ],
    pitfalls: [
      "Treating the full length of the closure as the measured period without testing what delayed the repair",
      "Submitting a claim for lost sales rather than for lost income after saved expenses",
      "Mixing upgrades and improvements with the extra expense of getting back to where the business was",
    ],
    faqs: [
      {
        question: "When is an adjuster's or accountant's calculation enough in a business interruption claim?",
        answer:
          "When the closure was complete and brief, sales were steady, and nobody disputes the dates or the expenses, the books may settle the matter without an expert economist. The need grows with uncertainty about the but-for world: expansion, a seasonal peak, a disaster that changed demand across the region, or a slowdown rather than a stop. It also grows when the matter is headed to appraisal, arbitration, or suit.",
      },
      {
        question: "Should an economist be involved while the business is still recovering?",
        answer:
          "It helps. During the recovery the economist can say which sales, labor, and system records will be needed, how to code extra expense, and what evidence would show that customers were lost rather than delayed. The operating decisions remain the owner's. Work done then is usually consulting work, and counsel should decide how it is retained so that privilege and later testimony are both considered.",
      },
    ],
    sources: refsToSources(["DUANE_READE", "DNE_CONTINENTAL", "ZURICH_ABM"]),
  },
  {
    stage: "considering",
    caseTypeSlug: "wage-and-hour-class-action",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    intro:
      "Consider an economist as soon as a wage claim is pleaded for a group, because the first contested questions are about data: which systems hold the hours, how far back they go, and whether they can answer the question for everyone at once. One employee's unpaid overtime can be worked out with a spreadsheet. A class of any size raises questions of sampling, uniformity, and regular rate that affect whether the case can be certified and what it is worth. An early exposure model helps the plaintiff's side decide which claims to press and helps the employer judge risk, preserve the right records, and evaluate mediation, often before either side has the full production.",
    checklist: [
      "Identify the claims: overtime, misclassification, off-the-clock work, breaks, or a mix",
      "Estimate the class size, the average tenure, and the number of workweeks in the period",
      "Ask which timekeeping, payroll, access, and login systems exist and how long each keeps its data",
      "Have counsel state the federal and state pay rules and limitation periods that apply to each claim",
      "Send preservation notices that cover system logs as well as payroll",
    ],
    questionsToAsk: [
      "How sensitive is the exposure to each additional minute per shift or missed break per week?",
      "Can these hours be measured from records, or will we need a sample or a survey?",
      "Which variation across sites or jobs could defeat a class-wide method?",
      "What data fields should the first request ask for, and in what format?",
    ],
    timeline: "Two to three weeks for a first exposure range from a roster, a payroll extract, and counsel's assumptions. The range narrows as punch and system data arrive.",
    requiredDocuments: [
      "The complaint and the proposed class and subclass definitions",
      "A roster with positions, locations, and employment dates",
      "A payroll extract with earnings codes for a test period",
      "Timekeeping, overtime, rounding, and break policies in effect during the period",
    ],
    pitfalls: [
      "Multiplying one witness's worst week by the whole class",
      "Asking for summary reports when the analysis needs punch-level data",
      "Letting short-lived system logs expire because the preservation notice named only payroll",
    ],
    faqs: [
      {
        question: "What does an early exposure model tell counsel in a wage and hour case?",
        answer:
          "It shows which facts matter. With the number of employees, workweeks, and pay rates in place, the model reveals how much of the total depends on the assumed violation rate, on the limitation period, and on each pay rule. Counsel can then spend discovery on the inputs that move the result. The first range is an illustration of stated assumptions, not a finding that violations took place.",
      },
      {
        question: "Is an economist needed if the payroll records look complete?",
        answer:
          "Possibly, because complete payroll records show what was paid, not whether every hour was recorded or every payment was included in the overtime rate. The economist can compare the punches with independent system data and recompute a sample of weeks. If the two agree, that is valuable to the defense. If they do not, the comparison shows where the gap lies and whether it is widespread.",
      },
    ],
    sources: refsToSources(["FLSA_207", "CFR_29_516", "MT_CLEMENS"]),
  },
  {
    stage: "considering",
    caseTypeSlug: "post-acquisition-and-earn-out-dispute",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-12-24",
    dateModified: "2026-12-24",
    intro:
      "Before asking how large a post-acquisition claim is, find out what kind of claim it is. A buyer unhappy with the closing balance sheet, a seller who missed an earn-out, and a buyer who discovered a misstatement may all describe the problem as an overpayment, yet each may face a different deadline and a different decision maker. An economist helps at this point by sorting the items and putting a rough range on each, so counsel can judge which are worth pursuing and in what order. A small working-capital variance can often be settled between the finance teams. A dispute that reaches the earn-out metric or the valuation behind the price usually cannot.",
    checklist: [
      "List each disputed item with the agreement provision it falls under and the amount at issue",
      "Calendar the objection, earn-out notice, and indemnity claim periods with counsel before any analysis starts",
      "Find the sample working-capital calculation and compare its line items with the closing statement",
      "Ask whether the buyer changed accounting systems, pricing, or staffing during the earn-out period",
      "Check the size of each item against any basket, cap, or minimum claim in the agreement",
    ],
    questionsToAsk: [
      "Which of these items look like accounting differences, and which question the seller's historical statements?",
      "Did the business miss the earn-out by a margin that the disputed decisions could explain?",
      "Would the misstatement have changed the earnings the buyer was valuing, or only the closing balance sheet?",
      "What could we learn from the documents we already have, before discovery?",
    ],
    timeline: "One to two weeks for a first sort and a range, once the agreement, the closing statement, and the earn-out statement are in hand. Contractual objection periods can be shorter than that, so send the deadlines first.",
    requiredDocuments: [
      "The purchase agreement, disclosure schedules, and sample calculation",
      "The estimated closing statement, the final statement, and any objection letter",
      "Earn-out statements issued to date and the budgets for the same periods",
      "Monthly financial statements for the two years before closing and every period since",
    ],
    pitfalls: [
      "Folding every complaint into the working-capital objection and finding later that the accountant has no authority over most of them",
      "Assuming that a missed earn-out shows a breach, without testing market conditions and the target itself",
      "Letting the buyer's system migration overwrite the records on which the closing balances were based",
    ],
    faqs: [
      {
        question: "Is an economist needed if the agreement already names an independent accountant?",
        answer:
          "Often, but in a different role. The named accountant decides the items the agreement submits. A party may still need its own analyst to prepare the submission, test the other side's figures, and measure whatever falls outside the process, such as a warranty claim. For a dispute limited to a few balance sheet lines, the company's finance team and its accountants may be enough.",
      },
      {
        question: "What is a quick way to test whether an earn-out claim has value?",
        answer:
          "Start from the reported metric and ask how much it would have to change to trigger a payment. Then list the decisions said to have caused the shortfall and give each a generous estimate. If the total does not close the gap, the claim is weak however poorly the business was run. If one or two items close it, those are the items to document first.",
      },
    ],
    sources: refsToSources(["CHICAGO_BRIDGE", "WESTMORELAND_ENTECH", "AIRBORNE_SQUID"]),
  },
  {
    stage: "considering",
    caseTypeSlug: "shareholder-oppression",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-12-24",
    dateModified: "2026-12-24",
    intro:
      "The first economic question in an oppression matter is whether the stake is worth the fight, and it should be asked before a petition is filed. In some states a petition to dissolve the company gives the other side the option to buy the petitioner's shares at fair value, so a filing meant as pressure can turn into a sale. For the company and the controlling owners the same point runs the other way: a response to the petition can commit them to a price nobody has yet estimated. An economist can give either side a range from limited records and point out which of the disputed rulings the range depends on.",
    checklist: [
      "Ask counsel whether a petition would trigger a buyout right or election, and on what timetable",
      "Confirm the exact share count and percentage, including options, redemptions, and unissued promises",
      "Collect any agreement that sets a price, a formula, or a valuation date",
      "Note when the relationship changed: a firing, a stopped distribution, or a share issuance",
      "Preserve financial records the owner already holds lawfully, and ask counsel how to request the rest",
    ],
    questionsToAsk: [
      "What range would you put on the company from tax returns alone, and how wide is it?",
      "How much of that range comes from discounts and how much from earnings?",
      "Is the company growing or shrinking, and what does that mean for the choice of date?",
      "Would a claim for lost salary or withheld distributions be larger than the dispute over price?",
    ],
    timeline: "One to three weeks for a preliminary range from tax returns and financial statements. A demand to inspect the company's books may be needed first, and that step runs on the statute's schedule.",
    requiredDocuments: [
      "Company tax returns and year-end financial statements for five years",
      "The owner's Schedules K-1, stock certificates, and any loan or guarantee to the company",
      "The shareholder agreement and any amendments",
      "Letters or messages that ended the owner's job, role, or distributions",
    ],
    pitfalls: [
      "Filing for dissolution without an estimate of the price at which the shares could be bought",
      "Treating an old buy-sell value or an estate appraisal as the present value of the shares",
      "Reading book equity on the balance sheet as the worth of a business that earns well above it",
    ],
    faqs: [
      {
        question: "Can a preliminary value be given without access to the company's books?",
        answer:
          "Yes, as a range with stated limits. Tax returns, an owner's Schedule K-1, public filings, and industry data allow a first view of revenue, reported profit, and debt. They do not show whether salaries were excessive or related-party prices were fair, and those are often the points in dispute. The range should say which missing records would narrow it most, and it should not be used as an opinion of value.",
      },
      {
        question: "When is a shareholder dispute too small for a full valuation?",
        answer:
          "When the likely spread between the two sides' prices is close to the cost of proving it. A company with thin earnings and few assets may produce a modest value under any standard. In that case a calculation limited to agreed procedures, or one appraiser retained jointly, may serve better. If an owner also worked in the business, the lost pay may deserve more attention than the shares.",
      },
    ],
    sources: refsToSources(["BALSAMIDES", "FRIEDMAN_BEWAY", "AICPA_SSVS1"]),
  },
  {
    stage: "considering",
    caseTypeSlug: "franchise-and-dealership-termination",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-12-24",
    dateModified: "2026-12-24",
    intro:
      "The early question is what the operator stands to lose and whether money can replace it. If the store is still open, counsel may be weighing an injunction, and an economist can describe the effect of a shutdown on sales, debt, and staff while the brand is still on the building. If the store has closed, the question becomes whether it was making money after a fair wage for the owner. The claim can shrink at that step, or grow when shared overhead is treated correctly. Move quickly on data in either case, because access to the franchisor's reporting system may end on the termination date.",
    checklist: [
      "Export point-of-sale, royalty, and customer data before system access is cut off",
      "Read the notice for its effective date, cure period, and repurchase terms with counsel",
      "Work out the unit's profit after a market wage for the owner",
      "Identify the dates that could end the loss: term, renewal, lease, and loan maturity",
      "Start a log of efforts to find another brand, tenant, or buyer",
    ],
    questionsToAsk: [
      "Was this unit profitable on its own, apart from the owner's other stores?",
      "Would the numbers support a hearing on whether the business can survive the termination?",
      "Is this better described as a lost income stream or as a lost business?",
      "What did similar units in the area sell for in recent years?",
    ],
    timeline: "A few days for a first look when an injunction hearing is near, working from existing statements. One to three weeks for a damages range with unit-level detail.",
    requiredDocuments: [
      "The agreement, amendments, and all notices of default or termination",
      "Three years of unit-level financial statements and royalty reports",
      "Lease, loan, and guaranty documents",
      "Correspondence on renewal, transfer, or sale of the unit",
    ],
    pitfalls: [
      "Letting the termination date pass before the sales data is copied",
      "Estimating the claim from gross sales or from system averages the unit never reached",
      "Turning down a replacement brand without recording why the terms were unreasonable",
    ],
    faqs: [
      {
        question: "Is there a claim if the franchise was losing money when it was terminated?",
        answer:
          "There may be, but lost profits will be hard to show. A buyer might still have paid something for the location, the territory, or the remaining term. Recent losses may have been temporary, for example during a remodel or because of the conduct in dispute. The economist looks at the trend before the dispute began and says plainly if the records do not support a future profit.",
      },
      {
        question: "Can an economist help with a request to stop the termination?",
        answer:
          "Yes, by showing the effect on the business if the brand is lost: which revenue ends, how long cash would last, and which debts would come due. The same evidence can be used by either side, since a loss that can be measured with confidence may be cited as a reason that money is an adequate remedy. Whether the legal standard is met is for the court.",
      },
    ],
    sources: refsToSources(["WISCONSIN_DEALERSHIP_135", "FRIEBURG_VAN_DALE", "DEALER_SUITS_1222"]),
  },
  {
    stage: "considering",
    caseTypeSlug: "construction-delay-and-disruption",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-12-24",
    dateModified: "2026-12-24",
    intro:
      "A late project does not always have a damages claim, and a finished one may still have a large claim nobody has priced. Before retaining an economist, counsel should find out whether the contract allows compensation for time at all, whether notice was given, and whether signed change orders released the impact. If those hurdles can be cleared, the next question is where the money went. A short look at the job cost report often answers it: overruns concentrated in labor point to disruption, and steady monthly site costs over added months point to delay. An early estimate for each keeps the parties from arguing over a single overrun figure that mixes the two.",
    checklist: [
      "Collect the notice letters, time extension requests, and reservations made during the job",
      "Compare labor hours to the estimate by cost code before looking at the total overrun",
      "Find out whether the schedule was updated monthly and who holds the native files",
      "Ask counsel about any clause that bars or limits delay damages, and its exceptions",
      "Secure daily reports and foremen's notes before the project office closes",
    ],
    questionsToAsk: [
      "Does the overrun look like added time, lost productivity, or a low bid?",
      "Is there a stretch of work that went well enough to use as a baseline?",
      "Which costs would you expect to have already been paid through change orders?",
      "Would a home office overhead claim be worth pursuing on this company's figures?",
    ],
    timeline: "Two weeks for a first allocation of the overrun among time, productivity, and other causes, given job cost reports and payroll. Contract claim deadlines can expire while the project is still under way.",
    requiredDocuments: [
      "The contract, general conditions, and signed change orders",
      "The bid estimate and the final or latest job cost report",
      "Notices, claims, and responses exchanged during the project",
      "Schedule updates and a list of the events said to have caused the delay",
    ],
    pitfalls: [
      "Presenting actual cost less bid as the claim and leaving the other side to find the bid error",
      "Waiting until final payment to learn that a release covered the impact costs",
      "Assuming that every day past the completion date is a day the other side must pay for",
    ],
    faqs: [
      {
        question: "Is an economist needed as well as a scheduling expert on a delay claim?",
        answer:
          "It depends on what is disputed. If the parties agree on daily site costs and argue only over the number of days, the scheduling expert may be enough. An economist adds value when company-wide overhead, labor productivity, escalation, or an owner's lost income has to be measured. The two should start from the same list of delay events, so the days one identifies are the days the other prices.",
      },
      {
        question: "What does a contract clause barring delay damages do to the claim?",
        answer:
          "It may defeat the claim for time, subject to exceptions that vary by state and by contract. New York's high court, for instance, has listed several, including delays the parties did not contemplate and delays caused by bad faith or gross negligence. Whether disruption costs fall under the clause is a further legal question. The economist can keep delay and disruption in separate schedules so counsel can see what is left if one is barred.",
      },
    ],
    sources: refsToSources(["CORINNO_CIVETTA", "US_INDUSTRIES_BLAKE", "SERVIDONE"]),
  },
  // ── Retaining stage ───────────────────────────────────────────
  {
    stage: "retaining",
    caseTypeSlug: "personal-injury",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-09-02",
    intro:
      "Retaining an economist in a personal injury matter starts with a conflict check on the parties and counsel, then a written scope that names the components to be valued: past and future lost earnings, fringe benefits, household services, and the present value of future care if a life care plan or treating recommendations will supply it. The engagement letter should state the report deadline, the disclosure format, and which other experts will supply the post-injury work capacity and care inputs, so the economist can issue a records request that reaches every source at once.",
    checklist: [
      "Provide the party and counsel names for the conflict check before any records are sent",
      "Agree on the loss components in scope and whether household services and future care are included",
      "Identify which experts will supply the work-capacity and care inputs and when their opinions are expected",
      "Send the economist's records list to the client, the employer, and the benefit plan administrators at the same time",
      "Confirm the disclosure deadline and whether a draft review with counsel is planned",
    ],
    questionsToAsk: [
      "What is your records list for this kind of claim, and which items are essential rather than helpful?",
      "How do you handle a change in the work-capacity or care opinions after the report is issued?",
      "Will the report state each assumption and source so it can be examined item by item?",
      "How do you treat self-employment income or a second job in the earnings base?",
    ],
    timeline: "About one week for retention and the records request, then two to four weeks of analysis after the records arrive, then one to two weeks for the draft and final report.",
    requiredDocuments: [
      "Tax returns for several years before the injury and every year since",
      "W-2s, 1099s, pay stubs, and the employer's personnel file",
      "Benefit plan documents and statements for retirement, health, and other fringe benefits",
      "Medical opinions on work restrictions and any life care plan or treatment projection",
      "Household composition and a description of the person's pre-injury work in the home",
    ],
    pitfalls: [
      "Sending medical records without the earnings records, which are what the economist needs first",
      "Leaving the scope open so the report values components the pleadings do not claim or omits ones they do",
      "Retaining the economist after the other experts' deadlines, so their opinions are not available when the report is due",
    ],
    faqs: [
      {
        question: "What should the engagement letter cover?",
        answer:
          "The parties and the conflict check, the components to be valued, the deadline and disclosure format, the fee schedule and retainer, who supplies the work-capacity and care inputs, and whether counsel will review a draft. A clear scope keeps the report aligned with the claim as pleaded.",
      },
      {
        question: "How is the economist's fee structured?",
        answer:
          "Most engagements bill hourly against a retainer, with the fee basis, the retainer, and the rates for analysis, deposition, and trial time stated in the engagement letter. The fee should not be tied to the outcome, and the letter should say so, because a contingent fee would be raised on cross-examination. Counsel can scope phases so the cost of the preliminary work is known before the full report is authorized.",
      },
      {
        question: "When should the economist be retained relative to the disclosure deadline?",
        answer:
          "Early enough for the records request, the analysis, and the draft review to fit before the deadline, and after the other experts' schedules are known so their work-capacity and care opinions arrive first. The timeline on this page assumes the records come in promptly; employer and benefit plan records often take longer than the client's own documents. A late retention compresses every phase and shows in the report.",
      },
    ],
    sources: refsToSources(["BLS_CPS", "BLS_ECEC", "FRCP_26"]),
  },
  {
    stage: "retaining",
    caseTypeSlug: "wrongful-death",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-09-02",
    intro:
      "Retaining an economist in a wrongful death matter means defining the survivors whose loss is being measured, the framework the venue applies, and the components in scope: the decedent's net earnings and benefits, personal consumption, household services, and any financial support the decedent provided to specific survivors. Because the decedent cannot describe the household, the records request reaches further than in an injury case: employer files, benefit plan documents, and detailed information from the survivors about the decedent's work at home and the support the decedent gave.",
    checklist: [
      "Run the conflict check on the estate, the survivors, and counsel",
      "Confirm the survivors and the loss framework the venue applies, including whether personal consumption is deducted",
      "Agree on the components in scope and whether the loss is presented by survivor",
      "Request the employer file, benefit plan documents, and the decedent's tax returns",
      "Schedule the survivor interviews or questionnaires that document household services and support",
    ],
    questionsToAsk: [
      "How do you document the decedent's household services when the decedent cannot be interviewed?",
      "Which consumption approach do you apply, and how does it change with household size and income?",
      "How do you treat a decedent who was between jobs, self-employed, or early in a career?",
      "How do you handle a survivor's remarriage or a dependent reaching adulthood in the projection?",
    ],
    timeline: "About one week for retention and the records request, then two to four weeks of analysis after the earnings records and household information arrive, then one to two weeks for the draft and final report.",
    requiredDocuments: [
      "Tax returns, W-2s or 1099s, and pay stubs for the years before death",
      "Employer personnel file and benefit plan documents, including pension and life insurance",
      "Household composition, dependents' ages, and a description of the decedent's work in the home",
      "Records of financial support the decedent provided to survivors outside the household",
      "Death certificate and documents establishing the decedent's education and health history",
    ],
    pitfalls: [
      "Omitting the survivor questionnaire, so household services rest on general assumptions instead of the decedent's actual role",
      "Failing to identify the framework's treatment of consumption before the analysis is built",
      "Leaving out employer-paid benefits that ended at death, such as health coverage for dependents",
    ],
    faqs: [
      {
        question: "Why does the economist need information from the survivors?",
        answer:
          "Because the household services and support components depend on what the decedent actually did and provided. Time-use data supply the starting point, but the survivors' account of the decedent's schedule, tasks, and contributions is what ties the projection to this household rather than an average one.",
      },
      {
        question: "What does the economist's records request include that counsel may not expect?",
        answer:
          "The decedent's employer personnel file and benefit plan documents, because employer-paid health coverage, pension accruals, and life insurance are part of the loss; the household's expenditure pattern, because it supports the consumption deduction; and a survivor questionnaire on the decedent's schedule and tasks at home. Each item ties to a component of the report.",
      },
      {
        question: "How long does a wrongful death report take after retention?",
        answer:
          "About a week for the records request, then several weeks of analysis once the earnings records and the survivors' information arrive, then a draft and final report. The survivor questionnaire is usually the pacing item, because it depends on the family's availability. Counsel can shorten the schedule by circulating the questionnaire at retention.",
      },
    ],
    sources: refsToSources(["BLS_ATUS", "BLS_CEX", "NCHS_LIFE_TABLES"]),
  },
  {
    stage: "retaining",
    caseTypeSlug: "medical-malpractice",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-09-02",
    intro:
      "Retaining an economist in a medical malpractice matter requires coordinating the engagement with the causation and treating experts, because the economist's but-for path is defined by their opinion on the outcome the patient would have had absent the alleged negligence. The scope should state which components are claimed, whether the incremental future care will come from a life care plan or from treating recommendations, and how the pre-existing condition's own effect on earnings and life expectancy will be handled. The records request covers the earnings and benefit records and the medical opinions on both paths.",
    checklist: [
      "Run the conflict check on the patient, the providers, the institutions, and counsel",
      "Confirm the causation opinions on the expected outcome with proper care and share them with the economist",
      "Agree on the components in scope and the source of the incremental future care figure",
      "Request the earnings, benefit, and household records",
      "Set the report deadline against the other experts' deadlines so their opinions arrive first",
    ],
    questionsToAsk: [
      "How do you present the two paths so the fact finder can see the incremental loss?",
      "How do you handle a life expectancy shortened by the underlying condition rather than by the injury?",
      "What do you need from the treating providers to define the care the patient would have required regardless?",
      "Will you show the result under alternative apportionment assumptions?",
    ],
    timeline: "About one week for retention and the records request, then two to four weeks of analysis after the records and the causation opinions arrive, then one to two weeks for the draft and final report.",
    requiredDocuments: [
      "Tax returns, W-2s or 1099s, and pay stubs for the years before and after the injury",
      "Employer benefit plan documents",
      "Causation opinions on the expected outcome with proper care",
      "Medical records and opinions bearing on the pre-existing condition, work capacity, and life expectancy",
      "The life care plan or the treating recommendations for incremental future care",
    ],
    pitfalls: [
      "Retaining the economist on a deadline that falls before the causation opinions are final",
      "Asking the economist to value total care rather than the incremental care attributable to the injury",
      "Ignoring the earnings effect of the underlying condition, which the opposing side will quantify if the report does not",
    ],
    faqs: [
      {
        question: "What does the economist need that a personal injury engagement would not require?",
        answer:
          "A medical opinion on the outcome the patient would have had with proper care, including its effect on work and life expectancy, and a clear statement of which future care is incremental to the injury. Those inputs define the but-for path, and without them the report compares the injured path to full health, which overstates the loss.",
      },
      {
        question: "Which experts should be retained before the economist?",
        answer:
          "The causation and treating experts who will describe the outcome the patient would have had absent the alleged negligence, and whoever will author the incremental care projection. The economist's but-for path is built from those opinions, so the economic report is sequenced after them. Retaining the economist at the same time is fine as long as the report deadline is set after the medical opinions are due.",
      },
      {
        question: "How is the engagement scoped when the pre-existing condition is disputed?",
        answer:
          "The engagement letter states that the report will present the loss under each apportionment position the medical opinions support, with the assumptions labeled. That scope adds sensitivity tables rather than a second report, and it keeps the economist out of the medical dispute. Counsel should identify the alternative positions at retention so the tables can be built once.",
      },
    ],
    sources: refsToSources(["CDC_LIFE_TABLES", "BLS_CPI_MEDICAL", "NAFE_ETHICS"]),
  },
  {
    stage: "retaining",
    caseTypeSlug: "motor-vehicle-accident",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-09-02",
    intro:
      "Retaining an economist in a motor vehicle accident matter follows the same steps as any injury claim: conflict check, written scope, and a records request that reaches the employer and benefit plans at once. The scope should match the injury. For a bounded loss the engagement may be limited to past wages and a short future period; for a catastrophic crash it covers lost earnings and earning capacity, fringe benefits, household services, and the present value of a life care plan. Counsel should also identify the sources of post-injury work capacity and future care so the economist is not asked to supply either.",
    checklist: [
      "Run the conflict check on the parties, insurers, and counsel",
      "Scope the engagement to the components the injury actually supports",
      "Request tax returns, W-2s or 1099s, pay stubs, and the employer's records of the absence and any return",
      "Identify who will supply the work-capacity opinion and any life care plan, and when",
      "Confirm the disclosure deadline and the format the venue requires",
    ],
    questionsToAsk: [
      "How do you scope a report for a moderate injury so its cost stays proportionate to the claim?",
      "How do you document a return to work at reduced earnings as a continuing loss?",
      "What do you need from the employer beyond the pay records?",
      "How do you treat lost overtime or a second job?",
    ],
    timeline: "About one week for retention and the records request, then two to four weeks of analysis after the records arrive, then one to two weeks for the draft and final report. A bounded past-loss calculation can move faster.",
    requiredDocuments: [
      "Tax returns and W-2s or 1099s for the years before and after the crash",
      "Pay stubs and employer records documenting the absence and any return to work",
      "Benefit plan documents",
      "Medical opinions on work restrictions and any life care plan or treatment projection",
    ],
    pitfalls: [
      "Scoping a full damages report for a claim whose loss is short and documented, which wastes fees and invites criticism",
      "Scoping a narrow report for a claim whose loss will continue, which leaves front-end components unclaimed",
      "Failing to obtain the employer's attendance and return-to-work records, which anchor the past loss",
    ],
    faqs: [
      {
        question: "Can the engagement start narrow and expand later?",
        answer:
          "Yes. Many engagements begin with a past loss and a preliminary future range, then expand to household services and future care when the medical picture settles. The engagement letter should allow for that, and the report deadline should leave room for the added components.",
      },
      {
        question: "What does the economist need from the employer?",
        answer:
          "The attendance and payroll records that show the dates out of work and any return, the personnel file entries on the person's position and pay progression, and the benefit plan summaries for retirement and health coverage. Those records anchor the past loss and the fringe benefit rate. A signed authorization at retention lets the request go out with the client's own documents.",
      },
      {
        question: "How is the cost kept proportionate to a moderate injury claim?",
        answer:
          "By scoping the engagement to the components the injury supports and by phasing the work. A past-loss calculation and a bounded future period can be completed as a short engagement, and the letter can reserve the right to add household services and future care if the medical picture changes. The report states only what was valued, so a narrow scope does not read as an incomplete analysis.",
      },
    ],
    sources: refsToSources(["BLS_CPS", "BLS_ECEC", "BLS_ATUS"]),
  },
  {
    stage: "retaining",
    caseTypeSlug: "traumatic-brain-injury",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-09-02",
    intro:
      "Retaining an economist in a traumatic brain injury matter means building the engagement around the other experts' inputs. The post-injury earnings path comes from the neuropsychological and treating opinions and from vocational findings supplied by other experts; the future care comes from a life care plan; the household services and supervision hours come from the family's account and the plan. The economist's scope should name each input, its source, and its expected date, so the records request and the report deadline are sequenced correctly and the components reconcile with one another.",
    checklist: [
      "Run the conflict check and set a scope that names each input and its source",
      "Request the earnings history and, for a young person, the school and training records that define the but-for path",
      "Confirm the schedule for the neuropsychological, treating, and work-capacity opinions",
      "Obtain the life care plan with its item-level tables, or the date it will be delivered",
      "Document the supervision and household work now supplied by family members",
    ],
    questionsToAsk: [
      "How do you reconcile attendant care and supervision hours in the plan with the household services claim?",
      "How do you build the but-for path for a student or a worker with a short history?",
      "What growth rate do you apply to the plan's care categories, and how do you support it?",
      "How do you handle a post-injury path that involves supported work or reduced hours?",
    ],
    timeline: "About one week for retention and the records request, then two to four weeks of analysis after the records, the work-capacity opinion, and the life care plan arrive, then one to two weeks for the draft and final report.",
    requiredDocuments: [
      "Tax returns, W-2s or 1099s, pay stubs, or school and training records",
      "Employer benefit plan documents",
      "Neuropsychological, treating, and work-capacity opinions",
      "The life care plan with item-level frequencies, durations, and unit costs",
      "A description of the supervision and household work now provided by family",
    ],
    pitfalls: [
      "Retaining the economist with no plan for who supplies the post-injury work capacity; where the record has none, that input is coordinated with a vocational specialist rather than assumed by the economist",
      "Delivering the life care plan after the economic report deadline",
      "Valuing supervision hours in the plan and household services separately for the same time of day",
    ],
    faqs: [
      {
        question: "What happens if the life care plan changes after the economic report is issued?",
        answer:
          "The economist revalues the affected items and issues a supplemental report. The engagement letter should anticipate at least one revision, and the report should tie every valued item to a plan line so the change can be traced.",
      },
      {
        question: "In what order should the experts' reports be scheduled?",
        answer:
          "The neuropsychological and treating opinions first, then the work-capacity opinion, then the life care plan, and the economic report last. Each of the economist's inputs comes from one of those, and a report issued before them rests on placeholders that will have to be revised. The engagement letter should record the expected date of each input.",
      },
      {
        question: "What does the economist do if the life care plan and the family's account overlap?",
        answer:
          "Reconciles them before valuing either. Where the plan already prices attendant care or supervision for certain hours, the household services claim is limited to the tasks and hours outside those, and the report states how the reconciliation was made. The alternative, valuing both in full, invites a double-counting objection that can discredit the whole report.",
      },
    ],
    sources: refsToSources(["BLS_OES", "BLS_CPI_MEDICAL", "SKOOG_CIECKA_KRUEGER_2011"]),
  },
  {
    stage: "retaining",
    caseTypeSlug: "spinal-cord-injury",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-09-02",
    intro:
      "Retaining an economist in a spinal cord injury matter centers on the life care plan and the earnings record. The plan supplies the attendant care, equipment, supplies, and modification items that usually form the largest component; the earnings and benefit records define the but-for path; and the medical opinions on work capacity and life expectancy set the post-injury path and the duration of each stream. The scope should state that the economist values the plan as authored, reconciles it with the household services claim, and applies growth and discount assumptions by category.",
    checklist: [
      "Run the conflict check and agree on the components in scope",
      "Obtain the life care plan with item-level tables, or confirm its delivery date against the report deadline",
      "Request the earnings history and benefit plan documents",
      "Obtain the medical opinions on life expectancy and post-injury work capacity",
      "Document the household work the person performed before the injury and the hours now supplied by family",
    ],
    questionsToAsk: [
      "How do you assign growth rates to attendant care, equipment, supplies, and medical items?",
      "How do you apply a life expectancy opinion that differs from the general population tables?",
      "How do you treat equipment replacement cycles and home and vehicle modifications?",
      "How do you present the report so each valued item ties to a plan line?",
    ],
    timeline: "About one week for retention and the records request, then two to four weeks of analysis after the plan and the records arrive, then one to two weeks for the draft and final report.",
    requiredDocuments: [
      "Tax returns, W-2s or 1099s, and pay stubs for the years before the injury",
      "Employer benefit plan documents",
      "The life care plan with item-level frequencies, durations, and unit costs",
      "Medical opinions on life expectancy and work capacity",
      "Household composition and the person's pre-injury role in the home",
    ],
    pitfalls: [
      "Engaging the economist before the plan is scheduled, so the largest component has no source at the deadline",
      "Applying general population life expectancy without addressing the medical opinion on the injury's effect",
      "Leaving fringe benefits out of a trade or union earnings base",
    ],
    faqs: [
      {
        question: "Does the economist review the life care plan for medical accuracy?",
        answer:
          "No. Plan authorship and medical judgment stay with the professional who wrote it. The economist reviews the plan for the information needed to value it: items, frequencies, durations, unit costs, and the basis for its life expectancy, and raises questions with the author when an item cannot be priced as written.",
      },
      {
        question: "What should the engagement letter say about the life care plan?",
        answer:
          "That the economist values the plan as authored, item by item, with growth and discount assumptions by category, and refers questions about an item's content to the plan's author. It should also state the plan's expected delivery date and provide for a supplemental valuation if the plan is revised. That language keeps the economist's role clear at deposition.",
      },
      {
        question: "How long does the economic report take once the plan is delivered?",
        answer:
          "Several weeks of analysis for the plan's present value, the earnings and benefit components, and the household services reconciliation, then a draft and final report. The item count in the plan and the number of care categories with different growth rates set the pace. Counsel should send the earnings and benefit records earlier so those components are finished before the plan arrives.",
      },
    ],
    sources: refsToSources(["BLS_CPI_MEDICAL", "CDC_LIFE_TABLES", "TREASURY_YIELD"]),
  },
  {
    stage: "retaining",
    caseTypeSlug: "workers-compensation",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-09-02",
    intro:
      "Retaining an economist in a workers' compensation matter begins with naming the question: a present value of future benefits for settlement, an economic loss report for a third-party action, or a wage-loss analysis where the benefit turns on loss of earning capacity. The scope, the records, and the report format differ for each, and a third-party report must also separate what the compensation system pays from the components the civil claim adds so the lien and offset questions can be answered from the same numbers.",
    checklist: [
      "Run the conflict check on the claimant, the employer, the carrier, and counsel",
      "State the question the analysis answers and the format the compensation system or the court expects",
      "Request the employer's wage records, the claimant's tax returns, and the carrier's payment history",
      "Obtain the post-injury earnings records and the work-capacity opinions in the record",
      "For future medical, obtain the treatment projection prepared by the providers or by others",
    ],
    questionsToAsk: [
      "How do you present paid benefits in a third-party report so counsel can address liens and offsets?",
      "Which mortality and discount assumptions do you use for a benefit stream, and how do you state them?",
      "How do you express a loss of earning capacity in the form the compensation system requires?",
      "How do you keep the compensation measure and the civil measure separate in one report?",
    ],
    timeline: "About one week for retention and the records request, then one to three weeks for a benefit-stream present value or two to four weeks for a third-party damages analysis, then one to two weeks for the draft and final report.",
    requiredDocuments: [
      "Employer wage records and tax returns for the years before the injury",
      "The carrier's indemnity and medical payment history and the applicable benefit schedule",
      "Post-injury earnings records",
      "Work-capacity opinions in the record",
      "The treatment projection, if future medical is being valued",
    ],
    pitfalls: [
      "Retaining for a settlement value without the carrier's payment history and the schedule that applies",
      "Asking the economist to prepare the treatment projection, which comes from the providers or others",
      "Netting paid benefits into the third-party loss before counsel has decided how liens will be presented",
    ],
    faqs: [
      {
        question: "Can one economist serve both the compensation claim and the third-party action?",
        answer:
          "Yes, and it is often efficient, because the same wage base and post-injury path support both. The report presents each measure on its own terms and reconciles them, so the same facts support the benefit determination and the civil damages figure without contradiction.",
      },
      {
        question: "What does the economist need to value a benefit stream for settlement?",
        answer:
          "The carrier's payment history for indemnity and medical benefits, the applicable benefit schedule and rate, the claimant's date of birth, and any settlement proposal on the table. With those the economist states the mortality table and discount rate applied and produces a present value that both sides can check. Wage records are needed only where the benefit rate itself is in dispute.",
      },
      {
        question: "How is the engagement scoped when a third-party action is pending?",
        answer:
          "The letter names both questions: the compensation measure for the claim and the civil measure for the third-party action. The economist builds one wage base and one post-injury path, then presents each measure on its own terms with the benefits paid shown separately so counsel can address liens and offsets. The scope avoids netting the two before counsel has decided how they will be presented.",
      },
    ],
    sources: refsToSources(["BLS_CPS", "TREASURY_YIELD", "CDC_LIFE_TABLES"]),
  },
  {
    stage: "retaining",
    caseTypeSlug: "employment-discrimination",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-09-02",
    intro:
      "Retaining an economist in an employment discrimination matter involves a records request that reaches the employer as well as the employee, because the but-for compensation path is built from the employer's pay practices, raise schedules, bonus patterns, and benefit accruals, often illustrated by comparators. The scope should state the claims and damages periods at issue, whether front pay is claimed, and how mitigation will be documented, and it should set the report deadline against the discovery schedule so the employer's compensation records are in hand before the analysis begins.",
    checklist: [
      "Run the conflict check on the employee, the employer, and counsel",
      "State the claims, the damages periods, and whether back pay, front pay, and benefits are all in scope",
      "Request the employee's pay history and the employer's compensation policies and comparator data through discovery",
      "Document the job search and replacement earnings to date",
      "Obtain the benefit plan documents for retirement, health, and equity awards",
    ],
    questionsToAsk: [
      "How do you use comparator pay data to build the but-for path?",
      "How do you treat a period of unemployment followed by lower-paid replacement work?",
      "How do you value lost equity awards and the vesting the employee would have reached?",
      "Will you update the back pay figure to the trial date?",
    ],
    timeline: "About one week for retention and the records request, then two to four weeks of analysis after the pay and policy records arrive, then one to two weeks for the draft and final report, with an update to the trial date if needed.",
    requiredDocuments: [
      "W-2s, pay stubs, and bonus or commission statements for the years before and after the adverse action",
      "Employer compensation policies, raise schedules, and comparator pay data",
      "Benefit plan documents for retirement, health, and equity awards",
      "Records of the job search and replacement employment",
    ],
    pitfalls: [
      "Retaining the economist before the employer's compensation records are produced, so the but-for path rests on the employee's recollection",
      "Leaving mitigation undocumented, which lets the opposing economist assume replacement earnings the employee never had",
      "Omitting equity and bonus components that the employee would have received on the but-for path",
    ],
    faqs: [
      {
        question: "What employer records matter most to the economist?",
        answer:
          "The compensation policies and the pay histories of similarly situated employees, because they show the raises, promotions, bonuses, and benefit accruals the employee would have received. Without them the but-for path defaults to the last pay rate, which understates the loss for an employee whose compensation was rising.",
      },
      {
        question: "How long does a back pay and front pay report take?",
        answer:
          "A preliminary back pay figure can follow soon after the employee's pay records arrive. The full report waits for the employer's compensation policies and comparator data through discovery, then takes several weeks for the year-by-year comparison, the benefit valuation, and the sensitivity tables. The report is usually updated to the trial date, which the engagement letter should anticipate.",
      },
      {
        question: "What should the engagement letter say about mitigation?",
        answer:
          "That the employee will keep a contemporaneous job search log and provide replacement pay records as they arise, and that the economist will credit replacement earnings actually received and show alternatives for any period the opposing side may contest. A documented search lets the report present mitigation from the record rather than from assumptions.",
      },
    ],
    sources: refsToSources(["BLS_CPS", "BLS_ECI", "FRCP_26"]),
  },
  {
    stage: "retaining",
    caseTypeSlug: "wrongful-termination",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-09-02",
    intro:
      "Retaining an economist in a wrongful termination matter means scoping the engagement to the compensation the employee lost when the employment ended, including the benefit accruals that stopped, and to the replacement earnings that reduce it. The engagement letter should state the damages period, whether front pay and pension losses are claimed, and how the job search will be documented. The records request should reach the employer's pay and plan records early, because pension and retiree health losses for a long-tenured employee depend on plan terms the employee does not hold.",
    checklist: [
      "Run the conflict check on the employee, the employer, and counsel",
      "State the damages period and the components in scope: back pay, front pay, benefits, and pension losses",
      "Request the employer's pay records, raise practices, and pension and retiree health plan documents",
      "Document the job search and any replacement employment with its pay and benefits",
      "Confirm the report deadline against the discovery schedule",
    ],
    questionsToAsk: [
      "How do you value a defined benefit pension loss for an employee terminated before full vesting or retirement eligibility?",
      "How do you treat retiree health coverage the employee would have qualified for?",
      "What evidence do you rely on to bound the front pay period?",
      "How do you treat replacement work with lower pay or fewer benefits?",
    ],
    timeline: "About one week for retention and the records request, then two to four weeks of analysis after the pay and plan records arrive, then one to two weeks for the draft and final report.",
    requiredDocuments: [
      "W-2s, pay stubs, and bonus or commission records",
      "Pension, retiree health, and equity plan documents and account statements",
      "Employer records of pay progression and expected tenure",
      "Records of the job search and replacement employment",
    ],
    pitfalls: [
      "Overlooking the plan documents, so pension and retiree health losses cannot be valued",
      "Setting the damages period without a stated basis, which the opposing side attacks first",
      "Letting the job search go undocumented, which weakens the mitigation position at deposition",
    ],
    faqs: [
      {
        question: "How does the economist handle a replacement job the employee has not yet found?",
        answer:
          "By stating a reasonable period to find comparable work based on the employee's age, occupation, and local job market, and by applying replacement earnings from that point. The report shows the result under alternative periods and updates when the employee finds work.",
      },
      {
        question: "Why does the economist ask for the pension plan documents rather than the employee's benefit statement?",
        answer:
          "Because the benefit statement shows the accrued benefit at termination, while the plan documents contain the formula, the vesting schedule, and the early retirement provisions that determine what the employee would have received with continued service. The loss is the difference between the two benefit streams, and it cannot be valued without the formula. The employer holds the documents, so the request goes through discovery.",
      },
      {
        question: "How is the damages period set in the engagement?",
        answer:
          "Counsel states the period the claim covers and whether front pay is sought; the economist supports the length of any front pay period with the employee's age, occupation, tenure, and the job market evidence, and shows the result under alternatives. Fixing the period at retention keeps the report and the pleadings aligned.",
      },
    ],
    sources: refsToSources(["BLS_CPS", "BLS_ECEC", "TREASURY_YIELD"]),
  },
  {
    stage: "retaining",
    caseTypeSlug: "commercial-contract-dispute",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-09-02",
    intro:
      "Retaining an economist in a commercial contract dispute requires a scope that names the damages measure the claim relies on: lost profits over a defined period, reliance costs, or the value of a destroyed business line. The engagement letter should state the damages period, the discount rate convention counsel expects the venue to accept, and the records the business will produce, including the general ledger detail that separates incremental costs from fixed costs. The conflict check should extend to affiliated companies and the counterparty's affiliates.",
    checklist: [
      "Run the conflict check on the parties and their affiliates",
      "State the damages measure and period so the analysis fits the claim",
      "Request financial statements, tax returns, general ledger detail, and management reports",
      "Obtain the contract, amendments, and pre-dispute projections or budgets",
      "Document the business's actions after the breach to replace the lost volume",
    ],
    questionsToAsk: [
      "How do you establish but-for revenue when the contract had variable volume?",
      "Which costs do you treat as incremental, and how do you support that treatment from the ledger?",
      "How do you treat replaced revenue and avoided costs?",
      "What discount rate do you apply to future lost profits, and why?",
    ],
    timeline: "About one week for retention and the records request, then two to four weeks of analysis after the financial records arrive, then one to two weeks for the draft and final report.",
    requiredDocuments: [
      "The contract, amendments, and performance correspondence",
      "Financial statements and tax returns for several years before and after the breach",
      "General ledger detail and management reports for the affected revenue and costs",
      "Pre-dispute projections, budgets, and business plans",
      "Records of replacement business and post-breach results",
    ],
    pitfalls: [
      "Retaining for lost profits without the general ledger detail needed to separate incremental costs",
      "Leaving the damages period undefined, so the analysis and the pleadings diverge",
      "Withholding post-breach results, which the opposing side will obtain and use to show replaced revenue",
    ],
    faqs: [
      {
        question: "Why does the economist need the general ledger rather than the financial statements alone?",
        answer:
          "Because the financial statements aggregate costs, and the lost profits analysis depends on which costs would have been incurred to earn the lost revenue. The ledger shows cost behavior by account and period, which supports the incremental cost treatment the opposing side will test.",
      },
      {
        question: "How long does a lost profits report take?",
        answer:
          "About a week for retention and the records request, then several weeks of analysis after the financial statements, general ledger detail, and pre-dispute projections arrive, then a draft and final report. The account-level cost analysis is the longest step, and it moves faster when the business exports the ledger detail rather than summaries. Post-breach results should be produced at the same time.",
      },
      {
        question: "What does the engagement letter say about the discount rate?",
        answer:
          "That the economist will select a rate reflecting the risk the lost profits would have carried, state its basis, and show the result under the alternative conventions the venue may accept. Counsel should flag any convention the court has applied in similar matters. Agreeing on how the rate will be presented avoids a late dispute over the method.",
      },
    ],
    sources: refsToSources(["AICPA_SSVS1", "TREASURY_YIELD", "NAFE_JFE"]),
  },
  {
    stage: "retaining",
    caseTypeSlug: "partnership-and-shareholder-dispute",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-09-02",
    intro:
      "Retaining an economist in a partnership or shareholder dispute means engaging a valuation that follows the agreements and the claim: the valuation date, the standard of value, any buyout formula, and the purpose of the valuation are stated in the engagement letter before the analysis starts. The records request covers several years of financial statements, tax returns, general ledger detail, owner compensation, and related-party transactions, because normalizing those items is what converts the company's books into the earnings a valuation can rely on.",
    checklist: [
      "Run the conflict check on the company, each owner, and counsel",
      "State the valuation date, standard of value, interest to be valued, and purpose in the engagement letter",
      "Request financial statements, tax returns, general ledger detail, and budgets or forecasts",
      "Obtain owner compensation records, related-party transaction records, and distribution histories",
      "Provide the governing agreements, prior valuations, and any offers or transactions in the equity",
    ],
    questionsToAsk: [
      "How do you document the normalization adjustments so each can be examined?",
      "How do you weigh the income, market, and asset approaches for this company?",
      "How do you address discounts for lack of control and marketability under the standard the claim requires?",
      "How do you quantify diverted distributions or excess compensation as a separate figure?",
    ],
    timeline: "About one week for retention and the records request, then three to six weeks of analysis after the financial records arrive, then one to two weeks for the draft and final report.",
    requiredDocuments: [
      "Governing agreements, amendments, and buy-sell provisions",
      "Financial statements and tax returns for several years around the valuation date",
      "General ledger detail, owner compensation records, and related-party transaction records",
      "Budgets, forecasts, and prior valuations or transactions in the equity",
    ],
    pitfalls: [
      "Engaging the valuation before the standard of value is fixed, so the report must be redone under a different standard",
      "Withholding related-party and compensation records, which the opposing valuation will obtain and use",
      "Asking for a value without a purpose statement, which the opposing side will characterize as advocacy",
    ],
    faqs: [
      {
        question: "What does the valuation report contain?",
        answer:
          "A statement of the interest valued, the date, the standard and premise of value, the purpose, the sources relied on, the normalization adjustments, the approaches applied and their reconciliation, and the conclusion. Each step is documented so the opposing valuation can be compared to it item by item.",
      },
      {
        question: "What should counsel confirm before the valuation engagement is signed?",
        answer:
          "The interest to be valued, the valuation date, the standard and premise of value the claim requires, and the purpose of the valuation, all drawn from the governing agreements and the pleadings. Each of those shapes the method, and a change after the analysis starts means redoing date-specific work. The engagement letter records them so the report can state them on its first page.",
      },
      {
        question: "How long does a valuation take?",
        answer:
          "About a week for retention and the records request, then several weeks of analysis after the financial statements, general ledger detail, and owner compensation records arrive, then a draft and final report. Normalizing several years of statements and gathering market data for the rate are the longest steps. A company with related-party transactions to unwind takes longer than one with clean books.",
      },
    ],
    sources: refsToSources(["AICPA_SSVS1", "NACVA_STANDARDS", "FRCP_26"]),
  },
  {
    stage: "retaining",
    caseTypeSlug: "divorce-and-marital-dissolution",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-09-02",
    intro:
      "Retaining an economist in a divorce or marital dissolution matter involves a scope that may include a business valuation, an income determination for support, a tracing of separate and marital property, and a lifestyle analysis, each with its own records. The engagement letter should state which are included, the valuation date the framework requires, and whether the economist is retained by one party or jointly. The records request reaches the business's general ledger and the parties' personal financial statements, because the personal expenses run through the business affect both the valuation and the income figure.",
    checklist: [
      "Run the conflict check on both spouses, the business, and counsel",
      "State the services in scope: valuation, income determination, tracing, lifestyle analysis",
      "Confirm the valuation date and the goodwill treatment the framework requires",
      "Request the business's financial statements, tax returns, and general ledger detail",
      "Request personal tax returns, bank and brokerage statements, and loan applications",
    ],
    questionsToAsk: [
      "How do you present income for support when the business pays personal expenses of the owner spouse?",
      "How do you separate personal goodwill from enterprise goodwill?",
      "What do you need to trace separate property through commingled accounts?",
      "Can you serve as a joint neutral expert, and how does that change the engagement?",
    ],
    timeline: "About one week for retention and the records request, then three to six weeks of analysis after the business and personal records arrive, then one to two weeks for the draft and final report.",
    requiredDocuments: [
      "Business financial statements, tax returns, and general ledger detail",
      "Personal tax returns, bank, brokerage, and retirement account statements",
      "Loan applications and personal financial statements submitted to lenders",
      "Documents establishing the acquisition and source of assets claimed as separate property",
    ],
    pitfalls: [
      "Retaining the economist without the general ledger, which is where personal expenses paid by the business appear",
      "Confusing the valuation date with the separation date when the framework distinguishes them",
      "Omitting the lifestyle analysis when the support claim depends on the marital standard of living",
    ],
    faqs: [
      {
        question: "Why do loan applications matter in a divorce engagement?",
        answer:
          "Because a personal financial statement submitted to a lender states the owner's income and the business's value as the owner represented them at the time. When those representations differ from the positions taken in the divorce, the economist can address the difference and the fact finder can weigh it.",
      },
      {
        question: "What changes when the economist is retained as a joint neutral?",
        answer:
          "The engagement letter names both parties, the records request goes to both, and the report is delivered to both at once. The method is the same as in a one-sided engagement, but the economist communicates through both counsel and does not consult privately with either side about strategy. Courts often give a joint report more weight, and it can narrow the dispute to a few adjustments.",
      },
      {
        question: "How is the cost of a divorce engagement controlled?",
        answer:
          "By scoping the services separately: the valuation, the income determination, the tracing, and the lifestyle analysis each have their own records and can be authorized in stages. Tracing in particular grows with the number of accounts and years, so counsel should decide early whether the separate property claim justifies it. The engagement letter states the fee basis for each service.",
      },
    ],
    sources: refsToSources(["AICPA_SSVS1", "NACVA_STANDARDS", "BLS_CPS"]),
  },
  {
    stage: "retaining",
    caseTypeSlug: "fraud-and-embezzlement",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-09-02",
    intro:
      "Retaining an economist or forensic accountant in a fraud or embezzlement matter means agreeing on the period to be reconstructed, the mechanisms suspected, whether the funds are to be traced forward, and the form the result must take: a civil damages figure, a restitution figure, or both. The records request is broad and immediate, because bank records, the general ledger, and supporting documents are the reconstruction, and the engagement letter should address privilege and the chain of custody for records the expert receives.",
    checklist: [
      "Run the conflict check on the victim entity, the suspected individuals, and counsel",
      "State the period, the suspected mechanisms, and whether tracing is in scope",
      "Request bank statements, cancelled checks, wire records, and the general ledger for the full period",
      "Obtain vendor files, payroll registers, invoices, and approval records",
      "Address privilege, chain of custody, and how records will be received and stored",
    ],
    questionsToAsk: [
      "How do you organize the reconstruction so each transaction ties to a bank record or third-party document?",
      "How do you handle periods for which records are missing or destroyed?",
      "How do you present the direct loss, consequential losses, and traced assets separately?",
      "How do you coordinate with a parallel criminal proceeding or an insurance claim?",
    ],
    timeline: "About one week for retention and the records request, then three to eight weeks of reconstruction depending on the length of the scheme and the volume of transactions, then one to two weeks for the draft and final report.",
    requiredDocuments: [
      "Bank statements, cancelled checks, and wire and deposit records for the period",
      "General ledger detail, payroll registers, and vendor master files",
      "Invoices, approvals, and supporting documents for the suspected transactions",
      "Records of consequential effects and any insurance or restitution correspondence",
    ],
    pitfalls: [
      "Limiting the records request to the internal books, which the scheme may have altered",
      "Scoping the period too narrowly, so the reconstruction stops where the scheme began",
      "Failing to address chain of custody, which the opposing side raises to challenge the reconstruction",
    ],
    faqs: [
      {
        question: "How does the expert deal with records the suspected individual controlled?",
        answer:
          "By confirming every amount against records the individual could not alter: bank statements, cancelled checks, and third-party documents. The internal books are used to map the mechanism, but the loss figure rests on the external records so it does not depend on the internal books.",
      },
      {
        question: "How does the engagement handle privilege and a possible criminal referral?",
        answer:
          "The expert is retained through counsel so the work product is prepared at counsel's direction, and the engagement letter addresses how records are received, logged, and stored. If a referral to law enforcement or an insurance claim is expected, counsel decides what is shared and when. The reconstruction is built so it can serve either proceeding without being redone.",
      },
      {
        question: "How long does a reconstruction take?",
        answer:
          "About a week for retention and the records request, then several weeks of transaction-level work depending on the length of the scheme and the volume of activity, then a draft and final report. Bank records that arrive in electronic form move faster than paper statements, and the schedule lengthens for each account and year added. A preliminary estimate can be provided before the full schedule is complete.",
      },
    ],
    sources: refsToSources(["ACFE", "FRCP_26", "FRE_702"]),
  },
  {
    stage: "retaining",
    caseTypeSlug: "product-liability",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-09-02",
    intro:
      "Retaining an economist in a product liability matter follows the injury or death engagement pattern, with attention to the claimant's circumstances. For a child or student the scope covers lost earning capacity built from educational attainment and occupational data; for a homemaker or retiree it centers on household services and any lost income or support; for a worker it covers the full earnings, benefits, and household components. The scope should name the sources of post-injury capacity and future care, and the records request should reach the school, employer, or household as the claimant's situation requires.",
    checklist: [
      "Run the conflict check on the parties, manufacturers, distributors, and counsel",
      "Scope the components to the claimant's circumstances",
      "Request the earnings, school, or household records that define the but-for path",
      "Identify the sources of the post-injury capacity opinion and any life care plan",
      "Confirm the disclosure deadline and format",
    ],
    questionsToAsk: [
      "How do you support the educational attainment assumption for a child claimant?",
      "How do you document household services for a homemaker with no wage history?",
      "How do you value the lost support a retired claimant provided to others?",
      "How do you handle a life expectancy opinion that differs from the tables?",
    ],
    timeline: "About one week for retention and the records request, then two to four weeks of analysis after the records arrive, then one to two weeks for the draft and final report.",
    requiredDocuments: [
      "Tax returns and wage records, or school and training records for a child or student",
      "Household composition and the claimant's pre-injury role in the home",
      "Medical opinions on work restrictions and life expectancy",
      "The life care plan or treating recommendations for future care, if any",
      "Benefit plan documents for any prior employment",
    ],
    pitfalls: [
      "Applying an adult wage-earner template to a child, homemaker, or retiree claimant",
      "Asserting an educational path for a child without the family and school record to support it",
      "Leaving future care unsourced until the deadline",
    ],
    faqs: [
      {
        question: "How does the economist document a homemaker's household services?",
        answer:
          "From the household's composition, the claimant's pre-injury schedule and tasks, time-use data for comparable households, and local replacement wage rates for each category of work. The report shows hours, rates, and present value by category so the fact finder can see how the figure was built.",
      },
      {
        question: "What records replace the earnings history for a claimant without one?",
        answer:
          "For a child or student, school records, standardized testing, the family's educational history, and any training or work already begun; for a homemaker, the household's composition and a documented account of the claimant's tasks and schedule; for a retiree, the sources of income and support and the household work performed. The economist's records list is tailored to the claimant at retention.",
      },
      {
        question: "How is the engagement coordinated with the other experts in a product case?",
        answer:
          "The scope names who supplies the post-injury capacity opinion, any life care plan, and any life expectancy opinion, and it sets the economic report deadline after those are due. Liability experts on the product itself are not part of the economic engagement. The engagement letter should provide for a supplemental valuation if the care projection changes.",
      },
    ],
    sources: refsToSources(["BLS_ATUS", "CENSUS_ACS", "BLS_OES"]),
  },
  {
    stage: "retaining",
    caseTypeSlug: "tax-and-transfer-pricing-dispute",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-10-05",
    dateModified: "2026-10-05",
    intro:
      "Retaining an economist in a tax or transfer pricing dispute means fixing the transactions, the years, the entities, and the forum before the analysis begins, because each changes the record the economist needs and the form the report must take. The conflict check runs across the group's affiliates and the opposing parties, the records request starts with the intercompany agreements and the documentation, and the schedule is set by the forum: the examination or appeals timetable, the Tax Court's pretrial order, or the civil court's disclosure deadlines.",
    checklist: [
      "Run the conflict check across the group's affiliates, the opposing parties, and any earlier work on the group's documentation",
      "Define the controlled transactions, the years, and the entities the analysis covers",
      "Decide whether the engagement is consulting work, a disclosed report, or both",
      "Send the intercompany agreements, the documentation, and the legal-entity financial statements with the engagement letter",
      "Agree on the report deadline from the forum's schedule",
    ],
    questionsToAsk: [
      "Have you or your firm prepared documentation for this group or any of its affiliates?",
      "Which records do you need for the functional analysis beyond the documents already produced?",
      "Which sources of company financial data and license agreements will the comparables search draw on?",
      "How will you coordinate with any valuation or damages expert whose figures depend on your result?",
    ],
    timeline: "About two weeks for retention and the first records transfer. The functional analysis and the comparables work follow once the agreements, the documentation, and the ledger detail are in hand.",
    requiredDocuments: [
      "Intercompany agreements and amendments, with the transfer pricing documentation for each year",
      "Legal-entity and segmented financial statements and general ledger detail",
      "Tax returns and information returns reporting related-party transactions",
      "Organization charts and the names of the people who ran each function, for interviews",
    ],
    pitfalls: [
      "Retaining the firm that prepared the documentation as the testifying expert without weighing what it will have to defend",
      "Leaving the transactions and years in scope undefined, so the records request and the cost estimate drift",
      "Producing the documentation without the agreements and the ledger detail, without which the delineation cannot be built",
    ],
    faqs: [
      {
        question: "How is the scope of a transfer pricing engagement set?",
        answer:
          "By the transactions, years, entities, and forum at issue. A single transaction type tested over a few years with sound documentation is the narrowest scope; several transaction types, contested intangibles, a comparables search built from the ground up, or parallel tax and civil proceedings widen it. The engagement letter states the scope and the fee basis for each phase so counsel can see what each part costs.",
      },
      {
        question: "What does the conflict check cover in a transfer pricing matter?",
        answer:
          "Every company in the group, the opposing parties, and any affiliate whose results the analysis will touch, together with any earlier work on the group's documentation or its advance pricing agreements. Because a multinational group can have many affiliates, the check is run on the entity list counsel provides before any records are exchanged.",
      },
      {
        question: "Can consulting work become a disclosed report later?",
        answer:
          "Yes. Many engagements begin as consulting work that tests the documentation and the opposing position, and become a disclosed report once counsel decides the economic analysis will be presented. The scope and the form of the work product are set at retention and can be changed as the case develops, subject to the forum's disclosure rules.",
      },
    ],
    sources: refsToSources(["TREAS_REG_1_482_1", "IRS_TP_DOCUMENTATION_FAQS", "FRCP_26"]),
  },
  {
    stage: "retaining",
    caseTypeSlug: "intellectual-property-infringement",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-10-06",
    dateModified: "2026-10-06",
    intro:
      "Retaining an economist in an intellectual property case means fixing the rights, the accused products, the remedies, and the court's schedule before the analysis begins, because each changes the records the economist needs and the report the court will receive. The conflict check runs across the parties, their affiliates, and the licensees whose agreements the analysis will read; the records request starts with the accused products' sales and cost data and the licenses; and the schedule is set by the court, which in a patent case usually ties the expert reports to its construction of the claims.",
    checklist: [
      "Run the conflict check across the parties, their affiliates, and the licensees whose agreements the analysis will rely on",
      "Define the rights, the accused products, the remedies sought, and the damages period the analysis covers",
      "Confirm the protective order's terms for the economist and staff before any confidential data is sent",
      "Send the licenses, the sales and cost data produced so far, and the infringement contentions with the engagement letter",
      "Agree on the report deadline from the scheduling order and the claim construction schedule",
    ],
    questionsToAsk: [
      "Have you or your firm worked for either party, its affiliates, or the licensees in the record?",
      "Which technical and survey experts will you rely on, and for which inputs?",
      "How will you obtain comparable licenses beyond those the parties produce?",
      "How will the analysis change if the court construes the claims more narrowly than we expect?",
    ],
    timeline: "About two weeks for retention, the protective order acknowledgment, and the first records transfer. The license and market analysis follows once the sales, cost, and license data are in hand.",
    requiredDocuments: [
      "The licenses to the rights in suit and to comparable technology, with the negotiation files and royalty reports",
      "Sales, pricing, and cost data for the accused products by product, period, and customer",
      "The owner's financial statements, capacity records, and sales data for its competing products",
      "The protective order and the scheduling order with the claim construction dates",
    ],
    pitfalls: [
      "Leaving the remedies and the accused products undefined, so the records request and the cost estimate drift",
      "Producing sales data without the cost detail needed to compute incremental profit or the infringer's deductible expenses",
      "Retaining the damages expert after the technical experts have formed their views on design-arounds and apportionment, so the inputs cannot be coordinated",
    ],
    faqs: [
      {
        question: "How is the scope of an intellectual property damages engagement set?",
        answer:
          "By the rights, the accused products, the remedies, and the court's schedule. A royalty for one patent and one product line with the licenses in hand is the narrowest scope; several patents or marks, lost profits or price erosion claims that require the market to be reconstructed, trade secrets valued one by one, or survey-based apportionment widen it. The engagement letter states the scope and the fee basis for each phase.",
      },
      {
        question: "Why does the protective order matter at retention?",
        answer:
          "Because the sales, cost, and license data the analysis rests on are usually produced under a protective order that limits who may see them, often to outside counsel and retained experts who sign an acknowledgment. The economist and the staff who will work with the data are identified and sign before it is sent, so the analysis is not delayed when the production arrives.",
      },
      {
        question: "Can consulting work become a disclosed report later?",
        answer:
          "Yes. Many engagements begin as consulting work that tests the other side's theory and the licenses in the record, and become a disclosed report once counsel decides the damages analysis will be presented. The scope and the form of the work product are set at retention and can be changed as the case develops, subject to the court's disclosure rules.",
      },
    ],
    sources: refsToSources(["PATENT_284", "DTSA_1836", "FRCP_26"]),
  },
  {
    stage: "retaining",
    caseTypeSlug: "trade-secret-and-unfair-competition",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    intro:
      "At retention, the scope should follow the claims rather than a single damages figure. State which wrongs the analysis covers, which customers or products are in dispute, which state's rules apply to each covenant, and which measures counsel wants computed in the alternative. The economist also needs to know who will define the secret and who will testify about how long an honest competitor would have needed to develop it, because the head start rests on that evidence. Access is the practical hurdle. Customer lists and margins are sensitive to both sides, so the protective order should name the economist and staff and say how the competitor's sales data may be used.",
    checklist: [
      "Clear conflicts for both companies, the departing employees, their new employer, and the major customers at issue",
      "Write the scope claim by claim, with the measures to be computed for each",
      "Name the technical witness who will support the development time and the identity of the secrets",
      "Arrange access under the protective order before requesting the competitor's customer data",
      "Set a date to freeze the list of disputed accounts, with a process for adding or dropping one",
    ],
    questionsToAsk: [
      "How will you decide which accounts belong in the claim, and what will you do with the doubtful ones?",
      "What will you need from a technical expert to support the length of the head start?",
      "How will your schedules show the total if one claim is dismissed?",
      "Have you worked for either company, the individuals, or the customers involved?",
    ],
    timeline: "One to two weeks to clear conflicts, sign the protective order, and transfer the first files. Account-level work begins when both sides' customer data are available.",
    requiredDocuments: [
      "The operative pleading and the identification of the trade secrets, if one has been served",
      "Customer-level sales, price, and cost data with a stable customer number",
      "The covenants, compensation plans, and separation agreements for each departing employee",
      "The protective order, the schedule, and any injunction already entered",
    ],
    pitfalls: [
      "Leaving the choice of governing law open until the draft report, when the measures may have to be rebuilt",
      "Giving the economist a list of lost customers without the customers that stayed",
      "Asking the economist to define the secret or to say how it was taken",
    ],
    faqs: [
      {
        question: "What should the engagement letter cover in a trade secret and unfair competition case?",
        answer:
          "The claims and the measures for each, the products and customers within scope, the period to be analyzed, and the assumptions counsel is supplying, such as which covenants are enforceable. It should also state the confidentiality terms, the deliverables, and the fee basis by phase. Because claims are often narrowed on motion, the letter should say that schedules will be built so that a dropped claim can be removed without starting again.",
      },
      {
        question: "Can one economist address both the lost profits and the defendant's gain?",
        answer:
          "Yes, and there is an advantage in it, because the two have to be reconciled to avoid counting the same sale twice. The economist uses the owner's records for the loss and the defendant's records for the gain, then compares them customer by customer. A separate technical witness still supports the nature of the information and the time it would have taken to develop independently.",
      },
    ],
    sources: refsToSources(["DTSA_1836", "UNIFORM_TRADE_SECRETS_ACT", "FRCP_26"]),
  },
  {
    stage: "retaining",
    caseTypeSlug: "business-interruption",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    intro:
      "Engagements in business interruption matters go well when the terms of the measurement are written down before the modeling begins. Counsel should give the economist the period to assume, or the alternatives, along with the definition of loss in the policy or the damages rule in the liability claim, and any waiting period, limit, or coinsurance term. The economist should say in the same exchange what will not be offered: an opinion on whether the event is covered or on what the policy means. Other witnesses need to be lined up early, since a construction or engineering expert supports the repair time and a forensic technology expert supports the outage in a cyber claim.",
    checklist: [
      "Put counsel's assumptions about dates, definitions, and policy terms in a written instruction",
      "Clear conflicts for the insured, the insurers and any participating reinsurers, the broker, and key suppliers",
      "Identify the witness who will support the reasonable length of the repair or system restoration",
      "Send financial data in native electronic form, not as printed statements",
      "Decide whether the work is for adjustment, appraisal, arbitration, or trial, because the report differs",
    ],
    questionsToAsk: [
      "Which alternatives for the restoration period will you model from the start?",
      "How will you separate the effect of our shutdown from what happened to the wider market?",
      "What will your schedules show if a coverage ruling removes part of the claim?",
      "Will you test expenses at the account level or by category, and why?",
    ],
    timeline: "One to two weeks to settle instructions and collect the first data. The analysis commonly takes several weeks more, with the longest wait usually for sales detail and repair evidence.",
    requiredDocuments: [
      "Written instructions from counsel on the period, the definition of loss, and any terms to be applied",
      "The general ledger, payroll register, and sales detail in electronic form",
      "Prior proofs of loss, adjuster worksheets, and payments received to date",
      "The engineering, construction, or technology reports that bear on the length of the outage",
    ],
    pitfalls: [
      "Asking the economist to interpret an endorsement that the parties dispute",
      "Omitting advance payments already received, so that the claim is overstated",
      "Retaining the economist and the construction expert on assumptions about timing that do not match",
    ],
    faqs: [
      {
        question: "What instructions should counsel give the economist in a business interruption matter?",
        answer:
          "The start and end dates to assume or the alternatives to model, the definition of the loss that governs, how make-up sales should be treated, and any waiting period, limit, or deductible to apply. The instructions belong in writing because they will be disclosed if the economist testifies, and because a reader should be able to see which parts of the result come from the law and which from the economic evidence.",
      },
      {
        question: "Which other experts does a business interruption economist depend on?",
        answer:
          "Usually the person who can say how long recovery should have taken. For property damage that is a construction or engineering expert, and for a cyber event it is a forensic technology specialist who can date the outage and each stage of restoration. An industry witness may support capacity or demand. The economist states each borrowed opinion and shows what happens to the loss if it changes.",
      },
    ],
    sources: refsToSources(["DUANE_READE", "CISA_RANSOMWARE_GUIDE", "FRCP_26"]),
  },
  {
    stage: "retaining",
    caseTypeSlug: "wage-and-hour-class-action",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    intro:
      "Retaining an economist in a wage and hour class case is largely a matter of agreeing on data, method, and stage. The stage matters because certification, mediation, and trial ask different questions: whether damages can be measured in common, what the exposure is likely to be, and what the class is owed. The engagement should name the systems to be produced, the fields required, and the person who can explain them, and it should settle early whether a sample or survey is likely, since a sound design takes time and may need the other side's cooperation or the court's approval. Counsel supplies the pay rules, the class definition, and the instruction on penalties.",
    checklist: [
      "Clear conflicts for the employer, its affiliates, staffing agencies, and the named plaintiffs",
      "State which stage the work serves and which claims it covers",
      "Agree on a data request with field names, formats, and the period needed",
      "Settle how employee identities will be protected in the files sent to the economist",
      "Decide who will design any sample or survey, and before what date",
    ],
    questionsToAsk: [
      "What sample size would you need for a margin of error the court is likely to accept?",
      "How will you handle duplicate, missing, or edited punches, and how will you document it?",
      "How will your damages method line up with each theory of liability we plan to certify?",
      "Who on your team will process the data, and can that work be reproduced by the other side?",
    ],
    timeline: "Two weeks for retention and the data request, then several weeks to receive, join, and validate the files. A survey or a stratified sample adds time for design, fieldwork, and review.",
    requiredDocuments: [
      "The class definition, the claims, and the certification schedule",
      "Punch, payroll, and human resources files with a common employee identifier",
      "The data dictionary and a contact who maintains each system",
      "Counsel's written statement of the pay rules, limitation periods, and penalties to apply",
    ],
    pitfalls: [
      "Drawing a sample from the employees who are easiest to reach",
      "Accepting files that cannot be joined because each system uses a different employee number",
      "Settling the class definition without asking whether the data can identify its members",
    ],
    faqs: [
      {
        question: "What data should be requested first in a wage and hour class action?",
        answer:
          "Punch-level timekeeping with its edit history, payroll by pay period with earnings codes, and a roster with jobs, locations, and dates, all carrying the same employee identifier. A data dictionary should come with them. System logs that show activity are next, and are often the most perishable. A small test extract lets the economist find gaps and format problems before the full production is made.",
      },
      {
        question: "Should the economist be retained before class certification?",
        answer:
          "In most class cases, yes. Certification can turn on whether damages, and sometimes hours, can be shown by a method common to the class, and that method has to be more than a promise. The plaintiff's economist explains and tests the model on available data. The defense economist examines whether the pattern really is common and whether the model measures the harm the theory of liability describes.",
      },
    ],
    sources: refsToSources(["CFR_29_516", "COMCAST_BEHREND", "FRCP_23"]),
  },
  {
    stage: "retaining",
    caseTypeSlug: "post-acquisition-and-earn-out-dispute",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-12-24",
    dateModified: "2026-12-24",
    intro:
      "The engagement should be defined by role before it is defined by scope. An accountant appointed under the agreement as a neutral cannot also advise one of the parties, and an analyst who helps prepare a submission to the neutral may later be asked to testify in court on a warranty claim arising from the same books. Counsel should decide which of these the economist will do and record it in the engagement letter. Access is the second issue. After closing, the buyer holds the ledger, the staff, and the earn-out records, so a seller's economist depends on information rights in the agreement or on discovery, and a buyer's economist should expect every file reviewed to be requested.",
    checklist: [
      "State in the engagement letter whether the work is a party submission, consulting, or testimony",
      "Clear conflicts for buyer, seller, their sponsors and lenders, the auditors, and the firm that prepared the quality of earnings report",
      "Give written instructions on the order of accounting authority the agreement sets",
      "Identify the contractual right, or the discovery request, that will produce the post-closing ledger",
      "Ask who will address industry practice or operating decisions if the earn-out turns on them",
    ],
    questionsToAsk: [
      "Can you keep the adjustment work separate from the damages work if they go to different forums?",
      "How will you allocate shared costs if the agreement is silent on them?",
      "What would you need from the other side to recompute the earn-out metric from source records?",
      "Which valuation inputs from the deal would you adopt, and which would you test independently?",
    ],
    timeline: "About a week to agree on the role, the instructions, and the information request. A submission to an independent accountant is often due within weeks, while a warranty or earn-out report follows the court or arbitration schedule.",
    requiredDocuments: [
      "Counsel's instructions on the governing provisions, alleged breaches, and remedies to assume",
      "The closing workpapers and ledger detail in electronic form",
      "The buyer's deal model with its formulas intact, if it has been produced",
      "Any engagement terms or procedural rules for the independent accountant",
    ],
    pitfalls: [
      "Asking the independent accountant and a party's expert to answer the same question without noticing that their instructions differ",
      "Leaving the economist to decide what a consistency clause means",
      "Requesting only summary financial statements, which cannot show how a reserve was set",
    ],
    faqs: [
      {
        question: "Can the company's own auditor act as the economist in a post-acquisition dispute?",
        answer:
          "Usually another person is the better choice. The auditor may be a fact witness on the very statements in dispute and has independence obligations of its own. The economist can use the audit workpapers if they are produced, and can ask through counsel why a judgment was made, without having to defend that judgment as its author.",
      },
      {
        question: "What should an instruction letter say about accounting principles?",
        answer:
          "It should set out the order in which the agreement ranks them: any specific policies in the schedules, the target's past practice, and generally accepted principles. It should also say what to do when they conflict, or tell the economist to compute the item each way. That keeps a legal reading with counsel and lets the arithmetic be reviewed without reopening it.",
      },
    ],
    sources: refsToSources(["OSI_SYSTEMS", "CHICAGO_BRIDGE", "FRCP_26"]),
  },
  {
    stage: "retaining",
    caseTypeSlug: "shareholder-oppression",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-12-24",
    dateModified: "2026-12-24",
    intro:
      "Three instructions should be settled before a valuation begins: the standard of value, the valuation date, and the interest to be valued. An economist who chooses them alone has made legal decisions that the court may reverse, and the whole report can fall with them. Where the law is unsettled, the engagement should call for alternatives from the start, since adding a second date later usually means a second set of normalizing adjustments. The company's outside accountant seldom suits the expert role, having prepared the statements at issue and often having advised the controlling owners. Both sides will be working from the same ledger, so an early agreement on what is produced and in what form saves repeated requests.",
    checklist: [
      "Record the standard, the date or dates, and the percentage interest in the engagement letter",
      "Clear conflicts for the company, every owner, their families' businesses, and the company's lenders",
      "Decide whether forensic review of owner pay and related-party dealings is part of the same assignment",
      "Ask whether the court is likely to appoint its own appraiser and how the parties' experts would respond",
      "Arrange a site visit and a management interview, with ground rules agreed by counsel",
    ],
    questionsToAsk: [
      "At which point in your report will the owner's percentage be applied, and what comes after it?",
      "How will you find market pay for the jobs the controlling owners actually do?",
      "If the company refuses an interview, what will your report say about it?",
      "Can you show the price at two valuation dates without doubling the work?",
    ],
    timeline: "A valuation with forensic review often runs to a few months after the ledger and compensation records arrive. A single appraisal question takes less. Court-ordered appraisal schedules override both.",
    requiredDocuments: [
      "Counsel's written instructions on standard, date, discounts, and any adjustments to model",
      "General ledger detail, payroll, and owner expense records",
      "Leases, loans, and contracts between the company and the owners' other businesses",
      "Prior valuations, offers, and buy-sell calculations, whatever their purpose",
    ],
    pitfalls: [
      "Retaining a valuation analyst for the price and a separate accountant for owner pay, with no one reconciling the two",
      "Leaving the discount question out of the instructions until the reports are exchanged",
      "Instructing the economist to assume misconduct without saying which transactions are meant",
    ],
    faqs: [
      {
        question: "Can both owners agree on one appraiser?",
        answer:
          "They can, and for a company with sound records it may resolve the matter faster. The parties should agree in writing on the standard, the date, discounts, access to records, and whether the result binds them. If they cannot agree on those points, the appraiser will be left to choose, and the losing side will attack the choice. Each party may still want an adviser to review the draft.",
      },
      {
        question: "What access to the company should a minority owner's economist expect?",
        answer:
          "Enough to test the earnings and no more than the court orders. That usually means ledger detail, tax returns, payroll for the owners, related-party contracts, and a chance to question management. Customer names and pricing may be produced under a confidentiality order, particularly if the departing owner might compete. A refusal should be documented when it happens, along with the assumption used in place of the missing record.",
      },
    ],
    sources: refsToSources(["AICPA_SSVS1", "NACVA_STANDARDS", "FRCP_26"]),
  },
  {
    stage: "retaining",
    caseTypeSlug: "franchise-and-dealership-termination",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-12-24",
    dateModified: "2026-12-24",
    intro:
      "In a termination case much of the best evidence sits with the other side. The franchisor or manufacturer holds system averages, results for nearby units, closure rates, and its own forecast for the territory, and the operator holds the unit's true costs. An economist retained early can write requests that name the reports each system produces. The engagement letter should record the end dates to model, whether renewal is to be assumed or shown as an alternative, and whether the assignment covers one unit or a development agreement for several. Settle too whether an industry witness will speak to what a replacement brand would have accepted.",
    checklist: [
      "Set the base end date and each alternative in writing, with counsel's reason for each",
      "Clear conflicts across the brand, its parent, neighboring operators, lenders, and landlords",
      "Request comparable-unit results by age, size, and market under a protective order",
      "Decide whether unopened units under a development agreement are in the assignment",
      "Arrange access to the operator's bookkeeper and to the point-of-sale vendor",
    ],
    questionsToAsk: [
      "Which comparable units would you want, and how would you choose them without bias?",
      "How will you separate this unit from the owner's other stores in the books?",
      "Will you value the business, project the profit, or prepare both for counsel to choose from?",
      "What would you treat as reasonable replacement income for this operator?",
    ],
    timeline: "Two weeks to settle instructions and serve data requests. The wait for system-wide data, which often needs a protective order, usually sets the pace of the report.",
    requiredDocuments: [
      "Counsel's instructions on the termination date, term, renewal, and remedies",
      "Unit ledgers and payroll in electronic form for each location at issue",
      "The disclosure document and any earnings information given before the sale of the franchise",
      "Franchisor reports on comparable units, closures, and transfers",
    ],
    pitfalls: [
      "Requesting only system-wide averages, which can hide differences in age, rent, and market",
      "Leaving the owner's other businesses out of the data request when they share staff or space",
      "Assuming that unopened units would have performed like the best existing one",
    ],
    faqs: [
      {
        question: "Can the franchise disclosure document be used to project profits?",
        answer:
          "Only for what it says. Under the federal franchise rule a franchisor may include financial performance information if it has a reasonable basis, and one that includes none must say so. Where figures appear, they often cover sales rather than profit, or a selected group of units. The economist can use them as one benchmark, after checking which units were counted, and should rely first on the unit's own results.",
      },
      {
        question: "Should one economist handle several terminated units together?",
        answer:
          "It is usually efficient, provided each unit has its own schedule. Rent, labor, and competition differ by location, and a ruling may affect one termination notice and not another. Costs that served all units, such as an area manager, need one consistent allocation so they are neither dropped nor counted twice. A combined total can then be built from any set of units left in the case.",
      },
    ],
    sources: refsToSources(["FTC_FRANCHISE_436_5", "MAY_MARINE", "FRCP_26"]),
  },
  {
    stage: "retaining",
    caseTypeSlug: "construction-delay-and-disruption",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-12-24",
    dateModified: "2026-12-24",
    intro:
      "Retain the scheduling expert and the economist as a pair. If they work apart, the days in one report will not match the costs in the other, and the opposing side will exhibit the difference. Their instructions should name the same delay events, use the same data date for the schedule, and settle how concurrent periods will be labeled. The economist's own scope should say which cost categories are included and which forum's rule governs home office overhead. For a contractor, someone from the job must be available to explain cost codes, since the same code may hold work from several areas. For an owner or a surety, expect to work from an audit of the contractor's records and plan the access request early.",
    checklist: [
      "Give both experts one agreed list of events, dates, and affected activities",
      "State the governing law on home office overhead and any contractual daily rate",
      "Clear conflicts for the owner, designer, contractor, major subcontractors, sureties, and lender",
      "Agree on treatment of subcontractor claims that pass through the prime contractor",
      "Name the project manager or cost engineer who will explain the cost codes",
    ],
    questionsToAsk: [
      "How will your cost periods line up with the scheduling expert's delay windows?",
      "What would make you decide against using a measured mile on this job?",
      "Which company overhead accounts would you remove before any allocation?",
      "How will you handle labor hours that no one coded to a task?",
    ],
    timeline: "One to two weeks for scope and data requests. The productivity work is slowest, because payroll, quantities, and daily reports have to be matched by task, and it often has to wait for the schedule analysis to define the affected periods.",
    requiredDocuments: [
      "The scheduling expert's event list and preliminary delay windows",
      "Payroll, job cost, and quantity data in native form, with a cost code dictionary",
      "Company overhead ledgers and total billings for the full contract period",
      "Contract provisions on overhead, equipment rates, audit rights, and claims",
    ],
    pitfalls: [
      "Letting the scheduling and cost experts label concurrent delay differently",
      "Accepting a rental-rate manual for equipment the contractor owns without asking whether the contract allows it",
      "Leaving subcontractor costs to arrive as lump sums with no support",
    ],
    faqs: [
      {
        question: "Can an owner's economist audit the contractor's overhead claim?",
        answer:
          "Often, if the contract grants audit rights or the records are produced in discovery. The review looks at which accounts are in the overhead pool, whether some costs were also billed to the job, and how total billings were measured. It also asks what other work the company won during the delay. The request should cover the full contract period, since a partial period can distort the allocation.",
      },
      {
        question: "Who should measure lost productivity, the economist or an industry expert?",
        answer:
          "They may share it. An industry expert can say whether two tasks are truly alike and which site conditions slowed the crews. The economist can assemble the hours and quantities, test whether the difference is larger than ordinary variation, and price the result. One qualified witness may be able to do both. The report should show who made each judgment, so that neither is left defending the other's.",
      },
    ],
    sources: refsToSources(["SOLLITT_US", "WICKHAM_FISCHER", "FRCP_26"]),
  },
  // ── Preparing for Deposition ──────────────────────────────────
  {
    stage: "preparing-deposition",
    caseTypeSlug: "personal-injury",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-09-02",
    intro:
      "Preparing an economist for deposition in a personal injury matter means walking through the report the way opposing counsel will: the earnings base, the worklife assumption, the wage growth rate, the discount rate, the post-injury path, the fringe benefit rate, the household services hours and wage rates, and the growth rate applied to future care. Each assumption should be tied to a stated source and the report should show the result under alternatives, so the economist can explain what moves the number without conceding that the number is arbitrary. Counsel should also confirm that the economist's inputs match the current medical and work-capacity opinions.",
    checklist: [
      "Review the report section by section and confirm every assumption has a stated source",
      "Confirm the post-injury path matches the latest work-capacity and medical opinions in the record",
      "Prepare the economist to explain the worklife, growth, and discount choices and the sensitivity ranges",
      "Assemble the file the economist relied on and the list of materials considered for production",
      "Review the opposing economist's report, if served, for the assumptions that differ",
    ],
    questionsToAsk: [
      "Which of your assumptions moves the number most, and how do you support it?",
      "How does the result change if the worklife or the discount rate is set at the opposing economist's values?",
      "What did you rely on for the post-injury earnings path, and what happens if that opinion changes?",
      "Which items in the report came from other experts, and did you check them for internal consistency?",
    ],
    timeline: "One to two preparation sessions in the two weeks before the deposition, after the report and the reliance materials are final.",
    requiredDocuments: [
      "The final report with its tables and the sources for each assumption",
      "The complete reliance file and the list of materials considered",
      "The current medical, work-capacity, and care opinions",
      "The opposing economist's report and any prior testimony by the economist on the same questions",
    ],
    pitfalls: [
      "Serving a report whose inputs predate a changed work-capacity opinion, which the deposition exposes",
      "Presenting a single figure with no sensitivity analysis, so every assumption looks like advocacy",
      "Leaving the fringe benefit and household services components unsupported while the earnings component is fully sourced",
    ],
    faqs: [
      {
        question: "What are the most common attacks on an economic damages report at deposition?",
        answer:
          "That the earnings base is inflated by an unusual year, that the worklife is too long, that wage growth is too high or the discount rate too low, that the post-injury path ignores what the person can do, and that household services or benefits are double counted. A report that states each assumption, sources it, and shows alternatives meets each attack on its own terms.",
      },
      {
        question: "What must be produced from the economist's file before the deposition?",
        answer:
          "Typically the report, the materials considered, the data sources relied on, the fee arrangement, and any list of prior testimony the disclosure rules require, subject to the protections counsel has confirmed for draft reports and attorney communications. The economist should keep the reliance file organized from the start so production is a copy rather than a reconstruction. Counsel reviews it before it goes out.",
      },
      {
        question: "How much preparation time does the economist need?",
        answer:
          "One or two sessions in the two weeks before the deposition, after the report and the reliance file are final and the opposing report has been read. The sessions cover the assumptions most likely to be attacked, the sensitivity tables, and the sources of the inputs taken from other experts. Preparation that starts after a changed medical opinion is discovered is too late.",
      },
    ],
    sources: refsToSources(["SKOOG_CIECKA_KRUEGER_2011", "TREASURY_YIELD", "FRCP_26"]),
  },
  {
    stage: "preparing-deposition",
    caseTypeSlug: "wrongful-death",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-09-02",
    intro:
      "Deposition preparation in a wrongful death matter concentrates on the assumptions that scale the whole report: the personal consumption deduction, the worklife and life expectancy applied to the decedent, the wage growth and discount rates, and the hours and wage rates behind household services. Opposing counsel will test whether consumption was drawn from household expenditure data appropriate to the household's size and income, whether the decedent's earnings history supports the base, and whether the survivors' account of household services was documented rather than assumed. The economist should be ready to explain each choice and show the result under alternatives.",
    checklist: [
      "Review the consumption approach and confirm it fits the household's size and income",
      "Confirm the earnings base against the tax returns and the worklife against the decedent's age, education, and history",
      "Verify that household services rest on the survivors' documented account and time-use data",
      "Prepare the economist to explain the framework's treatment of each survivor's loss",
      "Assemble the reliance file and review the opposing economist's assumptions",
    ],
    questionsToAsk: [
      "How did you derive the consumption percentage, and how does it change with household size?",
      "What worklife did you apply, and how does the result change under a shorter one?",
      "How did you document the decedent's household services, and what wage rates did you apply?",
      "Which of your inputs came from the survivors and how did you verify them?",
    ],
    timeline: "One to two preparation sessions in the two weeks before the deposition, after the report and the reliance materials are final.",
    requiredDocuments: [
      "The final report and the sources behind consumption, worklife, growth, and discount",
      "The survivor questionnaires or interview notes on household services and support",
      "The decedent's earnings and benefit records",
      "The opposing economist's report",
    ],
    pitfalls: [
      "Applying a consumption rate from a household of a different size or income level",
      "Presenting household services without documentation of the decedent's actual role",
      "Ignoring the framework's treatment of consumption, which the opposing economist will apply if the report does not",
    ],
    faqs: [
      {
        question: "Why is personal consumption the most contested assumption?",
        answer:
          "Because it is subtracted from the entire earnings stream, so a small change in the percentage moves the whole figure. The economist supports the rate with household expenditure data matched to the household's size and income and explains why that match is appropriate, and the report shows the result under alternative rates.",
      },
      {
        question: "How does the economist handle a question about the decedent's health or habits?",
        answer:
          "By pointing to the life expectancy and worklife inputs in the report and their sources. Where the record contains a medical opinion on the decedent's life expectancy, the economist applied it; where it does not, the general population tables were used and the report says so. The economist does not offer a medical view of the decedent's health.",
      },
      {
        question: "What if the survivors' account of household services changes at their own depositions?",
        answer:
          "The economist revises the hours and issues a supplemental calculation, and the preparation session should cover what the report would show under the revised account. The report ties the household services figure to the survivors' documented statements and time-use data, so a change traces to a specific input rather than undermining the method.",
      },
    ],
    sources: refsToSources(["BLS_CEX", "NCHS_LIFE_TABLES", "SKOOG_CIECKA_KRUEGER_2011"]),
  },
  {
    stage: "preparing-deposition",
    caseTypeSlug: "medical-malpractice",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-09-02",
    intro:
      "Deposition preparation in a medical malpractice matter turns on the two paths and the apportionment between them. Opposing counsel will press the economist on whether the but-for path reflects the outcome the patient would have had absent the alleged negligence rather than full health, whether the underlying condition's own effect on earnings and life expectancy was accounted for, and whether the future care valued is incremental to the injury. The economist should be able to point to the causation and treating opinions for each input, explain what was taken as given, and show the result under alternative apportionment assumptions.",
    checklist: [
      "Confirm the but-for path in the report matches the causation opinion on the expected outcome with proper care",
      "Verify that only incremental future care was valued and that each item ties to a plan line or treating recommendation",
      "Prepare the economist to explain the treatment of the pre-existing condition's own effect on earnings and life expectancy",
      "Review the sensitivity analysis under alternative apportionment assumptions",
      "Assemble the reliance file and the opposing report",
    ],
    questionsToAsk: [
      "Which medical opinion defines the but-for path, and what did you take as given from it?",
      "How did you separate incremental care from the care the underlying condition would have required?",
      "How does the result change under the opposing side's causation and life expectancy positions?",
      "What did you rely on for the post-injury earnings path?",
    ],
    timeline: "One to two preparation sessions in the two weeks before the deposition, after the causation opinions and the report are final.",
    requiredDocuments: [
      "The final report and the causation and treating opinions it relies on",
      "The life care plan or treating recommendations with incremental items identified",
      "The earnings and benefit records",
      "The opposing economist's report",
    ],
    pitfalls: [
      "Comparing the injured path to full health, which overstates the loss and is the first point opposing counsel makes",
      "Valuing the full life care plan when only part of it is incremental to the injury",
      "Leaving life expectancy to the general tables when the medical opinions address the underlying condition",
    ],
    faqs: [
      {
        question: "How does the economist handle a dispute between medical experts about the expected outcome?",
        answer:
          "By stating which opinion the report relies on and showing the result under the alternative. The economist does not resolve the medical dispute; the report makes the effect of each position visible so the fact finder can apply whichever it accepts.",
      },
      {
        question: "What should the economist produce as reliance materials in a malpractice case?",
        answer:
          "The causation and treating opinions relied on for the but-for path, the life care plan or treating recommendations with the incremental items identified, the earnings and benefit records, and the data sources for growth, discount, and life expectancy. Because the report rests on medical opinions, the file should show which opinion supports each input. Counsel reviews the production before it goes out.",
      },
      {
        question: "When should the economist's deposition be scheduled?",
        answer:
          "After the causation and treating experts have been deposed, so the economist's inputs are settled and the questioning can focus on the valuation. A deposition taken before the medical opinions are final invites questions the economist can answer only conditionally, and a later supplemental report may reopen the examination.",
      },
    ],
    sources: refsToSources(["CDC_LIFE_TABLES", "BLS_CPI_MEDICAL", "FRE_702"]),
  },
  {
    stage: "preparing-deposition",
    caseTypeSlug: "motor-vehicle-accident",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-09-02",
    intro:
      "Deposition preparation in a motor vehicle accident matter follows the report's structure: the earnings history and the base drawn from it, the dates out of work and the return, the post-injury path and its source, the fringe benefit rate, household services, and the growth and discount assumptions applied to each stream. Opposing counsel will look for an earnings base inflated by overtime or an unusual year, a return to work the report treats as a permanent loss without a supporting opinion, and household services hours that exceed the time-use data. The economist should be ready to explain each choice from the record.",
    checklist: [
      "Confirm the earnings base against the tax returns and explain any overtime or unusual year",
      "Verify the dates out of work and the return against the employer's records",
      "Confirm the post-injury path is supported by a medical or work-capacity opinion",
      "Review the household services hours against time-use data and the person's documented role",
      "Assemble the reliance file and compare assumptions with the opposing report",
    ],
    questionsToAsk: [
      "Why did you select this earnings base, and how does the result change if the unusual year is excluded?",
      "What supports treating the reduced-earnings return to work as a continuing loss?",
      "How did you set the household services hours, and what wage rates did you apply?",
      "Which growth and discount rates did you apply, and what is the net effect?",
    ],
    timeline: "One to two preparation sessions in the two weeks before the deposition, after the report and the reliance materials are final.",
    requiredDocuments: [
      "The final report and its sources",
      "Tax returns, pay stubs, and the employer's attendance and return-to-work records",
      "The medical or work-capacity opinions the post-injury path relies on",
      "The opposing economist's report",
    ],
    pitfalls: [
      "Building the base on a peak overtime year without explaining why it is representative",
      "Treating a return to work as a permanent partial loss with no opinion in the record supporting the reduction",
      "Applying household services hours that exceed what time-use data and the person's schedule support",
    ],
    faqs: [
      {
        question: "What if the injured person's earnings recovered after the report was written?",
        answer:
          "The economist updates the post-injury path and issues a supplemental calculation. The engagement should anticipate updates, and the deposition preparation should cover what the report would show under the recovered earnings so the economist is not surprised by the question.",
      },
      {
        question: "How does the economist respond to a question about the person's own account of their limitations?",
        answer:
          "By distinguishing the inputs the report relies on from the inputs it does not. The post-injury path rests on the medical or work-capacity opinions and on actual post-injury earnings; the household services hours rest on the person's documented pre-injury role and time-use data. The economist can explain how the result changes if a different limitation is assumed, without adopting the person's self-assessment as an opinion.",
      },
      {
        question: "What does the preparation session cover for a bounded past-loss claim?",
        answer:
          "The dates out of work and the employer records that support them, the pay rate applied, any overtime or second job in the base, and the treatment of benefits during the absence. The session is shorter than for a full projection, but the same rule applies: every number ties to a record the economist can identify on the spot.",
      },
    ],
    sources: refsToSources(["BLS_CPS", "BLS_ATUS", "TREASURY_YIELD"]),
  },
  {
    stage: "preparing-deposition",
    caseTypeSlug: "traumatic-brain-injury",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-09-02",
    intro:
      "Deposition preparation in a traumatic brain injury matter centers on the inputs the economist took from others and on how the components reconcile. Opposing counsel will ask where the post-injury work capacity came from, whether the earnings path for a young person rests on the record or on optimism, how attendant care and supervision hours in the life care plan relate to the household services claim, and which growth rate was applied to each care category. The economist should be able to name the source of every input, show that the components do not overlap, and explain the sensitivity of the total to the plan's largest items.",
    checklist: [
      "Confirm the source of the post-injury work capacity used in the report and that it matches the current opinion",
      "Verify the but-for path for a young person against school records, family history, and occupational data",
      "Reconcile attendant care and supervision hours in the plan with the household services claim",
      "Review the growth rates applied by care category and the sensitivity of the total to the largest plan items",
      "Assemble the reliance file and the opposing report",
    ],
    questionsToAsk: [
      "What did you rely on for the post-injury earning capacity, and did you form any opinion of your own on it?",
      "How did you avoid counting supervision hours in the plan and household services for the same time?",
      "How does the total change if the largest care items are removed or reduced?",
      "What supports the educational attainment assumption for a young claimant?",
    ],
    timeline: "One to two preparation sessions in the two weeks before the deposition, after the life care plan, the work-capacity opinion, and the report are final.",
    requiredDocuments: [
      "The final report and the item-level tables tying each valued item to the plan",
      "The neuropsychological, treating, and work-capacity opinions",
      "School records, earnings history, and family history for a young claimant",
      "The opposing economist's report",
    ],
    pitfalls: [
      "Letting the economist appear to have formed a work-capacity opinion, which invites a motion to limit the testimony",
      "Valuing supervision in the plan and household services for overlapping hours",
      "Applying one growth rate to every care category without explaining why",
    ],
    faqs: [
      {
        question: "How should the economist answer a question about what the injured person can still do?",
        answer:
          "By identifying the medical or vocational finding the report relied on and stating that the economist priced it rather than formed it. The economist can explain how the result changes under a different capacity assumption, but the capacity opinion itself belongs to the experts who prepared it.",
      },
      {
        question: "Should the economist's deposition follow the neuropsychologist's and the plan author's?",
        answer:
          "Yes. The economist's inputs come from those witnesses, and if their opinions shift at deposition the economic report changes with them. Scheduling the economist last lets the preparation session address the testimony actually given rather than the reports alone, and it keeps the economist from being asked to defend opinions that belong to others.",
      },
      {
        question: "What reliance materials matter most in a brain injury case?",
        answer:
          "The work-capacity and neuropsychological opinions, the life care plan with its item-level tables, the family's documentation of supervision and household hours, and the school or earnings records behind the but-for path. Because the components must reconcile, the file should also include the economist's worksheet showing how plan hours and household services were separated. That worksheet answers the double-counting question before it is asked.",
      },
    ],
    sources: refsToSources(["BLS_OES", "BLS_CPI_MEDICAL", "KUMHO_TIRE"]),
  },
  {
    stage: "preparing-deposition",
    caseTypeSlug: "spinal-cord-injury",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-09-02",
    intro:
      "Deposition preparation in a spinal cord injury matter focuses on the present value of the life care plan and the assumptions that drive it: the growth rate for each care category, the discount rate, the life expectancy applied, the replacement cycles for equipment and modifications, and the reconciliation of attendant care with household services. Because the plan is usually the largest component, opposing counsel will test whether the economist valued the plan as authored, whether the growth rates are supported by the medical price data appropriate to each category, and whether the life expectancy follows the medical opinion or the general tables.",
    checklist: [
      "Confirm every valued item ties to a plan line with the plan's frequency, duration, and unit cost",
      "Review the growth rate for each category and its source in the price data",
      "Confirm the life expectancy applied and its basis in the medical opinion or the tables",
      "Reconcile attendant care hours with the household services claim",
      "Prepare the economist to show the total under alternative growth, discount, and life expectancy assumptions",
    ],
    questionsToAsk: [
      "Why does attendant care grow at a different rate from equipment and supplies?",
      "What life expectancy did you apply, and what is the result under the opposing side's figure?",
      "How did you treat items the plan lists as optional or conditional?",
      "What is the net effect of your growth and discount rates on the largest item?",
    ],
    timeline: "One to two preparation sessions in the two weeks before the deposition, after the plan and the report are final.",
    requiredDocuments: [
      "The final report with item-level present value tables",
      "The life care plan with its cost tables and life expectancy basis",
      "The medical opinions on life expectancy and work capacity",
      "The opposing economist's report",
    ],
    pitfalls: [
      "Valuing an item differently from the plan without documenting the reason and consulting the plan's author",
      "Applying a medical growth rate to non-medical items such as attendant care or transportation",
      "Failing to present the net discount effect so the fact finder cannot see how growth and discount interact",
    ],
    faqs: [
      {
        question: "How does the economist explain the net discount rate?",
        answer:
          "As the difference between how fast the cost of an item is expected to rise and how much a dollar invested today would earn over the same period. When the two are stated by category and their sources are given, the fact finder can see that the present value is a calculation, not a judgment call.",
      },
      {
        question: "How should the economist answer a question about whether a plan item is medically necessary?",
        answer:
          "By stating that the item's inclusion is the plan author's judgment and that the economist valued it as written. The economist can explain the item's frequency, unit cost, growth rate, and present value, and can show the total without it if asked. Testimony about whether the person needs the item belongs to the plan's author and the treating providers.",
      },
      {
        question: "What documents should be assembled for the deposition?",
        answer:
          "The final report with item-level present value tables, the life care plan and its cost basis, the medical opinions on life expectancy and work capacity, the price data behind each growth rate, the discount rate source, and the earnings and benefit records. Opposing counsel will usually go item by item through the largest plan categories, so the tables should be organized to follow the plan.",
      },
    ],
    sources: refsToSources(["BLS_CPI_MEDICAL", "TREASURY_YIELD", "JONES_LAUGHLIN_PFEIFER"]),
  },
  {
    stage: "preparing-deposition",
    caseTypeSlug: "workers-compensation",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-09-02",
    intro:
      "Deposition preparation in a workers' compensation matter depends on which question the report answers. For a benefit-stream present value the questions are the schedule applied, the mortality assumption, and the discount rate. For a third-party report they are the wage base, the post-injury path, the components the compensation system does not pay, and how paid benefits are presented. For a loss of earning capacity determination they are the pre-injury wage and the post-injury wage the record supports. The economist should be ready to keep the compensation measure and the civil measure separate and to explain how the same facts support both.",
    checklist: [
      "Confirm the report answers the question the proceeding actually presents",
      "Review the benefit schedule, mortality, and discount assumptions for a benefit-stream valuation",
      "For a third-party report, confirm the paid benefits are presented separately from the gross loss",
      "Confirm the post-injury wage assumption matches the work-capacity opinion in the record; where that opinion was coordinated with a vocational specialist, confirm the economist priced it rather than formed it",
      "Assemble the reliance file and the opposing report",
    ],
    questionsToAsk: [
      "What schedule and payment history did you rely on, and how did you treat benefits already paid?",
      "Which mortality table and discount rate did you apply to the benefit stream, and why?",
      "How did you set the post-injury wage, and what supports it?",
      "How do the compensation measure and the civil measure differ in your report, and why are both stated?",
    ],
    timeline: "One preparation session in the week before the deposition for a benefit-stream valuation; one to two sessions in the two weeks before for a third-party damages report.",
    requiredDocuments: [
      "The final report and the schedule or payment history it relies on",
      "Employer wage records and tax returns",
      "The work-capacity opinions in the record and post-injury earnings records",
      "The opposing report",
    ],
    pitfalls: [
      "Mixing the compensation system's measure of loss with the civil measure in one figure",
      "Netting paid benefits into the loss before counsel has decided how liens and offsets will be presented",
      "Applying a discount rate to the benefit stream without stating its source",
    ],
    faqs: [
      {
        question: "Will the economist be asked about the medical treatment projection?",
        answer:
          "Only about how it was valued. The items, frequencies, and costs come from the providers or from a projection prepared by others; the economist applies cost growth and discounts the stream. The economist should identify the source of the projection and confine the testimony to the valuation.",
      },
      {
        question: "How should the economist prepare for questions about benefits already paid?",
        answer:
          "By presenting the carrier's payment history as a separate schedule and stating plainly that the report shows the gross loss and the benefits paid side by side without netting them. Whether and how the paid benefits offset the civil recovery is a question for counsel and the court. The economist's preparation covers where the figures come from and why they are kept separate.",
      },
      {
        question: "What is different about preparing for a hearing rather than a deposition?",
        answer:
          "The questioning is usually shorter and goes directly to the schedule applied, the mortality and discount assumptions, and the wage figures, because the hearing officer knows the compensation system. The economist should be ready to state each assumption's source in a sentence and to produce the present value calculation on request. The preparation can be a single review of the schedule and the assumptions.",
      },
    ],
    sources: refsToSources(["BLS_CPS", "TREASURY_YIELD", "CDC_LIFE_TABLES"]),
  },
  {
    stage: "preparing-deposition",
    caseTypeSlug: "employment-discrimination",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-09-02",
    intro:
      "Deposition preparation in an employment discrimination matter concentrates on the but-for compensation path, the front pay period, and mitigation. Opposing counsel will test whether the raises, bonuses, and promotions in the but-for path are supported by the employer's practices and comparator data, whether the front pay period rests on evidence about the employee's age, occupation, and job market, and whether replacement earnings were measured from the actual job search rather than assumed. The economist should be able to show the back pay, front pay, and benefit components separately and the result under alternative front pay periods and mitigation assumptions.",
    checklist: [
      "Confirm each element of the but-for path is tied to a policy, a comparator, or the employee's own history",
      "Review the front pay period and its evidentiary basis",
      "Verify the replacement earnings against the job search record and the replacement employer's records",
      "Confirm the benefit and equity components are valued from plan documents",
      "Assemble the reliance file and compare assumptions with the opposing report",
    ],
    questionsToAsk: [
      "What supports each raise and promotion in the but-for path?",
      "How did you set the front pay period, and how does the total change under a shorter one?",
      "How did you treat periods when the employee was not searching for work?",
      "How did you value the equity awards the employee would have received?",
    ],
    timeline: "One to two preparation sessions in the two weeks before the deposition, after the report and the employer's compensation records are final.",
    requiredDocuments: [
      "The final report with back pay, front pay, and benefits shown separately",
      "The employer's compensation policies and comparator data relied on",
      "The job search record and replacement employment records",
      "The opposing economist's report",
    ],
    pitfalls: [
      "Building the but-for path on promotions the record does not support",
      "Presenting a front pay period with no stated basis",
      "Ignoring gaps in the job search, which the opposing economist will use to impute replacement earnings",
    ],
    faqs: [
      {
        question: "How does the economist address a claim that the employee failed to mitigate?",
        answer:
          "By presenting the job search record and the replacement earnings actually received, and by showing the result under the alternative that the opposing side proposes. Whether the search was reasonable is a question for the fact finder; the economist's role is to make the effect of each position visible.",
      },
      {
        question: "How does the economist handle a question about the employee's performance?",
        answer:
          "By explaining that the but-for path assumes continued employment and applies the raises and promotions the employer's practices and the comparators support, and that the economist did not evaluate performance. If the opposing side contends the employee would have been terminated or passed over anyway, the report can show the loss under that assumption, but the assumption itself is for the fact finder.",
      },
      {
        question: "What should be in the reliance file for a discrimination case?",
        answer:
          "The employee's pay history, the employer's compensation policies and comparator data, the benefit and equity plan documents, the job search log and replacement pay records, and the data sources for wage growth and discounting. The comparator selection should be documented, because opposing counsel will ask why those employees and not others. The file should show the criteria used.",
      },
    ],
    sources: refsToSources(["BLS_CPS", "BLS_OES", "FRCP_26"]),
  },
  {
    stage: "preparing-deposition",
    caseTypeSlug: "wrongful-termination",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-09-02",
    intro:
      "Deposition preparation in a wrongful termination matter covers the compensation the employee lost, the benefit accruals that stopped, the front pay period, and the replacement earnings. Opposing counsel will press on the expected tenure behind the front pay period, on whether pension and retiree health losses were valued from the plan terms rather than estimated, and on the job search. The economist should be able to show each component separately, explain the tenure and job market evidence behind the front pay period, and present the result under the alternatives the opposing side is likely to propose.",
    checklist: [
      "Confirm the pension and retiree health losses are valued from the plan documents",
      "Review the front pay period against the employee's age, occupation, tenure, and job market evidence",
      "Verify the replacement earnings against the job search record",
      "Confirm the but-for raises and bonuses are supported by the employer's practices",
      "Assemble the reliance file and the opposing report",
    ],
    questionsToAsk: [
      "How did you value the pension loss, and what plan terms did you rely on?",
      "What evidence supports the front pay period, and what is the result under a shorter one?",
      "How did you treat replacement work with lower pay or fewer benefits?",
      "How did you handle the period before the employee found work?",
    ],
    timeline: "One to two preparation sessions in the two weeks before the deposition, after the report and the plan records are final.",
    requiredDocuments: [
      "The final report with each component shown separately",
      "Pension, retiree health, and equity plan documents",
      "Employer pay records and the job search and replacement employment records",
      "The opposing economist's report",
    ],
    pitfalls: [
      "Estimating pension losses without the plan's benefit formula and vesting terms",
      "Asserting a long front pay period for an employee whose occupation has a ready job market",
      "Leaving the replacement job's benefits out of the comparison",
    ],
    faqs: [
      {
        question: "Why is the front pay period the most contested assumption in a termination case?",
        answer:
          "Because it sets how long the loss continues and there is no record of the future to check it against. The economist supports the period with the employee's age, occupation, tenure, and the time comparable work reasonably takes to find, and shows the total under alternative periods so the fact finder can see what the assumption moves.",
      },
      {
        question: "How does the economist answer a question about whether the employee could have been laid off anyway?",
        answer:
          "By explaining that the but-for path assumes continued employment for the period counsel identified and that the report shows the loss under shorter periods as alternatives. Whether a later layoff or plant closing would have ended the employment is a factual question for the fact finder, and the economist's tables let it apply whichever finding it makes.",
      },
      {
        question: "When is the economist's deposition typically taken in a termination case?",
        answer:
          "After the employer's compensation and plan records have been produced and the employee has been deposed on the job search, so the mitigation record and the plan terms are settled. Taking it earlier invites a supplemental report when the plan documents arrive, which reopens the examination. Counsel should also confirm the back pay figure is current as of the deposition.",
      },
    ],
    sources: refsToSources(["BLS_CPS", "BLS_ECEC", "TREASURY_YIELD"]),
  },
  {
    stage: "preparing-deposition",
    caseTypeSlug: "commercial-contract-dispute",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-09-02",
    intro:
      "Deposition preparation in a commercial contract dispute focuses on the but-for revenue, the incremental cost treatment, the damages period, and the discount rate. Opposing counsel will test whether the revenue projection rests on the contract terms and the business's history or on the business's hopes, whether costs treated as fixed would in fact have been avoided, whether replaced revenue was credited, and whether the discount rate reflects the risk of the lost profits. The economist should be able to trace every figure to the ledger, the contract, or the pre-dispute projections and to show the result under alternative cost and period assumptions.",
    checklist: [
      "Confirm the but-for revenue ties to the contract terms, historical results, and pre-dispute projections",
      "Review the incremental cost treatment account by account against the ledger",
      "Verify that post-breach replacement revenue was credited",
      "Confirm the damages period matches the claim and the contract's remaining term",
      "Prepare the economist to explain the discount rate and the risk it reflects",
    ],
    questionsToAsk: [
      "What supports the but-for revenue, and how does the result change under the historical growth rate alone?",
      "Which costs did you treat as incremental, and what in the ledger supports each?",
      "How did you account for revenue the business replaced after the breach?",
      "Why did you select this discount rate for the lost profits?",
    ],
    timeline: "One to two preparation sessions in the two weeks before the deposition, after the report and the financial records are final.",
    requiredDocuments: [
      "The final report with the revenue, cost, and present value schedules",
      "The contract, pre-dispute projections, and the general ledger detail relied on",
      "Post-breach financial results",
      "The opposing expert's report",
    ],
    pitfalls: [
      "Projecting but-for revenue from a growth rate the business never achieved",
      "Treating costs as fixed that the ledger shows varying with volume",
      "Applying a risk-free discount rate to profits that carried business risk without explaining why",
    ],
    faqs: [
      {
        question: "How does the economist defend the incremental cost treatment?",
        answer:
          "By showing, account by account, how each cost behaved with volume in the business's own records before the breach. Costs that moved with revenue are treated as incremental and deducted; costs that did not are not. The ledger analysis is the support, and the report shows the margin under alternative treatments.",
      },
      {
        question: "How does the economist prepare for questions about causation?",
        answer:
          "By separating the loss caused by the breach from the effects of other events in the same period: market conditions, the business's own decisions, or a lost customer unrelated to the contract. The report states what was attributed to the breach and why, and the preparation session covers how the result changes if part of the decline is assigned elsewhere. The economist does not opine on whether the breach occurred.",
      },
      {
        question: "What should be produced from the economist's file?",
        answer:
          "The report, the revenue and cost schedules, the general ledger extracts and management reports relied on, the pre-dispute projections, the post-breach results, and the sources for the discount rate. Because the incremental cost treatment rests on the ledger, the account-level analysis should be in the file in the form the economist used it. Counsel confirms what the disclosure rules and any protective order require.",
      },
    ],
    sources: refsToSources(["AICPA_SSVS1", "TREASURY_YIELD", "GE_JOINER"]),
  },
  {
    stage: "preparing-deposition",
    caseTypeSlug: "partnership-and-shareholder-dispute",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-09-02",
    intro:
      "Deposition preparation in a partnership or shareholder dispute covers the valuation report from the standard of value through the reconciliation of approaches. Opposing counsel will test the normalization adjustments, the capitalization or discount rate, the selection and adjustment of market comparables, the weighting of approaches, and any discounts for lack of control or marketability. The economist should be able to explain why the standard of value applied fits the claim, support each normalization adjustment from the records, and show the value under the alternative assumptions the opposing valuation adopts.",
    checklist: [
      "Confirm the standard of value, valuation date, and premise in the report match the claim and the agreements",
      "Review each normalization adjustment and its support in the compensation and related-party records",
      "Prepare the economist to explain the capitalization or discount rate and the market comparables",
      "Review the discounts applied or excluded and the basis for each under the standard",
      "Compare the opposing valuation's inputs and prepare a reconciliation",
    ],
    questionsToAsk: [
      "Why is this the correct standard of value for the claim, and what changes under the other standard?",
      "What supports each normalization adjustment?",
      "How did you select the comparables and adjust them for size and growth?",
      "How does the conclusion change if the opposing valuation's rate is applied?",
    ],
    timeline: "One to two preparation sessions in the two weeks before the deposition, after the valuation report and the opposing valuation are served.",
    requiredDocuments: [
      "The valuation report with its schedules and reconciliation",
      "The normalized financial statements and the records supporting each adjustment",
      "The governing agreements and prior transactions in the equity",
      "The opposing valuation report",
    ],
    pitfalls: [
      "Applying discounts the standard of value for the claim excludes, or omitting ones it permits",
      "Normalizing owner compensation without market data for the replacement cost of the owner's services",
      "Weighting the approaches without a stated reason",
    ],
    faqs: [
      {
        question: "What is the most common point of disagreement between opposing valuations?",
        answer:
          "The rate applied to the earnings stream and the normalization of owner compensation, because small changes in either move the value materially. The economist supports the rate from market data and the adjustments from the company's records, and the reconciliation shows how much of the gap between the two valuations each disagreement explains.",
      },
      {
        question: "How does the economist address a prior offer or transaction in the company's equity?",
        answer:
          "By explaining whether it was considered and how much weight it received: an arm's-length transaction near the valuation date is strong evidence of value, while an offer made under different circumstances, for a different interest, or years earlier is not. The report states the treatment, and the preparation session covers why the transaction supports or does not support the conclusion.",
      },
      {
        question: "What should the reliance file contain for a valuation deposition?",
        answer:
          "The valuation report and its schedules, the normalized financial statements with each adjustment supported, the market data for the rate and for any comparables, the governing agreements, the prior valuations and transactions in the equity, and the management interview or site visit notes. Opposing counsel will work from the schedules, so they should reconcile to the report without a calculator.",
      },
    ],
    sources: refsToSources(["AICPA_SSVS1", "NACVA_STANDARDS", "FRE_702"]),
  },
  {
    stage: "preparing-deposition",
    caseTypeSlug: "divorce-and-marital-dissolution",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-09-02",
    intro:
      "Deposition preparation in a divorce or marital dissolution matter covers the business valuation, the income determination, and any tracing or lifestyle analysis. Opposing counsel will test the valuation date, the goodwill treatment, the normalization of owner compensation and personal expenses, the income figure for support, and the documents relied on for tracing separate property. The economist should be able to show how the personal expenses run through the business affected both the valuation and the income figure, and how each tracing step ties to an account statement.",
    checklist: [
      "Confirm the valuation date and goodwill treatment match the framework the court applies",
      "Review the normalization adjustments for owner compensation and personal expenses against the ledger",
      "Confirm the income for support reconciles to the business's cash flow and the tax returns",
      "Verify each tracing step against account statements",
      "Compare the opposing report's inputs and prepare a reconciliation",
    ],
    questionsToAsk: [
      "How did you separate personal goodwill from enterprise goodwill, and what supports the split?",
      "Which personal expenses did you add back, and how did you identify them?",
      "How does the income for support differ from the reported compensation, and why?",
      "What documents support each step of the tracing?",
    ],
    timeline: "One to two preparation sessions in the two weeks before the deposition, after the report and the opposing report are served.",
    requiredDocuments: [
      "The valuation and income report with its schedules",
      "The general ledger detail and the personal expense analysis",
      "Account statements supporting the tracing",
      "The opposing expert's report",
    ],
    pitfalls: [
      "Valuing as of a date the framework does not use",
      "Adding back personal expenses without ledger support for each",
      "Presenting a tracing that skips steps where statements are missing, rather than stating the gap",
    ],
    faqs: [
      {
        question: "How does the economist explain a difference between the owner's tax return income and the income for support?",
        answer:
          "By showing the cash flow the business generated for the owner beyond salary: distributions, personal expenses paid by the business, and retained earnings available to the owner. Each item is tied to the ledger or the tax return so the fact finder can see where the difference comes from.",
      },
      {
        question: "How does the economist respond when the owner spouse disputes the personal expense add-backs?",
        answer:
          "By pointing to the ledger entry, the supporting document, and the basis for treating each item as personal. Add-backs that rest on the ledger survive the question; those that rest on assumption do not, which is why the report lists each with its source. The preparation session should review every add-back the opposing side is likely to contest.",
      },
      {
        question: "How is the tracing defended when statements are missing for some months?",
        answer:
          "By stating the gap, showing the balances on either side of it, and explaining the assumption used to bridge it and its effect on the result. A tracing that presents a gap openly holds up better than one that skips it, and the fact finder can decide how much weight the bridged period deserves. The economist should not present a bridged period as if it were documented.",
      },
    ],
    sources: refsToSources(["AICPA_SSVS1", "NACVA_STANDARDS", "FRCP_26"]),
  },
  {
    stage: "preparing-deposition",
    caseTypeSlug: "fraud-and-embezzlement",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-09-02",
    intro:
      "Deposition preparation in a fraud or embezzlement matter focuses on the reconstruction: how each transaction was identified as part of the scheme, how the amounts were confirmed against external records, how periods with missing records were handled, and how the traced funds were followed forward. Opposing counsel will test whether transactions were included on assumption rather than evidence, whether the consequential losses were caused by the diversion, and whether the chain of custody for the records is intact. The economist should be able to walk through the method transaction type by transaction type and separate what was proven from what was estimated.",
    checklist: [
      "Confirm each transaction in the loss schedule ties to a bank record or third-party document",
      "Review the treatment of periods with missing records and the basis for any estimate",
      "Verify the causal link between the diversion and each consequential loss claimed",
      "Confirm the chain of custody for every record the expert received",
      "Prepare the economist to distinguish the direct loss, consequential losses, and traced assets",
    ],
    questionsToAsk: [
      "How did you decide which transactions belonged to the scheme?",
      "What did you rely on to confirm amounts outside the internal books?",
      "How did you handle periods with no bank records, and how much of the total rests on estimate?",
      "How did you establish that each consequential loss was caused by the diversion?",
    ],
    timeline: "One to two preparation sessions in the two weeks before the deposition, after the reconstruction and the opposing report are final.",
    requiredDocuments: [
      "The loss schedule with each transaction tied to its source document",
      "Bank statements, cancelled checks, and wire records for the period",
      "The chain of custody log",
      "The opposing expert's report",
    ],
    pitfalls: [
      "Including transactions in the loss on pattern alone without a supporting record",
      "Blending estimated amounts for missing periods into the proven total without labeling them",
      "Claiming consequential losses the business would have incurred regardless",
    ],
    faqs: [
      {
        question: "What is the most effective way to present a loss reconstruction at deposition?",
        answer:
          "As a schedule where every line carries its source document and its transaction type, with proven and estimated amounts labeled separately. When opposing counsel can trace any line to a bank record, the argument shifts from whether the loss occurred to how much of the estimated portion should count.",
      },
      {
        question: "How does the expert prepare for questions about the inclusion criteria?",
        answer:
          "By being able to state, for each transaction type, the test used to include a transaction in the loss and the record that satisfied it: a payment to a vendor that did not exist, a payroll entry for a person who never worked, a deposit that never reached the entity's account. Transactions that met a pattern but lacked a supporting record are shown separately as estimated. The criteria are written into the report so they can be read into the record.",
      },
      {
        question: "Who handles chain of custody questions?",
        answer:
          "The expert, for the records the expert received and logged, and counsel or the custodian for how the records were obtained. The engagement should have produced a log of what was received, when, from whom, and in what form, and the preparation session should confirm it is complete. A gap in the log is better disclosed than discovered.",
      },
    ],
    sources: refsToSources(["ACFE", "FRE_702", "DAUBERT"]),
  },
  {
    stage: "preparing-deposition",
    caseTypeSlug: "product-liability",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-09-02",
    intro:
      "Deposition preparation in a product liability matter follows the injury or death pattern with added attention to the claimant's but-for path. For a child or student, opposing counsel will test the educational attainment assumption and the occupational data used to price it; for a homemaker or retiree, the household services hours and wage rates; for a worker, the same earnings, benefits, and care assumptions as any injury claim. The economist should be able to support the attainment assumption from the family and school record, tie the household services to time-use data and the claimant's documented role, and show the result under alternatives.",
    checklist: [
      "Review the educational attainment assumption and its support for a child or student claimant",
      "Verify the household services hours and wage rates for a homemaker or retiree claimant",
      "Confirm the life expectancy and worklife applied and their basis",
      "Confirm the future care valued ties to the plan or the treating recommendations",
      "Assemble the reliance file and the opposing report",
    ],
    questionsToAsk: [
      "What supports the educational attainment assumption, and what is the result under a lower attainment level?",
      "How did you set the household services hours and rates?",
      "What life expectancy did you apply, and what changes under the opposing side's figure?",
      "Which inputs came from other experts?",
    ],
    timeline: "One to two preparation sessions in the two weeks before the deposition, after the report and the reliance materials are final.",
    requiredDocuments: [
      "The final report and the sources behind attainment, hours, and rates",
      "School records, family history, or the household documentation relied on",
      "The medical opinions on work restrictions and life expectancy",
      "The opposing economist's report",
    ],
    pitfalls: [
      "Assuming the highest plausible attainment for a child without record support",
      "Applying adult worklife assumptions to a claimant who was retired or not in the workforce",
      "Using national wage rates for household services where local rates are available",
    ],
    faqs: [
      {
        question: "How does the economist support a lost earning capacity figure for a young child?",
        answer:
          "By stating the attainment assumption and its basis in the family and school record, pricing it with earnings data by educational level, applying a worklife expectancy, and showing the result under alternative attainment levels. The sensitivity table lets the fact finder choose the path the evidence supports.",
      },
      {
        question: "How does the economist defend an educational attainment assumption for a child?",
        answer:
          "With the family's educational history, the child's school records where they exist, and the attainment data for children of similar background, and by showing the result under lower and higher attainment levels. The assumption is presented as a stated choice with its evidence, not as a prediction. Opposing counsel's alternative is usually already in the sensitivity table.",
      },
      {
        question: "What reliance materials matter most in a product case?",
        answer:
          "The school, family, or household documentation behind the but-for path, the medical opinions on work restrictions and life expectancy, the life care plan or treating recommendations if care is claimed, the time-use data and local replacement rates for household services, and the earnings data by educational level. Because the claimant often has no wage history, the file should show every source the but-for path was built from.",
      },
    ],
    sources: refsToSources(["CENSUS_ACS", "BLS_ATUS", "SKOOG_CIECKA_KRUEGER_2011"]),
  },
  {
    stage: "preparing-deposition",
    caseTypeSlug: "tax-and-transfer-pricing-dispute",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-10-05",
    dateModified: "2026-10-05",
    intro:
      "Preparing the economist for deposition and cross-examination in a tax or transfer pricing dispute centers on the choices the other side will say were made to reach a result: the delineation of the transactions, the tested party, the method, the comparables screens and the companies they admitted or rejected, the profit level indicator, the years of data, and the point in the range. In the Tax Court the expert's written report is received as direct testimony, so preparation concentrates on the report and on cross-examination at trial; in a refund suit or a commercial case the deposition tests the disclosed report line by line. The economist should be able to explain every choice from the record and show the result under the alternatives.",
    checklist: [
      "Confirm the delineation of each transaction ties to the agreements, the invoices, and the ledger",
      "Review the functional analysis against the interview notes and the operating records",
      "Prepare the reasons each rejected method and each rejected comparable was excluded",
      "Prepare the result under the opposing tested party, comparable set, and profit level indicator",
      "Assemble the reliance file: agreements, documentation, financial statements, database extracts, and workpapers",
    ],
    questionsToAsk: [
      "Why is your tested party the least complex participant, and what in the record shows it owns no valuable intangibles?",
      "Which screens removed which companies, and how does the range change if a disputed company is restored?",
      "Why did you prefer this method over the comparable price or profit split methods?",
      "What is the result under the opposing expert's comparable set?",
    ],
    timeline: "One to two preparation sessions in the two weeks before the deposition or the trial date, after the report, the workpapers, and the opposing report are final.",
    requiredDocuments: [
      "The final report, the workpapers, and the comparables database extracts with the screening log",
      "The intercompany agreements, the documentation, and the financial statements relied on",
      "The opposing expert's report and workpapers",
      "Interview notes and the operating records behind the functional analysis",
    ],
    pitfalls: [
      "A comparables screen that cannot be explained without the result it produced",
      "Treating legal ownership of an intangible as decisive without addressing the functions the record shows",
      "Defending the documentation's conclusions rather than the analysis in the report",
    ],
    faqs: [
      {
        question: "What is the most common line of attack on a transfer pricing expert's analysis?",
        answer:
          "The comparables. Opposing counsel asks why each company was included or excluded, whether the screens were set before or after the results were seen, and whether the range would hold if one company were removed. The expert's answer is a screening log that records each criterion and each decision, and a sensitivity table that shows the range under the disputed choices.",
      },
      {
        question: "How is preparation different when the report is the expert's direct testimony?",
        answer:
          "Because the report is read as the direct testimony, it has to answer in writing the questions the other side will ask: why the method was selected, why each comparable was kept or rejected, and what the result is under the alternatives. Preparation then concentrates on cross-examination, testing each section of the report against the record and the opposing report before the expert takes the stand.",
      },
      {
        question: "Should the expert be ready to address the group's documentation?",
        answer:
          "Yes, directly. Opposing counsel will contrast the report with the documentation the group prepared for the tax authorities, so the expert should be ready to say where the report adopts the documentation, where it departs from it, and why each departure follows from the record rather than from the litigation position.",
      },
    ],
    sources: refsToSources(["TAX_COURT_RULE_143", "TREAS_REG_1_482_5", "FRE_702"]),
  },
  {
    stage: "preparing-deposition",
    caseTypeSlug: "intellectual-property-infringement",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-10-06",
    dateModified: "2026-10-06",
    intro:
      "Preparing the economist for deposition in an intellectual property case centers on the inputs the other side will say were chosen to reach a result: the royalty base and its apportionment, the licenses treated as comparable and the ones set aside, the conversion of lump sums into rates, the design-around or substitute the infringer could have adopted, the market and capacity behind a lost profits claim, and the start and end of the damages period. Because courts decide many of these disputes as questions of admissibility, the deposition also builds the record for a reliability challenge, so the economist should be able to tie every input to a document or to another expert's stated opinion.",
    checklist: [
      "Confirm each royalty input, apportionment step, and sales figure ties to a produced document or an expert's stated opinion",
      "Prepare the reasons each license was treated as comparable or set aside, and how each adjustment was made",
      "Prepare the result under the opposing base, licenses, and alternatives",
      "Review the technical and survey experts' reports the analysis relies on and the limits of each",
      "Assemble the reliance file: licenses, sales and cost data, forecasts, workpapers, and the opposing report",
    ],
    questionsToAsk: [
      "How do your royalty base and rate together apportion the value to the patented feature, and what does the base still include?",
      "How did you convert each lump-sum license into a rate, and what sales did you assume?",
      "What does the result look like if the opposing expert's design-around is accepted?",
      "Which of your inputs come from another expert, and what happens if that opinion is excluded?",
    ],
    timeline: "One to two preparation sessions in the two weeks before the deposition, after the report, the workpapers, and the opposing report are final.",
    requiredDocuments: [
      "The final report, the workpapers, and the license comparability analysis",
      "The licenses, the sales and cost data, and the forecasts relied on",
      "The technical and survey experts' reports the analysis relies on",
      "The opposing damages report and its workpapers",
    ],
    pitfalls: [
      "A rate drawn from licenses the economist cannot show are comparable in technology, rights, and circumstances",
      "An apportionment that rests on an assumption rather than on the licenses, the infringer's documents, or survey evidence",
      "Relying on another expert's opinion without knowing its limits, so the damages fall with it",
    ],
    faqs: [
      {
        question: "What is the most common line of attack on an intellectual property damages expert?",
        answer:
          "The royalty base and the licenses. Opposing counsel asks whether the base reaches value the patent did not create, whether each license is comparable in technology, rights, and circumstances, and how a lump sum was turned into a per-unit rate. The expert's answer is a comparability analysis for each license and a sensitivity table that shows the result under the disputed choices.",
      },
      {
        question: "How does the deposition bear on a later challenge to the testimony?",
        answer:
          "Courts decide many damages disputes in these cases as questions of whether the opinion rests on sufficient facts or data and on reliable methods reliably applied. Answers that tie each input to the record make that showing, while an answer that the expert assumed a rate or did not read a license can become the basis of a motion to exclude, so preparation goes through each input with the documents behind it.",
      },
      {
        question: "Should the expert be ready to address the technical and survey experts' opinions?",
        answer:
          "Yes, at the level the damages depend on them. The economist should know which inputs come from the technical expert, such as whether a design-around was available, and which from the survey expert, such as the value buyers place on a feature, and should be able to show what the result is if either input changes.",
      },
    ],
    sources: refsToSources(["ECOFACTOR_GOOGLE", "LASERDYNAMICS", "FRE_702"]),
  },
  {
    stage: "preparing-deposition",
    caseTypeSlug: "trade-secret-and-unfair-competition",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    intro:
      "Expect the deposition to go account by account. Opposing counsel will choose the customers with the weakest link to the alleged conduct and ask the economist to explain why each one is in the claim. The next line of questions is usually the head start, where the economist must be clear about which part of the opinion comes from a technical witness and which from market evidence, and after that the overlap between lost profits, the defendant's gain, and any contract claim. Preparation should therefore center on the disputed-customer list, the retention rate, the avoided costs, and the schedule that shows each dollar counted once.",
    checklist: [
      "Review the file for each large or doubtful account, including evidence that points the other way",
      "Rehearse the source of the head start: technical evidence, comparable development, or market timing",
      "Confirm that the reconciliation between loss, gain, and contract damages balances",
      "Know the result with the ten most contested accounts removed",
      "Check that the retention rate uses the period before the events and excludes the disputed customers",
    ],
    questionsToAsk: [
      "Which accounts would you drop first if the evidence on causation weakened?",
      "What did you do to rule out price, service, and personal loyalty as reasons for the move?",
      "Which costs did you treat as avoided, and how did you test them?",
      "What happens to your opinion if the secret is defined more narrowly?",
    ],
    timeline: "Two sessions over the ten days before the deposition work well: one on the customer files and one on the head start, overlap, and alternative results.",
    requiredDocuments: [
      "The final report with the customer schedule and the overlap reconciliation",
      "The underlying file for each disputed account",
      "The technical expert's report on the secret and the development time",
      "The opposing report and the testimony of the salespeople and customers",
    ],
    pitfalls: [
      "Defending every account with equal confidence when the evidence is uneven",
      "Presenting the head start as the economist's own technical opinion",
      "Being unable to state the result if the covenant claim falls away",
    ],
    faqs: [
      {
        question: "How should the economist answer questions about customers with no direct evidence of diversion?",
        answer:
          "By saying plainly what the record shows and how the account was treated. Some accounts may be included because their timing and pattern match others that are documented, and that inference should be stated as one. The economist should also give the result without them. A witness who separates documented, inferred, and doubtful accounts is more credible than one who defends the whole list as a block.",
      },
      {
        question: "What will opposing counsel ask about the head-start period?",
        answer:
          "Where the length came from, why it is not shorter, and whether the economist is qualified to give it. The answer should identify the technical witness and the market evidence relied on, explain what an independent developer would have had to do, and show the damages at other lengths. The economist should avoid defending engineering judgments that belong to someone else.",
      },
    ],
    sources: refsToSources(["UNIFORM_TRADE_SECRETS_ACT", "SYNTEL_TRIZETTO", "FRE_702"]),
  },
  {
    stage: "preparing-deposition",
    caseTypeSlug: "business-interruption",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    intro:
      "A business interruption deposition usually tests three things: whether the projected sales were realistic, whether the restoration period was assumed or proved, and whether the expense treatment was checked against the ledger. The economist should be ready to say which dates came from counsel, which came from a construction or technology witness, and what the loss would be under others. Questions that ask for an interpretation of the policy should be met with the instruction the economist was given, not with an opinion on coverage. The most useful preparation is to walk from the financial statements to the claimed figure and back without opening the model.",
    checklist: [
      "Trace each month of but-for sales to the history, the trend, and any order or booking relied on",
      "List every assumption that came from counsel or another expert, with its source",
      "Pull the invoices for the largest continuing expenses and the largest extra expenses",
      "Review how sales in the months after reopening were treated and why",
      "Prepare the loss at each alternative restoration date",
    ],
    questionsToAsk: [
      "Why did you choose this base period, and what does the loss look like with another?",
      "How did you allow for a market that the same event had changed?",
      "Which expenses did you treat as partly variable, and on what evidence?",
      "Was the claimed extra expense necessary under the governing terms, and what income did it preserve?",
    ],
    timeline: "One session to rebuild the calculation from source records and a second for likely questions, both in the two weeks before testimony.",
    requiredDocuments: [
      "The report, the native model, and the source financial records",
      "Counsel's written instructions on the period and the policy terms",
      "The construction, engineering, or forensic technology reports relied on",
      "The insurer's or opposing expert's calculation, with a line-by-line comparison",
    ],
    pitfalls: [
      "Offering a view on what the policy covers when asked an informal question about it",
      "Describing all payroll as continuing without showing who was kept and why",
      "Failing to notice that some lost orders were filled after the reopening",
    ],
    faqs: [
      {
        question: "What if opposing counsel asks the economist to interpret the policy?",
        answer:
          "The economist should say that policy interpretation is outside the assignment, identify the terms counsel asked to be assumed, and explain how the calculation applies them. It is fair to describe what the numbers would be under a different reading. It is not the economist's place to say which reading is correct, and an answer that strays into coverage gives the other side a reason to challenge the rest.",
      },
      {
        question: "How are attacks on the but-for sales projection answered?",
        answer:
          "With the record from before the event. The economist shows the trend, the seasonal pattern, capacity, and orders already booked, and explains what outside data confirmed them. If the projection exceeds anything the business had achieved, the reasons should be documented and an alternative without that growth should be ready. The point is to show that the projection was tested rather than chosen for its size.",
      },
    ],
    sources: refsToSources(["FINGER_FURNITURE", "CATLIN_IMPERIAL_PALACE", "FRE_702"]),
  },
  {
    stage: "preparing-deposition",
    caseTypeSlug: "wage-and-hour-class-action",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    intro:
      "In a wage and hour deposition the questions tend to follow the data trail. How many records were excluded, who decided, what the edited punches show, how the sample was drawn, how many people did not respond, and what the margin of error means for the class total are all fair subjects. The economist should be able to explain the join between payroll and time records in plain words, defend each filter, and say what the model assumes about liability and what it measures. Opposing counsel will also pick a real employee and ask for that person's result, so several individual records should be worked through by hand beforehand.",
    checklist: [
      "Work through ten employees by hand, including some with no apparent loss",
      "Prepare a log of every record excluded, with the reason and the effect on the total",
      "Review the sampling frame, the response rate, and the calculation of the margin of error",
      "Confirm which pay codes were included in the regular rate and on whose instruction",
      "Run the result by location and job to know where the pattern is weakest",
    ],
    questionsToAsk: [
      "What share of the class shows no damages under your model, and what does that mean?",
      "Would a different analyst with the same data and rules reach the same number?",
      "How did you test for bias from the people who did not respond?",
      "How does the total change if the violation rate is cut in half?",
    ],
    timeline: "Allow three weeks: one to rerun and document the data processing, and two for preparation sessions with counsel and the person who wrote the code.",
    requiredDocuments: [
      "The report, the code or processing log, and the data dictionaries",
      "The sample design, the questionnaire, and the response records, if a survey was used",
      "Individual worksheets for the named plaintiffs and several other class members",
      "The opposing expert's report and any criticism of the data or the sample",
    ],
    pitfalls: [
      "Sending a witness who cannot explain what the data processing did",
      "Describing a margin of error as if it measured every source of uncertainty",
      "Confusing the assumption that a break was missed with proof that it was denied",
    ],
    faqs: [
      {
        question: "How should an economist defend a sample in a wage and hour deposition?",
        answer:
          "By starting with the design. The witness explains who was in the population, how names were drawn, why the size was chosen, how many took part, and what was done about those who did not. The margin of error follows, together with what it does not cover, such as faulty memory or a poorly worded question. Admitting those limits, and showing how they were checked, is stronger than claiming precision.",
      },
      {
        question: "What if some class members have no damages under the model?",
        answer:
          "The economist should know how many there are and why. A model that uses each person's records will naturally show no loss for some weeks and some people, which can be evidence that it works. Averages need more care, because they can assign a loss to someone who had none. Whether uninjured members affect certification is a legal question, so the witness reports the count and leaves the consequence to the court.",
      },
    ],
    sources: refsToSources(["TYSON_BOUAPHAKEO", "DURAN_US_BANK", "FRE_702"]),
  },
  {
    stage: "preparing-deposition",
    caseTypeSlug: "post-acquisition-and-earn-out-dispute",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-12-24",
    dateModified: "2026-12-24",
    intro:
      "Deposition questions in these cases tend to go to cause and to circularity. On an earn-out, the economist will be asked how the effect of a disputed decision was separated from a soft market, a lost customer, or a target that was always ambitious. On a warranty claim, the challenge is whether the valuation assumes what it sets out to prove, by treating the price as the value promised and the later disappointment as the value received. The witness should be able to walk from the ledger to the metric, name the single input that differs between the two valuations, and say which facts were known or knowable at closing.",
    checklist: [
      "Reconcile the recomputed earn-out metric to the buyer's issued statement, line by line",
      "Mark every valuation input as taken from the deal model, from counsel, or from independent evidence",
      "Prepare the earn-out result with each alleged breach removed one at a time",
      "Test whether the misstatement recurs by tracing it through the periods before and after closing",
      "Confirm that nothing in the damages schedule was already paid through the adjustment or the escrow",
    ],
    questionsToAsk: [
      "Which changes after closing did you leave in the but-for earn-out, and why?",
      "If the market had moved the other way, would your method still give a sensible answer?",
      "Why does your valuation use this multiple, and who in the deal used it?",
      "What did the buyer's diligence show about this issue, and did you take it into account?",
    ],
    timeline: "Two sessions in the weeks before testimony: one to rebuild the earn-out or adjustment from the ledger, and one on the valuation inputs and the documents each came from.",
    requiredDocuments: [
      "The report with its native schedules and reconciliations",
      "The deal model, diligence reports, and board or committee papers relied on",
      "Post-closing budgets, integration plans, and internal emails about the earn-out that were produced",
      "The opposing report and any determination by the independent accountant",
    ],
    pitfalls: [
      "Presenting the seller's forecast as the but-for result without testing it against the business's record",
      "Explaining a multiple by reference to general practice when the buyer's own model used something else",
      "Offering an opinion on whether the buyer acted in good faith",
    ],
    faqs: [
      {
        question: "How does the economist answer the charge that the earn-out target was unrealistic?",
        answer:
          "By keeping the target and the but-for result apart. The target is what the parties agreed would trigger payment; the economist's task is to estimate what the business would have earned without the disputed conduct. That estimate rests on orders, prices, capacity, and history, not on the target. If it falls short of the target, the report should already say so and show what follows under the formula.",
      },
      {
        question: "What if the deal model and the economist's valuation disagree?",
        answer:
          "The difference should be explained before anyone asks. A buyer's model may contain planned savings, financing assumptions, or a strategic premium that does not belong in the value of the business as warranted. The economist lists each departure, its effect, and the reason for it, and shows the damages with the deal model's own inputs so the questioner cannot present that result as something hidden.",
      },
    ],
    sources: refsToSources(["MERRILL_ALLEGHENY", "INTERIM_SPHERION", "WINSHALL_VIACOM"]),
  },
  {
    stage: "preparing-deposition",
    caseTypeSlug: "shareholder-oppression",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-12-24",
    dateModified: "2026-12-24",
    intro:
      "The deposition will look for a legal conclusion hidden in a valuation. An economist who says that the law does not permit a discount, that a date is unfair, or that the owners behaved oppressively has stepped outside the assignment; one who says what counsel instructed, and what the price would be otherwise, has not. The second line of questions concerns restated earnings. Every adjustment for salary, rent, or personal expense should trace to a record and a market benchmark, and adjustments that lower the value should appear beside those that raise it. Review the subsequent events too, because the questioner will ask what the economist knew about them and whether they were used.",
    checklist: [
      "Assemble support for each normalizing adjustment, including the ones that reduced value",
      "Reconcile the valuation to the company's tax returns and to any price stated in an offer or loan application",
      "Separate facts available at the valuation date from facts learned later",
      "Prepare the price with and without each discount, stopping at each intermediate step",
      "Check that profits restored to earnings do not also appear as a separate damages item",
    ],
    questionsToAsk: [
      "Which market salary data did you use, and does it match the size and place of this company?",
      "Did you ask management about the drop in sales, and what answer did you receive?",
      "Is there already an allowance for illiquidity in your rate or your multiples?",
      "What would your opinion be if the court selected the other side's date?",
    ],
    timeline: "Allow two or three weeks. Reworking the adjustments from source records takes most of that time, and a second session should cover later events and prior statements about the company's value.",
    requiredDocuments: [
      "The report, valuation model, and a source index for each adjustment",
      "Compensation surveys and comparable transactions relied on",
      "Management interview notes and any requests that went unanswered",
      "The opposing valuation, set out step by step against the economist's own",
    ],
    pitfalls: [
      "Adjusting the controlling owners' pay but ignoring what it would cost to replace the departing owner",
      "Using a low multiple because the company is hard to sell and then taking a marketability discount as well",
      "Defending a discount by its popularity in other cases rather than by evidence about these shares",
    ],
    faqs: [
      {
        question: "How should the economist respond when asked whether the owners acted oppressively?",
        answer:
          "By declining the characterization and describing the transaction. The economist can say that rent paid to a related company exceeded the market evidence by a stated amount over stated years. Whether that was oppressive, permitted by the agreement, or approved by the board is for the court. Staying with the measured fact keeps the valuation useful no matter how the conduct is judged.",
      },
      {
        question: "What if an earlier appraisal of the same company reached a very different number?",
        answer:
          "Differences in purpose may explain it. An appraisal for a gift, a loan, or a divorce may have used another standard, another date, or a discounted block of shares. The economist should identify each difference and estimate its effect, leaving a remainder that is a true disagreement about earnings or risk. An unexplained gap will be put to the witness, so it is better addressed in the report.",
      },
    ],
    sources: refsToSources(["CAVALIER_HARNETT", "LAWSON_MARDON", "FRE_702"]),
  },
  {
    stage: "preparing-deposition",
    caseTypeSlug: "franchise-and-dealership-termination",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-12-24",
    dateModified: "2026-12-24",
    intro:
      "Expect the examination to follow the projection year by year. Early years invite questions about growth the unit had not shown before; later years invite questions about renewal, remodeling the brand would have required, and new competition. Costs come next, and the usual target is an expense left out of the avoided list, such as a scheduled equipment replacement. The economist should know the unit's worst recent year as well as its best, be able to explain any departure from history, and be ready to state what changes if the loss ends sooner. On replacement income, the witness should separate what the operator did from what the operator could have done, and leave the reasonableness of the choice to the court.",
    checklist: [
      "Compare each projected year with the best, worst, and average actual year",
      "List required remodels, technology fees, and equipment replacement over the projected term",
      "Tie the owner's replacement wage to a published source and to the duties performed",
      "Rerun the loss without renewal and with an earlier end date",
      "Review the operator's loan applications and listings for statements about value or prospects",
    ],
    questionsToAsk: [
      "Why should this unit have grown when its recent sales were flat?",
      "Did you include the remodel the agreement would have required?",
      "How did you choose the comparable units, and which did you reject?",
      "What replacement income did you assume, and where did the figure come from?",
    ],
    timeline: "Two preparation sessions within the last two weeks: one on the year-by-year projection, and one on costs, replacement income, and prior statements by the operator.",
    requiredDocuments: [
      "The report, the projection model, and the unit's monthly statements",
      "Royalty reports, tax returns, and loan applications, reconciled to each other",
      "Evidence on comparable units, with the selection criteria",
      "Records of the search for a replacement brand, tenant, or job",
    ],
    pitfalls: [
      "Citing a sales figure given to a lender that does not match the royalty reports",
      "Deducting royalties but forgetting the advertising fund and technology charges",
      "Adding the sale value of the unit to profits that run past the sale date",
    ],
    faqs: [
      {
        question: "How does the economist answer when sales reports and tax returns disagree?",
        answer:
          "By having reconciled them before testifying. Differences may come from timing, sales tax, discounts, or revenue outside the royalty base. If an unexplained gap remains, the economist should say which record was used and why, and show the loss under the other. If sales were underreported to the franchisor, the unpaid royalties reduce the operator's true profit, and counsel should know about the issue long before the deposition.",
      },
      {
        question: "What if the operator turned down a replacement brand?",
        answer:
          "The economist gives the figures and does not judge the decision. The report can show what the offer would have earned after conversion costs, fees, and a slower start, and what the loss would be if it had been accepted. Whether the refusal was reasonable is often left to the jury. The witness should know the terms of every offer, including any offer to reinstate the operator.",
      },
    ],
    sources: refsToSources(["FRIEBURG_VAN_DALE", "MAY_MARINE", "FRE_702"]),
  },
  {
    stage: "preparing-deposition",
    caseTypeSlug: "construction-delay-and-disruption",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-12-24",
    dateModified: "2026-12-24",
    intro:
      "Causation is usually the center of these depositions. The economist will be shown a week of low productivity and asked how much of it came from the other party, how much from weather, and how much from a crew that was new to the work. An answer that everything beyond the baseline belongs to the claim is hard to defend. On home office overhead, the witness should be able to state the conditions the forum requires, say who supplied the evidence for each, and admit that the formula allocates cost rather than tracing it. Working through two or three daily reports from the baseline period, and as many from the disrupted one, is better preparation than rereading the summary tables.",
    checklist: [
      "Verify the measured mile period against daily reports for hidden interference",
      "Quantify hours lost to weather, rework, turnover, and late subcontractors of the contractor's own",
      "Match every month of field overhead to equipment and staff then on the site",
      "Identify the source for each condition of any home office overhead claim",
      "Compare the claimed hours with the total overrun to confirm the parts do not exceed the whole",
    ],
    questionsToAsk: [
      "Why is this stretch of work a fair baseline for that one?",
      "What did you do with the hours spent on corrective work?",
      "Did the company win or bid other jobs while this one was suspended?",
      "How does your number change if the scheduling expert's days are reduced?",
    ],
    timeline: "Two or more sessions over the three weeks before testimony, with the scheduling expert present for at least one, so both can work through the overlap between days and dollars.",
    requiredDocuments: [
      "The report, the productivity data set, and a key to the cost codes",
      "Daily reports and photographs for the baseline and the affected periods",
      "The scheduling expert's report and any opposing analysis of critical delay",
      "Bid logs, backlog reports, and overhead ledgers used for home office costs",
    ],
    pitfalls: [
      "Averaging two methods that produce different answers instead of explaining the difference",
      "Using another contractor's crews as the baseline",
      "Claiming field supervision in extended overhead and again in the labor productivity rate",
    ],
    faqs: [
      {
        question: "How should the economist answer questions about concurrent delay?",
        answer:
          "By stating who decided which days overlapped and what the cost records show for them. The scheduling evidence identifies the overlap. The economist can then report the cost of each period separately and say whether the expense can be divided between causes. If it cannot, the answer should be candid, because the governing law may deny recovery for time that is left entangled. A percentage split needs a basis in the record.",
      },
      {
        question: "What makes a measured mile comparison vulnerable at deposition?",
        answer:
          "Differences the report did not mention. The usual ones are easier work in the baseline period, a more experienced crew, a sample too short to be typical, or interference that also touched the good period. The tasks need not be identical, but the economist should know every material difference and have tested its effect. It helps to show that the result holds when the baseline is moved by a few weeks.",
      },
    ],
    sources: refsToSources(["SOUTHERN_COMFORT", "JAMES_NORTH_ALLEGHENY", "ESSEX_ELECTRO", "LURIA_BROS"]),
  },
  // ── Trial Testimony ───────────────────────────────────────────
  {
    stage: "trial",
    caseTypeSlug: "personal-injury",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-09-02",
    intro:
      "Trial testimony in a personal injury matter has three jobs: to show the jury what the loss consists of, component by component; to explain present value in plain terms so the jury understands why a future loss is stated as a smaller number today; and to answer the opposing economist's report point by point. Demonstratives should follow the report's structure, from the earnings base to the post-injury path to the present value of each component, and every figure on a board should be traceable to a table in the report. Counsel should plan the direct examination so the assumptions the opposing side will attack are explained before cross rather than after.",
    checklist: [
      "Prepare demonstratives showing the but-for path, the post-injury path, and the gap between them by year",
      "Prepare a plain-language present value explanation with a simple example the jury can follow",
      "Prepare a side-by-side of the two economists' assumptions and the effect of each difference",
      "Rehearse direct examination on the assumptions most likely to be attacked on cross",
      "Confirm every number on a demonstrative ties to a table in the report",
    ],
    questionsToAsk: [
      "How will you explain present value to a jury in one or two minutes?",
      "Which of the opposing economist's assumptions account for most of the difference between the two reports?",
      "How will you handle a cross-examination question about an assumption you could have set differently?",
      "Can you present the loss under the jury's choice of assumptions if the court permits it?",
    ],
    timeline: "One to two preparation sessions in the week before testimony, after the demonstratives are drafted and the opposing report has been analyzed.",
    requiredDocuments: [
      "The final report and its tables",
      "Draft demonstratives and the sensitivity tables behind them",
      "The opposing economist's report and deposition transcript",
      "The economist's own deposition transcript",
    ],
    pitfalls: [
      "Presenting a single total with no visible components, which leaves the jury nothing to reason with",
      "Explaining present value with jargon rather than a concrete example",
      "Ignoring the opposing report until cross, so the differences are framed by the other side",
    ],
    faqs: [
      {
        question: "How does the economist explain present value to a jury?",
        answer:
          "As the amount that, invested today at a stated rate, would grow to cover each year's loss as it comes due. A short example with a single future payment shows the idea, and the report's year-by-year table shows how the same arithmetic produces the total. The explanation is the same whether the number is large or small.",
      },
      {
        question: "In what order should the economist testify?",
        answer:
          "After the medical and work-capacity witnesses whose opinions define the post-injury path and, where a life care plan is claimed, after its author. That sequence puts the economist's inputs in evidence before the valuation is presented and keeps the economist from being asked to defend opinions that belong to others. Counsel should tell the economist which of those witnesses have testified and what they said.",
      },
      {
        question: "How does the economist handle a cross-examination question about being paid by one side?",
        answer:
          "By stating the fee arrangement plainly: hourly, not contingent on the outcome, and the same method regardless of who retained the economist. The report's stated sources and sensitivity tables are the evidence of that, because they let the opposing side check every number. The question loses force when the economist has already shown the result under the other side's assumptions.",
      },
    ],
    sources: refsToSources(["JONES_LAUGHLIN_PFEIFER", "TREASURY_YIELD", "FRE_702"]),
  },
  {
    stage: "trial",
    caseTypeSlug: "wrongful-death",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-09-02",
    intro:
      "Trial testimony in a wrongful death matter asks the economist to translate a household's loss into a number the jury can follow: what the decedent earned and would have earned, what the decedent would have spent personally, what the decedent did in the home, and what each of those streams is worth today. Demonstratives should show the components separately and, where the framework requires it, by survivor. The opposing economist will usually differ on consumption, worklife, and household services, and the direct examination should explain those choices before cross so the jury hears the reasoning first.",
    checklist: [
      "Prepare demonstratives for the earnings stream, the consumption deduction, household services, and support by survivor",
      "Prepare a plain-language explanation of consumption and why it is deducted",
      "Prepare a comparison of the two economists' consumption, worklife, and household services assumptions",
      "Rehearse direct examination on how the survivors' account of household services was documented",
      "Confirm the present value explanation and the discount rate source",
    ],
    questionsToAsk: [
      "How will you explain the consumption deduction without making it sound like the decedent's worth is being reduced?",
      "How will you show household services in a way the jury can picture?",
      "Where do you and the opposing economist differ, and what does each difference move?",
      "How will you present the loss by survivor if the framework requires it?",
    ],
    timeline: "One to two preparation sessions in the week before testimony, after the demonstratives are drafted and the opposing report has been analyzed.",
    requiredDocuments: [
      "The final report with the consumption, worklife, and household services tables",
      "Draft demonstratives",
      "The survivor documentation relied on for household services",
      "The opposing economist's report and deposition transcript",
    ],
    pitfalls: [
      "Presenting the consumption deduction as a technicality rather than explaining what it measures",
      "Showing household services as a lump sum instead of hours, tasks, and rates the jury can evaluate",
      "Leaving the discount rate source unexplained, which the opposing side uses to suggest the total is arbitrary",
    ],
    faqs: [
      {
        question: "How is the household services loss made concrete for a jury?",
        answer:
          "By showing the tasks the decedent performed, the hours they took in a typical week based on the survivors' account and time-use data, the cost of hiring someone to do each, and how long the need continues. Presented that way the figure is a replacement cost the jury can check against its own experience.",
      },
      {
        question: "How should the economist testify when the framework separates the estate's claim from the survivors' claims?",
        answer:
          "By presenting the components on separate boards that match the framework: the survivors' lost support, services, and benefits on one, and any accumulation to the estate on another, with no figure appearing on both. The direct examination walks the jury through each board and states which claim it belongs to. Counsel and the court decide how the verdict form uses them.",
      },
      {
        question: "What should the economist avoid saying about the decedent?",
        answer:
          "Anything that reads as a judgment about the decedent's worth as a person. The testimony is about earnings, consumption, household work, and support, each measured from records and data, and the consumption deduction should be explained as what the decedent would have spent on personal needs rather than as a reduction of the decedent's value. A measured tone serves the number better than advocacy.",
      },
    ],
    sources: refsToSources(["BLS_CEX", "BLS_ATUS", "JONES_LAUGHLIN_PFEIFER"]),
  },
  {
    stage: "trial",
    caseTypeSlug: "medical-malpractice",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-09-02",
    intro:
      "Trial testimony in a medical malpractice matter requires the economist to present the two paths clearly: what the patient would have earned and needed with proper care, what the patient will earn and need now, and the difference between them as a present value. Demonstratives should show both paths on the same chart so the jury sees that the loss is incremental, and the direct examination should identify which medical opinions each path relies on. The opposing economist will usually differ on apportionment and life expectancy, and the sensitivity tables let the jury see what each position moves.",
    checklist: [
      "Prepare a demonstrative showing the but-for path and the injured path on one chart",
      "Prepare demonstratives for the incremental care and its present value by category",
      "Identify on the record which medical opinion supports each input",
      "Prepare a comparison of the two economists' apportionment and life expectancy assumptions",
      "Rehearse the present value explanation",
    ],
    questionsToAsk: [
      "How will you show the jury that the loss is the difference between two paths rather than the whole injured path?",
      "How will you handle a cross question that assumes the underlying condition would have caused the same loss?",
      "What does the total look like under the opposing side's life expectancy?",
      "Which inputs did you take from the medical experts, and how will you say so on direct?",
    ],
    timeline: "One to two preparation sessions in the week before testimony, after the medical testimony order is set and the demonstratives are drafted.",
    requiredDocuments: [
      "The final report with the two-path tables",
      "The causation and treating opinions relied on",
      "Draft demonstratives",
      "The opposing economist's report and deposition transcript",
    ],
    pitfalls: [
      "Presenting the injured path alone, which the opposing side reframes as a claim for the underlying condition",
      "Testifying before the medical experts establish the but-for outcome the report relies on",
      "Failing to state which medical opinion supports each input, so the economist appears to have chosen sides on causation",
    ],
    faqs: [
      {
        question: "What if the jury rejects the causation opinion the report relies on?",
        answer:
          "The sensitivity tables show the loss under the alternative outcome, so the jury can apply the medical conclusion it reaches to the economic figures. The economist presents both so the report remains useful whichever way the causation question is decided.",
      },
      {
        question: "How does the economist present the incremental care component to a jury?",
        answer:
          "By showing what the underlying condition would have required regardless and what the injury added, category by category, and then the present value of the added portion only. A board that lists both columns side by side makes the point that the claim is for the difference. The jury can then see why the report does not value the full life care plan.",
      },
      {
        question: "What if the medical witnesses have not testified before the economist is called?",
        answer:
          "The economist's inputs would then lack a foundation in the trial record, and the testimony would rest on reports rather than evidence. Counsel should sequence the medical witnesses first, or, if the schedule cannot be changed, have the economist state the assumptions taken from each report so the jury can connect them to the later testimony. The preparation session should cover both possibilities.",
      },
    ],
    sources: refsToSources(["CDC_LIFE_TABLES", "FRE_702", "KUMHO_TIRE"]),
  },
  {
    stage: "trial",
    caseTypeSlug: "motor-vehicle-accident",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-09-02",
    intro:
      "Trial testimony in a motor vehicle accident matter scales with the claim. For a bounded loss the economist may need only a short direct examination on the past wages and a modest future period. For a catastrophic crash the testimony covers every component and the present value of each, with demonstratives showing the earnings gap by year, the household services replacement cost, and the life care plan's present value by category. In either case the jury needs to see where the numbers came from, and the opposing economist's differences should be explained on direct rather than discovered on cross.",
    checklist: [
      "Scale the demonstratives to the claim: a single timeline for a bounded loss, component boards for a catastrophic one",
      "Prepare the earnings gap by year and the present value explanation",
      "Identify the source of the post-injury path on direct; where that opinion was coordinated with a vocational specialist, say so plainly",
      "Prepare a comparison of the two economists' assumptions and what each difference moves",
      "Confirm every board figure ties to a report table",
    ],
    questionsToAsk: [
      "How will you present a continuing loss for a person who has returned to work?",
      "How will you explain the growth and discount rates so the jury sees them as a pair?",
      "Which of the opposing economist's differences matter most, and how will you address them on direct?",
      "How will you handle cross on an unusual earnings year?",
    ],
    timeline: "One preparation session in the week before testimony for a bounded loss; one to two sessions for a catastrophic claim.",
    requiredDocuments: [
      "The final report and its tables",
      "Draft demonstratives",
      "The employer records and the work-capacity opinions relied on",
      "The opposing economist's report and deposition transcript",
    ],
    pitfalls: [
      "Overbuilding demonstratives for a modest claim, which suggests the loss is being inflated",
      "Presenting the return to work as irrelevant rather than explaining why the reduced earnings continue the loss",
      "Leaving the growth and discount rates unpaired, so the jury hears only one and doubts the other",
    ],
    faqs: [
      {
        question: "How should the economist address a return to work on direct examination?",
        answer:
          "Directly: the person is working, the work pays less or offers less than the prior path, and the loss is the difference over the remaining worklife. Showing the two paths on one chart makes the point without overstatement and takes the issue away from cross.",
      },
      {
        question: "How much of the testimony should be spent on present value in a moderate injury case?",
        answer:
          "Enough for the jury to understand why a future loss is stated as a smaller number today, and no more. A single example with one future payment usually does it, followed by the year-by-year table for the actual claim. In a bounded claim with a short future period the explanation can be brief, because the discount effect is small and the jury's attention belongs on the earnings gap.",
      },
      {
        question: "How does the economist handle cross on an unusual earnings year?",
        answer:
          "By explaining why the base was set as it was, whether the unusual year was included, averaged, or excluded, and what the result looks like under the alternative. If the report already shows the base under more than one treatment, the question confirms the economist considered it rather than exposing an oversight. The preparation session should identify every year opposing counsel could call unusual.",
      },
    ],
    sources: refsToSources(["BLS_CPS", "TREASURY_YIELD", "JONES_LAUGHLIN_PFEIFER"]),
  },
  {
    stage: "trial",
    caseTypeSlug: "traumatic-brain-injury",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-09-02",
    intro:
      "Trial testimony in a traumatic brain injury matter asks the economist to present a large claim built from other experts' inputs without appearing to vouch for those inputs. The direct examination should state plainly which findings the economist relied on for work capacity, supervision, and care, and then show the jury how each was priced: the earnings gap by year, the supervision and attendant care hours and rates, and the present value of the plan by category. Demonstratives that separate the components and show the sensitivity to the largest items give the jury a way to adjust the number if it accepts only part of the plan.",
    checklist: [
      "Prepare demonstratives for the earnings gap, supervision and care hours, and the plan's present value by category",
      "State on direct which expert supplied each input and what the economist did with it",
      "Prepare a sensitivity board showing the total under the largest alternative assumptions",
      "Prepare a comparison of the two economists' growth, discount, and worklife assumptions",
      "Rehearse the present value explanation using a care item the jury can picture",
    ],
    questionsToAsk: [
      "How will you make clear that you priced the work capacity finding rather than formed it?",
      "How will you show the jury the total under a reduced plan if it does not accept every item?",
      "How will you explain the growth rate for care against the discount rate?",
      "Which of the opposing economist's differences move the total most?",
    ],
    timeline: "One to two preparation sessions in the week before testimony, sequenced after the medical and plan testimony so the economist's inputs are already in evidence.",
    requiredDocuments: [
      "The final report with item-level present value tables",
      "The work-capacity, neuropsychological, and plan testimony or reports",
      "Draft demonstratives and sensitivity tables",
      "The opposing economist's report and deposition transcript",
    ],
    pitfalls: [
      "Testifying before the plan and work-capacity evidence is in, so the economist's inputs have no foundation",
      "Presenting the plan's present value as one number, which forces the jury to accept or reject it whole",
      "Appearing to defend the plan's medical content instead of its pricing",
    ],
    faqs: [
      {
        question: "How does the economist respond when the opposing economist uses a much shorter worklife?",
        answer:
          "By explaining the worklife tables relied on, the age and education inputs, and what the shorter figure assumes about the person's but-for path. The side-by-side board shows the effect of the difference so the jury can weigh which assumption fits the evidence.",
      },
      {
        question: "How does the economist present a sensitivity board without weakening the report?",
        answer:
          "By framing it as the jury's tool: the report's figure rests on the plan and the work-capacity opinion as given, and the board shows how the total changes if the jury accepts only part of them. Presented that way the board shows that the economist did the arithmetic for every reasonable outcome, which supports the method rather than undercutting the number. The economist's own conclusion stays the report's figure.",
      },
      {
        question: "How should the economist handle questions about the plan's medical content on cross?",
        answer:
          "By returning each such question to the plan's author and the treating witnesses, and answering only the valuation part: frequency, cost, growth rate, and present value. An economist who starts defending the medical content of the plan invites a motion to strike and loses credibility on the valuation. The preparation session should rehearse that boundary.",
      },
    ],
    sources: refsToSources(["SKOOG_CIECKA_KRUEGER_2011", "BLS_CPI_MEDICAL", "FRE_702"]),
  },
  {
    stage: "trial",
    caseTypeSlug: "spinal-cord-injury",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-09-02",
    intro:
      "Trial testimony in a spinal cord injury matter centers on the present value of lifetime care and the earnings loss, both of which the jury needs to see built up from parts. Demonstratives should show attendant care hours and rates by year, equipment replacement cycles, and the growth and discount pair applied to each category, so that the total is the visible result of arithmetic the jury has watched. The opposing economist typically differs on life expectancy, growth rates, and the discount rate; the direct examination should present those choices and their sources before cross, and the sensitivity board should show the total under the alternatives.",
    checklist: [
      "Prepare demonstratives showing attendant care, equipment, supplies, and modifications by category and year",
      "Prepare a board pairing the growth rate and discount rate for each category with its source",
      "Prepare the life expectancy explanation and the total under the alternative figure",
      "Prepare a comparison of the two economists' assumptions and what each difference moves",
      "Confirm every board figure ties to a plan line and a report table",
    ],
    questionsToAsk: [
      "How will you explain why care costs grow at one rate and the discount rate is another?",
      "How will you present life expectancy without appearing to give a medical opinion?",
      "What does the total look like under the opposing economist's rates?",
      "How will you show the jury what happens to the number if a large plan item is removed?",
    ],
    timeline: "One to two preparation sessions in the week before testimony, sequenced after the medical and plan testimony.",
    requiredDocuments: [
      "The final report with item-level present value tables",
      "The life care plan and the medical opinions on life expectancy",
      "Draft demonstratives and sensitivity tables",
      "The opposing economist's report and deposition transcript",
    ],
    pitfalls: [
      "Presenting a single lifetime total with no visible build-up",
      "Explaining the discount rate without its growth rate partner, which makes the reduction look arbitrary",
      "Defending the plan's medical choices instead of confining the testimony to their valuation",
    ],
    faqs: [
      {
        question: "How does the economist handle a cross-examination about the discount rate?",
        answer:
          "By stating its source, explaining that it is paired with a growth rate for each category, and showing the total under the opposing rate. When the jury sees that the economist has already computed the alternative, the question loses its force.",
      },
      {
        question: "How does the economist present attendant care so the jury can follow it?",
        answer:
          "As hours per day, a rate per hour, and the number of years, shown on one board and then carried to present value on the next. Jurors can check hours and rates against their own experience in a way they cannot check a lifetime total. Equipment and modifications are shown the same way, with the replacement cycle in place of the daily hours.",
      },
      {
        question: "How should the economist testify about life expectancy?",
        answer:
          "By stating which figure the report applied, where it came from, and what the total would be under the alternative, without offering a medical view of the person's prognosis. If a medical witness gave a life expectancy opinion, the economist applied it; if not, the general tables were used and the report says so. The jury hears the effect of the choice, not the economist's opinion on it.",
      },
    ],
    sources: refsToSources(["TREASURY_YIELD", "BLS_CPI_MEDICAL", "JONES_LAUGHLIN_PFEIFER"]),
  },
  {
    stage: "trial",
    caseTypeSlug: "workers-compensation",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-09-02",
    intro:
      "Testimony in a workers' compensation matter is more often before a hearing officer or in a third-party trial than before a jury on the compensation claim itself. For a benefit determination or settlement hearing the economist presents the wage base, the post-injury wage, and the present value of the benefit stream with its assumptions stated. For a third-party trial the testimony resembles any personal injury case, with the added need to present the benefits already paid separately so the court can apply the lien and offset rules. Demonstratives should keep the compensation measure and the civil measure on separate boards.",
    checklist: [
      "Prepare a board for the wage base, the post-injury wage, and the resulting loss of earning capacity where that is the measure",
      "Prepare the benefit-stream present value with mortality and discount assumptions stated",
      "For a third-party trial, prepare separate boards for the gross loss and the benefits paid",
      "Prepare the present value explanation for the fact finder",
      "Prepare a comparison of the opposing economist's assumptions",
    ],
    questionsToAsk: [
      "How will you present the compensation measure and the civil measure without confusing them?",
      "How will you explain the mortality and discount assumptions behind the benefit stream?",
      "How will you handle cross about benefits already paid?",
      "What does the loss look like under the opposing post-injury wage?",
    ],
    timeline: "One preparation session in the week before a hearing; one to two sessions before a third-party trial.",
    requiredDocuments: [
      "The final report and its tables",
      "The benefit schedule and the carrier's payment history",
      "The work-capacity opinions and post-injury earnings records",
      "The opposing economist's report",
    ],
    pitfalls: [
      "Combining the compensation and civil measures on one board",
      "Netting paid benefits into the loss before the court has ruled on how they are treated",
      "Testifying about the treatment projection's content rather than its valuation",
    ],
    faqs: [
      {
        question: "Does the economist's testimony differ before a hearing officer and before a jury?",
        answer:
          "In presentation more than substance. Before a hearing officer the testimony can go directly to the schedule, the assumptions, and the present value. Before a jury in a third-party trial the economist explains the components and present value in plain terms and keeps the compensation system's figures separate for the court.",
      },
      {
        question: "What should the economist bring to a compensation hearing?",
        answer:
          "The present value calculation with its schedule, mortality table, and discount rate sources, the carrier's payment history, the wage records behind the benefit rate, and a one-page summary of the assumptions. Hearing officers tend to work from the summary and ask about specific assumptions, so the supporting documents should be tabbed to answer those questions quickly.",
      },
      {
        question: "How does the economist keep the third-party jury from confusing the two measures?",
        answer:
          "By never putting the compensation figures and the civil damages figures on the same board. The jury hears the components of the civil loss and their present value; the benefits paid appear on a separate schedule for the court, and the economist explains, if asked, that the court will decide how they are treated. The separation is also what keeps the economist's testimony consistent across both proceedings.",
      },
    ],
    sources: refsToSources(["BLS_CPS", "TREASURY_YIELD", "CDC_LIFE_TABLES"]),
  },
  {
    stage: "trial",
    caseTypeSlug: "employment-discrimination",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-09-02",
    intro:
      "Trial testimony in an employment discrimination matter asks the economist to show the jury two compensation paths year by year: what the employee would have earned and accrued, and what the employee actually earned and can reasonably expect to earn. Demonstratives should separate back pay, front pay, and benefits, show the mitigation earnings credited, and make the front pay period visible as a choice with a stated basis. The opposing economist typically differs on the but-for raises, the front pay period, and mitigation, and the direct examination should present those choices and the evidence behind them before cross.",
    checklist: [
      "Prepare a year-by-year board of the but-for path and the actual path with the gap",
      "Prepare separate boards for back pay, front pay, and benefits",
      "Prepare the mitigation board showing replacement earnings credited and the job search record",
      "Prepare a comparison of the two economists' front pay periods and but-for assumptions",
      "Rehearse the present value explanation for the front pay component",
    ],
    questionsToAsk: [
      "How will you explain the front pay period as a reasoned choice rather than a guess?",
      "How will you show mitigation in a way that does not concede the opposing side's position?",
      "What does the total look like under the opposing economist's front pay period?",
      "How will you explain the value of lost equity or bonus components?",
    ],
    timeline: "One to two preparation sessions in the week before testimony, with the back pay figure updated to the trial date.",
    requiredDocuments: [
      "The final report updated to the trial date",
      "Draft demonstratives",
      "The employer's compensation records and comparator data relied on",
      "The opposing economist's report and deposition transcript",
    ],
    pitfalls: [
      "Presenting a total without separating back pay, front pay, and benefits, which the court may need to treat differently",
      "Failing to update the back pay to the trial date",
      "Leaving the front pay period unexplained on direct",
    ],
    faqs: [
      {
        question: "Why does the economist separate back pay, front pay, and benefits at trial?",
        answer:
          "Because the court may decide them differently: back pay is a record-based figure to a date, front pay is a projection that may be decided by the court rather than the jury in some settings, and benefits have their own plan-based valuation. Separate boards let the fact finder apply its findings to each without recomputing the whole.",
      },
      {
        question: "How does the economist present mitigation without arguing the employee's case?",
        answer:
          "By showing the replacement earnings actually received, credited year by year against the but-for path, and the job search record that produced them. If the opposing side contends the employee should have earned more, the board shows the loss under that assumption as well. The jury decides whether the search was reasonable; the economist shows what each answer does to the number.",
      },
      {
        question: "What happens if the court, not the jury, decides front pay?",
        answer:
          "The separate boards for back pay, front pay, and benefits let the jury's award and the court's determination rest on different components without recomputing either. The economist presents the front pay projection with its period and basis so the court has what it needs, and the back pay and benefit figures stand on their own for the jury. That is the main reason the components are kept apart.",
      },
    ],
    sources: refsToSources(["BLS_CPS", "BLS_ECI", "FRE_702"]),
  },
  {
    stage: "trial",
    caseTypeSlug: "wrongful-termination",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-09-02",
    intro:
      "Trial testimony in a wrongful termination matter presents the compensation the employee lost, the benefit accruals that ended, the front pay period, and the replacement earnings, with each component on its own board. For a long-tenured employee the pension and retiree health losses need a plain-language explanation of what the employee was accruing and how the termination cut it off. The opposing economist typically argues for a shorter front pay period and higher replacement earnings; the direct examination should present the tenure and job market evidence behind the economist's period and show the total under the alternative.",
    checklist: [
      "Prepare boards for back pay, front pay, benefits, and pension losses",
      "Prepare a plain-language explanation of the pension and retiree health losses",
      "Prepare the mitigation board with the job search record and replacement earnings",
      "Prepare a comparison of the two economists' front pay periods and replacement earnings assumptions",
      "Rehearse the present value explanation",
    ],
    questionsToAsk: [
      "How will you explain a pension loss to a jury that has never seen a plan formula?",
      "What evidence supports the front pay period, and how will you present it?",
      "What does the total look like under the opposing economist's period?",
      "How will you handle cross on a replacement job that pays less?",
    ],
    timeline: "One to two preparation sessions in the week before testimony, with the back pay figure updated to the trial date.",
    requiredDocuments: [
      "The final report updated to the trial date",
      "The pension and retiree health plan documents relied on",
      "Draft demonstratives",
      "The opposing economist's report and deposition transcript",
    ],
    pitfalls: [
      "Presenting the pension loss as a number without explaining what was accruing",
      "Failing to show the replacement earnings credited, which lets the opposing side suggest they were ignored",
      "Leaving the front pay period to be characterized by cross",
    ],
    faqs: [
      {
        question: "How is a pension loss explained at trial?",
        answer:
          "By showing what the employee would have received at retirement under the plan's formula with continued service, what the employee will receive with service ending at termination, and the present value of the difference. A simple year-by-year board of the two benefit streams makes the loss concrete.",
      },
      {
        question: "How does the economist explain retiree health coverage to a jury?",
        answer:
          "As a benefit the employee would have qualified for at retirement with continued service, valued at the cost of replacing that coverage over the years it would have been provided, less any contribution the employee would have paid. A board showing the eligibility date the employee would have reached and the years of coverage lost makes the loss concrete. The plan terms are the source and should be cited on the board.",
      },
      {
        question: "How does the economist handle cross on a replacement job that pays less?",
        answer:
          "By showing the replacement earnings credited in full, then the remaining gap in pay and benefits, and by stating the basis for projecting that gap forward: the difference in pay grade, benefits, and advancement between the two positions. If the opposing side contends the gap will close, the board shows the total under that assumption. The answer is the same arithmetic the jury has already seen.",
      },
    ],
    sources: refsToSources(["BLS_ECEC", "TREASURY_YIELD", "JONES_LAUGHLIN_PFEIFER"]),
  },
  {
    stage: "trial",
    caseTypeSlug: "commercial-contract-dispute",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-09-02",
    intro:
      "Trial testimony in a commercial contract dispute asks the economist to show the fact finder the but-for revenue, the incremental costs, the resulting lost margin, and the present value of the future portion, each traceable to the contract, the ledger, or the pre-dispute projections. Demonstratives should show revenue and margin by period, with replaced revenue credited, and a board should pair the discount rate with the risk it reflects. The opposing expert typically differs on but-for revenue, cost treatment, and the discount rate; the direct examination should explain each of those choices from the business's own records before cross.",
    checklist: [
      "Prepare boards for but-for revenue, incremental costs, and lost margin by period",
      "Prepare a board showing replaced revenue and its credit against the loss",
      "Prepare the discount rate explanation and the total under the opposing rate",
      "Prepare a comparison of the two experts' assumptions and what each difference moves",
      "Confirm every board figure ties to a report schedule and a source document",
    ],
    questionsToAsk: [
      "How will you show that the but-for revenue rests on the business's records rather than its projections alone?",
      "How will you explain incremental costs to a fact finder without an accounting background?",
      "What does the total look like under the opposing expert's cost treatment?",
      "How will you present the discount rate and the risk it reflects?",
    ],
    timeline: "One to two preparation sessions in the week before testimony, after the demonstratives are drafted and the opposing report has been analyzed.",
    requiredDocuments: [
      "The final report with revenue, cost, and present value schedules",
      "The contract, pre-dispute projections, and ledger detail relied on",
      "Draft demonstratives",
      "The opposing expert's report and deposition transcript",
    ],
    pitfalls: [
      "Presenting lost revenue as if it were lost profit",
      "Showing a margin without the cost analysis that supports it",
      "Explaining the discount rate as a formula rather than as the risk that the profits would have carried",
    ],
    faqs: [
      {
        question: "How does the economist rebut an opposing expert who says the business would have failed anyway?",
        answer:
          "With the business's own pre-dispute record: its revenue trend, its margins, its customer base, and any projections it made before the dispute arose. The economist shows the but-for path under those facts and the total under the opposing expert's assumption, so the fact finder can decide which the evidence supports.",
      },
      {
        question: "How does the economist present lost profits to a judge rather than a jury?",
        answer:
          "With the same schedules in less narrative form: but-for revenue, incremental costs, lost margin by period, replaced revenue credited, and present value, each tied to a source document. Judges often want the schedules organized so findings can be made line by line and the alternative treatments visible. The demonstratives can be the report's schedules themselves.",
      },
      {
        question: "What if the fact finder accepts liability but not the damages period claimed?",
        answer:
          "The schedules show the loss by period, so a shorter period can be read directly from them without a new calculation. The economist should say so on direct, because it tells the fact finder that the figure is not all or nothing. The preparation session should confirm the by-period totals are on the boards.",
      },
    ],
    sources: refsToSources(["AICPA_SSVS1", "TREASURY_YIELD", "AAEFE_JLE"]),
  },
  {
    stage: "trial",
    caseTypeSlug: "partnership-and-shareholder-dispute",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-09-02",
    intro:
      "Trial testimony in a partnership or shareholder dispute presents a valuation to a fact finder who may not have seen one before. The economist explains the standard of value and why it fits the claim, walks through the normalization adjustments from the company's records, presents the approaches applied and their reconciliation, and addresses any discounts. Demonstratives should show the normalized earnings, the rate applied, and the resulting value, plus a reconciliation of the two valuations that shows how much of the gap each disagreement explains. The rebuttal of the opposing valuation should be organized by input, not by conclusion.",
    checklist: [
      "Prepare a plain-language explanation of the standard of value and why it applies",
      "Prepare boards for the normalization adjustments, the rate applied, and the value under each approach",
      "Prepare a reconciliation board showing the gap between the two valuations by input",
      "Rehearse the explanation of discounts applied or excluded under the standard",
      "Confirm every board figure ties to a report schedule",
    ],
    questionsToAsk: [
      "How will you explain fair value versus fair market value to a fact finder?",
      "How will you present the normalization adjustments so each looks like a correction rather than an opinion?",
      "How much of the gap between the two valuations does the rate explain, and how will you show it?",
      "How will you address a discount the opposing valuation applied and yours excluded?",
    ],
    timeline: "One to two preparation sessions in the week before testimony, after the reconciliation of the two valuations is complete.",
    requiredDocuments: [
      "The valuation report with its schedules and reconciliation",
      "The normalized financial statements and supporting records",
      "Draft demonstratives",
      "The opposing valuation report and deposition transcript",
    ],
    pitfalls: [
      "Presenting the conclusion first and the method afterward, which invites the fact finder to see the number as advocacy",
      "Rebutting the opposing valuation by its conclusion rather than by its inputs",
      "Leaving the standard of value unexplained, so the discount dispute has no frame",
    ],
    faqs: [
      {
        question: "What is the most useful demonstrative in a valuation trial?",
        answer:
          "A reconciliation board that starts from one valuation, changes one input at a time to the other valuation's assumption, and shows the value after each change. It tells the fact finder which disagreements matter and lets it decide each on the evidence rather than choosing between two totals.",
      },
      {
        question: "How does the economist explain normalization adjustments to a fact finder?",
        answer:
          "As corrections that show what the business earns for an owner, with each one tied to a record: the owner's compensation restated to what an outside manager would be paid, personal expenses removed, related-party rents put at market, and one-time items taken out. Each adjustment appears on the board with its source and its effect on earnings. Presented that way the adjustments read as method rather than opinion.",
      },
      {
        question: "How does the economist handle a cross question about the size of the discount for lack of marketability?",
        answer:
          "By stating whether the standard of value for the claim permits the discount at all, and, if it does, the basis for the size applied and the value under the opposing figure. The reconciliation board already shows how much of the gap between the two valuations the discount explains. The economist should not defend a discount the standard excludes or abandon one it permits.",
      },
    ],
    sources: refsToSources(["AICPA_SSVS1", "NACVA_STANDARDS", "FRE_702"]),
  },
  {
    stage: "trial",
    caseTypeSlug: "divorce-and-marital-dissolution",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-09-02",
    intro:
      "Trial testimony in a divorce or marital dissolution matter is usually before a judge, and the economist's presentation should be organized so the court can adopt findings directly from it: the business value under the framework's date and goodwill treatment, the income available for support with each adjustment shown, the tracing of separate property step by step, and any lifestyle analysis by category. Demonstratives should let the court see each adjustment and its source, and the rebuttal of the opposing expert should be organized by input so the court can rule on each disagreement.",
    checklist: [
      "Prepare a board for the valuation with the date, standard, goodwill treatment, and approaches applied",
      "Prepare the income for support schedule with each adjustment and its ledger source",
      "Prepare the tracing schedule with each step tied to an account statement",
      "Prepare a reconciliation of the two experts' valuations and income figures by input",
      "Rehearse the explanation of personal versus enterprise goodwill",
    ],
    questionsToAsk: [
      "How will you present the income for support so the court can adopt it with findings?",
      "How will you explain the goodwill split?",
      "How much of the gap between the two valuations does each disagreement explain?",
      "How will you present a tracing with a gap in the statements?",
    ],
    timeline: "One to two preparation sessions in the week before testimony, after the opposing report has been reconciled.",
    requiredDocuments: [
      "The valuation and income report with its schedules",
      "The ledger detail, personal expense analysis, and account statements relied on",
      "Draft demonstratives",
      "The opposing expert's report and deposition transcript",
    ],
    pitfalls: [
      "Presenting the valuation and the income figure as if they were independent when both rest on the same normalization",
      "Skipping steps in the tracing rather than stating the gap and its effect",
      "Rebutting the opposing expert by conclusion rather than by input",
    ],
    faqs: [
      {
        question: "How should the economist present findings a court can adopt?",
        answer:
          "As schedules where each line states the item, the adjustment, the source document, and the effect, followed by a conclusion that sums them. A court can adopt, modify, or reject each line with a finding, which is more useful than a single number the court must accept or reject whole.",
      },
      {
        question: "How does the economist testify about goodwill?",
        answer:
          "By explaining what part of the business's value depends on the owner spouse personally and what part would transfer to a buyer, showing the evidence for the split, and stating the value under the treatment the framework requires. Where the court's framework excludes personal goodwill from the marital estate, the board shows the enterprise value separately. The economist states the method and lets the court apply the law.",
      },
      {
        question: "How should the lifestyle analysis be presented?",
        answer:
          "As spending by category over the marriage's recent years, drawn from bank and credit statements, with the source for each category and the total reconciled to the income available. The court can adopt or adjust each category, and the analysis ties to the income determination so the two do not contradict each other. Categories that rest on estimate are labeled.",
      },
    ],
    sources: refsToSources(["AICPA_SSVS1", "NACVA_STANDARDS", "BLS_OES"]),
  },
  {
    stage: "trial",
    caseTypeSlug: "fraud-and-embezzlement",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-09-02",
    intro:
      "Trial testimony in a fraud or embezzlement matter presents the reconstruction as a chain from mechanism to record to amount. The economist explains how the scheme worked, shows representative transactions with their bank and third-party records, presents the loss schedule with proven and estimated portions labeled, and follows the traced funds forward. Demonstratives should let the fact finder see one transaction end to end before seeing the totals, and the consequential losses should be presented separately with the causal link explained. The rebuttal of the opposing expert should address inclusion criteria and the estimated portion, where the disagreement usually lies.",
    checklist: [
      "Prepare a demonstrative that walks one representative transaction from the mechanism to the bank record",
      "Prepare the loss schedule with proven and estimated amounts labeled by period",
      "Prepare the tracing board following diverted funds to accounts and assets",
      "Prepare a separate board for consequential losses with the causal link",
      "Prepare a comparison of the two experts' inclusion criteria and estimated portions",
    ],
    questionsToAsk: [
      "How will you show the fact finder that the amounts rest on bank records rather than the internal books?",
      "How will you present the estimated portion so it is credible without overstating it?",
      "How will you explain the tracing to a fact finder without a banking background?",
      "Where does the opposing expert differ, and what does each difference move?",
    ],
    timeline: "One to two preparation sessions in the week before testimony, after the demonstratives are drafted and the records are admitted or stipulated.",
    requiredDocuments: [
      "The loss schedule with source documents for each line",
      "The bank and third-party records to be shown",
      "Draft demonstratives",
      "The opposing expert's report and deposition transcript",
    ],
    pitfalls: [
      "Presenting totals before the fact finder has seen how a single transaction was proven",
      "Blending estimated amounts into the proven total on the demonstratives",
      "Presenting consequential losses without the causal link the fact finder needs",
    ],
    faqs: [
      {
        question: "How does the economist handle the portion of the loss that rests on estimate?",
        answer:
          "By labeling it, explaining the basis for the estimate, and showing the proven amount separately so the fact finder can award the proven portion with confidence and decide the estimated portion on its stated basis. Blending the two invites the argument that none of the total is proven.",
      },
      {
        question: "How does the expert explain tracing to a jury?",
        answer:
          "By following one diverted payment from the entity's account through each account it passed through to the asset it bought, on a single board with the bank records beside it. Once the jury has seen one path end to end, the summary of all traced funds is credible. The expert states which traced amounts are documented at every step and which rest on an assumption where records were unavailable.",
      },
      {
        question: "How does the expert address consequential losses on cross?",
        answer:
          "By separating them from the direct loss and stating the causal basis for each: a penalty incurred because a payment was missed, a loan taken to cover a shortfall, a contract lost because funds were unavailable. Losses the entity would have incurred regardless are excluded and the report says why. The direct loss stands on the bank records whatever the fact finder decides about the consequential items.",
      },
    ],
    sources: refsToSources(["ACFE", "FRE_702", "DAUBERT"]),
  },
  {
    stage: "trial",
    caseTypeSlug: "product-liability",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-08-27",
    dateModified: "2026-09-02",
    intro:
      "Trial testimony in a product liability matter presents the loss for a claimant whose circumstances the jury must understand before the numbers make sense: a child whose earning capacity rests on an educational path, a homemaker whose loss is the work in the home, a retiree whose loss is support and services, or a worker with the full set of components. Demonstratives should begin with the claimant's but-for path and then show each component's build-up and present value. The opposing economist typically differs on the attainment assumption, the household services hours, or life expectancy, and the direct examination should present those choices with their evidence before cross.",
    checklist: [
      "Prepare a board showing the claimant's but-for path and the evidence supporting it",
      "Prepare component boards for earning capacity, household services, benefits, and future care as claimed",
      "Prepare the present value explanation using a component the jury can picture",
      "Prepare a sensitivity board under alternative attainment, hours, or life expectancy assumptions",
      "Prepare a comparison of the two economists' assumptions",
    ],
    questionsToAsk: [
      "How will you present a child's earning capacity without appearing to speculate?",
      "How will you make a homemaker's household services concrete for the jury?",
      "What does the total look like under the opposing economist's life expectancy?",
      "Which inputs came from other experts, and how will you say so?",
    ],
    timeline: "One to two preparation sessions in the week before testimony, sequenced after the medical and, if any, plan testimony.",
    requiredDocuments: [
      "The final report and its tables",
      "The school, family, or household documentation relied on for the but-for path",
      "Draft demonstratives and sensitivity tables",
      "The opposing economist's report and deposition transcript",
    ],
    pitfalls: [
      "Presenting a child's earning capacity as a single number without the attainment assumption visible",
      "Showing household services as a total rather than as tasks, hours, and rates",
      "Leaving the life expectancy source unexplained when the medical opinions address it",
    ],
    faqs: [
      {
        question: "How does the economist present a child's lost earning capacity without speculating?",
        answer:
          "By stating the attainment assumption and its basis in the family and school record, pricing it with earnings data by educational level, and showing the result under alternative attainment levels on the same board. The jury sees the assumption, its support, and its effect, and can choose the path the evidence supports.",
      },
      {
        question: "How does the economist testify about a homemaker's loss?",
        answer:
          "By showing the tasks, the hours per week the claimant performed them before the injury, the cost of hiring someone to do each, and the years the need continues, then carrying the total to present value. Jurors can weigh hours and rates against their own households. The board should also show the tasks the claimant can still do, because the loss is the difference.",
      },
      {
        question: "In what order should the economist testify in a product case?",
        answer:
          "After the medical witnesses on work restrictions and life expectancy and, where care is claimed, after the plan's author, so every input the economist priced is already in evidence. For a child claimant, the school and family witnesses who support the attainment assumption should also precede the economist. The economist's direct then starts from evidence the jury has heard rather than from reports.",
      },
    ],
    sources: refsToSources(["CENSUS_ACS", "BLS_ATUS", "JONES_LAUGHLIN_PFEIFER"]),
  },
  {
    stage: "trial",
    caseTypeSlug: "tax-and-transfer-pricing-dispute",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-10-05",
    dateModified: "2026-10-05",
    intro:
      "Trial testimony in a tax or transfer pricing dispute presents an economic analysis to a judge in the Tax Court, or to a judge or jury in a refund suit or a commercial case. The economist explains the transactions and the companies' roles first, then the method and why it is the most reliable, then the comparables and the range, and finally where the controlled result falls and what adjustment, if any, follows. Demonstratives should show the functional analysis, the screening of the comparables, and the range with the controlled result marked, and a reconciliation of the two experts' results should show how much of the gap each disputed choice explains.",
    checklist: [
      "Prepare a board of the transactions and each company's functions, assets, and risks",
      "Prepare a board of the comparables search: the screens, the accepted and rejected companies, and the range",
      "Prepare the reconciliation of the two experts' results, choice by choice",
      "Prepare the result under the opposing method and tested party",
      "Confirm every board figure ties to a report schedule and a source document",
    ],
    questionsToAsk: [
      "How will you explain the arm's length standard to a fact finder who has not seen a transfer pricing case?",
      "How will you show why your tested party is the right one?",
      "What does the result look like under the opposing comparable set?",
      "How will you explain the point in the range the result is measured to?",
    ],
    timeline: "One to two preparation sessions in the week before testimony, after the demonstratives are drafted and the opposing report has been analyzed.",
    requiredDocuments: [
      "The final report with the range, the adjustment, and the sensitivity schedules",
      "The agreements, the documentation, and the financial statements relied on",
      "Draft demonstratives",
      "The opposing expert's report and any deposition transcript",
    ],
    pitfalls: [
      "Presenting the comparables as a list of names rather than as the result of stated screens",
      "Leaving the fact finder without the result under the other side's choices, so the gap between the experts cannot be broken down",
      "Explaining the method in the vocabulary of the regulations rather than in terms of what each company did",
    ],
    faqs: [
      {
        question: "How does the economist explain the arm's length range to a judge?",
        answer:
          "As the spread of results that comparable independent companies earned in similar circumstances, narrowed to the middle of the distribution where the comparables are inexact, with the controlled company's result marked on it. The board shows each comparable, the screen that admitted it, and the range, so the court can see whether the result falls inside it and, if not, how far outside it falls.",
      },
      {
        question: "What if the court accepts neither expert's analysis in full?",
        answer:
          "The report's sensitivity tables let the court adopt one expert's method with the other's comparables, or exclude a disputed company, and read the result directly. The economist should say on direct that the analysis is built in steps that can be accepted or rejected one at a time, because it tells the court the result is not all or nothing.",
      },
      {
        question: "How is a transfer pricing analysis presented to a jury in a commercial case?",
        answer:
          "With the transactions and the price first, in terms of what each company did and what an independent company would have paid, and the method second. The jury sees the price charged, the arm's length price, the difference applied to the volumes in the record, and the resulting figure by year, with the comparables shown as the evidence for the arm's length price rather than as a statistical exercise.",
      },
    ],
    sources: refsToSources(["TAX_COURT_RULE_143", "TREAS_REG_1_482_1", "OECD_TP_GUIDELINES"]),
  },
  {
    stage: "trial",
    caseTypeSlug: "intellectual-property-infringement",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-10-06",
    dateModified: "2026-10-06",
    intro:
      "Trial testimony in an intellectual property case presents the damages to a jury or a judge, usually after the liability evidence. The economist explains the measure the statute provides first, then the evidence behind it: for a reasonable royalty, the hypothetical negotiation, the licenses, the profit the protected feature made possible, and the alternatives that bound the bargain; for lost profits, the market, the substitutes, and the owner's capacity; for the infringer's profits, the revenue, the deductions, and the apportionment. Demonstratives should show the royalty base and the rate as separate steps and the result under the other side's choices, so the fact finder can see where the experts differ.",
    checklist: [
      "Prepare a board of the royalty base, the apportionment, and the rate as separate steps",
      "Prepare a board of the licenses relied on, with the differences each adjustment addresses",
      "Prepare the reconciliation of the two experts' results, choice by choice",
      "Prepare the result under the opposing base, licenses, and alternatives",
      "Confirm every board figure ties to a report schedule and a produced document",
    ],
    questionsToAsk: [
      "How will you explain the hypothetical negotiation to a jury that has never seen a license?",
      "How will you show why your royalty base is apportioned to the patented feature?",
      "What does the result look like under the opposing expert's licenses?",
      "How will you explain the damages period and the dates that limit it?",
    ],
    timeline: "One to two preparation sessions in the week before testimony, after the demonstratives are drafted and the opposing report has been analyzed.",
    requiredDocuments: [
      "The final report with the measures, the damages period, and the sensitivity schedules",
      "The licenses, the sales data, and the cost records relied on",
      "Draft demonstratives",
      "The opposing expert's report and deposition transcript",
    ],
    pitfalls: [
      "Presenting the rate and the base as a single number, so the fact finder cannot adjust either one",
      "Leaving the fact finder without the result under the other side's choices",
      "Explaining the royalty in the vocabulary of the case law rather than in terms of what the parties would have agreed and why",
    ],
    faqs: [
      {
        question: "How does the economist explain a reasonable royalty to a jury?",
        answer:
          "As the license the two companies would have signed just before the infringement began, if both had been willing to deal and both knew the patent was valid and infringed. The economist shows the licenses that tell what similar rights sold for, the profit the invention made possible, and the cost of the alternative the infringer had, and walks from that evidence to the base and the rate one step at a time.",
      },
      {
        question: "What if the fact finder accepts only some of the claims or products?",
        answer:
          "The report's schedules let the fact finder apply the measure to the claims, products, and periods it accepts and read the result directly. The economist should say on direct that the analysis is built claim by claim and product by product, because it tells the fact finder the damages are not all or nothing.",
      },
      {
        question: "Does the economist testify about enhanced or exemplary damages?",
        answer:
          "No. Enhanced patent damages are for the court, and exemplary trade secret damages are for the court under the federal statute and the uniform act, though some state enactments, such as Texas's, give them to the fact finder; either way they turn on the defendant's conduct, not on the economic measure. The economist's testimony covers the compensatory damages and, where the court asks for it, the computation of prejudgment interest.",
      },
    ],
    sources: refsToSources(["GEORGIA_PACIFIC", "LUCENT_GATEWAY", "HALO_ELECTRONICS", "DTSA_1836", "UNIFORM_TRADE_SECRETS_ACT", "TEXAS_UTSA_134A"]),
  },
  {
    stage: "trial",
    caseTypeSlug: "trade-secret-and-unfair-competition",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    intro:
      "At trial the economist has to turn a tangle of claims into one story about customers and time. A chart that follows a few representative accounts from the owner to the defendant explains the case better than a table of totals, provided the accounts chosen are fair examples. The head start can be shown as a line on the same timeline, marking the date by which an honest competitor would have caught up. The final step is a short reconciliation that lets the jury or judge see what each claim contributes and that nothing is counted twice. The economist speaks to the amount and assumes liability without arguing for it.",
    checklist: [
      "Choose representative accounts with counsel and be ready to say how they were chosen",
      "Show the departure, the launch, the covenant term, and the end of the head start on one timeline",
      "Prepare a verdict-form version of the schedule, claim by claim, with overlaps already removed",
      "Rehearse the explanation of incremental profit without accounting terms",
      "Prepare a side-by-side of the two experts' treatment of the disputed accounts",
    ],
    questionsToAsk: [
      "Can you explain in two sentences why this customer is in the claim and that one is not?",
      "How will you show the jury where the head start ends?",
      "If the jury rejects the covenant claim, which figure should it look at?",
      "What do you and the opposing economist agree on?",
    ],
    timeline: "The week before testimony is for demonstratives and cross-examination, after rulings on which claims and which secrets will reach the fact finder.",
    requiredDocuments: [
      "The final schedules by claim, customer, and period",
      "The exhibits that document the representative accounts",
      "The proposed verdict form and jury instructions on damages",
      "The opposing expert's trial demonstratives and testimony",
    ],
    pitfalls: [
      "Showing a single total that cannot be adjusted when a claim drops out",
      "Choosing only the most dramatic customer losses as examples",
      "Letting the damages presentation sound like a second closing argument on liability",
    ],
    faqs: [
      {
        question: "How is double recovery avoided on the verdict form?",
        answer:
          "By giving the fact finder amounts that have already been separated. The economist's schedule shows lost profits, any additional gain to the defendant that the lost profits do not count, and contract damages that cover something different, so adding the lines does not repeat a sale. Counsel and the court decide how the questions are worded. The economist can explain which lines are alternatives and which can stand together.",
      },
      {
        question: "How can an economist explain a head start to a jury?",
        answer:
          "As time saved. A runner who starts early leads only until the others would have caught up, and the damages last for that stretch of the race. The economist then ties the picture to the evidence: what work a competitor would have had to do, how long the technical witness says it would have taken, and which sales fell inside that time. Sales after it are left out of the total, and the chart shows them being left out.",
      },
    ],
    sources: refsToSources(["DTSA_1836", "UNIFORM_TRADE_SECRETS_ACT", "CSC_TATA"]),
  },
  {
    stage: "trial",
    caseTypeSlug: "business-interruption",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    intro:
      "The aim at trial, or before an arbitration or appraisal panel, is to show two lines and the space between them: what the business would have sold and what it did sell. Everything else is an adjustment to that picture. The economist marks the event and the end of the restoration period, takes out the expenses that stopped, adds the extra expense that kept the doors open, and shows separately the effect of any policy term the court has construed. If coverage is still for the jury, the presentation has to avoid suggesting an answer. Clear alternatives matter, because the fact finder may accept a different reopening date than either side proposed.",
    checklist: [
      "Prepare one chart of but-for and actual sales with the key dates marked",
      "Show saved and continuing expenses with two or three examples taken from the ledger",
      "Prepare the loss week by week so any end date can be read from it",
      "Keep policy terms on a separate board, applied to the measured loss",
      "Confirm that court rulings on make-up sales and the restoration period are reflected",
    ],
    questionsToAsk: [
      "How will you explain why a closed business still had expenses?",
      "Where on your chart would the loss end under the other side's repair schedule?",
      "How will you show sales that were delayed rather than lost?",
      "Can the fact finder change one assumption and still use your schedule?",
    ],
    timeline: "One to two weeks of preparation after rulings on policy interpretation, since those rulings may settle which alternatives remain in the case.",
    requiredDocuments: [
      "The weekly loss schedule with each alternative end date",
      "The orders and rulings that define the period and the measure of loss",
      "Source records behind the largest expenses and the pre-event sales trend",
      "The other side's loss calculation and trial exhibits",
    ],
    pitfalls: [
      "Displaying the insured's gross sales as if they were the loss",
      "Telling the jury what the policy was meant to cover",
      "Presenting only one end date when repair evidence is in conflict",
    ],
    faqs: [
      {
        question: "How does the economist show a jury sales that never happened?",
        answer:
          "By beginning with sales that did. The jury first sees the record from before the event, including the ordinary rise and fall of the seasons. The economist then carries that pattern forward, explains any adjustment, and lays actual sales beneath it. The gap between the lines is the lost revenue, and the saved costs are taken out of it in view. Each step can be checked against a document in evidence.",
      },
      {
        question: "What if the court rules on the restoration period in the middle of trial?",
        answer:
          "A schedule built by day, week, or month absorbs the ruling. The economist reads the loss at the new end date, adjusts the continuing expenses and the extra expense to match, and states the revised figure without changing the method. Counsel should confirm beforehand how the court wants revised schedules disclosed, so the change does not become a dispute over a new opinion.",
      },
    ],
    sources: refsToSources(["DUANE_READE", "DNE_CONTINENTAL", "FRE_702"]),
  },
  {
    stage: "trial",
    caseTypeSlug: "wage-and-hour-class-action",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    intro:
      "Presenting class damages means showing a jury or judge a calculation that is fair to one person and then showing that the same steps were repeated for everyone. A single employee's week works well as the opening example: hours recorded, hours missing, the regular rate, and the unpaid premium. The economist then moves to the class, explains the sample or the system data behind any estimate, and gives the margin of error in ordinary words. Phased trials and representative testimony are common, and the presentation has to match the plan the court approved. Interest, liquidated damages, and penalties are shown apart from wages, because they may be for the court alone.",
    checklist: [
      "Build the first demonstrative around one employee's workweek, from punch to unpaid premium",
      "Show how that calculation was repeated across the class, with counts of people and weeks",
      "Explain the margin of error with a picture, not a formula",
      "Prepare totals by claim, subclass, and period so a partial finding can be applied",
      "Separate wages from penalties and interest on every board",
    ],
    questionsToAsk: [
      "Who is the example employee, and is that week typical?",
      "How will you explain why testimony from some workers can speak for others?",
      "What number applies if the jury finds fewer missed breaks than you assumed?",
      "Which amounts will the court, not the jury, decide?",
    ],
    timeline: "Two weeks before testimony, once the trial plan, the final class list, and the court's rulings on representative proof are known.",
    requiredDocuments: [
      "The trial plan and the orders on representative evidence and class membership",
      "Final data for the class or collective, with exclusions, opt-ins or opt-outs, and releases applied",
      "Schedules by claim, subclass, and violation rate",
      "The opposing expert's model and its rate assumptions",
    ],
    pitfalls: [
      "Opening with the class total before the fact finder understands one week",
      "Presenting averages without showing how much individuals differ from them",
      "Combining penalties with unpaid wages in a number the jury is asked to award",
    ],
    faqs: [
      {
        question: "How does an economist present class damages to a jury?",
        answer:
          "From one person to many. The witness calculates a single workweek on a board, using that person's actual records, and then explains that the computer repeated those steps for each employee and week in the class. Where hours were estimated, the jury hears how the estimate was made and how far off it could reasonably be. Totals by claim follow, so the jury can award some and not others.",
      },
      {
        question: "What happens to the calculation if the jury accepts a lower violation rate?",
        answer:
          "A well-built model lets the rate be changed without disturbing the rest. The economist can show the damages for each missed break per week or each block of unpaid minutes, and the jury's finding is multiplied through the same weeks and pay rates. Presenting it that way helps both sides, because the outcome then follows from the evidence on frequency rather than from a choice between two totals.",
      },
    ],
    sources: refsToSources(["MT_CLEMENS", "TYSON_BOUAPHAKEO", "DURAN_US_BANK"]),
  },
  {
    stage: "trial",
    caseTypeSlug: "post-acquisition-and-earn-out-dispute",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-12-24",
    dateModified: "2026-12-24",
    intro:
      "A judge, jury, or arbitration panel hearing a post-acquisition case has to follow the price as it moves. The clearest exhibit is a bridge that starts at the price paid and shows each claimed change as its own step: the working-capital adjustment, the earn-out, and the warranty loss. If an accountant has already determined one step, the bridge shows it as fixed. If a ruling removes another, the rest should still stand. The economist's testimony explains how large each step is and why. Whether the seller broke a promise, or the buyer ran the business as the agreement required, remains for the evidence and the court.",
    checklist: [
      "Build one price bridge with every disputed item as a separate step",
      "Conform the schedule to rulings on forum, contractual limits, and excluded remedies",
      "Choose two or three ledger entries that show how a disputed reserve or cost was treated",
      "Show the contract's earn-out formula beside the computation, in the agreement's own terms",
      "Prepare totals for each combination of findings the verdict form or award could contain",
    ],
    questionsToAsk: [
      "Can you explain the earn-out definition without using accounting terms?",
      "How will you show that a decline came from the disputed decision and not from the market?",
      "Which steps in the bridge depend on each other?",
      "If the fact finder accepts part of the adjustment, can the total be read from your exhibit?",
    ],
    timeline: "Two weeks of preparation after the pretrial rulings, with time held to revise the bridge if an accounting determination or a legal ruling arrives late.",
    requiredDocuments: [
      "The price bridge and the schedules behind each step",
      "Rulings on arbitrability, contractual limits, and the measure of damages",
      "Any final determination by the independent accountant",
      "Trial exhibits from the closing binder, the ledger, and the earn-out statements",
    ],
    pitfalls: [
      "Giving one combined number that cannot be divided when a claim is dismissed",
      "Rearguing before the jury an item the independent accountant has already decided",
      "Calling the full unpaid earn-out the loss when only part of the shortfall is tied to the conduct",
    ],
    faqs: [
      {
        question: "How can a jury be shown an earn-out that was never reached?",
        answer:
          "By starting with the formula and the reported result, which are not in dispute. The economist then changes one thing at a time, for example restoring a product line that was withdrawn, and shows the metric after each change with the document that supports it. The jury can see which changes matter, reject any it does not accept, and still know what the formula would pay.",
      },
      {
        question: "What happens to the damages if the court enforces a cap or excludes a category of loss?",
        answer:
          "The measured amounts do not change, but the recoverable amount may. The economist keeps the contractual limits in a final step, applied as the court directs, so the ruling can be carried through without a new analysis. Showing the uncapped figure to a jury after such a ruling can cause trouble, so counsel should settle in advance what the exhibit may display.",
      },
    ],
    sources: refsToSources(["SIGA_PHARMATHENE", "MERRILL_ALLEGHENY", "FRE_702"]),
  },
  {
    stage: "trial",
    caseTypeSlug: "shareholder-oppression",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-12-24",
    dateModified: "2026-12-24",
    intro:
      "A buyout case is often decided by a judge, who has to end with a price, a date, and terms of payment. The economist helps most by making the choices visible. A short sequence works: the company's value, the owner's percentage, each discount still in dispute, and any adjustment the court may order. The judge can then stop at the step the law supports. Technical disagreement over a capitalization rate should be put in proportion, by showing how much of the gap between the experts it explains. If interest, installments, or security for payment are at issue, the economist can compute what each proposal is worth without recommending one.",
    checklist: [
      "Prepare a one-page reconciliation of the two experts' prices, ranked by effect",
      "Set out the price at every valuation date still open",
      "Bring the restated income statement with each adjustment labeled by source",
      "Compute the present value of any installment proposal, with the rate stated",
      "Draft a table the court could adapt for findings on standard, date, and discounts",
    ],
    questionsToAsk: [
      "Which three differences account for most of the gap between the experts?",
      "Can you explain a normalizing adjustment with one example from this company's ledger?",
      "How will your numbers change if the court accepts some adjustments and rejects others?",
      "What would a payment plan over several years be worth on the valuation date?",
    ],
    timeline: "One to two weeks before the hearing, longer if the court asks the experts to confer and file a joint statement of agreed and disputed points.",
    requiredDocuments: [
      "The reconciliation of the two valuations and its supporting schedules",
      "Orders on the standard, the date, and the admissibility of later events",
      "The company's financial statements and owner pay records admitted in evidence",
      "Payment, interest, and security proposals from each side",
    ],
    pitfalls: [
      "Debating the general theory of discounts when the court has asked only which one applies",
      "Presenting a price that assumes findings of misconduct the court has not made",
      "Overlooking loans, guarantees, and tax distributions that must be settled when the owner leaves",
    ],
    faqs: [
      {
        question: "Can the judge adopt parts of each expert's valuation?",
        answer:
          "Often, within the limits of the evidence and the law of the state. A judge may accept one expert's earnings and the other's rate, or reject a single adjustment. That works only if the pieces fit together, since a rate chosen for one level of earnings may not suit another. An economist who shows how the parts depend on each other helps the court avoid a price that neither method supports.",
      },
      {
        question: "Who pays if the company cannot afford the buyout at once?",
        answer:
          "That is for the statute and the court, which may allow installments, interest, or security, or may order a different purchaser. The economist can show the company's cash flow under each proposal and the present value of the payments to the departing owner. A price paid over years without adequate interest is worth less than the same price paid today, and that difference can be stated in money.",
      },
    ],
    sources: refsToSources(["BALSAMIDES", "FRIEDMAN_BEWAY", "NIXON_BLACKWELL"]),
  },
  {
    stage: "trial",
    caseTypeSlug: "franchise-and-dealership-termination",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-12-24",
    dateModified: "2026-12-24",
    intro:
      "Jurors know what a franchise looks like from the outside. The task at trial is to show them the inside: what is left from a sale after goods, wages, rent, royalties, and the owner's pay. One typical month, taken from the unit's own books, does that better than a chart of system averages. The economist then sets out the years at issue as separate columns, so the fact finder can stop at the end of the term, at a renewal date, or on the day a replacement business caught up. If the claim is for the value of the business, the presentation turns to a single date and what a buyer would have paid, and the years that follow are left off the board.",
    checklist: [
      "Prepare a one-month exhibit that follows a sale down to the owner's profit",
      "Show projected years in separate columns, each with its own subtotal",
      "Confirm that the verdict form does not invite both full business value and later profits",
      "Bring a timeline of the notice, the closing, the search for a replacement, and any reopening",
      "Prepare the defense alternative on the same page layout, for direct comparison",
    ],
    questionsToAsk: [
      "How will you explain why royalties and rent are subtracted?",
      "Where on your exhibit would the loss end if the jury rejects renewal?",
      "Can you show the replacement income without arguing that it was enough?",
      "Which measure are you presenting, and why is the other one not added to it?",
    ],
    timeline: "One to two weeks before trial, after counsel has settled which measure goes to the jury and which end dates the evidence will support.",
    requiredDocuments: [
      "The annual loss schedule with a subtotal for every end date in evidence",
      "The unit's monthly statements and royalty reports as admitted",
      "Rulings on renewal, dealer protection claims, and the available remedies",
      "Records of the replacement business through the most recent month",
    ],
    pitfalls: [
      "Presenting gross sales first and leaving jurors to remember that number",
      "Relying on the brand's national growth when the local unit's own history is in evidence",
      "Offering lost profits, business value, and unrecovered investment as if they could be totaled",
    ],
    faqs: [
      {
        question: "How is double counting explained to a jury in a franchise case?",
        answer:
          "With an everyday comparison. Someone who sells a rental house gets a price that already reflects the rent a new owner will collect, and cannot also keep collecting the rent. A business works the same way: its value on the termination date includes the profits expected afterward. The economist can present one measure, or show profits up to a date and value on that date, with nothing repeated.",
      },
      {
        question: "Can the damages be updated if the replacement business improves before trial?",
        answer:
          "Yes, if the court's schedule allows a supplement. More recent results replace the estimate of what the new business would earn, which can lower or raise the loss. The economist should keep the method unchanged, substitute the actual figures, and disclose the revision promptly through counsel. A claim based on business value at the termination date may need less revision, because later events have a more limited role.",
      },
    ],
    sources: refsToSources(["PROTECTORS_USFG", "SCHONFELD_HILLIARD", "MEINEKE_RLB"]),
  },
  {
    stage: "trial",
    caseTypeSlug: "construction-delay-and-disruption",
    authorSlug: "christopher-skerritt",
    datePublished: "2026-12-24",
    dateModified: "2026-12-24",
    intro:
      "A construction case can bury a fact finder in schedules. The economist's testimony should reduce it to two questions: what did an extra day cost, and how many extra hours did the work take. A calendar with daily site cost marked on it answers the first. For the second, compare one task, such as hanging a floor of ductwork, before and during the interference. The larger claim can then be presented as many instances of the same comparison. Boards, arbitrators, and judges who hear these cases often will want the ledger behind the picture, so keep it close. Days that the scheduling evidence leaves in doubt should be easy to remove from the exhibit.",
    checklist: [
      "Prepare a calendar exhibit that prices each delay window separately",
      "Choose one task with clean records to demonstrate the loss of productivity",
      "Show home office overhead on its own page, with the facts supporting each condition",
      "Present the contractor's own delays and inefficiencies openly, with the amounts removed",
      "Coordinate exhibit numbers and dates with the scheduling expert's testimony",
    ],
    questionsToAsk: [
      "Can you explain in a sentence why a stopped job still costs money?",
      "What will you say if the tribunal accepts only some of the delay windows?",
      "Which costs did you exclude, and how will you show that you looked for them?",
      "How will you describe the overhead formula to someone who has never kept books?",
    ],
    timeline: "Two to three weeks before the hearing, after the scheduling expert's opinions are final and the parties have resolved any change orders still open.",
    requiredDocuments: [
      "The cost schedule for each delay window and the labor comparison for each task",
      "Admitted daily reports, payroll, and quantity records for the example task",
      "Rulings on notice, releases, and clauses that limit delay damages",
      "Stipulations on daily rates or overhead, if any were reached",
    ],
    pitfalls: [
      "Opening with the overall overrun, which invites the question of how much was the contractor's fault",
      "Teaching critical path theory through the cost witness",
      "Leaving the tribunal without a figure for the hours if it rejects the claimed baseline",
    ],
    faqs: [
      {
        question: "How is lost productivity explained to a jury without construction experience?",
        answer:
          "With one crew and one task. The economist shows how much the crew installed in a day when the area was open and how much it installed when other trades, missing drawings, or changed access got in the way. Jurors can see the difference in units and hours before any money is mentioned. The economist then says how the other possible causes were tested and what part of the gap remained.",
      },
      {
        question: "What can the tribunal do if the overhead or productivity method is rejected?",
        answer:
          "It may award the costs proved another way or award nothing for that item, depending on the law and the record. That is why a supported alternative matters: direct evidence of office staff assigned to the delayed job, or a narrower comparison of hours. Courts have accepted reasonable estimates of labor loss, but an expert's bare opinion without supporting facts is not enough. The alternative should be disclosed in the report, not introduced at the hearing.",
      },
    ],
    sources: refsToSources(["LURIA_BROS", "BERLEY_NYC", "SOLLITT_US", "PJ_DICK_PRINCIPI"]),
  },
];

export function getJourney(stage: string, caseTypeSlug: string): JourneyStage | undefined {
  return journeys.find((j) => j.stage === stage && j.caseTypeSlug === caseTypeSlug);
}

/**
 * The byline of a stage index page (/attorneys/<stage>): the reviewer the
 * stage's guides share, with the family's first publication date and its
 * latest revision. Undefined for an unknown stage or where the guides name
 * more than one reviewer, so the index never attributes the whole family to
 * one person the data does not support (site audit 2026-09-05, C02).
 */
export function stageReviewer(stage: string): { authorSlug: string; datePublished: string; dateModified: string } | undefined {
  const entries = journeys.filter((j) => j.stage === stage);
  if (!entries.length) return undefined;
  const slugs = new Set(entries.map((j) => j.authorSlug));
  if (slugs.size !== 1) return undefined;
  return {
    authorSlug: entries[0].authorSlug,
    datePublished: entries.map((j) => j.datePublished).sort()[0],
    dateModified: entries.map((j) => j.dateModified).sort().at(-1)!,
  };
}

/**
 * The union of a stage's guide sources, de-duplicated by URL in first-seen
 * order, for the stage index page's References block (site audit 2026-09-05,
 * C04: the index linked no primary evidence). Every entry already comes from
 * the registry (references.ts) through the guides.
 */
export function stageSources(stage: string): Source[] {
  const seen = new Set<string>();
  const out: Source[] = [];
  for (const j of journeys.filter((x) => x.stage === stage)) {
    for (const s of j.sources) {
      if (seen.has(s.url)) continue;
      seen.add(s.url);
      out.push(s);
    }
  }
  return out;
}
