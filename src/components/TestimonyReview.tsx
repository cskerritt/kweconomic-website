import { Link } from "react-router-dom";

const reviews = [
  {
    heading: "Trace the opinion to its source before disclosure",
    records: "The signed report, supporting exhibits, annual wage statements and itemized pay records for the same period.",
    questions: [
      "Which exhibit separates regular pay, overtime and bonuses? Does the sum reconcile to the wage figure the economist used?",
      "Which records did the expert consider when deciding whether overtime would continue, including records that point the other way?",
    ],
    rule: "For witnesses subject to the federal written report requirement, the report covers the facts or data considered, including material the expert ultimately set aside.",
    source: "Fed. R. Civ. P. 26(a)(2)(B)",
    href: "https://www.uscourts.gov/sites/default/files/document/federal-rules-of-civil-procedure.pdf#page=59",
    guide: "expert-witness-disclosure-rules",
    link: "Review expert disclosure requirements",
  },
  {
    heading: "Test the earnings projection at deposition",
    records: "Time sheets, the employer's pay code definitions and shift schedules for both busy and slow periods.",
    questions: [
      "Does the overtime line show the full payment or only the premium above regular pay? Walk through one pay period.",
      "How did you distinguish a temporary staffing shortage from a lasting pattern? What would a longer averaging period change?",
    ],
    rule: "Federal evidence rules ask whether the expert had sufficient information and applied reliable methods to the facts. A useful check is to have the expert reproduce one row from its source.",
    source: "Fed. R. Evid. 702(b) to (d)",
    href: "https://www.uscourts.gov/sites/default/files/document/federal-rules-of-evidence.pdf#page=31",
    guide: "how-to-read-an-opposing-economists-report",
    link: "Read an opposing economist's report",
  },
  {
    heading: "Isolate the dollar difference for rebuttal",
    records: "Both disclosed loss schedules, the cited pay history and any applicable benefit plan provisions.",
    questions: [
      "Where do the two schedules first diverge? Do the experts disagree about hours, pay rates or how long overtime would last?",
      "Keeping the dates, growth and discount rates fixed, how much of the gap disappears if both use the same overtime assumption? Which benefits change with it?",
    ],
    rule: "The federal rebuttal provision addresses evidence offered solely to counter evidence on the same subject identified in another party's expert disclosure.",
    source: "Fed. R. Civ. P. 26(a)(2)(D)(ii)",
    href: "https://www.uscourts.gov/sites/default/files/document/federal-rules-of-civil-procedure.pdf#page=60",
    guide: "how-to-rebut-an-economic-damages-report",
    link: "Compare competing damages calculations",
  },
];

export default function TestimonyReview() {
  return (
    <section aria-labelledby="testimony-review" className="mb-12">
      <h2 id="testimony-review" tabIndex={-1} className="font-serif text-2xl md:text-3xl font-bold text-navy mb-4">
        Preparing for disclosure, deposition and rebuttal
      </h2>
      <p className="text-base md:text-lg leading-relaxed">
        Suppose one economist projects overtime through retirement and another excludes it. Follow that
        single difference from the pay records to the final estimate.
      </p>
      <div className="mt-5 space-y-3">
        {reviews.map((review) => (
          <details key={review.guide} className="kw-disclosure rounded-xl border border-neutral-200 bg-white">
            <summary className="kw-ring-inset rounded-[11px] px-4 py-4 font-semibold text-navy">{review.heading}</summary>
            <div className="px-4 pb-4 text-base leading-relaxed text-neutral-700 space-y-4">
              <p><strong className="block">Records to locate or request</strong> {review.records}</p>
              <ul>{review.questions.map((question) => <li key={question}>{question}</li>)}</ul>
              <p className="rounded-lg bg-neutral-50 p-3">
                {review.rule} <a href={review.href}>{review.source} (PDF)</a>
              </p>
              <p><Link to={"/guides/" + review.guide}>{review.link}</Link></p>
            </div>
          </details>
        ))}
      </div>
      <p className="mt-4 text-base leading-relaxed">
        These questions illustrate a federal civil case. Counsel should check the governing rules, court
        orders and protections for expert materials before requesting or sharing records.
      </p>
    </section>
  );
}
