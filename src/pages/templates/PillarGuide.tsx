import HouseholdWorksheet from "@/components/HouseholdWorksheet";
import CalculatorExample from "@/components/CalculatorExample";
import { Link, useParams } from "react-router-dom";
import { guides } from "@/data/guides";
import Breadcrumbs from "@/components/Breadcrumbs";
import DataTable from "@/components/DataTable";
import { calculatorByArticle } from "@/data/calculators";
import WorkedExample from "@/components/WorkedExample";
import FAQBlock from "@/components/FAQBlock";
import SourcesBlock from "@/components/SourcesBlock";
import AuthorByline from "@/components/AuthorByline";
import TOCSidebar from "@/components/TOCSidebar";
import RelatedContent from "@/components/RelatedContent";
import NextSteps from "@/components/NextSteps";
import PaginateNav from "@/components/PaginateNav";
import SchemaOrg from "@/components/SchemaOrg";
import { graphSchema, articleSchema, faqPageSchema, breadcrumbSchema, ORG_URL } from "@/lib/schema";
import { usePageMeta } from "@/hooks/use-page-meta";
import { ORG_NAME } from "@/lib/brand";
import NotFound from "@/pages/NotFound";

// The H1 and the lead paragraph (.kw-lead) are the units an answer engine
// should read aloud or quote; every editorial template marks the same pair.
const SPEAKABLE = { speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", ".kw-lead"] } };

export default function PillarGuide() {
  const { slug = "" } = useParams();
  const calculator = calculatorByArticle.get("/guides/" + slug);
  const guide = guides.find((g) => g.slug === slug);

  const url = guide ? `${ORG_URL}/guides/${guide.slug}` : "";
  usePageMeta(
    guide
      ? {
          // metaTitle keeps the <title> under 60 chars where the descriptive H1 runs long.
          title: `${guide.metaTitle ?? guide.title} | ${ORG_NAME}`,
          description: guide.metaDescription,
          canonical: url,
          ogType: "article",
          articlePublished: guide.datePublished,
          articleModified: guide.dateModified,
        }
      : null,
  );

  if (!guide) return <NotFound />;

  const tocItems = guide.sections?.map((s) => ({ id: s.id, label: s.heading })) ?? [];
  const showWorksheet = slug === "household-services-in-personal-injury";
  if (showWorksheet) tocItems.push({ id: "household-worksheet", label: "Household hours worksheet" });
  const idx = guides.findIndex((g) => g.slug === slug);
  const prev = idx > 0 ? { label: guides[idx - 1].title, href: `/guides/${guides[idx - 1].slug}` } : undefined;
  const next = idx < guides.length - 1 ? { label: guides[idx + 1].title, href: `/guides/${guides[idx + 1].slug}` } : undefined;

  return (
    <article className="max-w-6xl mx-auto px-4 py-8 lg:grid lg:grid-cols-[1fr_16rem] lg:gap-8">
      <div>
        <Breadcrumbs items={[
          { name: "Home", url: "/" },
          { name: "Guides", url: "/guides" },
          { name: guide.title, url: `/guides/${guide.slug}` },
        ]} />
        <h1 className="font-serif text-4xl text-navy mb-4">{guide.title}</h1>
        <AuthorByline slug={guide.authorSlug} datePublished={guide.datePublished} dateModified={guide.dateModified} />
        <p className="kw-lead text-lg text-neutral-700 mb-8">{guide.tldr}</p>

        {guide.sections?.map((s) => (
          <section key={s.id} id={s.id} className="mb-8">
            <h2 className="font-serif text-2xl text-navy mb-3">{s.heading}</h2>
            <div className="kw-prose" dangerouslySetInnerHTML={{ __html: s.bodyHtml }} />
            {s.workedExample && <WorkedExample example={s.workedExample} nested />}
            {s.table && <div className="mt-4"><DataTable table={s.table} /></div>}
          </section>
        ))}

        {showWorksheet && <HouseholdWorksheet />}
        <CalculatorExample path={"/guides/" + slug} />
        {calculator && (
          <p className="mb-8 rounded-xl border border-neutral-200 p-4">
            Test your assumptions in the <Link className="kw-link" to={"/calculators/" + calculator.slug}>{calculator.title}</Link>.
          </p>
        )}
        <FAQBlock faqs={guide.faqs ?? []} />
        <RelatedContent items={guide.related ?? []} />
        <SourcesBlock sources={guide.sources ?? []} />
        <div className="mt-10">
          <NextSteps />
        </div>
        <PaginateNav prev={prev} next={next} backHref="/guides" backLabel="All guides" />
      </div>
      <TOCSidebar items={tocItems} />

      <SchemaOrg data={graphSchema([
        {
          ...articleSchema({
            title: guide.title,
            description: guide.tldr,
            url,
            datePublished: guide.datePublished,
            dateModified: guide.dateModified,
            authorSlug: guide.authorSlug,
            image: guide.image,
          }),
          ...SPEAKABLE,
        },
        faqPageSchema(guide.faqs ?? [], url),
        breadcrumbSchema([
          { name: "Home", url: `${ORG_URL}/` },
          { name: "Guides", url: `${ORG_URL}/guides` },
          { name: guide.title, url },
        ]),
      ])} />
    </article>
  );
}
