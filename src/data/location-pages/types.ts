/** One hand-written page for a location-only city. Nothing here is generated: every sentence is about that city. */
export interface LocationPage {
  state: string;
  slug: string;
  /** Two or three sentences: what is particular about an economic loss there. Also the meta description. */
  opening: string;
  laborHeading: string;
  labor: string[];
  /** Occupation groups the copy calls concentrated; checked against labor/location-labor.ts. */
  groups: string[];
  courtsHeading: string;
  courts: string[];
  faqs: { question: string; answer: string }[];
  /** State page, federal district page, then the case types and methods that fit the local economy. */
  links: { title: string; href: string; description: string }[];
  refs: string[];
}
