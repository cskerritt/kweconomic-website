import type { ReactNode } from "react";
import type { CourtPage } from "@/data/courts/court-page";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQBlock from "@/components/FAQBlock";
import AuthorByline from "@/components/AuthorByline";
import RelatedContent from "@/components/RelatedContent";
import NextSteps from "@/components/NextSteps";
import SchemaOrg from "@/components/SchemaOrg";
import { CourtSections, CourtSources } from "@/components/CourtPageBody";
import { graphSchema, articleSchema, faqPageSchema, breadcrumbSchema, ORG_URL } from "@/lib/schema";

// The same speakable pair the editorial templates mark (PillarGuide.tsx).
const SPEAKABLE = { speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", ".kw-lead"] } };

/** The frame the business court and circuit pages share. `crumbs` runs from Home to the page's parent; `children`
 * is what a family shows between the lead and the prose. */
export default function CourtPageLayout({ page, path, crumbs, children }: {
  page: Pick<CourtPage, "title" | "tldr" | "authorSlug" | "datePublished" | "dateModified" | "sections" | "faqs"> & Partial<Pick<CourtPage, "name" | "sources" | "readOn" | "related">>;
  path: string;
  crumbs: { name: string; url: string }[];
  children?: ReactNode;
}) {
  const url = `${ORG_URL}${path}`;
  const trail = [...crumbs, { name: page.name ?? page.title, url: path }];
  return (
    <article className="max-w-5xl mx-auto px-4 py-8">
      <Breadcrumbs items={trail} />
      <h1 className="font-serif text-4xl text-navy mb-4">{page.title}</h1>
      <AuthorByline slug={page.authorSlug} datePublished={page.datePublished} dateModified={page.dateModified} />
      <p className="kw-lead text-lg text-neutral-700 mb-8">{page.tldr}</p>

      {children}
      <CourtSections sections={page.sections} />
      <FAQBlock faqs={page.faqs} />
      {page.sources && page.readOn && <CourtSources sources={page.sources} readOn={page.readOn} />}
      {page.related && <RelatedContent items={page.related} />}
      <div className="mt-10">
        <NextSteps />
      </div>

      <SchemaOrg data={graphSchema([
        {
          ...articleSchema({
            title: page.title,
            description: page.tldr,
            url,
            datePublished: page.datePublished,
            dateModified: page.dateModified,
            authorSlug: page.authorSlug,
          }),
          ...SPEAKABLE,
        },
        faqPageSchema(page.faqs, url),
        breadcrumbSchema(trail.map((c) => ({ name: c.name, url: `${ORG_URL}${c.url}` }))),
      ])} />
    </article>
  );
}
