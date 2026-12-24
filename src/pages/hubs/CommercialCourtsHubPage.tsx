import { Link } from "react-router-dom";
import { commercialCourts, commercialCourtsHub, commercialCourtTable } from "@/data/courts/commercial-courts";
import CourtPageLayout from "@/components/CourtPageLayout";
import DataTable from "@/components/DataTable";
import { usePageMeta } from "@/hooks/use-page-meta";
import { ORG_NAME } from "@/lib/brand";
import { ORG_URL } from "@/lib/schema";

export default function CommercialCourtsHubPage() {
  usePageMeta({
    title: `Business Courts and Expert Reports | ${ORG_NAME}`,
    description:
      "Delaware Chancery, the New York Commercial Division, New Jersey Chancery, and the Texas Business Court compared on thresholds, juries, and expert disclosure.",
    canonical: `${ORG_URL}/jurisdictions/commercial-courts`,
  });
  return (
    <CourtPageLayout
      page={{ ...commercialCourtsHub, name: "Business Courts" }}
      path="/jurisdictions/commercial-courts"
      crumbs={[{ name: "Home", url: "/" }, { name: "Jurisdictions", url: "/jurisdictions" }]}
    >
      <section id="comparison" className="mb-8">
        <h2 className="font-serif text-2xl text-navy mb-3">How do the four courts compare?</h2>
        <DataTable table={commercialCourtTable} />
        <p className="mt-4 text-neutral-700">
          The sources for each row, with the date they were read, are on the court's own page. Counsel should confirm the current rule before relying on any figure.
        </p>
        <ul className="mt-4 space-y-2">
          {commercialCourts.map((c) => (
            <li key={c.slug}>
              <Link to={`/jurisdictions/commercial-courts/${c.slug}`} className="kw-link">{c.title}</Link>
            </li>
          ))}
        </ul>
      </section>
    </CourtPageLayout>
  );
}
