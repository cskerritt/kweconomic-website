import type { CourtPage } from "@/data/courts/court-page";
import DataTable from "@/components/DataTable";

const H2 = "font-serif text-2xl text-navy mb-3";

/** The prose sections of a court page, each with its table when it has one. */
export function CourtSections({ sections }: Pick<CourtPage, "sections">) {
  return sections.map((s) => (
    <section key={s.id} id={s.id} className="mb-8">
      <h2 className={H2}>{s.heading}</h2>
      <div className="kw-prose" dangerouslySetInnerHTML={{ __html: s.bodyHtml }} />
      {s.table && <DataTable table={s.table} />}
    </section>
  ));
}

/** The dated source list of a court page: what was opened, and on what day. */
export function CourtSources({ sources, readOn }: Pick<CourtPage, "sources" | "readOn">) {
  return (
    <section id="sources" className="mt-12 border-t border-neutral-200 pt-8">
      <h2 className={H2}>Sources and date read</h2>
      <p className="text-neutral-700 mb-3">
        Read <time dateTime={readOn}>{readOn}</time>. Court rules, thresholds, and case law change, so counsel should confirm the current text and any later authority.
      </p>
      <ul className="space-y-2 text-sm text-neutral-700">
        {sources.map((s) => (
          <li key={s.url}><a href={s.url} target="_blank" rel="noopener" className="kw-link">{s.label}</a></li>
        ))}
      </ul>
    </section>
  );
}
