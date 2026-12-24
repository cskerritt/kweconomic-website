import SchemaOrg from "@/components/SchemaOrg";
import { graphSchema, organizationSchema, faqPageSchema, breadcrumbSchema, ORG_URL } from "@/lib/schema";
import BreadcrumbNav from "@/components/layout/BreadcrumbNav";
import ContactCTA from "@/components/ContactCTA";
import FAQBlock from "@/components/FAQBlock";
import SourcesBlock from "@/components/SourcesBlock";
import RelatedContent from "@/components/RelatedContent";
import AuthorByline from "@/components/AuthorByline";
import { refsToSources } from "@/data/references";
import type { LocationPage } from "@/data/location-pages";
import type { City, State } from "@/types";

const DATE_MODIFIED = "2026-12-24";

/** The page of a locationOnly city. All copy is hand-written per city in src/data/location-pages. */
export default function LocationCityPage({ state, city, page }: { state: State; city: City; page: LocationPage }) {
  const url = `${ORG_URL}/locations/${state.slug}/${city.slug}`;
  return (
    <div className="min-h-screen bg-neutral-50">
      <SchemaOrg
        data={graphSchema([
          organizationSchema(),
          faqPageSchema(page.faqs, url),
          breadcrumbSchema([
            { name: "Home", url: `${ORG_URL}/` },
            { name: "Locations", url: `${ORG_URL}/locations` },
            { name: state.name, url: `${ORG_URL}/locations/${state.slug}` },
            { name: city.name, url },
          ]),
        ])}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 space-y-10">
        <BreadcrumbNav items={[{ label: "Locations", href: "/locations" }, { label: state.name, href: `/locations/${state.slug}` }, { label: city.name }]} />
        <header>
          <h1 className="font-serif text-4xl font-bold text-navy mb-3">Forensic Economists in {city.name}, {state.abbreviation}</h1>
          <AuthorByline slug="christopher-skerritt" dateModified={DATE_MODIFIED} />
          <p className="text-neutral-700 text-lg mt-4">{page.opening}</p>
        </header>
        <section>
          <h2 className="font-serif text-2xl font-bold text-navy mb-3">{page.laborHeading}</h2>
          <div className="space-y-4 text-neutral-700 leading-relaxed">
            {page.labor.map((p) => <p key={p}>{p}</p>)}
          </div>
        </section>
        <section>
          <h2 className="font-serif text-2xl font-bold text-navy mb-3">{page.courtsHeading}</h2>
          <div className="space-y-4 text-neutral-700 leading-relaxed">
            {page.courts.map((p) => <p key={p}>{p}</p>)}
          </div>
        </section>
        <FAQBlock faqs={page.faqs} title={`Questions from ${city.name} counsel`} />
        <RelatedContent heading={`Related to ${city.name} cases`} items={page.links} />
        <SourcesBlock sources={refsToSources(page.refs)} />
        <ContactCTA context={`${city.name}, ${state.abbreviation}`} />
      </div>
    </div>
  );
}
