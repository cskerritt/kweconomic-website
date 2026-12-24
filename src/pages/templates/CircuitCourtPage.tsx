import { Link, useParams } from "react-router-dom";
import { circuitOpinionTable, districtsInCircuit, getCircuitCourt } from "@/data/courts/circuits";
import { states } from "@/data/states";
import CourtPageLayout from "@/components/CourtPageLayout";
import DataTable from "@/components/DataTable";
import { usePageMeta } from "@/hooks/use-page-meta";
import { ORG_NAME } from "@/lib/brand";
import { ORG_URL } from "@/lib/schema";
import NotFound from "@/pages/NotFound";

/** One federal circuit (src/data/courts/circuits.ts): its districts by state, then its own opinions. */
export default function CircuitCourtPage() {
  const { circuitSlug = "" } = useParams();
  const court = getCircuitCourt(circuitSlug);
  const path = `/jurisdictions/federal/circuits/${circuitSlug}`;
  usePageMeta(
    court
      ? {
          title: `${court.metaTitle} | ${ORG_NAME}`,
          description: court.metaDescription,
          canonical: `${ORG_URL}${path}`,
          ogType: "article",
          articlePublished: court.datePublished,
          articleModified: court.dateModified,
        }
      : null,
  );
  if (!court) return <NotFound />;
  const districts = districtsInCircuit(court);
  const inCircuit = states.filter((s) => districts.some((d) => d.stateSlug === s.slug));

  return (
    <CourtPageLayout
      page={court}
      path={path}
      crumbs={[{ name: "Home", url: "/" }, { name: "Jurisdictions", url: "/jurisdictions" }]}
    >
      <section id="opinions" className="mb-8">
        <h2 className="font-serif text-2xl text-navy mb-3">What has the {court.name} decided about economic experts?</h2>
        <DataTable table={circuitOpinionTable(court)} />
      </section>
      <section id="districts" className="mb-8">
        <h2 className="font-serif text-2xl text-navy mb-3">Which districts are in the {court.name}?</h2>
        <p className="text-neutral-700 mb-3">{court.coverage}</p>
        {inCircuit.length > 0 && (
          <ul className="space-y-2 text-neutral-700">
            {inCircuit.map((s) => (
              <li key={s.slug}>
                <span className="font-medium text-navy">{s.name}:</span>{" "}
                {districts.filter((d) => d.stateSlug === s.slug).map((d, i) => (
                  <span key={d.slug}>
                    {i > 0 && ", "}
                    <Link to={`/jurisdictions/federal/${d.slug}`} className="kw-link">{d.name}</Link>
                  </span>
                ))}
              </li>
            ))}
          </ul>
        )}
      </section>
    </CourtPageLayout>
  );
}
