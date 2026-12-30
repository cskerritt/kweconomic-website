import { Link } from "react-router-dom";
import { credentials } from "@/data/credentials";
import Breadcrumbs from "@/components/Breadcrumbs";
import ContactCTA from "@/components/ContactCTA";
import SchemaOrg from "@/components/SchemaOrg";
import { graphSchema, organizationSchema, websiteSchema, breadcrumbSchema, ORG_URL, ORG_ID, WEBSITE_ID } from "@/lib/schema";
import { usePageMeta } from "@/hooks/use-page-meta";
import { ORG_NAME } from "@/lib/brand";

// The hero already leads with the definition; it doubles as the
// CollectionPage description so the visible and structured-data summaries agree.
const LEAD =
  "To assess an economic damages expert, start with the question the expert will answer. Check relevant training and experience, verify the field and institution for each degree, and confirm any claimed association membership for the period at issue.";

const RELATED_RESOURCES = [
  { href: "/case-types", label: "Case types for economic damages analysis" },
  { href: "/services", label: "Forensic economics and damages services" },
  { href: "/attorneys", label: "Attorney resources by litigation stage" },
];

export default function CredentialsHubPage() {
  const url = `${ORG_URL}/credentials`;
  usePageMeta({
    title: `Credentials of a Forensic Economist | ${ORG_NAME}`,
    description:
      "Review the role of a forensic economist, how to verify degrees and association memberships, and what to ask about the method behind a damages opinion.",
    canonical: url,
  });
  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <Breadcrumbs items={[{ name: "Home", url: "/" }, { name: "Credentials", url: "/credentials" }]} />
      <div className="relative isolate overflow-hidden rounded-2xl bg-gradient-to-br from-navy via-navy to-navy-dark text-white p-8 md:p-10 mb-10">
        <div className="kw-aurora" aria-hidden="true" />
        <div className="relative z-10">
          <p className="kw-eyebrow text-amber-light">
            Qualifications
          </p>
          <h1 className="font-serif text-3xl md:text-4xl font-bold leading-tight mb-3">
            Credentials of a Forensic Economist
          </h1>
          <p className="text-lg text-neutral-300 leading-relaxed max-w-2xl">{LEAD}</p>
        </div>
      </div>
      <div className="mb-8 rounded-lg border border-navy/15 bg-navy/[0.03] p-5">
        <p className="text-sm text-neutral-700 leading-relaxed">
          <strong className="text-navy">Planning to retain an economist?</strong> Choose one disputed figure.
          Ask where it came from, why the method fits the question and what changes if that assumption is removed.
          Check the governing forum and any licensing requirements for the work. For an initial discussion,
          confirm the assignment, timing and availability.{" "}
          <Link to="/contact" className="font-medium kw-link">Ask about a consultation</Link>.
        </p>
      </div>

      <section aria-labelledby="credentials-heading">
        <h2 id="credentials-heading" className="font-serif text-2xl text-navy mb-4">The credentials and role to review</h2>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {credentials.map((c) => (
            <li key={c.slug}>
              <Link to={`/credentials/${c.slug}`} className="kw-lift block rounded-xl border border-neutral-200 hover:border-neutral-300 hover:shadow-raised p-4">
                <div className="font-semibold text-navy">{c.guideTitle}</div>
                {c.abbreviation !== c.guideTitle && (
                  <div className="text-sm text-neutral-600 mt-1">{c.abbreviation}</div>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <nav aria-label="Related resources" className="mt-10 border-t border-neutral-200 pt-6">
        <h2 className="font-serif text-xl text-navy mb-3">Related resources</h2>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {RELATED_RESOURCES.map((r) => (
            <li key={r.href}>
              <Link to={r.href} className="font-medium kw-link">
                {r.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-12">
        <ContactCTA />
      </div>

      {/* Index-page structured data: CollectionPage (own @id) + ItemList of the
          credential pages, with the Organization and WebSite nodes the references resolve to. */}
      <SchemaOrg data={graphSchema([
        organizationSchema(),
        websiteSchema(),
        {
          "@type": "CollectionPage",
          "@id": `${url}#webpage`,
          url,
          name: "Credentials of a Forensic Economist",
          description: LEAD,
          isPartOf: { "@id": WEBSITE_ID },
          publisher: { "@id": ORG_ID },
          mainEntity: {
            "@type": "ItemList",
            "@id": `${url}#list`,
            numberOfItems: credentials.length,
            itemListElement: credentials.map((c, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: c.guideTitle,
              url: `${url}/${c.slug}`,
            })),
          },
        },
        breadcrumbSchema([{ name: "Home", url: `${ORG_URL}/` }, { name: "Credentials", url }]),
      ])} />
    </div>
  );
}
