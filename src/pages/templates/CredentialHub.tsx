import { useParams, Link } from "react-router-dom";
import { credentials, getCredential } from "@/data/credentials";
import { REFERENCES } from "@/data/references";
import PaginateNav from "@/components/PaginateNav";
import { activeTeam } from "@/data/team";
import { states } from "@/data/states";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQBlock from "@/components/FAQBlock";
import SourcesBlock from "@/components/SourcesBlock";
import AuthorByline from "@/components/AuthorByline";
import NextSteps from "@/components/NextSteps";
import SchemaOrg from "@/components/SchemaOrg";
import { graphSchema, credentialSchema, faqPageSchema, breadcrumbSchema, ORG_ID, ORG_URL } from "@/lib/schema";
import { usePageMeta } from "@/hooks/use-page-meta";
import NotFound from "@/pages/NotFound";

export default function CredentialHub() {
  const { slug = "" } = useParams();
  const cred = getCredential(slug);
  const url = cred ? `${ORG_URL}/credentials/${cred.slug}` : "";
  // Both fields are authored per credential (credentials.ts) and wrapped in
  // template literals so the prerender parity guard can slot them.
  usePageMeta(
    cred
      ? {
          title: `${cred.metaTitle}`,
          description: `${cred.metaDescription}`,
          canonical: url,
        }
      : null,
  );
  if (!cred) return <NotFound />;
  const degree = cred.category === "Academic Degree";
  const affiliation = cred.category === "Professional Membership";
  const subject = degree
    ? credentialSchema({ slug: cred.slug, name: "Graduate degree", abbreviation: cred.abbreviation, category: cred.category, scope: cred.scope })
    : {
        "@type": affiliation ? "DefinedTerm" : "Occupation",
        "@id": `${url}#subject`,
        name: cred.guideTitle,
        description: cred.scope,
      };
  const idx = credentials.findIndex((c) => c.slug === slug);
  const prev = idx > 0 ? { label: credentials[idx - 1].abbreviation, href: `/credentials/${credentials[idx - 1].slug}` } : undefined;
  const next = idx < credentials.length - 1 ? { label: credentials[idx + 1].abbreviation, href: `/credentials/${credentials[idx + 1].slug}` } : undefined;
  // Named holders come from the credential's own expertSlugs list and from
  // nowhere else: the membership pages carry an empty list until membership is
  // confirmed (spec 4.3), so no person is ever attached to NAFE or AAEFE here.
  // The same switch decides the byline: a named reviewer only where the
  // credential names him, the editorial byline on the membership pages.
  const experts = activeTeam.filter((m) => cred.expertSlugs.includes(m.slug));
  const reviewer = experts[0];

  return (
    <article className="max-w-4xl mx-auto px-4 py-8">
      <Breadcrumbs items={[
        { name: "Home", url: "/" },
        { name: "Credentials", url: "/credentials" },
        { name: cred.abbreviation, url: `/credentials/${cred.slug}` },
      ]} />
      <h1 className="font-serif text-4xl text-navy mb-4">{cred.guideTitle}</h1>
      <AuthorByline slug={reviewer?.slug} datePublished={cred.datePublished} />
      <p className="text-lg text-neutral-700 mb-8">{cred.scope}</p>

      {cred.association && (
        <section id="association" className="mb-6">
          <h2 className="font-serif text-2xl text-navy mb-2">Confirm the affiliation with the association</h2>
          <p className="text-neutral-700">
            {cred.associationUrl ? (
              <a href={cred.associationUrl} target="_blank" rel="noopener" className="kw-link">
                {cred.association}
              </a>
            ) : cred.association}
          </p>
        </section>
      )}

      {cred.degreeVerification && (
        <section id="degree-verification" className="mb-6">
          <h2 className="font-serif text-2xl text-navy mb-2">Verify each award</h2>
          <p className="text-neutral-700">{cred.degreeVerification}</p>
        </section>
      )}

      {cred.requirements.length > 0 && (
        <section id="requirements" className="mb-6">
          <h2 className="font-serif text-2xl text-navy mb-2">What counsel can check</h2>
          <ul className="list-disc ml-5 text-neutral-700">
            {cred.requirements.map((r) => <li key={r}>{r}</li>)}
          </ul>
        </section>
      )}

      {cred.admissibilityHistory && (
        <section id="daubert" className="mb-6">
          <h2 className="font-serif text-2xl text-navy mb-2">Reviewing the proposed opinion</h2>
          <p className="text-neutral-700">{cred.admissibilityHistory}</p>
        </section>
      )}

      {experts.length > 0 && (
        <section id="experts" className="mb-6">
          <h2 className="font-serif text-2xl text-navy mb-2">Expert background to review</h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {experts.map((m) => (
              <li key={m.slug}>
                <Link to={`/team/${m.slug}`} className="kw-link">{m.name}</Link>
                <span className="text-neutral-600"> - {m.title}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section id="by-state" className="mb-6">
        <h2 className="font-serif text-2xl text-navy mb-2">Review questions by jurisdiction</h2>
        <ul className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
          {states.map((s) => (
            <li key={s.slug}>
              <Link to={`/credentials/${cred.slug}/${s.slug}`} className="kw-link">
                {s.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <FAQBlock faqs={cred.faqs} />
      <SourcesBlock
        sources={cred.sources}
        wrapLinks={degree}
        typeLabelsByUrl={slug === "forensic-economist" || slug === "graduate-economics-degree"
          ? { [REFERENCES.FRE_702.url]: "Rule" }
          : undefined}
      />
      <p className="mt-8">
        KW Economics considers assignments nationwide. <Link to="/contact" className="kw-link">Ask about availability</Link> for the proposed work and date.
        For testimony, confirm with counsel whether the forum permits an in-person or remote appearance.
      </p>
      <div className="mt-12">
        <NextSteps />
      </div>
      <PaginateNav prev={prev} next={next} backHref="/credentials" backLabel="All credentials" />

      <SchemaOrg data={graphSchema([
        subject,
        {
          "@type": "WebPage",
          "@id": `${url}#webpage`,
          url,
          name: cred.guideTitle,
          about: { "@id": subject["@id"] },
          publisher: { "@id": ORG_ID },
        },
        faqPageSchema(cred.faqs, url),
        breadcrumbSchema([
          { name: "Home", url: `${ORG_URL}/` },
          { name: "Credentials", url: `${ORG_URL}/credentials` },
          { name: cred.abbreviation, url },
        ]),
      ])} />
    </article>
  );
}
