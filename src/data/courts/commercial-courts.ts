import type { TableData } from "../types";
import type { CourtPage } from "./court-page";

// Business court pages (/jurisdictions/commercial-courts/<slug>). Thresholds and expert rules change: every
// statement below comes from the sources listed on its page, read on the page's readOn date. The New York,
// New Jersey, and Delaware Code sites refused the request that day, so those entries are Internet Archive
// library copies and each label gives the capture date.

export interface CommercialCourt extends CourtPage {
  stateSlug: string;
  /** Hub comparison row, one cell per commercialCourtColumns entry. */
  comparison: string[];
}

const READ = "2026-12-24";
const BASE = { authorSlug: "christopher-skerritt", datePublished: READ, dateModified: READ, readOn: READ } as const;
const HUB_LINK = { title: "Business Courts Compared", href: "/jurisdictions/commercial-courts", description: "Thresholds, decision maker, and expert disclosure in four state courts." };
const CHECKLIST = { title: "Admissibility Checklist for Lost Profits and Valuation", href: "/guides/admissibility-checklist-lost-profits-valuation", description: "The questions a damages report should answer before it is served." };
const VALUATION = { title: "Business Valuation", href: "/services/business-valuation", description: "Valuation work for shareholder, partnership, and transaction disputes." };
const LOST_PROFITS = { title: "Lost Profits and Commercial Damages", href: "/services/lost-profits-and-commercial-damages", description: "But-for revenue, avoided cost, and the loss period." };

const delaware: CommercialCourt = {
  ...BASE,
  slug: "delaware-court-of-chancery",
  stateSlug: "delaware",
  name: "Delaware Court of Chancery",
  title: "Damages and Valuation Experts in the Delaware Court of Chancery",
  metaTitle: "Delaware Chancery Valuation Experts",
  metaDescription: "What the Delaware Court of Chancery hears, who decides, how expert reports are exchanged, and the expert disclosure rule taking effect February 15, 2027.",
  tldr: "The Delaware Court of Chancery is a court of equity. It hears corporate, trust, estate, and fiduciary matters and many commercial and contract disputes, and a judge decides them. A valuation or damages expert there works to a stipulated schedule, and from February 15, 2027 to an amended court rule that lists what a signed expert report must contain.",
  comparison: [
    "Matters in equity: largely corporate, trust, estate, and other fiduciary matters, land, and commercial and contractual matters",
    "No general dollar minimum. At least $1,000,000 for a technology dispute brought by consent solely for money damages",
    "A judge. Jury issues may be sent to the Superior Court",
    "Set by stipulation and order under the court's guidelines. From February 15, 2027, a signed written report with listed contents unless stipulated or ordered otherwise",
  ],
  sections: [
    {
      id: "cases",
      heading: "What cases does the Court of Chancery hear?",
      bodyHtml:
        "<p>The Delaware Code gives the court jurisdiction over all matters and causes in equity, and withholds it where another Delaware court can give a sufficient remedy. The court describes its docket as largely corporate matters, trusts, estates, and other fiduciary matters, disputes over the purchase, sale, and title of land, and commercial and contractual matters in general.</p><p>Those jurisdiction provisions set no general dollar minimum. One exception is by consent: in a technology dispute the parties may agree to the court's jurisdiction, and if the claim is solely for money damages the amount in controversy must be at least $1,000,000 or a greater amount set by court rule. That statute also requires that at least one party be a business entity with a Delaware connection and that no party be a consumer. Whether a claim belongs in equity is a question for counsel.</p>",
    },
    {
      id: "decides",
      heading: "Does a judge or a jury decide?",
      bodyHtml:
        "<p>A judge. When a case raises issues of fact to be tried by a jury, the court may order those facts to trial in the Superior Court. A technology dispute brought by consent carries no jury trial and no punitive damages.</p><p>The judge may also do arithmetic of the court's own. In Dell, Inc. v. Magnetar Global Event Driven Master Fund Ltd., decided December 14, 2017, the parties' experts presented discounted cash flow values of $28.61 and $12.68 per share, and the trial court reached $17.62 from its own model. The Delaware Supreme Court reversed in part because the trial court had given no weight to the stock price and the deal price. It said that a value with a reasonable basis in the record and in accepted financial principles receives deference.</p>",
    },
    {
      id: "current-practice",
      heading: "How are experts disclosed before February 15, 2027?",
      bodyHtml:
        "<p>The rule read for this page lets a party use interrogatories to learn who the trial experts are, their subject, the substance of their facts and opinions, and a summary of the grounds. In practice the details come from the scheduling order. The court's guidelines, which state that they are not binding rules, recommend that the order cover how experts are identified, when reports are served, and how expert discovery proceeds.</p><p>The guidelines add three points that shape a report. It is usually more efficient to exchange all reports before expert depositions. Absent extraordinary circumstances, new expert analysis should not appear for the first time at trial. And the court prefers a stipulation that limits written expert discovery to the final report and the materials relied on or considered.</p>",
    },
    {
      id: "amended-rule",
      heading: "What changes on February 15, 2027?",
      bodyHtml:
        "<p>An order dated December 22, 2026 adds an expert disclosure provision to the court's discovery rule. Unless the parties stipulate or the court orders otherwise, an expert's disclosure is a signed written report containing:</p><ul><li>a complete statement of the opinions and their basis;</li><li>the facts or data relied on, identified with reasonable particularity;</li><li>exhibits, qualifications, and compensation;</li><li>publications from the previous ten years and all publications on the subject; and</li><li>other proceedings in which the expert testified during the previous five years.</li></ul><p>Documents relied on that have not been produced are produced with the report. Spreadsheets and data sets go over in native and fixed form, with formulas, hidden columns, and algorithms. A rebuttal report may only rebut. Drafts, notes, and most communications between counsel and the expert are protected. The accompanying comment describes the provisions as consistent with current practice.</p>",
    },
    {
      id: "report",
      heading: "What does this mean for a valuation or damages report?",
      bodyHtml:
        "<p>The working file is part of the disclosure, so the model should be readable by the other side's expert on the day it is served: inputs labeled, formulas live, and no hidden step left unexplained. Because the reader is a judge who may adjust a single input, the report should show what the value becomes when the growth rate, the discount rate, or the weight given to market price moves.</p><p>A five-year testimony list is longer than the four years New York's Commercial Division and Texas ask for, so a list prepared for another forum should be checked. Rebuttal opinions belong in the rebuttal report and nowhere later. Delaware's expert testimony rule asks whether the witness is qualified, the testimony rests on sufficient facts or data, and reliable methods were reliably applied, and its comment ties the rule to the federal Daubert line of cases.</p>",
    },
  ],
  faqs: [
    { question: "Is there a minimum amount in controversy in the Delaware Court of Chancery?", answer: "The jurisdiction statutes read for this page set no general minimum. A technology dispute brought by consent solely for money damages must involve at least $1,000,000, or more if a court rule says so." },
    { question: "Does an expert in Chancery have to hand over the native spreadsheet?", answer: "Under the amendment effective February 15, 2027, spreadsheets and data sets relied on are produced in native and fixed formats, including formulas, hidden columns, and algorithms, unless the parties stipulate or the court orders otherwise. Before that date the scheduling order or stipulation controls." },
    { question: "Are expert reports filed with the Court of Chancery?", answer: "The court's filing rule calls for testifying expert reports and demonstratives used at a trial or hearing to be filed within ten days after it concludes. Counsel should confirm the current text and any confidentiality order." },
    { question: "Will a Chancery judge choose between the two experts' values?", answer: "Not necessarily. In the Dell appraisal the trial court built its own discounted cash flow value between the two experts' figures, and the appeal turned partly on the market evidence it had set aside. A report that shows its sensitivities helps a court that works this way." },
  ],
  sources: [
    { label: "Delaware Court of Chancery, Jurisdiction", url: "https://courts.delaware.gov/chancery/jurisdiction.aspx" },
    { label: "10 Del. C. 341, 342, and 346, Delaware Code (Internet Archive copy captured October 17, 2026)", url: "https://web.archive.org/web/20261017074522/https://delcode.delaware.gov/title10/c003/sc03/index.html" },
    { label: "10 Del. C. 369, Delaware Code (Internet Archive copy captured September 18, 2025)", url: "https://web.archive.org/web/20250918062602/https://delcode.delaware.gov/title10/c003/sc04/index.html" },
    { label: "Rules of the Court of Chancery of the State of Delaware", url: "https://courts.delaware.gov/forms/download.aspx?id=160908" },
    { label: "Order amending the Court of Chancery Rules, December 22, 2026, effective February 15, 2027", url: "https://courts.delaware.gov/forms/download.aspx?id=351108" },
    { label: "Guidelines for Practitioners in the Court of Chancery", url: "https://courts.delaware.gov/forms/download.aspx?id=99468" },
    { label: "Delaware Uniform Rules of Evidence", url: "https://courts.delaware.gov/forms/download.aspx?id=39388" },
    { label: "Dell, Inc. v. Magnetar Global Event Driven Master Fund Ltd., 177 A.3d 1 (Del. 2017)", url: "https://static.case.law/a3d/177/html/0001-01.html" },
  ],
  related: [HUB_LINK, VALUATION, { title: "Partnership and Shareholder Disputes", href: "/case-types/partnership-and-shareholder-dispute", description: "Valuation questions when owners separate." }, { title: "District of Delaware", href: "/jurisdictions/federal/district-of-delaware", description: "Expert disclosure in the federal court for Delaware." }],
};

const newYork: CommercialCourt = {
  ...BASE,
  slug: "new-york-commercial-division",
  stateSlug: "new-york",
  name: "New York Commercial Division",
  title: "Damages Experts in the New York Commercial Division",
  metaTitle: "New York Commercial Division Experts",
  metaDescription: "New York Commercial Division monetary thresholds by county, the cases it takes, judge or jury, and its four-month schedule for expert reports and depositions.",
  tldr: "The Commercial Division is the part of the New York Supreme Court that handles complicated commercial cases. Each county or district sets its own dollar threshold, from $50,000 to $500,000. Its rules require a signed written report from a retained expert and give the parties four months after fact discovery to finish all expert disclosure, including depositions.",
  comparison: [
    "Listed commercial categories, such as contract, fiduciary duty, fraud, and business tort claims arising from business dealings",
    "$50,000 to $500,000 by county or judicial district. None for derivative actions, commercial class actions, dissolutions, and certain arbitration applications",
    "A jury in an action for a sum of money only, unless waived. Otherwise generally the judge",
    "Signed written report. All expert disclosure done within four months after fact discovery ends",
  ],
  sections: [
    {
      id: "thresholds",
      heading: "What are the monetary thresholds?",
      bodyHtml:
        "<p>The amounts below exclude punitive damages, interest, costs, disbursements, and counsel fees. Where the claim is for equitable or declaratory relief, the value of the object of the action is the measure.</p>",
      table: {
        heading: "Commercial Division monetary thresholds",
        caption: "Commercial Division monetary threshold by county or judicial district",
        columns: ["County or judicial district", "Threshold"],
        rows: [
          { label: "New York County", cells: ["$500,000"] },
          { label: "Nassau County", cells: ["$200,000"] },
          { label: "Kings County", cells: ["$150,000"] },
          { label: "Queens, Suffolk, and Westchester Counties; Eighth Judicial District", cells: ["$100,000"] },
          { label: "Bronx County", cells: ["$75,000"] },
          { label: "Albany and Onondaga Counties; Seventh Judicial District", cells: ["$50,000"] },
        ],
      },
    },
    {
      id: "cases",
      heading: "Which cases qualify?",
      bodyHtml:
        "<p>The rule lists categories. They include contract, fiduciary duty, fraud, and business tort claims arising from business dealings, among them trade secret and restrictive covenant claims; sales and secured transactions; commercial real property; bank transactions; the internal affairs of business organizations; malpractice by accountants or actuaries, and legal malpractice arising from commercial matters; and commercial insurance coverage, including business interruption.</p><p>Shareholder derivative actions, commercial class actions, and dissolutions qualify without regard to amount, as do certain applications concerning international arbitration. Suits to collect professional fees and residential real estate disputes are among the exclusions. A party may seek assignment to the division within 90 days after service of the complaint.</p>",
    },
    {
      id: "decides",
      heading: "Does a judge or a jury decide?",
      bodyHtml:
        "<p>Either may. New York's civil practice statute sends issues of fact to a jury in an action for a sum of money only, unless a jury is waived, and leaves equitable defenses and counterclaims to the court. The Commercial Division's rules provide for both kinds of trial.</p><p>In a trial without a jury, the judge may require a party's own witness to give direct testimony by affidavit, with cross-examination preserved. The judge may also direct counsel, before the pretrial conference, to identify the parts of their experts' anticipated testimony that are not in dispute and to put any agreement in a written stipulation.</p>",
    },
    {
      id: "disclosure",
      heading: "What must an expert disclose, and when?",
      bodyHtml:
        "<p>If any party intends to use an expert, the parties confer on an expert schedule no later than 30 days before fact discovery ends. Identification, reports, and depositions are all to be finished within four months after fact discovery ends. The note of issue, which certifies the case ready for trial, may not be filed until expert disclosure is complete, and a late disclosure without good cause is precluded.</p><p>A retained expert signs a written report with a complete statement of the opinions and their basis, the data or other information considered, any exhibits, qualifications with ten years of publications, four years of testimony, and compensation. That goes further than New York's general expert disclosure statute, which on request calls for the expert's identity, subject, substance, qualifications, and a summary of the grounds, and allows more only by court order on special circumstances.</p>",
    },
    {
      id: "report",
      heading: "What does this mean for the damages schedule and report?",
      bodyHtml:
        "<p>Four months has to hold the opening report, the response, any reply, and every expert deposition, so the damages work cannot wait for fact discovery to close. The document requests that feed a lost profits or valuation model, such as monthly financial statements, customer-level sales, and budgets, need to go out early in fact discovery.</p><p>The report must list the information considered and not only what was relied on, so a source log should be kept from the first day. It should also stand on its own as written testimony: if the judge takes direct by affidavit, the text of the report is likely to supply it, and the first questions the expert hears aloud will be on cross-examination.</p>",
    },
  ],
  faqs: [
    { question: "What is the threshold for the Commercial Division in Manhattan?", answer: "$500,000 for New York County, excluding punitive damages, interest, costs, disbursements, and counsel fees, in the rule text read for this page. Counsel should confirm the figure in the court's current rule before filing." },
    { question: "Does interest count toward the Commercial Division threshold?", answer: "No. The rule excludes interest from the amount in controversy, along with punitive damages, costs, disbursements, and counsel fees. A damages report should therefore state principal and prejudgment interest separately." },
    { question: "Is a written expert report required in every New York state case?", answer: "The report requirement described here belongs to the Commercial Division. The general disclosure statute calls for a statement about the expert on request and leaves further disclosure to a court order on special circumstances." },
    { question: "Can the Commercial Division take a damages expert's direct testimony in writing?", answer: "Yes, in a trial or evidentiary hearing without a jury. The court may require direct testimony of a party's own witness by affidavit, and the other side keeps the right to cross-examine." },
  ],
  sources: [
    { label: "Rules of the Commercial Division of the Supreme Court, 22 NYCRR 202.70 (Internet Archive copy captured April 27, 2026)", url: "https://web.archive.org/web/20260427122026/https://ww2.nycourts.gov/rules/trialcourts/202.shtml" },
    { label: "New York State Unified Court System, Commercial Division (Internet Archive copy captured October 28, 2026)", url: "https://web.archive.org/web/20261028101856/https://www.nycourts.gov/commercial-division-ny-supreme-court" },
    { label: "New York Civil Practice Law and Rules 4101, issues triable by a jury", url: "https://www.nysenate.gov/legislation/laws/CVP/4101" },
    { label: "New York Civil Practice Law and Rules 3101, scope of disclosure", url: "https://www.nysenate.gov/legislation/laws/CVP/3101" },
  ],
  related: [HUB_LINK, LOST_PROFITS, { title: "Prejudgment Interest in a Damages Claim", href: "/guides/prejudgment-interest-in-damages", description: "How the past-loss schedule and the interest fit together." }, CHECKLIST],
};

const newJersey: CommercialCourt = {
  ...BASE,
  slug: "new-jersey-chancery-division",
  stateSlug: "new-jersey",
  name: "New Jersey Chancery Division",
  title: "Valuation Experts in the New Jersey Chancery Division",
  metaTitle: "New Jersey Chancery Division Experts",
  metaDescription: "How New Jersey's Chancery Division differs from the Complex Business Litigation Program, which cases go to each, who decides, and what experts must support.",
  tldr: "New Jersey has two separate places for business disputes. The Chancery Division of the Superior Court hears equity matters, including fights over the control or dissolution of a company, and has no dollar threshold in the sources read here. The Complex Business Litigation Program is a different track for complex commercial and construction cases of at least $200,000, and it does not take traditional general equity cases.",
  comparison: [
    "General equity matters. Company control, dissolution, and derivative disputes stay here and outside the Complex Business Litigation Program",
    "None found for the Chancery Division. The separate Complex Business Litigation Program uses $200,000",
    "A judge, who may also decide legal claims ancillary to the equitable ones",
    "Set by court rule and case order, which counsel should confirm. An opinion must be grounded in facts or data",
  ],
  sections: [
    {
      id: "two-tracks",
      heading: "Is the Chancery Division the same as the Complex Business Litigation Program?",
      bodyHtml:
        "<p>No. The state constitution divides the Superior Court into an Appellate Division, a Law Division, and a Chancery Division, which includes a family part. The Complex Business Litigation Program is a case management program with one designated judge in each vicinage. The judiciary's guidelines say the program keeps the separation of law and equity and does not encroach on cases traditionally heard in General Equity.</p>",
      table: {
        heading: "Chancery Division and Complex Business Litigation Program",
        caption: "How the Chancery Division and the Complex Business Litigation Program differ",
        columns: ["Question", "Chancery Division, General Equity", "Complex Business Litigation Program"],
        rows: [
          { label: "What is it?", cells: ["A division of the Superior Court under the state constitution", "A program for complex business, commercial, and construction cases"] },
          { label: "Typical disputes", cells: ["Internal governance and control, dissolution among owners, receivership, derivative suits, and actions on restrictive covenants or trade secrets to protect a business", "Merger and acquisition disputes, sales and secured transactions, business torts, intellectual property, complex construction"] },
          { label: "Amount", cells: ["No threshold found in the sources read", "At least $200,000 with self-designation; a motion may be made for a smaller case"] },
          { label: "Decision maker", cells: ["A judge", "Jury and non-jury matters"] },
        ],
      },
    },
    {
      id: "decides",
      heading: "Can the Chancery Division award money without a jury?",
      bodyHtml:
        "<p>It can in some cases. The constitution lets each division exercise the other's powers when the ends of justice require, so that a matter can be completely decided in one place. In Lyn-Anna Properties, Ltd. v. Harborview Development Corp., decided in 1996, the New Jersey Supreme Court held that the Chancery Division may keep and try, without a jury, legal claims that are ancillary to the equitable claims. The choice is discretionary.</p><p>The jury right in the constitution remains, so where a money claim will be tried is a question for counsel at the start. It affects whether a damages opinion is written for a judge or for jurors.</p>",
    },
    {
      id: "disclosure",
      heading: "How are expert reports and testimony handled?",
      bodyHtml:
        "<p>Timing and form come from the New Jersey court rules and the judge's case management order. The text of those rules could not be opened from an official or library copy for this page, so no deadline is given here, and counsel should confirm it. In the Complex Business Litigation Program, the published guidelines call for a joint discovery plan before the first conference and a comprehensive scheduling order that fixes every discovery deadline.</p><p>The standard for the opinion itself is set out in published decisions. In Townsend v. Pierre, decided in 2015, the New Jersey Supreme Court explained the net opinion rule: an expert's conclusion that factual evidence does not support is inadmissible. The case arose from a fatal collision, and the expert's opinion on causation was barred because the evidence contradicted it.</p>",
    },
    {
      id: "report",
      heading: "What does this mean for a valuation or damages report?",
      bodyHtml:
        "<p>An ownership dispute usually asks what an interest is worth on a stated date. The report should state the valuation date, the standard of value counsel has supplied, and any discount as separate lines, because the court may accept the enterprise value and rule differently on a discount.</p><p>The net opinion rule makes the link from record to number the part to check hardest. Each growth rate, margin, and adjustment to owner compensation should point to a document or testimony, and where a witness has contradicted an assumption the report should address it. If equitable and money claims travel together, the valuation and the lost profits should be reconciled so that the same future earnings are not counted in both.</p>",
    },
  ],
  faqs: [
    { question: "What is the dollar threshold for New Jersey's Complex Business Litigation Program?", answer: "At least $200,000 in controversy, with the litigants designating the case as complex commercial or complex construction. A party may ask by motion to include a case below that amount." },
    { question: "Where does a New Jersey shareholder oppression or dissolution case go?", answer: "The program guidelines exclude disputes over internal governance, control, and dissolution among owners from the Complex Business Litigation Program and leave general equity cases where they were. Counsel decides where to file a particular claim." },
    { question: "What is a net opinion in New Jersey?", answer: "It is an expert conclusion without support in the factual record. New Jersey courts exclude it. For a damages expert the usual exposure is a growth rate or margin stated from experience with no document behind it." },
    { question: "Does the Chancery Division publish its own expert report deadline?", answer: "None was found in a source that could be opened for this page. The court rules and the case management order govern, and counsel should give the expert the dates in writing at the start." },
  ],
  sources: [
    { label: "New Jersey Constitution (judicial article and right to jury trial)", url: "https://www.njleg.state.nj.us/constitution" },
    { label: "New Jersey Courts, Complex Business Litigation Program (Internet Archive copy captured November 24, 2026)", url: "https://web.archive.org/web/20261124214724/https://www.njcourts.gov/courts/civil/complex-business-litigation" },
    { label: "Complex Business Litigation Program Case Management Guidelines, Directive 01-19 (Internet Archive copy captured February 13, 2026)", url: "https://web.archive.org/web/20260213101317/https://www.njcourts.gov/sites/default/files/forms/12369_cblp_case_mgmt_guidelines.pdf" },
    { label: "Lyn-Anna Properties, Ltd. v. Harborview Development Corp., 145 N.J. 313 (1996)", url: "https://static.case.law/nj/145/html/0313-01.html" },
    { label: "Townsend v. Pierre, 221 N.J. 36 (2015)", url: "https://static.case.law/nj/221/html/0036-01.html" },
  ],
  related: [HUB_LINK, VALUATION, { title: "Partnership and Shareholder Disputes", href: "/case-types/partnership-and-shareholder-dispute", description: "Valuation questions when owners separate." }, { title: "District of New Jersey", href: "/jurisdictions/federal/district-of-new-jersey", description: "Expert disclosure in the federal court for New Jersey." }],
};

const texas: CommercialCourt = {
  ...BASE,
  slug: "texas-business-court",
  stateSlug: "texas",
  name: "Texas Business Court",
  title: "Damages Experts in the Texas Business Court",
  metaTitle: "Texas Business Court Damages Experts",
  metaDescription: "Texas Business Court thresholds after the 2025 amendments, jury trial, expert designation 90 and 60 days before discovery ends, and early damages disclosure.",
  tldr: "The Texas Business Court opened for filings on September 1, 2024. Most of its cases must involve more than $5 million, and the amount does not matter for governance and similar claims when a party is a publicly traded company. Juries remain available. The Texas Rules of Civil Procedure set the expert dates unless the scheduling order changes them.",
  comparison: [
    "Governance, derivative, securities, and fiduciary claims, qualified transactions, and, since the 2025 act, intellectual property and trade secrets",
    "More than $5 million, or any amount for governance and similar claims if a party is publicly traded",
    "A jury where the constitution requires one; otherwise the judge",
    "Designation 90 days (party seeking relief) or 60 days (others) before discovery ends, unless ordered otherwise",
  ],
  sections: [
    {
      id: "cases",
      heading: "What cases does the Texas Business Court hear?",
      bodyHtml:
        "<p>The court was created by a 2023 act and its jurisdiction was widened by a 2025 act. Two groups of cases carry a threshold of more than $5 million in controversy, not counting interest, statutory or exemplary damages, penalties, attorney's fees, or costs.</p><ul><li>Derivative claims, governance and internal affairs, securities and trade regulation claims, claims against owners and controlling persons, and fiduciary breach. If a party is a publicly traded company, these qualify at any amount.</li><li>Qualified transactions, contracts in which the parties agreed to the court's jurisdiction, certain Finance Code and Business and Commerce Code claims, and intellectual property, including trade secrets. The 2025 act lowered this group's threshold from $10 million.</li></ul><p>The acts exclude several kinds of case, among them claims for bodily injury or death, legal malpractice, and consumer transactions.</p>",
    },
    {
      id: "decides",
      heading: "Does a judge or a jury decide?",
      bodyHtml:
        "<p>A party has the right to a jury trial when the constitution requires it, and the 2023 act applies the practice, procedure, and evidence rules of the district courts. Appeals go to the Fifteenth Court of Appeals. A damages report therefore has to work for a jury and for an appellate court that will read the method in the record.</p>",
    },
    {
      id: "disclosure",
      heading: "When are experts designated and what must they produce?",
      bodyHtml:
        "<p>Under the Texas Rules of Civil Procedure, a party seeking affirmative relief designates its experts 90 days before the discovery period ends, and other parties 60 days before, unless the court orders otherwise. The designation covers the subject, the substance of the opinions and their basis, the materials provided to, reviewed by, or prepared by the expert, a resume with ten years of publications, four years of testimony, and compensation. If the opinions have not been put in tangible form, the court may order a report. Draft reports are protected, and so are most communications between counsel and the expert.</p><p>The court's local rules, effective October 1, 2026, put every case under a scheduling order. The parties submit a proposed order on the assigned judge's form, generally within 30 days of the first defendant's appearance. No separate expert provision was found in those local rules.</p>",
    },
    {
      id: "early-number",
      heading: "How early is a damages figure due?",
      bodyHtml:
        "<p>Early. The initial disclosures, due within 30 days after the first answer, include the amount and any method of calculating economic damages. That comes months before the expert designation. A preliminary figure should name its method, the records it rests on, and what is still missing, so that a later change reads as the arrival of data and not as a new theory.</p>",
    },
    {
      id: "report",
      heading: "What does this mean for a damages or valuation report?",
      bodyHtml:
        "<p>The amount in controversy excludes interest, exemplary damages, and fees, so a calculation used to show the threshold should separate them from the underlying loss.</p><p>Reliability is tested under the Texas evidence rules. In E.I. du Pont de Nemours and Co. v. Robinson, decided in 1995, the Texas Supreme Court required expert testimony to be relevant and reliable and listed six factors that do not limit the inquiry, including whether the theory can be tested and how far it rests on the expert's subjective interpretation. That case concerned damage to pecan trees, and the plaintiffs' expert had not ruled out other causes. The same gap appears in a lost profits report that attributes every lost dollar to the defendant without testing the market, pricing, or the plaintiff's own decisions.</p>",
    },
  ],
  faqs: [
    { question: "Is the Texas Business Court threshold $5 million or $10 million?", answer: "The 2025 act lowered the $10 million figure, so both main groups of cases now use more than $5 million. Older articles and forms may still show $10 million." },
    { question: "Does the $5 million threshold apply if a party is a public company?", answer: "Not for the governance, derivative, securities, and similar claims in the first group, which qualify at any amount when a party is publicly traded. The transaction and intellectual property group has no such exception in the acts read for this page." },
    { question: "Is a written expert report automatic in the Texas Business Court?", answer: "The state rules call for a designation with listed contents and allow the court to order a report if the opinions are not already in tangible form. The scheduling order in the case may ask for more." },
    { question: "Who hears an appeal from the Texas Business Court?", answer: "The Fifteenth Court of Appeals, under the 2023 act that created the court." },
  ],
  sources: [
    { label: "Texas House Bill 19, 88th Legislature, Regular Session (2023), enrolled text", url: "https://capitol.texas.gov/tlodocs/88R/billtext/html/HB00019F.HTM" },
    { label: "Texas House Bill 40, 89th Legislature, Regular Session (2025), enrolled text", url: "https://capitol.texas.gov/tlodocs/89R/billtext/html/HB00040F.HTM" },
    { label: "Texas Business Court, About the Court", url: "https://www.txcourts.gov/businesscourt/about-the-court/" },
    { label: "Local Rules of the Business Court of Texas, effective October 1, 2026", url: "https://www.txcourts.gov/media/1463407/tbc-local-rules-10126-with-signatures.pdf" },
    { label: "Texas Rules of Civil Procedure", url: "https://www.txcourts.gov/media/1463426/texas-rules-of-civil-procedure.pdf" },
    { label: "E.I. du Pont de Nemours and Co. v. Robinson, 923 S.W.2d 549 (Tex. 1995)", url: "https://static.case.law/sw2d/923/html/0549-01.html" },
  ],
  related: [HUB_LINK, LOST_PROFITS, { title: "Intellectual Property Damages", href: "/services/intellectual-property-damages", description: "Royalties, lost profits, and unjust enrichment." }, { title: "Lost Profits for a New Business", href: "/guides/lost-profits-for-a-new-business", description: "The evidence used when there is no track record." }],
};

export const commercialCourts: CommercialCourt[] = [delaware, newYork, newJersey, texas];

export const commercialCourtColumns = ["What it hears", "Dollar threshold", "Who decides", "Expert disclosure"];

/** The hub's comparison table, built from the court pages so the two cannot disagree. */
export const commercialCourtTable: TableData = {
  heading: "Four business courts side by side",
  caption: "What each business court hears, its dollar threshold, who decides, and how experts are disclosed",
  columns: ["Court", ...commercialCourtColumns],
  rows: commercialCourts.map((c) => ({ label: c.name, cells: c.comparison })),
};

/** The hub at /jurisdictions/commercial-courts (title and description are literals in CommercialCourtsHubPage.tsx). */
export const commercialCourtsHub = {
  title: "Business Courts: Thresholds and Expert Disclosure Compared",
  tldr: "Delaware, New York, New Jersey, and Texas each send business disputes to a different kind of court. They differ in the amount that must be in dispute, in whether a jury may decide, and in how an expert report is exchanged, and each of those changes how a damages or valuation expert plans the work.",
  authorSlug: BASE.authorSlug,
  datePublished: READ,
  dateModified: READ,
  sections: [
    {
      id: "differences",
      heading: "Which differences matter most to a damages expert?",
      bodyHtml:
        "<p>The first is the calendar. New York counts four months from the end of fact discovery to the end of expert discovery. Texas counts backward, 90 or 60 days from the end of the discovery period. Delaware leaves the sequence to a stipulation and order. New Jersey's dates come from its court rules and the case order.</p><p>The second is the file. Delaware's amended rule, effective February 15, 2027, calls for native spreadsheets with formulas. New York asks for the information considered, a wider set than the information relied on. Texas asks for materials provided to, reviewed by, or prepared by the expert.</p><p>The third is the reader. Delaware's Chancery judges and New Jersey's General Equity judges find the facts themselves. New York and Texas may seat a jury.</p>",
    },
    {
      id: "equity",
      heading: "Is a chancery court the same as a business court?",
      bodyHtml:
        "<p>No. A chancery court is a court of equity, defined by the kind of relief sought. The New York and Texas courts are defined by subject and amount. New Jersey has both ideas side by side: a Chancery Division for equity and a separate Complex Business Litigation Program for commercial and construction cases of at least $200,000.</p>",
    },
  ],
  faqs: [
    { question: "Which of these business courts has no dollar threshold?", answer: "The Delaware Court of Chancery has no general minimum, and none was found for New Jersey's Chancery Division. New York and Texas set thresholds, with exceptions for certain governance and derivative claims." },
    { question: "How should a report show the amount in controversy for a business court filing?", answer: "By separating the underlying loss from interest, exemplary or punitive damages, and fees. New York and Texas both exclude those items from the threshold amount." },
    { question: "How many years of prior testimony must an expert list in each court?", answer: "Four in New York's Commercial Division and under the Texas rules. Five under Delaware's amended rule, effective February 15, 2027. No New Jersey period is given here because the rule text could not be opened." },
    { question: "Can the same damages model be used in all four courts?", answer: "The arithmetic can. The packaging changes: the disclosure list, the service date, whether the spreadsheet itself is produced, and whether the explanation is written for a judge or a jury." },
  ],
};
