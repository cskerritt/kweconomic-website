import type { Faq } from "../types";
import type { GuideSection } from "../guides";
import type { RowSource } from "../jurisdictions/types";
import type { RelatedItem } from "@/components/RelatedContent";

/** What the business court pages and the federal circuit pages share: an answer, sections, FAQs, and dated sources. */
export interface CourtPage {
  slug: string;
  /** The court's name as links and breadcrumbs show it. */
  name: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  tldr: string;
  authorSlug: string;
  datePublished: string;
  dateModified: string;
  sections: GuideSection[];
  faqs: Faq[];
  /** Pages of the court, the legislature, or a library copy of them, and published opinions, each opened and read. */
  sources: RowSource[];
  /** The day the sources were opened and read (YYYY-MM-DD). */
  readOn: string;
  related: RelatedItem[];
}
