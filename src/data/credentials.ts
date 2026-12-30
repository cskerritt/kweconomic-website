import type { Faq, Source } from "./types";
import { refsToSources } from "./references";
import { states } from "./states";
import { placeName, placeAttr } from "./geo-prose.mjs";
import { ORG_NAME } from "@/lib/brand";
import { placeTitle } from "@/lib/page-titles.mjs";

/**
 * KW Economics credentials.
 *
 * These guides distinguish a professional role, two association membership
 * topics and a category of degrees. Verify local requirements separately.
 *
 * Copy rules: citation-free prose (no statute, rule, or case cites), hyphens
 * only, no invented statistics, no LCP or vocational vocabulary, and NEVER a
 * claim that the firm or a named person holds an association membership.
 * Whether the team's economists currently hold NAFE or AAEFE membership is a
 * facts-to-confirm item (README); until confirmed, the membership pages carry
 * `expertSlugs: []` and describe the association, not the roster.
 * `expertSlugs` is the only roster switch: the credential templates list named
 * economists from it and from nowhere else (never from a team.ts label match),
 * so an empty list guarantees that no person is attached to the credential
 * anywhere on the site. `sources` come from the registry in references.ts only.
 *
 * The category selects the page type. Only academic degrees use credential
 * markup. The other topics are an occupation or an association term.
 *
 * Build scripts (scripts/prerender.mjs, scripts/generate-sitemap.mjs,
 * scripts/generate-extra-sitemaps.mjs) read this file as text and pair
 * `slug:` with `name:` and `abbreviation:` in file order, so keep those as the
 * first three fields of every entry and never spell `slug:`/`name:` elsewhere.
 *
 * The legacy reciprocity field is unused. No eligibility follows from it.
 *
 * The state tier (credentialStateHeadings, credentialStateAngle) is keyed on
 * `category`, so the qualification, membership, and degree pages each carry
 * their own title, H1, and credential x state paragraph.
 */
export type CredentialCategory = "Professional Qualification" | "Professional Membership" | "Academic Degree";

export interface Credential {
  slug: string;
  name: string;
  abbreviation: string;
  /** Schema.org credentialCategory (see credentialSchema in src/lib/schema.ts). */
  category: CredentialCategory;
  /** Hub <title> (with the brand) and meta description, written to fit the
   * SERP and to end with an answer rather than a cut-off sentence. The hub
   * template wraps both in a template literal so the prerender parity guard
   * can slot them. */
  guideTitle: string;
  metaTitle: string;
  metaDescription: string;
  /** Verb phrase for the state-tier description: "What {whatItEstablishes},
   * which records to check, ...". Names the role, membership or degree under review. */
  whatItEstablishes: string;
  /** ISO dates for the byline. `dateModified` moves when the copy changes. */
  datePublished: string;
  dateModified: string;
  /** One sentence on what the credential adds to a state's qualification
   * inquiry. Shared by the visible lead and the credential description. */
  stateLead: string;
  /** The credential x state paragraph. `{place}` renders as placeName(state)
   * ("the District of Columbia") and `{placeAttr}` as placeAttr(state)
   * ("District of Columbia matter"); see credentialStateAngle(). For the
   * membership credentials this describes verification and the ethics
   * statement only, never the roster. */
  stateAngle: string;
  association?: string;
  associationUrl?: string;
  /** Verification prompt for a family of degrees without a single institution. */
  degreeVerification?: string;
  scope: string;
  requirements: string[];
  admissibilityHistory: string;
  stateReciprocity: Record<string, "full" | "limited" | "none" | "na">;
  expertSlugs: string[];
  faqs: Faq[];
  sources: Source[];
}

/** Every state, district, and territory slug mapped to "na" (no eligibility assertion). */
function nationalOnly(): Record<string, "na"> {
  return Object.fromEntries(states.map((s) => [s.slug, "na" as const]));
}

// The credential description must also be visible on each jurisdiction page.
const graduateDegreeScope =
  "A degree title alone does not identify the full field of study or the methods used in an opinion. To evaluate a damages opinion, ask which coursework and applied experience support the method, which records support the inputs and how the economist checked the result.";

export const credentials: Credential[] = [
  {
    slug: "forensic-economist",
    name: "Forensic Economics Expert Witness",
    abbreviation: "Forensic Economist",
    category: "Professional Qualification",
    guideTitle: "Economic damages expert",
    metaTitle: "Forensic Economist Qualifications | KW Economics",
    metaDescription:
      "Review the role of a forensic economist, trace a damages estimate to its records and ask how disputed assumptions change the result.",
    whatItEstablishes: "the forensic economist role involves",
    datePublished: "2026-08-27",
    dateModified: "2026-12-30",
    stateLead:
      "A forensic economist can explain how income, costs and timing affect a damages estimate. Ask which training and experience support the particular analysis.",
    stateAngle:
      "For an earnings review in {place}, take one projected wage and find the record behind it. Compare the job duties with the occupation in the wage table and check whether the selected area covers the workplace. Ask how the result would change if the worker stayed in the documented role. Request the dollar difference attributable to that single assumption.",
    scope:
      "A forensic economist estimates how a disputed event may have changed income, costs or business results. Start by asking which two scenarios the expert compared, what supports each assumption and which questions fall outside the assignment.",
    requirements: [
      "Ask for the specific loss period, valuation date and financial measure. Compare amounts expressed on the same basis.",
      "Trace each earnings figure to pay records or a documented alternative. Ask how the expert chose the occupation and labor market.",
      "Request a second calculation that changes one disputed assumption while holding the others fixed. Identify opinions supplied by other professionals.",
    ],
    admissibilityHistory:
      "For federal testimony, ask counsel to examine the fit between the proposed opinion, the underlying data and the method as applied. Check the governing forum and any requirements for the work before retention.",
    stateReciprocity: nationalOnly(),
    expertSlugs: ["christopher-skerritt"],
    faqs: [
      {
        question: "Is forensic economist a licensed title?",
        answer:
          "A job title alone gives no answer about licensing. Describe the work and jurisdiction, then ask counsel to identify any applicable license, registration or disclosure requirements. Verify each claimed license with the relevant authority.",
      },
      {
        question: "How can counsel test an earnings estimate?",
        answer:
          "In a fictional one-year comparison, projected wages of $80,000 less alternative earnings of $55,000 yield a $25,000 difference. Raising alternative earnings to $60,000 reduces it to $20,000. This illustration excludes benefits, taxes, growth and discounting.",
      },
      {
        question: "Which questions should counsel ask before retention?",
        answer:
          "Identify the disputed amount, assignment boundaries, records available, timing and expected testimony. Ask the expert to explain experience with the proposed method and how someone else could reproduce the calculation.",
      },
      {
        question: "Who supplies the assumptions about future work?",
        answer:
          "Ask which assumptions came from employment records, counsel or another professional. Request separate calculations if the parties dispute the hours or duties a person could perform.",
      },
    ],
    sources: refsToSources(["NASEM_ECONOMIC_DAMAGES_2025", "FJC_DAMAGE_GUIDE_3E", "FRE_702", "BLS_OES"]),
  },
  {
    slug: "nafe-member",
    name: "National Association of Forensic Economics Member",
    abbreviation: "NAFE",
    category: "Professional Membership",
    guideTitle: "NAFE membership",
    metaTitle: "What NAFE Membership Establishes | KW Economics",
    metaDescription:
      "Verify a claimed NAFE membership for the relevant period, then check the assumptions, records and methods supporting the economic opinion.",
    whatItEstablishes: "NAFE membership establishes",
    datePublished: "2026-08-27",
    dateModified: "2026-12-30",
    stateLead:
      "Check whether a claimed NAFE membership was current for the year in question. Review the evidence behind the economic opinion separately.",
    stateAngle:
      "For a report in {place}, ask whether the claimed membership was verified with the association for the relevant year. Request the applicable ethics statement at engagement and choose one assumption to trace. For example, if a projection includes overtime, locate the time records and compare the estimate with one that excludes those hours.",
    association: "National Association of Forensic Economics",
    associationUrl: "https://nafe.net/",
    scope:
      "A NAFE membership entry describes a claimed affiliation with the National Association of Forensic Economics. Confirm its status for the relevant period. Assess the economist’s training and the calculation independently.",
    requirements: [
      "Ask for the membership period and any status or category stated by the association.",
      "Compare the claimed period with the dates of the engagement and report. Request confirmation from the association if needed.",
      "Identify the professional guidance the economist relied on. Ask for the applicable version and the work showing how it was followed.",
    ],
    admissibilityHistory:
      "Membership alone cannot establish whether a calculation fits the evidence. For a proposed earnings opinion, ask the expert to identify the records and explain how the conclusion changes when an input is disputed.",
    stateReciprocity: nationalOnly(),
    expertSlugs: [],
    faqs: [
      {
        question: "Does NAFE membership mean an economist is certified?",
        answer:
          "Treat membership as an affiliation. For any separate certification claim, request its exact title, issuer and current status.",
      },
      {
        question: "Why review the ethics statement cited in a report?",
        answer:
          "Use the cited version to develop focused questions about sources, assumptions and disclosure. Ask the economist to show where each relevant point is addressed in the work.",
      },
      {
        question: "How can I check a membership claim?",
        answer:
          "Request dates and the stated category, then compare them with confirmation from the association. A historical reference may describe a different period.",
      },
      {
        question: "How can I test a disputed overtime assumption?",
        answer:
          "Suppose a fictional projection includes 100 overtime hours at $30 per hour. Removing that component reduces the one-year wage estimate by $3,000 before other adjustments. Ask which records support both the hours and the rate.",
      },
    ],
    sources: refsToSources(["NAFE", "BLS_OES"]),
  },
  {
    slug: "aaefe-member",
    name: "American Academy of Economic and Financial Experts Member",
    abbreviation: "AAEFE",
    category: "Professional Membership",
    guideTitle: "AAEFE membership",
    metaTitle: "What AAEFE Membership Establishes | KW Economics",
    metaDescription:
      "Review a claimed AAEFE affiliation and check whether the method, expenses and comparison period fit the commercial damages question.",
    whatItEstablishes: "AAEFE membership establishes",
    datePublished: "2026-08-27",
    dateModified: "2026-12-30",
    stateLead:
      "An AAEFE affiliation and the basis for an economic opinion are separate questions. Check the membership period and ask how a cited method applies to the record.",
    stateAngle:
      "For an opinion in {place}, ask at engagement whether membership was confirmed with the academy for the relevant period. If the economist cites a journal article, locate the analysis in the original paper. Compare its industry, observation period and treatment of expenses with the proposed calculation. Ask which differences could affect the estimate.",
    association: "American Academy of Economic and Financial Experts",
    associationUrl: "https://aaefe.org/",
    scope:
      "Verify a claimed affiliation with the American Academy of Economic and Financial Experts for the period at issue. Assess a cited financial method by tracing its data and testing whether its assumptions fit the business under review.",
    requirements: [
      "Confirm the claimed membership dates and category with the academy. Compare them with the version of the bylaws relevant to the period.",
      "Locate the cited article and identify its industry, observation period and definition of profit.",
      "Ask which costs the business avoided, which continued and how those amounts reconcile to its financial records.",
    ],
    admissibilityHistory:
      "Review the proposed expert’s experience with the disputed measure and the supporting evidence. A claimed association affiliation cannot establish that a particular damages calculation is appropriate.",
    stateReciprocity: nationalOnly(),
    expertSlugs: [],
    faqs: [
      {
        question: "How does AAEFE differ from NAFE?",
        answer:
          "They are separate associations. Confirm the full organization name, membership category and dates with the relevant association before attributing an affiliation.",
      },
      {
        question: "Is AAEFE membership a certification?",
        answer:
          "A membership entry describes an affiliation. Verify any claimed certification independently with its stated issuer.",
      },
      {
        question: "Can this page confirm an individual’s affiliation?",
        answer:
          "This guide describes what to verify. Request current documentation for the proposed expert and check the relevant period with the academy.",
      },
      {
        question: "How could avoided costs affect a lost profits estimate?",
        answer:
          "In a fictional example, $50,000 in lost sales less $18,000 in avoided costs yields $32,000 before other adjustments. If avoided costs were $23,000, the estimate would be $27,000. Ask for the records supporting both amounts.",
      },
    ],
    sources: refsToSources(["AAEFE_BYLAWS_2021", "AAEFE_ABOUT", "NASEM_ECONOMIC_DAMAGES_2025"]),
  },
  {
    slug: "graduate-economics-degree",
    name: "Graduate Economics and Business Degrees",
    abbreviation: "MBA / M.A. / Ph.D.",
    category: "Academic Degree",
    guideTitle: "Graduate degrees in economics or business",
    metaTitle: "Graduate Degrees of a Forensic Economist | KW Economics",
    metaDescription:
      "Distinguish degree title, field and institution. Review which coursework and applied experience support the proposed damages method.",
    whatItEstablishes: "graduate economics and MBA degrees establish",
    datePublished: "2026-08-27",
    dateModified: "2026-12-30",
    stateLead: graduateDegreeScope,
    stateAngle:
      "For a lost earnings opinion in {place}, ask the economist to explain the choice of occupation and wage area. Would the same wage series fit a worker who changed duties or moved to a different market? Ask for the duties, work location and earnings history that support the comparison. If a promotion is proposed, request a second calculation that keeps the documented job and isolates the effect of the proposed change.",
    degreeVerification: "Confirm the exact degree title, field of study, awarding institution and year. Check whether the coursework covered the method used in this opinion.",
    scope: graduateDegreeScope,
    requirements: [
      "Record the exact degree awarded. Examples include Master of Business Administration (MBA), Master of Arts (M.A.) and Doctor of Philosophy (Ph.D.).",
      "Confirm the field or concentration separately. Check whether the transcript or program record identifies economics, finance, business or another discipline.",
      "Verify the institution and date of award through an appropriate academic record. A program catalog describes a course of study and cannot establish an individual award.",
      "Ask the economist to connect a particular course or project to the method at issue, then explain how that method was applied.",
    ],
    admissibilityHistory:
      "Ask counsel to check the forum’s requirements and the fit of the proposed testimony. A degree alone cannot establish whether the underlying facts and method support a particular opinion.",
    stateReciprocity: nationalOnly(),
    expertSlugs: ["christopher-skerritt"],
    faqs: [
      {
        question: "Does a forensic economist need a Ph.D.?",
        answer:
          "Check the assignment and the governing requirements before specifying a degree. Examine the proposed expert’s relevant coursework, practice and experience with the calculation.",
      },
      {
        question: "How can an MBA be relevant to a damages opinion?",
        answer:
          "For a business loss, ask which coursework covered accounting or finance and how the expert separated continuing expenses from avoided costs. Verify the field and applied experience separately.",
      },
      {
        question: "How should counsel compare education and experience?",
        answer:
          "Identify the disputed method, then request a training example and an example of applying it. Ask what data each example used, what was tested and what limits the expert observed.",
      },
      {
        question: "What does an earnings comparison illustrate?",
        answer:
          "Suppose annual pay would have been $72,000 with a disputed promotion and $65,000 without it. The fictional one-year difference attributable to the promotion is $7,000 before other adjustments. Ask what supports the promotion date and amount.",
      },
    ],
    sources: refsToSources(["PENN_ECON_PHD", "WHARTON_PROGRAMS", "NASEM_ECONOMIC_DAMAGES_2025", "FRE_702"]),
  },
];

export function getCredential(slug: string): Credential | undefined {
  return credentials.find((c) => c.slug === slug);
}

/** The credential x state paragraph with the place tokens resolved. */
export function credentialStateAngle(cred: Credential, stateName: string): string {
  return cred.stateAngle
    .replace(/\{place\}/g, placeName(stateName))
    .replace(/\{placeAttr\}/g, placeAttr(stateName));
}

/**
 * Title, H1, and meta description of a credential x state page, keyed on the
 * credential's category so a role is never called a credential and a
 * membership page can be read as an affiliation even out of context. The
 * attributive slots ("District of Columbia Damages Cases") take placeAttr;
 * the place slots ("in the District of Columbia") take placeName. The title
 * goes through the shared placeTitle builder (src/lib/page-titles.mjs), which
 * keeps the full place name wherever it fits the 60-character tag and falls
 * back to the state abbreviation only where it cannot; the membership titles
 * describe what the affiliation means and never that anyone holds it.
 */
export function credentialStateHeadings(cred: Credential, stateName: string): { title: string; h1: string; description: string } {
  const attr = placeAttr(stateName);
  const state = states.find((s) => s.name === stateName) ?? { name: stateName, abbreviation: attr };
  const description = `What ${cred.whatItEstablishes}, which records to check and how to evaluate a damages opinion in ${placeName(stateName)}.`;
  switch (cred.category) {
    case "Professional Membership":
      return {
        title: placeTitle(`What ${cred.abbreviation} Membership Means`, state, ORG_NAME),
        h1: `${cred.abbreviation} Membership and ${attr} Damages Testimony`,
        description,
      };
    case "Academic Degree":
      return {
        title: placeTitle("Forensic Economist Degrees", state, ORG_NAME),
        h1: `Graduate Degree Review for ${attr} Damages Cases`,
        description: `Check the graduate degree, field, awarding institution and training relevant to a damages opinion in ${placeName(stateName)}.`,
      };
    default:
      return {
        title: placeTitle("Vetting a Forensic Economist", state, ORG_NAME),
        h1: `Forensic Economist Qualifications for ${attr} Damages Cases`,
        description,
      };
  }
}
