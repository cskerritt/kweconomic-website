import type { TableData } from "../types";
import type { CourtPage } from "./court-page";
import { federalDistricts, type FederalDistrict } from "./federal-districts";

// Federal circuit pages (/jurisdictions/federal/circuits/<slug>). A circuit has a page only when at least two of
// its own published opinions on economic or damages testimony were opened and read; every description below was
// checked against the opinion text. Opinions without a confirmed reporter citation are cited by docket number.

export interface CircuitOpinion {
  name: string;
  cite: string;
  /** Decision date as the opinion shows it. */
  date: string;
  url: string;
  testimony: string;
  ruling: string;
}

export interface CircuitCourt extends CourtPage {
  /** The FederalDistrict.circuit value; null for the Federal Circuit, which has no districts of its own. */
  circuit: string | null;
  /** The answer under "Which districts" (the district links follow it). */
  coverage: string;
  opinions: CircuitOpinion[];
}

const READ = "2026-12-24";
const caseLaw = (path: string) => `https://static.case.law/${path}-01.html`;
const govinfo = (granule: string) => `https://www.govinfo.gov/content/pkg/${granule.replace(/-\d+$/, "")}/pdf/${granule}.pdf`;
const CIRCUITS_STATUTE = { label: "28 U.S.C. 41, number and composition of circuits", url: "https://www.law.cornell.edu/uscode/text/28/41" };
const RULE_702 = { label: "Federal Rule of Evidence 702, testimony by expert witnesses", url: "https://www.law.cornell.edu/rules/fre/rule_702" };
const CHECKLIST = { title: "Admissibility Checklist for Lost Profits and Valuation", href: "/guides/admissibility-checklist-lost-profits-valuation", description: "The questions a damages report should answer before it is served." };
const BY_CIRCUIT = { title: "Federal Districts by Circuit", href: "/jurisdictions", description: "Every federal district page, grouped by circuit." };
const LOST_PROFITS = { title: "Lost Profits and Commercial Damages", href: "/services/lost-profits-and-commercial-damages", description: "But-for revenue, avoided cost, and the loss period." };
const EARNINGS = { title: "Lost Earnings and Earning Capacity", href: "/services/lost-earnings-and-earning-capacity", description: "Past and future earnings, benefits, and present value." };
const VALUATION = { title: "Business Valuation", href: "/services/business-valuation", description: "Valuation work for shareholder, partnership, and transaction disputes." };
const NEW_BUSINESS = { title: "New Business Rule by State", href: "/jurisdictions/new-business-rule", description: "How each state treats lost profits without a track record." };

interface Draft extends Pick<CircuitCourt, "slug" | "circuit" | "metaDescription" | "tldr" | "coverage" | "opinions" | "sections" | "faqs"> {
  service: CourtPage["related"][number];
  /** Set when the page's own copy changes after the sources were read; `readOn` stays the day they were read. */
  dateModified?: string;
  /** Opinions discussed in the text and not in the table. */
  alsoRead?: CourtPage["sources"];
}

function page({ service, alsoRead = [], dateModified = READ, ...d }: Draft): CircuitCourt {
  const name = `${d.circuit ?? "Federal"} Circuit`;
  return {
    ...d,
    name,
    title: `Economic and Damages Expert Testimony in the ${name}`,
    metaTitle: `${name}: Economic Expert Testimony`,
    authorSlug: "christopher-skerritt",
    datePublished: READ,
    dateModified,
    readOn: READ,
    sources: [
      ...d.opinions.map((o) => ({ label: `${o.name}, ${o.cite}`, url: o.url })),
      ...alsoRead,
      ...(d.circuit ? [CIRCUITS_STATUTE] : []),
      RULE_702,
    ],
    related: [BY_CIRCUIT, CHECKLIST, service, ...(service === LOST_PROFITS ? [NEW_BUSINESS] : [])],
  };
}

export const circuitCourts: CircuitCourt[] = [
  page({
    slug: "first-circuit",
    circuit: "First",
    service: LOST_PROFITS,
    metaDescription: "First Circuit decisions on lost profits experts, including Packgen and the 2026 ZipBy opinion, with the New England and Puerto Rico districts the court covers.",
    tldr: "The First Circuit has twice affirmed the admission of lost profits projections that were attacked as unsupported, in 2017 and again in 2026. In both, the expert had explained the assumptions and tied them to facts in the case, and the remaining weaknesses were left to cross-examination.",
    coverage: "Four New England states and Puerto Rico. Connecticut and Vermont, though in New England, belong to the Second Circuit.",
    opinions: [
      { name: "Packgen v. Berry Plastics Corp.", cite: "847 F.3d 80 (1st Cir. 2017)", date: "February 1, 2017", url: caseLaw("f3d/847/html/0080"), testimony: "A ten-year lost profits projection by an accountant and valuation analyst, built on a simulation of sales to refineries", ruling: "Admission affirmed. A market survey was not required, and the existence of other ways to gather facts did not make the facts used insufficient" },
      { name: "ZipBy USA LLC v. Parzych", cite: "No. 24-1494 (1st Cir. 2026)", date: "March 20, 2026", url: govinfo("USCOURTS-ca1-24-01494-0"), testimony: "Lost profits resting in part on projections made before the pandemic", ruling: "Admission affirmed. The expert explained the assumptions and accounted for the pandemic, and what remained was for cross-examination" },
    ],
    sections: [
      { id: "reading", heading: "What did the lost profits experts do that held up?", bodyHtml: "<p>In Packgen the expert did not assume that every prospective customer would buy. He assigned each refinery a one-in-ten chance of purchase in a year and ran a simulation, then subtracted actual and expected mitigating sales. The $7.2 million verdict was affirmed. The probability was open to attack, but it was stated, and the jury could weigh it.</p><p>ZipBy came after the 2023 amendment to Rule 702, and the court recited its standard: the party offering the expert must show that the requirements are more likely than not met. Old projections were still usable because the expert said what had changed since they were made and adjusted for it.</p>" },
      { id: "report", heading: "What should a lost profits report filed in this circuit show?", bodyHtml: "<p>Where sales were prospects and not contracts, the report should give the chance of each sale and the reason for that figure. Where it starts from a management forecast, it should state the forecast's date and purpose and list each event since then that would move it. Mitigating sales, both achieved and expected, need their own line.</p>" },
      { id: "later", heading: "What later authority was checked?", bodyHtml: "<p>A search of appellate opinions on govinfo.gov on December 24, 2026 for Rule 702 with damages expert, economist, or lost profits returned ZipBy among its recent results. That collection is incomplete, and the other results were not reviewed in full.</p>" },
    ],
    faqs: [
      { question: "Does the First Circuit require a market survey for lost profits?", answer: "Not in Packgen. The court affirmed a projection made without one and said that other available ways of gathering facts did not make the facts used insufficient." },
      { question: "Can a pre-pandemic forecast support damages in the First Circuit?", answer: "It did in ZipBy, where the expert explained the assumptions behind the projections and accounted for the pandemic's effect." },
      { question: "Which First Circuit opinion applies the 2023 amendment to a lost profits expert?", answer: "ZipBy USA LLC v. Parzych, decided March 20, 2026, states the more likely than not standard and affirms admission." },
      { question: "Is Puerto Rico part of the First Circuit?", answer: "Yes. Appeals from the District of Puerto Rico go to the First Circuit, along with those from Maine, Massachusetts, New Hampshire, and Rhode Island." },
    ],
  }),
  page({
    slug: "second-circuit",
    circuit: "Second",
    service: EARNINGS,
    metaDescription: "Second Circuit decisions on economic experts: Boucher on lost earnings assumptions and Schonfeld on lost profits and asset value, with its six district courts.",
    tldr: "Two Second Circuit decisions mark the ends of the range. Boucher vacated a lost earnings award because the expert assumed full-time work the plaintiff had never done. Schonfeld allowed an expert to value a lost income-producing asset even though the claim for the new venture's lost profits failed.",
    coverage: "New York, with its four districts, together with Connecticut and Vermont.",
    opinions: [
      { name: "Boucher v. U.S. Suzuki Motor Corp.", cite: "73 F.3d 18 (2d Cir. 1996)", date: "January 2, 1996", url: caseLaw("f3d/73/html/0018"), testimony: "Lost earnings that assumed full-time, year-round work and a 19 percent fringe benefit rate", ruling: "Admission was an abuse of discretion, because the work history was seasonal and intermittent. Lost earnings award vacated" },
      { name: "Schonfeld v. Hilliard", cite: "218 F.3d 164 (2d Cir. 2000)", date: "July 5, 2000", url: caseLaw("f3d/218/html/0164"), testimony: "Lost profits of a new cable venture, and the market value of the supply agreements it lost", ruling: "Lost profits claim failed for lack of reasonable certainty under New York law. Exclusion of the asset value testimony reversed" },
    ],
    sections: [
      { id: "history", heading: "How closely must an earnings projection follow work history?", bodyHtml: "<p>Boucher turns on the distance between the assumption and the record. The plaintiff had worked in seasons and between jobs, and the model gave him steady employment with benefits. A departure from past earnings may be supportable, but the support has to be in evidence: a job offer, a completed credential, or testimony on changed availability. Fringe benefits need the same showing, since a percentage taken from national data presumes a job that provides them.</p>" },
      { id: "asset", heading: "When can an asset be valued if lost profits are too uncertain?", bodyHtml: "<p>Schonfeld separates two questions. Lost profits ask what the plaintiff would have earned over time, and the new venture could not prove that with reasonable certainty. Market value asks what a buyer would have paid for the asset on the date it was lost, even though a buyer thinks about future income. Counsel decides which measure the law allows. The expert should build them as separate analyses with separate dates, and keep the lost profits forecast from becoming the only support for the value. The court did not decide whether the lost profits testimony itself met the reliability standard.</p>" },
      { id: "later", heading: "What later authority was checked?", bodyHtml: "<p>The same-day search of govinfo.gov, December 24, 2026, returned no Second Circuit opinion since 2019 for Rule 702 with damages expert, economist, or lost profits. That says more about the collection than the court, so counsel should run a full citator check on both decisions.</p>" },
    ],
    faqs: [
      { question: "Can an economist in the Second Circuit assume full-time work for a part-time worker?", answer: "Only with support in the record. In Boucher the assumption contradicted a seasonal and intermittent work history, and the award that rested on it was vacated." },
      { question: "What is the difference between lost profits and lost asset value in Schonfeld?", answer: "Lost profits measure income over future years. Asset value measures what a buyer would pay on the date of loss. The court rejected the first for lack of reasonable certainty and allowed expert proof of the second." },
      { question: "Did Schonfeld decide whether the lost profits expert was reliable?", answer: "No. The claim failed on reasonable certainty under New York law, and the court left the reliability question on that testimony undecided." },
      { question: "Which federal courts send appeals to the Second Circuit?", answer: "The Eastern, Northern, Southern, and Western Districts of New York, the District of Connecticut, and the District of Vermont." },
    ],
  }),
  page({
    slug: "third-circuit",
    dateModified: "2026-12-30",
    circuit: "Third",
    service: LOST_PROFITS,
    metaDescription: "Third Circuit decisions on economic experts: Elcock on lost earnings assumptions and ZF Meritor on business plan projections, with the districts it covers.",
    tldr: "The Third Circuit looks at where an economist's inputs come from. Elcock found it an abuse of discretion to admit a lost earnings model whose assumptions did not match the record. ZF Meritor affirmed exclusion of damages built on a business plan the expert could not explain, yet allowed the plaintiffs to submit alternate calculations.",
    coverage: "Delaware, New Jersey, Pennsylvania, and the Virgin Islands.",
    opinions: [
      { name: "Elcock v. Kmart Corp.", cite: "233 F.3d 734 (3d Cir. 2000)", date: "November 20, 2000", url: caseLaw("f3d/233/html/0734"), testimony: "Lost earnings assuming total disability and earnings more than twice the actual pre-injury figure", ruling: "Admission was an abuse of discretion. Inviting the jury to adjust the figure did not cure it" },
      { name: "ZF Meritor, LLC v. Eaton Corp.", cite: "696 F.3d 254 (3d Cir. 2012)", date: "September 28, 2012", url: caseLaw("f3d/696/html/0254"), testimony: "Antitrust damages resting on one page of a young company's internal projections", ruling: "Exclusion affirmed, because the assumptions behind the projections were relatively unknown. Denial of leave to submit alternate calculations reversed" },
    ],
    sections: [
      { id: "handoff", heading: "What went wrong between the vocational and economic opinions in Elcock?", bodyHtml: "<p>The vocational witness testified to a disability of 50 to 60 percent, and the court understood his report to say either 50 to 60 or 50 to 75. The economic model used 100 percent. It also set pre-injury earnings at $12,480 when the actual figure was $5,774, left out earnings after the injury, and ignored evidence of a shortened life expectancy. The court also required a closer look at the vocational method itself.</p><p>The lesson is one of handoff. The percentage in the economic table should be the percentage in the vocational report, or the report should say why it differs.</p>" },
      { id: "plan", heading: "When can a damages expert use a company's business plan?", bodyHtml: "<p>ZF Meritor does not bar internal projections. The court contrasted an earlier case in which the expert had also closely examined market conditions and competitors' past performance. What failed was reliance on figures whose origin the expert did not know. Before using a plan, the expert should learn who prepared it, for what purpose, from what data, and how earlier plans compared with results.</p><p>The second half of the ruling is practical. A report that already contains the data for an alternate calculation lets the court see the result under the alternative.</p>" },
      { id: "later", heading: "What later authority was checked?", bodyHtml: "<p>The December 24, 2026 search of govinfo.gov returned Home Depot USA, Inc. v. Lafarge North America Inc., decided February 2, 2023. There the court vacated the exclusion of an economist because the district court had leaned on rulings from related litigation, and sent the case back for a decision on qualifications, reliability, and fit. Counsel should confirm anything decided since.</p>" },
    ],
    alsoRead: [{ label: "Home Depot USA, Inc. v. Lafarge North America Inc., No. 22-1122 (3d Cir. 2023)", url: govinfo("USCOURTS-ca3-22-01122-0") }],
    faqs: [
      { question: "Can a Third Circuit jury simply correct an economist's bad assumption?", answer: "Not as a substitute for a supported model. In Elcock the offer to let jurors adjust the figure did not cure assumptions that had no footing in the record." },
      { question: "Did ZF Meritor end the plaintiffs' damages claim?", answer: "No. The original estimate stayed out, but the court of appeals reversed the refusal to let the plaintiffs submit alternate damages calculations." },
      { question: "May one judge adopt another judge's ruling on the same economist?", answer: "Home Depot v. Lafarge vacated an exclusion that rested on rulings in related litigation and required a fresh decision on qualifications, reliability, and fit." },
      { question: "Are the Virgin Islands in the Third Circuit?", answer: "Yes, together with Delaware, New Jersey, and Pennsylvania." },
    ],
  }),
  page({
    slug: "fourth-circuit",
    circuit: "Fourth",
    service: LOST_PROFITS,
    metaDescription: "Fourth Circuit decisions on damages experts: Tyger on unsupported cost calculations and Bresler on contested inputs and late disclosure, with its districts.",
    tldr: "In the Fourth Circuit the line runs between an assumption nobody proved and an input the experts dispute. Tyger vacated cost items built on unproven assumptions. Bresler affirmed testimony whose interest rate and insurance cost inputs were contested, and weighed a late disclosure under five factors.",
    coverage: "Maryland, North Carolina, South Carolina, Virginia, and West Virginia.",
    opinions: [
      { name: "Tyger Construction Co. v. Pensacola Construction Co.", cite: "29 F.3d 137 (4th Cir. 1994)", date: "July 8, 1994", url: caseLaw("f3d/29/html/0137"), testimony: "Excess construction cost, including a learning curve claim and a 48.96 percent factor", ruling: "Admission was an abuse of discretion because the record did not support the assumptions. Those items vacated" },
      { name: "Bresler v. Wilmington Trust Co.", cite: "855 F.3d 178 (4th Cir. 2017)", date: "April 20, 2017", url: caseLaw("f3d/855/html/0178"), testimony: "Damages from life insurance funding, with disputed insurance costs and interest rates", ruling: "Admission affirmed. The dispute over variables went to weight, and late disclosure of a calculation was harmless" },
    ],
    sections: [
      { id: "causation", heading: "How does Tyger treat a percentage applied to cost?", bodyHtml: "<p>As a claim that needs its own proof. An expert may know that crews slow down when a job is disrupted. It is another step to say that this job slowed by a stated percentage because of this defendant. The opinion also ties damages testimony to causation: a calculation must relate to the harm the defendant caused.</p><p>For a delay or disruption claim, that means item-by-item support, with daily logs, payroll, and the bid estimate behind each factor, so that the failure of one item leaves the others standing.</p>" },
      { id: "late", heading: "What happens if a calculation is disclosed late?", bodyHtml: "<p>Bresler looked at the surprise to the other side, its ability to cure that surprise, the disruption to trial, the importance of the evidence, and the explanation for the delay. The late calculation was found harmless there, though one judge dissented on the point. A damages expert should not plan on that outcome. When new data changes a figure, the revised schedule should go to counsel promptly with a note of what changed.</p>" },
      { id: "later", heading: "What later authority was checked?", bodyHtml: "<p>No Fourth Circuit opinion since 2019 came up in the govinfo.gov search run on December 24, 2026 for Rule 702 together with damages expert, economist, or lost profits. Both decisions here predate the 2023 amendment to Rule 702, so counsel should look for later decisions on whether a disputed input goes to weight.</p>" },
    ],
    faqs: [
      { question: "What made the cost testimony in Tyger inadmissible?", answer: "Its assumptions had no support in the evidence. The court vacated the damages items that depended on them." },
      { question: "Is a dispute over the interest rate a reason to exclude a Fourth Circuit damages expert?", answer: "It was not in Bresler. The court treated disagreement over variables such as interest rates and insurance cost as a matter of weight." },
      { question: "Which factors decide whether a late damages disclosure is harmless in the Fourth Circuit?", answer: "Surprise, the ability to cure it, disruption of the trial, the importance of the evidence, and the explanation for the failure to disclose." },
      { question: "Is the District of Columbia in the Fourth Circuit?", answer: "No. It has its own circuit. The Fourth covers Maryland, Virginia, West Virginia, and the Carolinas." },
    ],
  }),
  page({
    slug: "fifth-circuit",
    circuit: "Fifth",
    service: VALUATION,
    metaDescription: "Fifth Circuit decisions on economic experts: Eymard on earnings growth and Wellogix on trade secret value, with Texas, Louisiana, and Mississippi districts.",
    tldr: "The Fifth Circuit has rejected a growth rate the record made incredible and accepted a trade secret value anchored to what investors paid. Eymard, from 1986, told trial judges to take hold of expert testimony. Wellogix, from 2013, upheld a large award resting on venture capital evidence.",
    coverage: "Louisiana, Mississippi, and Texas.",
    opinions: [
      { name: "Eymard v. Pan American World Airways", cite: "795 F.2d 1230 (5th Cir. 1986)", date: "August 6, 1986", url: caseLaw("f2d/795/html/1230"), testimony: "Loss of inheritance assuming 8 percent real salary growth for almost 40 years and a 5 percent tax rate", ruling: "Award for loss of inheritance reversed as too speculative" },
      { name: "Wellogix, Inc. v. Accenture, L.L.P.", cite: "716 F.3d 867 (5th Cir. 2013)", date: "May 15, 2013", url: caseLaw("f3d/716/html/0867"), testimony: "A $27.8 million trade secret value drawn from venture capital investment and projections", ruling: "$26.2 million compensatory award upheld, under a flexible approach to trade secret damages" },
    ],
    sections: [
      { id: "growth", heading: "Why was the growth rate in Eymard rejected?", bodyHtml: "<p>The economist looked only at past income. He did not consider limits on the companies' expansion, the depressed and cyclical state of the marine industry, or the person's own later career choices. The tax rate had a similar flaw. To keep paying 5 percent, he would have needed to keep buying boats on credit, to a fleet of 129.</p><p>That is a test worth running on any long projection: carry the assumption to its last year and describe the world it implies.</p>" },
      { id: "investment", heading: "How can investment evidence support a trade secret value?", bodyHtml: "<p>In Wellogix the value was tied to money that outside investors had put in after doing their own diligence. A price paid at arm's length is evidence from outside the litigation. The report should still say what the investors bought, since a share of a company is not the same as one of its secrets, and should reconcile the dates.</p>" },
      { id: "later", heading: "What later authority was checked?", bodyHtml: "<p>The govinfo.gov search on December 24, 2026 returned Jacked Up, L.L.C. v. Sara Lee Corp., decided April 3, 2020. It is unpublished, so its weight as precedent is a question for counsel. It affirmed exclusion of a lost profits report that relied on another person's projections without verifying them.</p>" },
    ],
    alsoRead: [{ label: "Jacked Up, L.L.C. v. Sara Lee Corp., No. 19-10391 (5th Cir. 2020) (unpublished)", url: govinfo("USCOURTS-ca5-19-10391-0") }],
    faqs: [
      { question: "What growth rate did the Fifth Circuit call incredible in Eymard?", answer: "Eight percent a year after inflation, carried for almost 40 years, from an economist who had looked only at past income." },
      { question: "Can venture capital funding be used to value a trade secret in the Fifth Circuit?", answer: "It was in Wellogix, where the court upheld the award and described the approach to trade secret damages as flexible. The report still has to connect the investment to the secret." },
      { question: "Must an expert in the Fifth Circuit verify projections prepared by someone else?", answer: "Jacked Up affirmed exclusion where the expert had not. The opinion is unpublished, but checking the source and the past accuracy of a projection is sound practice in any court." },
      { question: "Which states make up the Fifth Circuit?", answer: "Texas, Louisiana, and Mississippi. Alabama, Florida, and Georgia are in the Eleventh Circuit." },
    ],
  }),
  page({
    slug: "sixth-circuit",
    circuit: "Sixth",
    service: EARNINGS,
    metaDescription: "Sixth Circuit decisions on economic experts: Andler on earning capacity and Scrap Metal on antitrust damages data, with the nine district courts it covers.",
    tldr: "The Sixth Circuit has treated earning capacity as different from actual earnings and data disputes as different from unreliability. Andler reversed the exclusion of an expert who used full-time averages for a part-time worker. Scrap Metal affirmed an economist whose data were contested.",
    coverage: "Kentucky, Michigan, Ohio, and Tennessee, which together have nine federal districts.",
    opinions: [
      { name: "Andler v. Clear Channel Broadcasting, Inc.", cite: "670 F.3d 717 (6th Cir. 2012)", date: "February 29, 2012", url: caseLaw("f3d/670/html/0717"), testimony: "Earning capacity of a part-time childcare worker measured by full-time averages from the Bureau of Labor Statistics", ruling: "Exclusion reversed. Earning capacity, under Ohio law, is not limited to actual pre-injury earnings, though a departure must be justified" },
      { name: "In re Scrap Metal Antitrust Litigation", cite: "527 F.3d 517 (6th Cir. 2008)", date: "May 15, 2008", url: caseLaw("f3d/527/html/0517"), testimony: "Class damages comparing prices during and after the alleged conspiracy", ruling: "Admission affirmed. The dispute over the data went to accuracy and weight" },
    ],
    sections: [
      { id: "capacity", heading: "Can the report use earnings the person never had?", bodyHtml: "<p>Under Andler it can, if it says why. The question for earning capacity is what the person could have earned, and the opinion distinguished the Second Circuit's Boucher decision, where the claim rested on steady work the record contradicted. The report should state which concept it measures. If it uses a full-time average for someone who worked part time, it should explain the reasons for part-time work and whether they would have continued.</p>" },
      { id: "data", heading: "When is a data problem a question for the jury?", bodyHtml: "<p>Scrap Metal treats the choice of a during-and-after comparison as the method and the quality of the price data as a point for cross-examination. That leaves work for both sides. The expert offering the comparison should show that nothing else changed between the periods, or adjust for it. The responding expert should rerun the model with corrected data, because the size of the change tells the jury whether the flaw matters.</p><p>Scrap Metal predates the December 1, 2023 amendment to Rule 702. The court must now find it more likely than not that the basis is sufficient and the method reliably applied before a dispute over data goes to weight. The Sixth Circuit quoted the committee note on that point in In re Onglyza, 93 F.4th 339 (6th Cir. 2024).</p>" },
      { id: "later", heading: "What later authority was checked?", bodyHtml: "<p>One recent decision points the other way on its facts. In Endless River Technologies, LLC v. TransUnion, LLC, amended January 17, 2025 and not recommended for publication, the court held that a damages expert should have been excluded. The valuation date conflicted with the assumed start date, and the venture capital method lacked support. It appeared in a govinfo.gov search on December 24, 2026, which does not cover every opinion.</p>" },
    ],
    alsoRead: [{ label: "Endless River Technologies, LLC v. TransUnion, LLC, Nos. 23-3087 and 23-3144 (6th Cir. 2025) (not recommended for publication)", url: govinfo("USCOURTS-ca6-23-03087-1") }],
    faqs: [
      { question: "Is earning capacity the same as past earnings in the Sixth Circuit?", answer: "Not under Andler, which applied Ohio law. Capacity concerns what the person could have earned, and the expert must justify a figure above the actual history. Other states' law may differ." },
      { question: "Must a Sixth Circuit trial court hold a hearing on a damages expert?", answer: "Scrap Metal said a hearing is not always required. A report that explains its method in writing matters more when the ruling may be made on the papers." },
      { question: "What did the valuation date have to do with Endless River?", answer: "The expert valued the business at a date that did not fit the date it was assumed to begin operating. The court counted that conflict among the reasons the testimony should have been excluded." },
      { question: "How many federal districts are in the Sixth Circuit?", answer: "Nine: two each in Kentucky, Michigan, and Ohio, and three in Tennessee." },
    ],
  }),
  page({
    slug: "seventh-circuit",
    circuit: "Seventh",
    service: LOST_PROFITS,
    metaDescription: "Seventh Circuit decisions on damages experts: Zenith on untestable projections and Manpower on business interruption base periods, with its seven districts.",
    tldr: "The Seventh Circuit asks whether another expert could repeat the work. Zenith affirmed the exclusion of projections explained only by experience. Manpower reversed the exclusion of a forensic accountant whose method was sound and whose choice of base period was arguable.",
    coverage: "Illinois, Indiana, and Wisconsin.",
    opinions: [
      { name: "Zenith Electronics Corp. v. WH-TV Broadcasting Corp.", cite: "395 F.3d 416 (7th Cir. 2005)", date: "January 20, 2005", url: caseLaw("f3d/395/html/0416"), testimony: "Subscriber projections the witness explained by reference to his own expertise", ruling: "Exclusion affirmed. A method must be one that others can test" },
      { name: "Manpower, Inc. v. Insurance Co. of the State of Pennsylvania", cite: "732 F.3d 796 (7th Cir. 2013)", date: "October 16, 2013", url: caseLaw("f3d/732/html/0796"), testimony: "Business interruption loss projected from a short base period and its growth rate", ruling: "Exclusion reversed. The choice of base period went to weight, not to reliability of the method" },
    ],
    sections: [
      { id: "repeat", heading: "How does an expert avoid the problem in Zenith?", bodyHtml: "<p>By writing the steps down. Asked in his deposition what methods he had used, the witness in Zenith answered with his expertise and his awareness of the industry. He had also not looked outside San Juan, even as a check. What was missing was a route from the data to the number that someone else could follow. The company's own internal projections could not fill that gap. A useful check is to give the inputs and the written method to a colleague who has not seen the result and compare the two figures.</p>" },
      { id: "base", heading: "How should a base period be chosen after Manpower?", bodyHtml: "<p>Openly. The accountant used an accepted way of projecting revenue and picked the months he thought representative, and the court held that the pick was for cross-examination. The report should show the result with a longer and a shorter base period. If the answer moves a great deal, it should say why the chosen months are the better guide.</p><p>Manpower was decided in 2013. Since December 1, 2023, Rule 702 has required the proponent to show that it is more likely than not that the opinion rests on sufficient facts and reliably applies the method. The choice of base period may therefore be examined at the admissibility stage, and counsel should confirm how the Seventh Circuit now applies Manpower.</p>" },
      { id: "later", heading: "What later authority was checked?", bodyHtml: "<p>A decision of February 26, 2024, Chicago Joe's Tea Room, LLC v. Village of Broadview, was among the results of the govinfo.gov search on December 24, 2026. It affirmed the exclusion of lost profits estimates offered as lay opinion by a witness from a different club, for a business that never opened, and of an expert's supplemental report served almost six years after discovery closed. The collection searched is not complete.</p>" },
    ],
    alsoRead: [{ label: "Chicago Joe's Tea Room, LLC v. Village of Broadview, No. 22-3194 (7th Cir. 2024)", url: govinfo("USCOURTS-ca7-22-03194-0") }],
    faqs: [
      { question: "Is industry experience enough to support a damages projection in the Seventh Circuit?", answer: "Not alone, under Zenith. The expert has to show a method that others can test, with experience informing the choices within it." },
      { question: "Can a business interruption expert use a short base period?", answer: "Manpower reversed an exclusion based on that choice and left it to cross-examination. The report should still explain why the period is representative." },
      { question: "Can a business owner or manager give a lost profits figure without being disclosed as an expert?", answer: "Chicago Joe's affirmed exclusion where the lay witness was estimating a different business from the one he knew. Counsel decides whether a witness must be disclosed as an expert." },
      { question: "Which district courts are in the Seventh Circuit?", answer: "Three in Illinois, two in Indiana, and two in Wisconsin." },
    ],
  }),
  page({
    slug: "eighth-circuit",
    circuit: "Eighth",
    service: LOST_PROFITS,
    metaDescription: "Eighth Circuit decisions on lost profits experts: Children's Broadcasting on lawful competition and S&H Farm Supply on historical trends, with its districts.",
    tldr: "The Eighth Circuit requires a damages model to separate the wrong from everything else that happened. Children's Broadcasting ordered a new damages trial because the expert left lawful competition out. S&H Farm Supply affirmed a projection taken from the dealer's own sales trend.",
    coverage: "Seven states from the Canadian border to Arkansas: Arkansas, Iowa, Minnesota, Missouri, Nebraska, North Dakota, and South Dakota.",
    opinions: [
      { name: "Children's Broadcasting Corp. v. Walt Disney Co.", cite: "245 F.3d 1008 (8th Cir. 2001)", date: "April 10, 2001", url: caseLaw("f3d/245/html/1008"), testimony: "A discounted cash flow loss that did not account for a lawful competitor's entry or separate the alleged wrongs", ruling: "The testimony should have been excluded. New trial limited to damages" },
      { name: "S&H Farm Supply, Inc. v. Bad Boy, Inc.", cite: "No. 21-1121 (8th Cir. 2022)", date: "January 31, 2022", url: govinfo("USCOURTS-ca8-21-01121-0"), testimony: "A dealer's lost profits projected from its historical sales trend", ruling: "Admission affirmed. Challenges to the assumptions were for cross-examination" },
    ],
    sections: [
      { id: "separate", heading: "Why must lawful competition be separated from the wrong?", bodyHtml: "<p>In Children's Broadcasting the rival network was entitled to enter the market. Part of the plaintiff's decline would have followed from that entry even if every promise had been kept. A before-and-after figure that assigns the whole decline to the defendant answers a different question from the one the jury has. The same is true where several acts are alleged and only some may be proved: the model should give a figure for each, so that the verdict and the number can match.</p>" },
      { id: "trend", heading: "When is a historical trend enough?", bodyHtml: "<p>S&amp;H Farm Supply involved a dealer with a sales record for the product at issue. A trend from that record is easy to test, and its critics can say what they would change. The expert should report the years used, any year left out, and what supply, price, or territory did over the same years.</p>" },
      { id: "later", heading: "What later authority was checked?", bodyHtml: "<p>S&amp;H Farm Supply is the later of the two and was the Eighth Circuit result in the govinfo.gov search on December 24, 2026. It came before the 2023 amendment to Rule 702 took effect. Counsel should confirm how the court has since described the line between admissibility and weight.</p>" },
    ],
    faqs: [
      { question: "What did the damages expert leave out in Children's Broadcasting?", answer: "The effect of a competitor's lawful entry into the market, and any separation among the wrongful acts alleged." },
      { question: "Why should a damages model give a separate figure for each claim?", answer: "Because a jury may accept some claims and reject others. A single combined figure cannot be divided afterward, which was part of the difficulty in Children's Broadcasting." },
      { question: "Can a dealer's past sales prove lost profits in the Eighth Circuit?", answer: "They supported the projection in S&H Farm Supply, where the court left objections to the assumptions for cross-examination." },
      { question: "Is Missouri in the Eighth Circuit?", answer: "Yes. Both Missouri districts are, with those of Arkansas, Iowa, Minnesota, Nebraska, North Dakota, and South Dakota." },
    ],
  }),
  page({
    slug: "ninth-circuit",
    dateModified: "2026-12-30",
    circuit: "Ninth",
    service: LOST_PROFITS,
    metaDescription: "Ninth Circuit decisions on damages experts: Alaska Rent-A-Car and the October 2026 Sunday Ticket opinion on yardstick models, with the districts it covers.",
    tldr: "The Ninth Circuit draws the line between an opinion that is unreliable and one that is merely open to impeachment. It said so in Alaska Rent-A-Car in 2013 and applied it on October 30, 2026 in the Sunday Ticket case, reversing the exclusion of two economists and still affirming a new trial on damages.",
    coverage: "Nine western states with Guam and the Northern Mariana Islands.",
    opinions: [
      { name: "Alaska Rent-A-Car, Inc. v. Avis Budget Group, Inc.", cite: "738 F.3d 960 (9th Cir. 2013)", date: "March 6, 2013, amended June 19, 2013", url: caseLaw("f3d/738/html/0960"), testimony: "Lost profits of a car rental licensee, measured by comparison with other markets and companies", ruling: "Admission affirmed. Courts screen out unreliable opinions, not opinions that can be impeached" },
      { name: "In re National Football League's Sunday Ticket Antitrust Litigation", cite: "No. 24-5493 (9th Cir. 2026)", date: "October 30, 2026", url: govinfo("USCOURTS-ca9-24-5493-0"), testimony: "Two economists' models of prices without the challenged agreements, one using college football as a yardstick", ruling: "Exclusion reversed, liability verdict reinstated, and the order for a new trial on damages affirmed" },
    ],
    sections: [
      { id: "yardstick", heading: "How alike must a yardstick be?", bodyHtml: "<p>Alike enough to give the jury a factual basis for comparison. The Sunday Ticket opinion says a yardstick with no reasonable similarity may be too speculative, but that with a sufficient foundation the jury decides how good the match is. It cites Alaska Rent-A-Car for the point that a comparison may be admissible even when the two markets differ significantly.</p><p>The report should list the differences itself. A table of features that match, features that do not, and the adjustment for each lets the reader test the choice.</p>" },
      { id: "verdict", heading: "Why was there still a new damages trial in the Sunday Ticket case?", bodyHtml: "<p>The trial court inferred that the jury had reached its award in a way that did not follow the expert evidence, and the court of appeals held that it was within its discretion to order a new trial on damages. Admissible models did not save a number the models did not support.</p><p>For the expert, this is a reason to give jurors a figure they can trace. If two models are offered, the testimony should say plainly that they are alternatives, what inputs the jury may change, and what each change does to the total.</p>" },
      { id: "later", heading: "What later authority was checked?", bodyHtml: "<p>The Sunday Ticket opinion was less than two months old when this page was written. A petition for rehearing and rehearing en banc was pending in December 2026, so the decision is not final, and counsel should check its status. It relies on Engilis v. Monsanto Co., 151 F.4th 1040, a 2025 Ninth Circuit decision holding that Rule 702 carries no presumption in favor of admission.</p>" },
    ],
    faqs: [
      { question: "Did the Ninth Circuit restore the Sunday Ticket damages verdict?", answer: "No. It reversed the exclusion of the economists and reinstated the liability verdict, and it affirmed the order for a new trial on damages." },
      { question: "What is a yardstick model in an antitrust damages case?", answer: "A comparison with a market the challenged conduct did not affect. In the Sunday Ticket case one economist used college football telecasts as the comparison." },
      { question: "Is a weak comparison enough to exclude a damages expert in the Ninth Circuit?", answer: "The two decisions here say weakness that can be shown on cross-examination is generally for the jury, while a comparison without reasonable similarity may be too speculative." },
      { question: "Are Hawaii and Guam in the Ninth Circuit?", answer: "Yes, as are Alaska, Arizona, California, Idaho, Montana, Nevada, Oregon, Washington, and the Northern Mariana Islands." },
    ],
  }),
  page({
    slug: "tenth-circuit",
    dateModified: "2026-12-30",
    circuit: "Tenth",
    service: LOST_PROFITS,
    metaDescription: "Tenth Circuit decisions on damages proof: TK-7 on adopted market projections and the 2025 Snyder opinion on wage evidence, with the districts it covers.",
    tldr: "Two Tenth Circuit decisions show both the limit on an expert and the limit on an exclusion order. TK-7 affirmed judgment against lost profits because the expert adopted someone else's market projections untested. Snyder, in 2025, held that excluding the expert did not by itself bar all other wage loss evidence.",
    coverage: "Colorado, Kansas, New Mexico, Oklahoma, Utah, and Wyoming.",
    opinions: [
      { name: "TK-7 Corp. v. Estate of Barbouti", cite: "993 F.2d 722 (10th Cir. 1993)", date: "May 7, 1993", url: caseLaw("f2d/993/html/0722"), testimony: "Lost profits computed by a financial economist from another person's market projections", ruling: "Directed verdict affirmed under Oklahoma law. The plaintiffs had to prove the assumptions beneath the calculation" },
      { name: "Snyder v. Beam Technologies, Inc.", cite: "No. 24-1136 (10th Cir. 2025)", date: "August 5, 2025", url: govinfo("USCOURTS-ca10-24-01136-0"), testimony: "Lost wage evidence remaining after the damages expert was excluded", ruling: "Reversed in part. The Rule 702 order could not be used, without notice, to bar all lost wage evidence and witnesses" },
    ],
    sections: [
      { id: "adopted", heading: "What must an economist do with another person's projections?", bodyHtml: "<p>Test them or have the person who made them testify to their basis. In TK-7 the arithmetic was not the problem. The market share and sales figures came from someone else, and the economist had not checked them, so the calculation proved only that the multiplication was right. An expert given a marketing study should read its underlying data, compare it with an outside source, and say in the report which figures were verified and which were assumed at counsel's direction.</p>" },
      { id: "without", heading: "Can wage loss be proved after the expert is excluded?", bodyHtml: "<p>Snyder leaves room for it. The exclusion itself was not challenged on appeal. The error was treating that order as if it also disposed of pay records and fact witnesses, without warning the party. For the expert, the point is to keep the factual schedule, meaning dates, pay, and benefits from documents, separate from the opinion built on it, so that the documented facts stand apart from the opinion.</p>" },
      { id: "later", heading: "What later authority was checked?", bodyHtml: "<p>Snyder is itself a 2025 decision, found through a search of recent appellate opinions on govinfo.gov on December 24, 2026. No reporter citation for it was confirmed, so it is cited by docket number. TK-7 predates Daubert, and counsel should trace how later Tenth Circuit opinions have used it.</p>" },
    ],
    faqs: [
      { question: "Why did the lost profits claim fail in TK-7?", answer: "The financial economist relied on another person's market projections without testing them, and the plaintiffs did not otherwise prove the assumptions." },
      { question: "Does excluding the damages expert end a wage claim in the Tenth Circuit?", answer: "Not automatically. Snyder reversed an order that had used the expert ruling to bar all lost wage evidence and witnesses without notice." },
      { question: "Can counsel tell an economist what sales volume to assume?", answer: "Counsel may supply an assumption, and the report should label it as one. TK-7 shows the risk: if no one proves the assumption at trial, the calculation has nothing under it." },
      { question: "Which states are in the Tenth Circuit?", answer: "Colorado, Kansas, New Mexico, Utah, Wyoming, and Oklahoma, which has three districts." },
    ],
  }),
  page({
    slug: "eleventh-circuit",
    circuit: "Eleventh",
    service: VALUATION,
    metaDescription: "Eleventh Circuit decisions on economic experts: Maiz on real estate index valuation and Brod on yardstick lost profits, with Florida, Georgia, and Alabama.",
    tldr: "The Eleventh Circuit has accepted outside benchmarks when the expert showed they fit. Maiz affirmed an economist who measured lost value with a broad real estate index. Brod, an earlier decision under Florida law, upheld lost profits for a business three months old, using industry data and an experienced operator's testimony.",
    coverage: "Alabama, Florida, and Georgia.",
    opinions: [
      { name: "Maiz v. Virani", cite: "253 F.3d 641 (11th Cir. 2001)", date: "June 8, 2001", url: caseLaw("f3d/253/html/0641"), testimony: "Lost value of real estate investments estimated with a broad real estate investment trust index", ruling: "Admission affirmed under a three-part test: qualification, reliable method, and help to the trier of fact" },
      { name: "G.M. Brod & Co. v. U.S. Home Corp.", cite: "759 F.2d 1526 (11th Cir. 1985)", date: "May 10, 1985", url: caseLaw("f2d/759/html/1526"), testimony: "Lost profits of a lodging manager with three months of operations, projected by an accountant and compared with industry data", ruling: "Testimony admissible and relevant under the yardstick theory. That part of the judgment affirmed" },
    ],
    sections: [
      { id: "index", heading: "When does an index stand in for a specific investment?", bodyHtml: "<p>When the specific facts are missing and the index covers the same kind of asset. The investors in Maiz were trying to show what their money would have earned in real estate, and a broad index was accepted for that purpose. The report should explain why the index matches the risk, location, and period of the lost investment, and whether its return includes income as well as price change. If the index carries less debt or more diversity than the investment would have, that belongs in the text.</p>" },
      { id: "three-months", heading: "How were lost profits proved on three months of history?", bodyHtml: "<p>By two witnesses doing different jobs. An experienced operator testified to occupancy and rates for winter and summer. The accountant built the projection on that testimony and checked it against data his firm gathered from 900 hotels and motels. The defendant argued that industry averages were too speculative, and the court disagreed. The case came before Daubert and turned on whether the proof was sufficient, so it is a guide to proof and not to the current admissibility test.</p>" },
      { id: "later", heading: "What later authority was checked?", bodyHtml: "<p>The govinfo.gov search on December 24, 2026 returned several Eleventh Circuit opinions since 2019 that mention Rule 702 with these damages terms. None was relied on here. Counsel should confirm the standing of both decisions, particularly how the court has applied the three-part test since the 2023 amendment.</p>" },
    ],
    faqs: [
      { question: "What is the Eleventh Circuit's three-part test for an expert?", answer: "The witness must be qualified, the method must be reliable, and the testimony must help the trier of fact. Maiz applied it to an economist's estimate of lost value." },
      { question: "Can a business open for three months recover lost profits in the Eleventh Circuit?", answer: "Brod affirmed such an award under Florida law, with support from an experienced operator and industry data. Each state's own rule on new businesses controls, and counsel should confirm it." },
      { question: "Is a real estate index acceptable evidence of lost investment value?", answer: "It was in Maiz. The expert should show that the index matches the type of property, the period, and the kind of return claimed." },
      { question: "Which federal districts send appeals to the Eleventh Circuit?", answer: "Nine: the Northern, Middle, and Southern Districts of Alabama, of Florida, and of Georgia." },
    ],
  }),
  page({
    slug: "dc-circuit",
    circuit: "D.C.",
    service: EARNINGS,
    metaDescription: "D.C. Circuit decisions on economic experts: Joy on speculative earnings scenarios and the Rail Freight opinions on damages models in class certification.",
    tldr: "The D.C. Circuit has reversed damages that rested on speculative career scenarios and has twice examined a class damages model for what it said about people who were not harmed. Joy covers individual earnings. The two Rail Freight decisions cover statistical models.",
    coverage: "One district, the District of Columbia.",
    opinions: [
      { name: "Joy v. Bell Helicopter Textron, Inc.", cite: "999 F.2d 549 (D.C. Cir. 1993)", date: "July 27, 1993", url: caseLaw("f2d/999/html/0549"), testimony: "Future earnings under four scenarios, including consulting income and real estate gains", ruling: "Damages reversed. Three of the scenarios were speculative, and it was no answer to let the jury weigh them" },
      { name: "In re Rail Freight Fuel Surcharge Antitrust Litigation", cite: "725 F.3d 244 (D.C. Cir. 2013)", date: "August 9, 2013", url: caseLaw("f3d/725/html/0244"), testimony: "A class damages model that also showed injury to shippers who could not have been injured", ruling: "Class certification vacated for the model to be examined" },
      { name: "In re Rail Freight Fuel Surcharge Antitrust Litigation (MDL No. 1869)", cite: "934 F.3d 619 (D.C. Cir. 2019)", date: "August 16, 2019", url: caseLaw("f3d/934/html/0619"), testimony: "The model on remand, which showed only negative overcharges for 2,037 members, 12.7 percent of the class", ruling: "Denial of class certification affirmed" },
    ],
    sections: [
      { id: "scenarios", heading: "How many career scenarios may an economist offer?", bodyHtml: "<p>The number is not the difficulty. In Joy, which followed the Fifth Circuit's Eymard decision, one scenario continued the business the person already ran, and the court thought that one could be proved without speculation. The others supposed a change of career or investment gains with little in the record behind them. Each scenario should carry its own evidence, and one that has none should be left out, because the court did not accept that a jury could sort them.</p>" },
      { id: "placebo", heading: "What is a false positive in a damages model?", bodyHtml: "<p>A result showing harm to someone who was not harmed. In the first Rail Freight appeal, the model found damages for shippers whose rates had been fixed by earlier contracts. The court treated that as a reason to look harder at whether the model measured the alleged conspiracy at all.</p><p>An economist can run the same check before the report is served. Apply the model to customers, periods, or products the conduct could not have reached. The answer should be close to zero, and if it is not, the report should explain why.</p>" },
      { id: "later", heading: "What later authority was checked?", bodyHtml: "<p>The December 24, 2026 search of govinfo.gov gave no D.C. Circuit result since 2019 for Rule 702 with damages expert, economist, or lost profits. The 2019 Rail Freight decision is the most recent one read. The two Rail Freight rulings concern class certification, so counsel should confirm how far they reach at trial.</p>" },
    ],
    faqs: [
      { question: "What made the earnings scenarios in Joy speculative?", answer: "They assumed consulting income and real estate gains without enough evidence that either would have happened. A scenario based on continuing the existing business could stand." },
      { question: "Can a damages model defeat class certification in the D.C. Circuit?", answer: "Yes. In 2019 the court affirmed denial of certification where the plaintiffs' own model showed only negative overcharges for 2,037 members of the proposed class." },
      { question: "How can an economist test a pricing model for false positives?", answer: "By running it on transactions the alleged conduct could not have affected. A model that finds overcharges there is picking up something else." },
      { question: "Do Maryland and Virginia federal cases go to the D.C. Circuit?", answer: "No. They go to the Fourth Circuit. The D.C. Circuit's one regional trial court is the District Court for the District of Columbia." },
    ],
  }),
  page({
    slug: "federal-circuit",
    circuit: null,
    service: { title: "Intellectual Property Damages", href: "/services/intellectual-property-damages", description: "Royalties, lost profits, and unjust enrichment." },
    metaDescription: "Federal Circuit decisions on damages experts: EcoFactor and Willis on patent royalties and Energy Capital on lost profits, in a court defined by subject matter.",
    tldr: "The Federal Circuit is defined by subject matter, not by geography. It hears patent appeals from every federal district and appeals from the Court of Federal Claims, among others. Its recent decisions on damages experts ask whether the licenses in evidence say what the royalty opinion says they say.",
    coverage: "None of its own. By statute the court takes appeals by type of case, including patent cases from all 94 districts and money claims against the United States from the Court of Federal Claims. A district's other appeals go to its regional circuit.",
    opinions: [
      { name: "EcoFactor, Inc. v. Google LLC", cite: "No. 23-1101 (Fed. Cir. 2025) (en banc)", date: "May 21, 2025", url: "https://www.cafc.uscourts.gov/opinions-orders/23-1101.OPINION.5-21-2025_2518737.pdf", testimony: "A per-unit royalty the expert said earlier licensees had agreed to pay", ruling: "The licenses did not support that statement. New trial on damages ordered" },
      { name: "Willis Electric Co. v. Polygroup Ltd.", cite: "No. 24-2118 (Fed. Cir. 2026)", date: "February 17, 2026", url: govinfo("USCOURTS-ca13-24-02118-0"), testimony: "A reasonable royalty for a patent on pre-lit artificial trees", ruling: "Admission affirmed. The objections went to weight, not admissibility" },
      { name: "Energy Capital Corp. v. United States", cite: "302 F.3d 1314 (Fed. Cir. 2002)", date: "August 14, 2002", url: caseLaw("f3d/302/html/1314"), testimony: "Lost profits of a new lending venture, and the rate used to discount them", ruling: "No rule bars lost profits for a new venture. A risk-adjusted rate of 10.5 percent applied in place of a Treasury rate" },
    ],
    sections: [
      { id: "which-law", heading: "Which court's law governs a damages expert in a patent case?", bodyHtml: "<p>It depends on the question. Regional circuit law supplies the standard of review, which in Willis was the Eighth Circuit's abuse of discretion standard. Where the admissibility of a damages opinion depends on patent law standards, Willis says the Federal Circuit applies its own law and is not controlled by the regional circuit's. A royalty report therefore has two sets of precedent to satisfy, and the regional circuit's page is the companion to this one.</p>" },
      { id: "licenses", heading: "What does EcoFactor require of a license-based royalty?", bodyHtml: "<p>That the reading of each license be right on its face. The expert testified that licensees had agreed to a stated rate for each unit. The agreements provided for lump sums and did not bear that out, and the full court held the opinion lacked sufficient facts or data. Before relying on a license, the report should quote the payment term, say what else was licensed, and mark which statements come from the contract and which from a party's description of it.</p><p>Later that year, in Jiaxing Super Lighting v. CH Lighting, decided July 28, 2025, the court ordered a new trial on the validity of two patents and on damages for all three, and told the district court to assess the expert's reliability under EcoFactor and Rule 702. Because the point was likely to come up again, it explained that an expert relying on licenses must apportion for other patents they cover. Willis then affirmed a royalty opinion, separating a gap in the facts from a dispute over which facts are more persuasive.</p>" },
      { id: "discount", heading: "How should lost profits against the government be discounted?", bodyHtml: "<p>Energy Capital came from the Court of Federal Claims. The trial court had used a Treasury note rate of 5.9 percent. The court of appeals held that the discount rate is a question of fact, that the venture's risk belonged in it, and that the 10.5 percent rate offered by the plaintiff's own expert should apply. The report should state whether risk is reflected in the cash flows, in the rate, or partly in each, so that it is not counted twice.</p>" },
      { id: "later", heading: "What later authority was checked?", bodyHtml: "<p>Willis and Jiaxing were found by searching govinfo.gov on December 24, 2026 for appellate opinions since 2024 that mention Rule 702 and a damages expert. This area is moving, and counsel should check for decisions after February 2026.</p>" },
    ],
    alsoRead: [
      { label: "Jiaxing Super Lighting Electric Appliance Co. v. CH Lighting Technology Co., No. 23-1715 (Fed. Cir. 2025)", url: govinfo("USCOURTS-ca13-23-01715-0") },
      { label: "28 U.S.C. 1295, jurisdiction of the Court of Appeals for the Federal Circuit", url: "https://www.law.cornell.edu/uscode/text/28/1295" },
    ],
    faqs: [
      { question: "Which states are in the Federal Circuit?", answer: "None. Its jurisdiction is by subject, so a patent case from any district goes there while other cases from the same district go to the regional circuit." },
      { question: "What did the royalty expert get wrong in EcoFactor?", answer: "He told the jury that earlier licensees had agreed to a per-unit rate. The full court read the licenses, found they did not support that, and ordered a new trial on damages." },
      { question: "Does the Federal Circuit allow lost profits for a venture that never opened?", answer: "Energy Capital rejected an automatic bar. The plaintiff still had to prove causation, foreseeability, and reasonable certainty on the evidence." },
      { question: "What discount rate did Energy Capital use?", answer: "10.5 percent, a risk-adjusted rate, in place of a 5.9 percent Treasury note rate. The court treated the choice as a question of fact in that case." },
    ],
  }),
];

export const getCircuitCourt = (slug: string): CircuitCourt | undefined => circuitCourts.find((c) => c.slug === slug);

/** The page for a district's circuit, when that circuit has one. */
export const circuitPageFor = (circuit: string): CircuitCourt | undefined => circuitCourts.find((c) => c.circuit === circuit);

export const districtsInCircuit = (c: CircuitCourt): FederalDistrict[] =>
  c.circuit ? federalDistricts.filter((d) => d.circuit === c.circuit) : [];

export const circuitOpinionTable = (c: CircuitCourt): TableData => ({
  heading: `${c.name} opinions on economic and damages testimony`,
  caption: "Each opinion, the testimony at issue, and the ruling",
  columns: ["Opinion and date", "Testimony at issue", "Ruling"],
  rows: c.opinions.map((o) => ({ label: `${o.name}, ${o.cite}, ${o.date}`, cells: [o.testimony, o.ruling] })),
});
