export interface State {
  slug: string;
  name: string;
  abbreviation: string;
  fips: string;
  type: "state" | "district" | "territory";
  region: "northeast" | "southeast" | "midwest" | "west" | "territory";
  capital: string;
  largestCity: string;
  population: number;
  phoneAreaCodes: string[];
}

export interface City {
  slug: string;
  name: string;
  stateSlug: string;
  stateAbbreviation: string;
  county: string;
  population: number;
  latitude: number;
  longitude: number;
  isStateCapital: boolean;
  msaCode?: string;
  msaName?: string;
  /** Gets the /locations/<state>/<city> page only: no service, credential or case-type page per city. Listed after the other cities in its file. */
  locationOnly?: boolean;
}

export interface ServiceCost {
  range: string;
  drivers: string[];
  billingStructure: string;
}

export interface ServiceProcessStep {
  step: string;
  description: string;
}

export interface ServiceTimelinePhase {
  phase: string;
  /** What happens in the phase. No duration: src/lib/turnaround.ts states the schedule once. */
  detail: string;
}

export interface Service {
  slug: string;
  name: string;
  shortName: string;
  /** Name as it reads in the pillar hub "Expert" title and the cost/process/
   * timeline titles (src/lib/page-titles.mjs), for a pillar whose `name` plus
   * "Timeline" would overrun the 60-character tag; defaults to `name`. */
  titleName?: string;
  /** Shorter label the state, city, and service x case-type titles fall back
   * to only where neither form of `shortName` (any ampersand spelled out)
   * fits beside the place or case name inside the 60-character tag
   * (src/lib/page-titles.mjs); at most 19 characters so it fits beside the
   * longest city name, and it keeps the label's leading keyword. Headings,
   * links, prose, and every title that fits keep `shortName`. */
  titleShortName?: string;
  /** Labels the service x state and service x city titles try before the
   * heading labels, longest first, and whose first form the H1 of those
   * pages prints (src/lib/page-titles.mjs serviceGeoTitleLabels,
   * serviceGeoHeadingLabel): set only where `shortName` drops the role the
   * pillar's local queries carry ("Transfer Pricing" for "transfer pricing
   * expert witness <place>"). The pair titles keep `shortName`. */
  geoTitleLabels?: string[];
  /** The pillar hub's <title> label, tried before "<name> Expert"
   * (src/lib/page-titles.mjs pillarTitle), where the name the H1 keeps drops
   * the role the pillar's queries carry ("Intellectual Property Damages
   * Expert Witness"). */
  pillarTitleLabel?: string;
  pillar: boolean; // false = cross-sell only, excluded from geo/case/cost enumeration
  description: string;
  icon: string;
  keywords: string[];
  caseTypes: string[];
  relevantCredentials: string[];
  externalUrl?: string; // non-pillar cross-sells link out here
  cost?: ServiceCost;
  process?: ServiceProcessStep[];
  timeline?: ServiceTimelinePhase[];
}

export interface TeamEducation {
  degree: string;
  institution: string;
  year?: number;
}

export interface TeamPublication {
  title: string;
  venue: string;
  url?: string;
  year: number;
}

export interface TeamMember {
  slug: string;
  name: string;
  title: string;
  credentials: string[];
  role: string;
  bio: string;
  specialties: string[];
  statesServed: string[];
  imageUrl?: string;
  education?: TeamEducation[];
  publications?: TeamPublication[];
  priorTestimony?: string;
  cvUrl?: string;
  fullBio?: string;
  sameAs?: string[]; // External profile URLs (LinkedIn, NAFE, ResearchGate, Google Scholar, ORCID, etc.) for sameAs Person schema
  memoriam?: boolean; // Deceased colleague honored in the team page's In Memoriam section; excluded from active-expert listings
  // Retention tier shown on the intake forms' expert picker. ABSENT means the
  // member is not offered for retention (support, operations, interns, and
  // everyone honored in memoriam). See retainableExperts() in src/data/team.ts.
  expertTier?: "senior" | "fellow";
}

export interface StateLaborData {
  stateSlug: string;
  unemploymentRate: number;
  medianHouseholdIncome: number;
  medianHourlyWage: number;
  laborForce: number;
  topIndustries: { name: string; employment: number }[];
}

export interface MetroLaborData {
  citySlug: string;
  stateSlug: string;
  msaCode: string;
  unemploymentRate: number;
  medianHourlyWage: number;
  topEmployers: string[];
  topIndustries: { name: string; employment: number }[];
}

export interface StateCourtSystem {
  stateSlug: string;
  trialCourts: { name: string; description: string }[];
  appellateCourts: { name: string; description: string }[];
  supremeCourt: string;
  federalDistricts: { name: string; abbreviation: string }[];
  filingPortalUrl?: string;
}

export interface StateRegulation {
  stateSlug: string;
  /** The public body that administers workers' compensation claims - the forum
   * outside the civil courts where a wage-loss dispute is most often decided. */
  compensationForum: string;
  /** One to three citation-free sentences on the state's damages framework as
   * it bears on an economic loss analysis: survival vs. wrongful death
   * recovery, collateral source treatment, and whether prejudgment interest
   * exists. No statutes, rule numbers, rates, or cap amounts. */
  damagesContext: string;
}

export interface PageMeta {
  title: string;
  description: string;
  canonical: string;
  /** Absolute share image URL; defaults to DEFAULT_OG_IMAGE (src/lib/brand.ts). */
  ogImage?: string;
  /** Pixel size of `ogImage`, published as og:image:width/height. Only the default image has known dimensions; a custom image without them publishes none. */
  ogImageWidth?: number;
  ogImageHeight?: number;
  /** Alt text for `ogImage` (og:image:alt). */
  ogImageAlt?: string;
  /** Open Graph object type. Editorial pages (guides, methods, comparisons, knowledge, insights, white papers, journeys) pass "article"; everything else is a "website" page. */
  ogType?: "website" | "article";
  /** ISO dates for article:published_time / article:modified_time; emitted only when ogType is "article". */
  articlePublished?: string;
  articleModified?: string;
  /** Convenience shortcut: when true, sets robots to "noindex, nofollow". */
  noindex?: boolean;
  /** Default "index,follow,...". Pass "noindex,follow" for thin/transactional pages, NotFound, etc. Overrides `noindex` if both set. */
  robots?: string;
}
