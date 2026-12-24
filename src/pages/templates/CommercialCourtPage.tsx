import { useParams } from "react-router-dom";
import { commercialCourts } from "@/data/courts/commercial-courts";
import CourtPageLayout from "@/components/CourtPageLayout";
import { usePageMeta } from "@/hooks/use-page-meta";
import { ORG_NAME } from "@/lib/brand";
import { ORG_URL } from "@/lib/schema";
import NotFound from "@/pages/NotFound";

/** One state business court (src/data/courts/commercial-courts.ts). */
export default function CommercialCourtPage() {
  const { courtSlug = "" } = useParams();
  const court = commercialCourts.find((c) => c.slug === courtSlug);
  const path = `/jurisdictions/commercial-courts/${courtSlug}`;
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
  return (
    <CourtPageLayout
      page={court}
      path={path}
      crumbs={[
        { name: "Home", url: "/" },
        { name: "Jurisdictions", url: "/jurisdictions" },
        { name: "Business Courts", url: "/jurisdictions/commercial-courts" },
      ]}
    />
  );
}
