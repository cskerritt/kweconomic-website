import { Link } from "react-router-dom";
import { states } from "@/data/states";
import { jurisdictionTables } from "@/data/jurisdictions";
import { districtsByCircuit } from "@/data/courts/federal-districts";
import { circuitCourts, circuitPageFor } from "@/data/courts/circuits";
import { commercialCourts } from "@/data/courts/commercial-courts";
import Breadcrumbs from "@/components/Breadcrumbs";
import ContactCTA from "@/components/ContactCTA";
import SchemaOrg from "@/components/SchemaOrg";
import { graphSchema, organizationSchema, websiteSchema, breadcrumbSchema, ORG_URL, ORG_ID, WEBSITE_ID } from "@/lib/schema";
import { usePageMeta } from "@/hooks/use-page-meta";
import { ORG_NAME } from "@/lib/brand";

// Lead definition. Engagements are accepted everywhere; the site does not
// claim testimony has occurred in every venue. Rendered in the hero and reused
// as the CollectionPage description.
const LEAD = `State and federal jurisdictions where ${ORG_NAME} accepts engagements. Venue determines which damages rules, admissibility standard, and collateral source treatment apply, so each state page sets out that context before the economics.`;

const LINK = "text-navy font-medium hover:text-amber-dark hover:underline underline-offset-2";

export default function JurisdictionsHubPage() {
  const url = `${ORG_URL}/jurisdictions`;
  usePageMeta({
    title: `State and Federal Jurisdictions Served | ${ORG_NAME}`,
    description:
      `${ORG_NAME} prepares economic damages analyses in all 50 states, DC, US territories, and federal courts. Browse by state or federal circuit for venue context.`,
    canonical: url,
  });
  const byCircuit = districtsByCircuit();
  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <Breadcrumbs items={[{ name: "Home", url: "/" }, { name: "Jurisdictions", url: "/jurisdictions" }]} />
      <div className="relative isolate overflow-hidden rounded-2xl bg-gradient-to-br from-navy via-navy to-navy-dark text-white p-8 md:p-10 mb-10">
        <div className="kw-aurora" aria-hidden="true" />
        <div className="relative z-10">
          <p className="kw-eyebrow text-amber-light">
            Nationwide Coverage
          </p>
          <h1 className="font-serif text-3xl md:text-4xl font-bold leading-tight mb-3">
            State and Federal Jurisdictions Served
          </h1>
          <p className="text-lg text-neutral-300 leading-relaxed max-w-2xl">{LEAD}</p>
        </div>
      </div>

      {jurisdictionTables.length > 0 && (
        <section className="mb-8">
          <h2 className="font-serif text-2xl text-navy mb-2">State-by-State Reference Tables</h2>
          <p className="text-neutral-700 mb-4">
            One row per state, limited to what a linked statute, court page, or published opinion says, with the date it was read.
          </p>
          <ul className="space-y-2 text-sm">
            {jurisdictionTables.map((t) => (
              <li key={t.slug}>
                <Link to={`/jurisdictions/${t.slug}`} className={LINK}>{t.title}</Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mb-8">
        <h2 className="font-serif text-2xl text-navy mb-2">State Business Courts</h2>
        <p className="text-neutral-700 mb-4">
          What each court hears, its dollar threshold, who decides, and how expert reports are exchanged.{" "}
          <Link to="/jurisdictions/commercial-courts" className={LINK}>Compare the four courts</Link>.
        </p>
        <ul className="space-y-2 text-sm">
          {commercialCourts.map((c) => (
            <li key={c.slug}>
              <Link to={`/jurisdictions/commercial-courts/${c.slug}`} className={LINK}>{c.name}</Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="font-serif text-2xl text-navy mb-2">Federal District Courts by Circuit</h2>
        <p className="text-neutral-700 mb-4">
          Each district page explains how the economic damages report, the expert disclosure, and the deposition are prepared for federal practice, and sets out the state damages framework a diversity matter carries into the federal court.
        </p>
        {Object.entries(byCircuit).map(([circuit, districts]) => (
          <div key={circuit} className="mb-4">
            <h3 className="font-semibold text-navy mb-1">
              {circuitPageFor(circuit)
                ? <Link to={`/jurisdictions/federal/circuits/${circuitPageFor(circuit)!.slug}`} className={LINK}>{circuit} Circuit</Link>
                : `${circuit} Circuit`}
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-1 text-sm">
              {districts.map((d) => (
                <li key={d.slug}>
                  <Link to={`/jurisdictions/federal/${d.slug}`} className={LINK}>{d.name}</Link>
                  <span className="text-neutral-600"> ({d.abbreviation})</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
        {circuitCourts.filter((c) => !c.circuit).map((c) => (
          <div key={c.slug} className="mb-4">
            <h3 className="font-semibold text-navy mb-1">
              <Link to={`/jurisdictions/federal/circuits/${c.slug}`} className={LINK}>{c.name}</Link>
            </h3>
            <p className="text-sm text-neutral-700">
              Defined by subject matter and not by region. It hears patent appeals from every district above, among other cases.
            </p>
          </div>
        ))}
      </section>

      <section>
        <h2 className="font-serif text-2xl text-navy mb-4">States & Territories</h2>
        <p className="text-neutral-700 mb-4">
          Each entry opens the state page with its venue context. The{" "}
          <Link to="/locations" className="font-medium kw-link">
            directory of forensic economists by state
          </Link>{" "}
          lists the same states by region.
        </p>
        <ul className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
          {states.map((s) => (
            <li key={s.slug}>
              <Link to={`/locations/${s.slug}`} className={LINK}>{s.name}</Link>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-12">
        <ContactCTA />
      </div>

      {/* Index-page structured data: CollectionPage (own @id) + ItemList of the
          state pages this hub links (the federal district pages are linked in
          the body and advertised in the sitemap), with the Organization and
          WebSite nodes the references resolve to. */}
      <SchemaOrg data={graphSchema([
        organizationSchema(),
        websiteSchema(),
        {
          "@type": "CollectionPage",
          "@id": `${url}#webpage`,
          url,
          name: "State and Federal Jurisdictions Served",
          description: LEAD,
          isPartOf: { "@id": WEBSITE_ID },
          publisher: { "@id": ORG_ID },
          mainEntity: {
            "@type": "ItemList",
            "@id": `${url}#list`,
            numberOfItems: states.length,
            itemListElement: states.map((s, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: s.name,
              url: `${ORG_URL}/locations/${s.slug}`,
            })),
          },
        },
        breadcrumbSchema([{ name: "Home", url: `${ORG_URL}/` }, { name: "Jurisdictions", url }]),
      ])} />
    </div>
  );
}
