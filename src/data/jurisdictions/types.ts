import type { Faq } from "../types";
import type { GuideSection } from "../guides";
import type { RelatedItem } from "@/components/RelatedContent";

/** A page of an official code, court, or legislature site, or a published opinion, that supports one row. */
export interface RowSource {
  /** The citation a reader sees: code section, or case name, reporter, court, and year. */
  label: string;
  url: string;
}

/** One state. A state nobody has confirmed against an opened source has no row (the page names it below the table). */
export interface JurisdictionRow {
  /** A states.ts slug; the 50 states and the District of Columbia only. */
  state: string;
  /** One cell per column after the state, before the sources column. */
  cells: string[];
  sources: RowSource[];
  /** The day the sources were opened and read against the row (YYYY-MM-DD). */
  readOn: string;
}

/** A state-by-state reference table at /jurisdictions/<slug>. */
export interface JurisdictionTable {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  tldr: string;
  authorSlug: string;
  datePublished: string;
  dateModified: string;
  tableHeading: string;
  /** Visually hidden table caption. */
  caption: string;
  /** Column heads between the state and the sources column. */
  columns: string[];
  rows: JurisdictionRow[];
  sections: GuideSection[];
  faqs: Faq[];
  related: RelatedItem[];
}
