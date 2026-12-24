import { Link, useParams } from "react-router-dom";
import { jurisdictionTables, tableStates, unconfirmedSentence } from "@/data/jurisdictions";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQBlock from "@/components/FAQBlock";
import AuthorByline from "@/components/AuthorByline";
import RelatedContent from "@/components/RelatedContent";
import NextSteps from "@/components/NextSteps";
import SchemaOrg from "@/components/SchemaOrg";
import { graphSchema, articleSchema, faqPageSchema, breadcrumbSchema, ORG_URL } from "@/lib/schema";
import { usePageMeta } from "@/hooks/use-page-meta";
import { ORG_NAME } from "@/lib/brand";
import NotFound from "@/pages/NotFound";

// The same speakable pair the editorial templates mark (PillarGuide.tsx).
const SPEAKABLE = { speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", ".kw-lead"] } };
const NAME_BY_SLUG = Object.fromEntries(tableStates.map((s) => [s.slug, s.name]));

/** A state-by-state reference table (src/data/jurisdictions): one row per confirmed state, each with its own source
 * links and the date they were read. */
export default function JurisdictionReference() {
  const { tableSlug = "" } = useParams();
  const table = jurisdictionTables.find((t) => t.slug === tableSlug);

  const url = table ? `${ORG_URL}/jurisdictions/${table.slug}` : "";
  usePageMeta(
    table
      ? {
          title: `${table.metaTitle} | ${ORG_NAME}`,
          description: table.metaDescription,
          canonical: url,
          ogType: "article",
          articlePublished: table.datePublished,
          articleModified: table.dateModified,
        }
      : null,
  );

  if (!table) return <NotFound />;
  const missing = unconfirmedSentence(table);

  return (
    <article className="max-w-6xl mx-auto px-4 py-8">
      <Breadcrumbs items={[
        { name: "Home", url: "/" },
        { name: "Jurisdictions", url: "/jurisdictions" },
        { name: table.title, url: `/jurisdictions/${table.slug}` },
      ]} />
      <h1 className="font-serif text-4xl text-navy mb-4">{table.title}</h1>
      <AuthorByline slug={table.authorSlug} datePublished={table.datePublished} dateModified={table.dateModified} />
      <p className="kw-lead text-lg text-neutral-700 mb-8">{table.tldr}</p>

      <section id="table" className="mb-8">
        <h2 className="font-serif text-2xl text-navy mb-3">{table.tableHeading}</h2>
        {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- a table that scrolls sideways on a phone must be reachable by keyboard (WCAG 2.1.1), as in DataTable.tsx */}
        <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={table.tableHeading}>
          <table className="w-full min-w-[56rem] border border-neutral-200 text-sm text-neutral-700">
            <caption className="sr-only">{table.caption}</caption>
            <thead className="bg-neutral-50">
              <tr>
                {["State", ...table.columns, "Source and date read"].map((col) => (
                  <th key={col} scope="col" className="text-left align-top p-2 text-navy">{col}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table.rows.map((row) => (
                <tr key={row.state} id={row.state} className="border-t border-neutral-200">
                  <th scope="row" className="text-left align-top p-2 font-medium text-navy">
                    <Link to={`/locations/${row.state}`} className="kw-link">{NAME_BY_SLUG[row.state]}</Link>
                  </th>
                  {row.cells.map((cell, i) => (
                    <td key={table.columns[i]} className="align-top p-2">{cell}</td>
                  ))}
                  <td className="align-top p-2">
                    <ul className="space-y-1">
                      {row.sources.map((s) => (
                        <li key={s.url}>
                          <a href={s.url} target="_blank" rel="noopener" className="kw-link">{s.label}</a>
                        </li>
                      ))}
                    </ul>
                    <span className="mt-1 block text-neutral-600">Read <time dateTime={row.readOn}>{row.readOn}</time></span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {missing && <p className="mt-4 text-neutral-700">{missing}</p>}
      </section>

      {table.sections.map((s) => (
        <section key={s.id} id={s.id} className="mb-8">
          <h2 className="font-serif text-2xl text-navy mb-3">{s.heading}</h2>
          <div className="kw-prose" dangerouslySetInnerHTML={{ __html: s.bodyHtml }} />
        </section>
      ))}

      <FAQBlock faqs={table.faqs} />
      <RelatedContent items={table.related} />
      <div className="mt-10">
        <NextSteps />
      </div>

      <SchemaOrg data={graphSchema([
        {
          ...articleSchema({
            title: table.title,
            description: table.tldr,
            url,
            datePublished: table.datePublished,
            dateModified: table.dateModified,
            authorSlug: table.authorSlug,
          }),
          ...SPEAKABLE,
        },
        faqPageSchema(table.faqs, url),
        breadcrumbSchema([
          { name: "Home", url: `${ORG_URL}/` },
          { name: "Jurisdictions", url: `${ORG_URL}/jurisdictions` },
          { name: table.title, url },
        ]),
      ])} />
    </article>
  );
}
