export type SourceType = "peer-reviewed" | "gov" | "case-law" | "org";

export interface Source {
  title: string;
  url: string;
  type: SourceType;
  /**
   * Optional full APA 7 reference string (Bluebook for legal materials). When
   * present, SourcesBlock renders this as a hanging-indent bibliography entry
   * with `url` as a trailing link. Sources without `apa` render as before, so
   * existing hand-authored source lists keep working unchanged. Registry-backed
   * sources (src/data/references.ts) always carry `apa`.
   */
  apa?: string;
}

export interface Faq {
  question: string;
  answer: string;
  /** Optional registry-backed references for this answer (see refsToSources). */
  sources?: Source[];
}

/** A table rendered by src/components/DataTable.tsx. `columns[0]` heads the row
 * labels, so each row carries `columns.length - 1` cells. */
export interface TableData {
  heading: string;
  /** Visually hidden table caption: what the table compares, in one phrase. */
  caption: string;
  columns: string[];
  rows: { label: string; cells: string[] }[];
}

/** Self-contained illustration. Keep its assumptions and limits with the numbers in every format. */
export interface WorkedExampleData extends TableData {
  assumptions: string;
  check: string;
}
