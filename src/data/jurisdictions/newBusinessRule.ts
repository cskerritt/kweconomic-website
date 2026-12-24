import type { JurisdictionRow, JurisdictionTable, RowSource } from "./types";

const READ = "2026-12-24";
/** An official reporter page in the Harvard Law School Library's Caselaw Access Project. */
const cap = (path: string, label: string): RowSource => ({ label, url: `https://static.case.law/${path}-01.html` });
const row = (state: string, approach: string, says: string, ...sources: RowSource[]): JurisdictionRow => ({
  state, cells: [approach, says], sources, readOn: READ,
});

const STATUTE = "Statute: no automatic bar";
const OPEN = "No automatic bar";
const STRICT = "No automatic bar, closer scrutiny";
const GENERAL_BAR = "General rule against recovery";
const STANDARD = "Reasonable certainty applied";

const rows: JurisdictionRow[] = [
  row("alabama", OPEN, "Recovery does not turn on labeling the business new or unestablished; the question is whether the evidence lets the jury calculate lost profits with reasonable certainty.",
    cap("so2d/506/html/0317", "Super Valu Stores, Inc. v. Peterson, 506 So. 2d 317 (Ala. 1987)")),
  row("alaska", OPEN, "Lost profits of a new business may be awarded if the injured party shows them with reasonable certainty.",
    cap("p2d/631/html/1068", "Guard v. P & R Enterprises, Inc., 631 P.2d 1068 (Alaska 1981)")),
  row("arizona", OPEN, "Damages proven with reasonable certainty are not denied merely because the venture was newly established.",
    cap("ariz/140/html/0174", "Rancho Pescado, Inc. v. Northwestern Mutual Life Insurance Co., 140 Ariz. 174 (Ct. App. 1984)")),
  row("california", STRICT, "Prospective profits of an unestablished business are generally not recoverable because they are uncertain, but they may be allowed where their nature and occurrence can be shown by evidence of reasonable reliability.",
    cap("cal-2d/26/html/0680", "Grupe v. Glick, 26 Cal. 2d 680 (1945)"),
    cap("cal-4th/55/html/0747", "Sargon Enterprises, Inc. v. University of Southern California, 55 Cal. 4th 747 (2012)")),
  row("colorado", OPEN, "The court did not hold that a new business cannot prove lost profits; it must show the amount with reasonable certainty, tied to actual operations or to particular transactions.",
    cap("p2d/849/html/0044", "Western Cities Broadcasting, Inc. v. Schueller, 849 P.2d 44 (Colo. 1993)")),
  row("connecticut", OPEN, "An unestablished enterprise may recover, and the method is flexible: lost profits over a reasonable period can be a proper measure, with the burden on the plaintiff to prove them to a reasonable certainty. The case was a legal malpractice action.",
    cap("conn/247/html/0048", "Beverly Hills Concepts, Inc. v. Schatz & Schatz, Ribicoff & Kotkin, 247 Conn. 48 (1998)")),
  row("delaware", STANDARD, "Where the defendant argued that damages are hard to measure for undeveloped products and new businesses, the state supreme court applied the ordinary contract standard: the fact of damage must be proven with reasonable certainty, and the amount may be an estimate. An earlier trial court decision described a general rule that expected profits of a new business with no history of profits are too speculative.",
    cap("a3d/132/html/1108", "SIGA Technologies, Inc. v. PharmAthene, Inc., 132 A.3d 1108 (Del. 2015)"),
    cap("a2d/480/html/0662", "Re v. Gannett Co., 480 A.2d 662 (Del. Super. Ct. 1984)")),
  row("florida", OPEN, "A business can recover lost prospective profits whether or not it is established or has a track record, if it proves that the defendant's act caused the damage and that a standard exists by which the amount can be adequately determined.",
    cap("so2d/545/html/1348", "W.W. Gay Mechanical Contractor, Inc. v. Wharfside Two, Ltd., 545 So. 2d 1348 (Fla. 1989)")),
  row("georgia", GENERAL_BAR, "Expected profits of a commercial venture are generally too speculative, with an exception for an established business with clear experience of profit and loss; the claim for a newly begun operation failed.",
    cap("ga-app/149/html/0005", "Molly Pitcher Canning Co. v. Central of Georgia Railway Co., 149 Ga. App. 5 (1979)")),
  row("hawaii", OPEN, "Damages may be awarded where the plaintiff can show future profits in a new or unestablished business with reasonable certainty.",
    cap("haw/62/html/0594", "Chung v. Kaonohi Center Co., 62 Haw. 594 (1980)")),
  row("idaho", OPEN, "Profits of a business only in contemplation are ordinarily too speculative, but a relatively new business is not categorically denied recovery; the question is proof with reasonable certainty, not an earnings record.",
    cap("idaho/99/html/0326", "Clark v. International Harvester Co., 99 Idaho 326 (1978)")),
  row("illinois", STRICT, "Courts generally consider evidence of a new business's lost profits too speculative, but there is no inviolate rule that a new business can never prove them.",
    cap("ill-2d/222/html/0218", "Tri-G, Inc. v. Burke, Bosselman & Weaver, 222 Ill. 2d 218 (2006)")),
  row("iowa", OPEN, "The state recognizes the new business rule but does not treat it as absolute: where factual data furnish a basis for computing probable lost profits, the evidence is admitted and its weight is for the jury.",
    cap("nw2d/346/html/0791", "Harsha v. State Savings Bank, 346 N.W.2d 791 (Iowa 1984)")),
  row("kansas", OPEN, "Past profitability is one way to prove lost profits with reasonable certainty but not the only way; the court or jury must be guided by some rational standard.",
    cap("kan/213/html/0614", "Vickers v. Wichita State University, 213 Kan. 614 (1974)")),
  row("kentucky", OPEN, "The court overruled earlier authority to the extent it adopted the new business rule; profits of an unestablished business may be awarded if proven with reasonable certainty.",
    cap("sw2d/701/html/0399", "Pauline's Chicken Villa, Inc. v. KFC Corp., 701 S.W.2d 399 (Ky. 1985)")),
  row("maryland", STRICT, "The high court affirmed the exclusion of profits for a business that had not gone into operation but said it was not laying down a flat rule. An intermediate court later read that to turn on reasonable certainty, not on whether the business is old or new.",
    cap("md/206/html/0610", "Evergreen Amusement Corp. v. Milstead, 206 Md. 610 (1955)"),
    cap("md-app/43/html/0204", "John D. Copanos & Sons, Inc. v. McDade Rigging & Steel Erection Co., 43 Md. App. 204 (1979)")),
  row("massachusetts", OPEN, "A federal appeals court applying state law upheld lost profits for a distributor with no earnings history in the line, because the state permits a new business to prove them through expert testimony, though not through conjecture. The state's high court had held that expert opinion may support the amount of prospective profits.",
    cap("f2d/740/html/0059", "Computer Systems Engineering, Inc. v. Qantel Corp., 740 F.2d 59 (1st Cir. 1984)"),
    cap("mass/351/html/0382", "Rombola v. Cosindas, 351 Mass. 382 (1966)")),
  row("michigan", OPEN, "A new business may recover anticipated lost profits for breach of contract; the issue is the sufficiency of the proof.",
    cap("mich/396/html/0639", "Fera v. Village Plaza, Inc., 396 Mich. 639 (1976)")),
  row("minnesota", OPEN, "Earlier cases barring lost profits of an unestablished business are no longer the law; they are harder to prove than those of an established one, but proof is allowed.",
    cap("nw2d/297/html/0260", "Cardinal Consulting Co. v. Circo Resorts, Inc., 297 N.W.2d 260 (Minn. 1980)"),
    cap("nw2d/255/html/0824", "Leoni v. Bemis Co., 255 N.W.2d 824 (Minn. 1977)")),
  row("missouri", OPEN, "In a claim arising directly from a breach of contract, any plaintiff, even a new business, may seek lost profits that are ascertainable with reasonable certainty; the court distinguished claims for injury to a business, where past income and expenses carry more weight.",
    cap("sw3d/226/html/0179", "BMK Corp. v. Clayton Corp., 226 S.W.3d 179 (Mo. Ct. App. 2007)")),
  row("nebraska", OPEN, "Lost profits of a new business are often too speculative, but recovery is not denied where evidence gives a reasonably certain factual basis for computing the probable loss.",
    cap("neb/199/html/0697", "El Fredo Pizza, Inc. v. Roto-Flex Oven Co., 199 Neb. 697 (1978)")),
  row("nevada", OPEN, "The existence and extent of a new venture's lost profits go to the weight of the evidence and not to its admissibility, where evidence lets the trier of fact find the loss with reasonable certainty.",
    cap("nev/102/html/0510", "Houston Exploration Inc. v. Meredith, 102 Nev. 510 (1986)")),
  row("new-hampshire", OPEN, "The court rejected the argument that a new business's prospective earnings were too uncertain and will uphold an award where sufficient data indicated that profits were reasonably certain to result.",
    cap("nh/122/html/0120", "Petrie-Clemons v. Butterfield, 122 N.H. 120 (1982)")),
  row("new-jersey", STRICT, "The court rejected a per se ban on lost profits claims by new businesses. The trial court should carefully scrutinize the claim and bar it unless it can be proven with reasonable certainty.",
    { label: "Schwartz v. Menas, Nos. A-54/55-20 (N.J. Aug. 17, 2022)", url: "https://njlaw.rutgers.edu/courts/supreme/a-54-20.opn.pdf" }),
  row("new-york", STRICT, "A stricter standard is imposed on a new business, because there is no reasonable basis of experience from which to estimate lost profits with the required certainty; the damages must also have been within the parties' contemplation.",
    cap("ny-2d/67/html/0257", "Kenford Co. v. County of Erie, 67 N.Y.2d 257 (1986)")),
  row("north-carolina", OPEN, "The new business rule is not the law of the state; lost future profits may be awarded where they are shown with the required degree of certainty.",
    cap("nc/319/html/0534", "Olivetti Corp. v. Ames Business Systems, Inc., 319 N.C. 534 (1987)")),
  row("ohio", OPEN, "A new business may recover lost profits for breach of contract, but they must be established with reasonable certainty.",
    cap("ohio-st-3d/51/html/0177", "AGF, Inc. v. Great Lakes Heat Treating Co., 51 Ohio St. 3d 177 (1990)")),
  row("oregon", OPEN, "Lost profits of an untried venture are not denied for want of past profitable operations if other factual data establish them to a reasonable certainty.",
    cap("or/286/html/0673", "Welch v. U.S. Bancorp Realty & Mortgage Trust, 286 Or. 673 (1979)")),
  row("pennsylvania", STRICT, "The state supreme court held the anticipated profits of a new and untried business, lost to unfinished premises, too speculative. An intermediate court later sent to the jury the claim of a newcomer that had orders and a short sales record, and a federal appeals court read the state's cases as skeptical of such claims but open to an award proven with reasonable certainty.",
    cap("pa/436/html/0480", "Exton Drive-In, Inc. v. Home Indemnity Co., 436 Pa. 480 (1969)"),
    cap("pa-super/301/html/0261", "General Dynafab, Inc. v. Chelsea Industries, Inc., 301 Pa. Super. 261 (1982)"),
    cap("f2d/925/html/0670", "Advent Systems Ltd. v. Unisys Corp., 925 F.2d 670 (3d Cir. 1991)")),
  row("rhode-island", OPEN, "The court described its earlier reference to a new business rule as dicta, and treated past history as one way, among others, of establishing lost profits.",
    cap("ri/112/html/0203", "Smith Development Corp. v. Bilow Enterprises, Inc., 112 R.I. 203 (1973)")),
  row("south-carolina", OPEN, "The new business rule is a rule of evidentiary sufficiency and not an automatic bar to lost profits of a new business or enterprise.",
    cap("sc/296/html/0207", "Drews Co. v. Ledwith-Wolfe Associates, Inc., 296 S.C. 207 (1988)")),
  row("texas", OPEN, "That a business is new is one consideration in the reasonable certainty test. Hope for an untried enterprise is not enough; firmer reasons to expect a profit can be.",
    cap("sw2d/877/html/0276", "Texas Instruments, Inc. v. Teletron Energy Management, Inc., 877 S.W.2d 276 (Tex. 1994)")),
  row("utah", OPEN, "A new business may try to prove lost profits to a reasonable level of certainty by means other than a record of past earnings.",
    cap("p2d/664/html/1161", "Cook Associates, Inc. v. Warnick, 664 P.2d 1161 (Utah 1983)")),
  row("vermont", GENERAL_BAR, "The court stated the general rule that expected profits of a new business are too speculative, uncertain, and remote to meet the standard of reasonable certainty.",
    cap("vt/127/html/0367", "Berlin Development Corp. v. Vermont Structural Steel Corp., 127 Vt. 367 (1968)")),
  row("virginia", STATUTE, "Damages for lost profits of a new or unestablished business may be recoverable upon proper proof, and proof does not fail because the business has no history of profits. The section does not reach wrongful death or personal injury actions other than defamation.",
    { label: "Va. Code sec. 8.01-221.1", url: "https://law.lis.virginia.gov/vacode/title8.01/chapter3/section8.01-221.1/" }),
  row("washington", OPEN, "The older rule barring the claim was modified: recovery is allowed where profits of identical or similar businesses under substantially the same market conditions support a reasonable estimate. Expert opinion can be enough if it rests on a substantial factual basis.",
    cap("wash-2d/65/html/0001", "Larsen v. Walton Plywood Co., 65 Wash. 2d 1 (1964)"),
    cap("wash-app/71/html/0844", "No Ka Oi Corp. v. National 60 Minute Tune, Inc., 71 Wash. App. 844 (1993)")),
  row("west-virginia", STRICT, "The court moved away from a per se rule and toward one that requires a strong evidentiary basis before a new business recovers lost profits.",
    cap("w-va/189/html/0013", "Cell, Inc. v. Ranson Investors, 189 W. Va. 13 (1992)")),
  row("wisconsin", STRICT, "An award to a venture that never opened was reversed as too speculative, but the court did not foreclose the claim: a new business may recover on credible comparable evidence, or on business history and experience, that lets the fact finder reasonably ascertain future profits. The question is decided case by case.",
    cap("wis-2d/206/html/0591", "T & HW Enterprises v. Kenosha Associates, 206 Wis. 2d 591 (Ct. App. 1996)")),
  row("wyoming", OPEN, "No sharp line is drawn between old and new businesses; in both, the question is whether the loss of net profits has been shown with reasonable certainty.",
    cap("p2d/563/html/1382", "Wyoming Bancorporation v. Bonham, 563 P.2d 1382 (Wyo. 1977)")),
];

export const newBusinessRule: JurisdictionTable = {
  slug: "new-business-rule",
  title: "New Business Rule by State: Lost Profits Without a Track Record",
  metaTitle: "New Business Rule by State: Lost Profits",
  metaDescription:
    "How courts and statutes in each state treat lost profits of a new business, with the source for every row and the date it was read. Counsel confirms the law.",
  tldr:
    "The new business rule is the older doctrine that a business with no history of profits cannot recover lost profits, because they are too speculative. Many courts now treat a missing track record as a question of proof and not as an automatic bar. The table gives one row per state, limited to what the linked statute or opinion says, with the date it was read.",
  authorSlug: "christopher-skerritt",
  datePublished: "2026-12-24",
  dateModified: "2026-12-24",
  tableHeading: "How does each state treat lost profits of a new business?",
  caption: "Treatment of a new business's lost profits by state, with the source and the date it was read",
  columns: ["Approach in the cited source", "What the source says"],
  rows,
  sections: [
    {
      id: "how-to-read-the-table",
      heading: "How should the table be read?",
      bodyHtml:
        "<p>Each row paraphrases one to three sources and goes no further than they do. The approach column is a short label for sorting, not a holding. \"No automatic bar\" means the source allows the claim if it is proven. \"Closer scrutiny\" means the source allows it and also says the proof is harder, or must be examined more strictly, when the business is new. \"General rule against recovery\" means the source states the older rule, sometimes with exceptions. \"Reasonable certainty applied\" means the higher court applied the ordinary standard and did not add a separate test for new businesses.</p><p>Many of the opinions are decades old, decisions after about 2020 could not be searched in full for every state, some sources come from intermediate, trial, or federal courts, and one source cannot show how later courts have applied it. Which state's law governs, whether the source is still good law, and whether lost profits are available at all are questions for counsel.</p>",
    },
    {
      id: "what-it-means-for-the-report",
      heading: "What does the approach change in the damages report?",
      bodyHtml:
        "<p>The label does not change the arithmetic, but it changes what the report has to show. Under an approach that turns on proof, the report identifies the factual data that stand in for a track record and explains why each supports the amount. Under one that calls for closer scrutiny, the same evidence is tested harder, so the report states the weakest input and what the result becomes without it. Where the general rule runs against recovery, counsel may ask for a measure that does not depend on projected profits, such as the money spent on the venture, as a separate calculation.</p><p>The <a href=\"/guides/lost-profits-for-a-new-business\">guide to lost profits for a new business</a> covers the evidence and the projection itself. The <a href=\"/methods/yardstick-and-before-and-after-methods\">yardstick method</a> explains how similar businesses are selected, and the <a href=\"/guides/admissibility-checklist-lost-profits-valuation\">admissibility checklist</a> lists what a court may ask about the model.</p>",
    },
  ],
  faqs: [
    {
      question: "Is there a federal new business rule?",
      answer: "The table covers state sources only. When a federal court hears a claim created by state law, counsel identifies which state's damages rule applies, and that row is the place to start. For a claim under a federal statute, counsel identifies the standard.",
    },
    {
      question: "Which row applies when the parties are in different states?",
      answer: "That is a choice-of-law question for counsel, and a contract may name the governing law. The economist can prepare one model and note which assumptions would matter under each state counsel is considering.",
    },
    {
      question: "Does a franchise or a second location count as a new business?",
      answer: "That depends on the facts, and counsel decides how to present it. An existing operator, a franchise system, or a predecessor at the same site may supply results that a first venture lacks, so the report separates what comes from actual operations from what is assumed.",
    },
    {
      question: "Why are some states missing from the table?",
      answer: "A state appears only after an official statute, court, or legislature page, or a published opinion, was opened and found to address a business without a track record. A missing state means no source was confirmed here. It does not mean the state has no rule.",
    },
  ],
  related: [
    { title: "Lost Profits for a New Business", href: "/guides/lost-profits-for-a-new-business", description: "The evidence and the projection when there is no track record." },
    { title: "Lost Profits: But-For Analysis", href: "/methods/lost-profits-but-for-analysis", description: "How the but-for world is built and compared with actual results." },
    { title: "Prejudgment Interest by State", href: "/jurisdictions/prejudgment-interest", description: "The rule and rate basis for past losses in each state." },
  ],
};
