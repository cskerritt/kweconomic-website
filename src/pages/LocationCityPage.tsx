import { Link } from "react-router-dom";
import SchemaOrg from "@/components/SchemaOrg";
import { graphSchema, organizationSchema, faqPageSchema, breadcrumbSchema, ORG_URL } from "@/lib/schema";
import BreadcrumbNav from "@/components/layout/BreadcrumbNav";
import ContactCTA from "@/components/ContactCTA";
import FAQBlock from "@/components/FAQBlock";
import SourcesBlock from "@/components/SourcesBlock";
import ResponsibilityLine from "@/components/ResponsibilityLine";
import { locationContent, getLocationFact } from "@/data/location-content";
import type { City, State } from "@/types";

/** The page of a locationOnly city: its courts and wage area, and links up to the state and service pages. */
export default function LocationCityPage({ state, city }: { state: State; city: City }) {
  const fact = getLocationFact(state.slug, city.slug)!;
  const c = locationContent(fact);
  const url = `${ORG_URL}/locations/${state.slug}/${city.slug}`;
  return (
    <div className="min-h-screen bg-neutral-50">
      <SchemaOrg
        data={graphSchema([
          organizationSchema(),
          faqPageSchema(c.faqs, url),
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
          <p className="text-neutral-700 text-lg">{c.answer}</p>
        </header>
        <section>
          <h2 className="font-serif text-2xl font-bold text-navy mb-3">Where are {city.name} cases heard?</h2>
          <p className="text-neutral-700 leading-relaxed">{c.courts}</p>
        </section>
        <section>
          <h2 className="font-serif text-2xl font-bold text-navy mb-3">What is the {city.name} wage area?</h2>
          <p className="text-neutral-700 leading-relaxed mb-4">{c.area}</p>
          <table className="w-full text-sm text-left border border-neutral-200 bg-white">
            <tbody>
              {c.rows.map((row) => (
                <tr key={row.measure} className="border-b border-neutral-200">
                  <th scope="row" className="p-3 font-semibold text-navy align-top">{row.measure}</th>
                  <td className="p-3 text-neutral-700">{row.reading}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-neutral-700 leading-relaxed mt-4">{c.use}</p>
          <ResponsibilityLine subject={`Analyses for ${city.name} matters`} />
          <p className="mt-4 text-sm">
            <Link to={`/locations/${state.slug}`} className="kw-link">{state.name} damages rules and locations</Link>
            {" | "}
            <Link to="/services" className="kw-link">Services</Link>
          </p>
        </section>
        <FAQBlock faqs={c.faqs} title={`Frequently asked: ${city.name}`} />
        <SourcesBlock sources={c.sources} />
        <ContactCTA context={`${city.name}, ${state.abbreviation}`} />
      </div>
    </div>
  );
}
