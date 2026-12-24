import { Link } from "react-router-dom";
import type { TestimonyGroup } from "@/data/testimonyTopics";

export default function TestimonyTopics({ groups }: { groups: TestimonyGroup[] }) {
  return (
    <section aria-labelledby="testimony-topics" className="mb-12">
      <h2 id="testimony-topics" tabIndex={-1} className="font-serif text-2xl md:text-3xl font-bold text-navy mb-4">
        What economic testimony does the case need?
      </h2>
      <p className="text-base md:text-lg leading-relaxed">
        Start with the question the witness needs to answer. The records below help counsel
        check the calculation and identify what still needs support.
      </p>
      <nav aria-label="Economic testimony by issue" className="mt-5 rounded-xl border border-neutral-200 bg-neutral-50 p-3 grid sm:grid-cols-2 gap-x-4">
        {groups.map((group) => (
          <a key={group.id} href={`#${group.id}`} className="flex items-center min-h-11 px-2 py-2 text-base font-semibold">
            {group.label}
          </a>
        ))}
      </nav>
      {groups.map((group) => (
        <div key={group.id}>
          <h3 id={group.id} tabIndex={-1}>{group.label}</h3>
          <dl className="border-t border-neutral-200 divide-y divide-neutral-200">
            {group.topics.map((topic) => (
              <div key={topic.service} className="py-4 grid gap-2 md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] md:gap-6">
                <dt className="text-base font-semibold text-navy">
                  <Link to={`/services/${topic.service}`} className="inline-flex min-h-11 items-center">
                    {topic.label}
                  </Link>
                </dt>
                <dd className="text-base leading-relaxed">
                  <strong className="block mb-1">{topic.question}</strong>
                  {topic.evidence}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
      <p className="mt-5 text-base leading-relaxed">
        A lost profits schedule and a business valuation can include the same future cash flows. Compare{" "}
        <Link to="/compare/lost-profits-vs-diminished-business-value">lost profits and diminished business value</Link>{" "}
        to check for overlap.
      </p>
    </section>
  );
}
