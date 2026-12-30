/**
 * KW Economics llms.txt generator
 *
 * Regenerates public/llms.txt (concise) and public/llms-full.txt (comprehensive)
 * directly from the site's source-of-truth data files, so the AI-readable summary
 * can never drift from the live site. Runs before `vite build` so the freshly
 * generated files are copied from public/ into dist/.
 *
 * Loading strategy: a bare Vite server (configFile: false, only the "@" alias)
 * lets us ssrLoadModule the data .ts files with full fidelity. The data files use
 * type-only imports, so esbuild strips the types and returns plain data objects.
 *
 * Every family prints the URL of the page it summarizes, so an answer engine
 * that reads either file can cite the page rather than the site root. White
 * papers contribute their open content only (abstract, takeaways, section
 * headings); the gated section bodies never leave the page's email gate.
 *
 * Copy rules (spec): economist's standpoint, citation-free prose, hyphens only,
 * no invented statistics or client names, and no claim that the firm or a named
 * person holds an association membership. The sister practices are described by
 * role only - their brand names and domains are spelled solely in
 * src/lib/brand.ts and src/components/CrossSell.tsx (src/brand-strings.test.mjs
 * walks public/llms.txt for the domains).
 *
 * Run: node scripts/generate-llms.mjs
 */

import { createServer } from "vite";
import { existsSync, writeFileSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";
import { SITE_URL, ORG_NAME, ORG_SHORT, ORG_PHONE_DISPLAY } from "./lib/site.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const PUBLIC = join(ROOT, "public");

// Stable firm facts (from scripts/lib/site.mjs, the mirror of src/lib/brand.ts).
const COMPANY = ORG_NAME;
const PHONE = ORG_PHONE_DISPLAY;
const SITE = SITE_URL;
// ORG_NAME and ORG_SHORT are the same string for this brand; only print the
// parenthetical short form when it differs.
const TITLE = ORG_SHORT && ORG_SHORT !== COMPANY ? `${COMPANY} (${ORG_SHORT})` : COMPANY;

const REGION_LABELS = {
  northeast: "Northeast",
  southeast: "Southeast",
  midwest: "Midwest",
  west: "West",
  territory: "Territories",
};

const ROLE_LABELS = {
  leadership: "Leadership",
  expert: "Economists",
};

// Degree post-nominals are the only credentials the AI-facing reference prints
// for a team member: the economics site describes economists, so a member's
// background certifications from another discipline stay in the biography
// where the roster keeps them as background, never as a standalone credential
// line an answer engine could restate as the practice's qualification.
const DEGREE_CREDENTIAL = /^(Ph\.?D\.?|M\.?B\.?A\.?|M\.?Ed\.?|M\.?A\.?|M\.?S\.?|J\.?D\.?|D\.?B\.?A\.?|Ed\.?D\.?)$/i;
const degreeCredentials = (credentials) => (credentials || []).filter((c) => DEGREE_CREDENTIAL.test(c));

function joinList(arr) {
  return (arr || []).filter(Boolean).join(", ");
}

// Strip the [[/route|anchor]] inline-link markers (see src/lib/richtext.tsx) down
// to their anchor text, so the published AI summary carries clean prose instead of
// raw marker syntax.
function stripLinkMarkers(text) {
  return String(text ?? "").replace(/\[\[\/[^|\]]*\|([^\]]+)\]\]/g, "$1");
}

// HTML section bodies (guides, white papers) reduced to plain text: tags
// dropped, entities decoded, whitespace collapsed.
function htmlToText(html) {
  return String(html ?? "")
    .replace(/<\/(p|li|h[1-6])>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/[ \t]+/g, " ")
    .replace(/\n\s*\n+/g, "\n")
    .trim();
}

/**
 * The four templated FAQs every pillar page renders (src/pages/ServicePillar.tsx).
 * Read from src/data/service-faqs.mjs when that shared module exists; until
 * then the same sentences are built here with the shared prose helpers.
 */
function pillarFaqsFor(service, prose, shared, turnaround) {
  if (shared?.pillarFaqs) return shared.pillarFaqs(ORG_NAME, ORG_SHORT, service);
  const work = prose.workPhrase(service.shortName);
  const name = prose.proseName(service.shortName);
  return [
    {
      question: `What does ${prose.withArticle(name)} engagement cost?`,
      answer: `Full retained-expert engagements are billed hourly across review, evaluation, report, and (if needed) testimony phases. Specific cost depends on case complexity and engagement scope.`,
    },
    {
      question: `Does ${ORG_SHORT} work for both plaintiff and defense?`,
      answer: `Yes. ${ORG_NAME} provides independent, objective ${work} for plaintiff and defense counsel. The methodology is the same regardless of which side commissions the work; every report is built from the records in the case and published data, with each assumption stated.`,
    },
    {
      question: `Where does ${ORG_SHORT} provide ${work}?`,
      answer: `${ORG_NAME} accepts ${name} engagements in all 50 states, the District of Columbia, and US territories. State-specific framing is available on the per-state pages linked below.`,
    },
    {
      question: `What is the typical turnaround for a full ${name} report?`,
      answer: `${turnaround.serviceTurnaround(service.slug)} Expedited work is by agreement.`,
    },
  ];
}

async function main() {
  const server = await createServer({
    root: ROOT,
    configFile: false,
    logLevel: "error",
    resolve: { alias: { "@": join(ROOT, "src") } },
    // Pure-data modules need no dependency pre-bundling. Disabling discovery
    // skips Vite's background dep scanner, which otherwise throws a noisy
    // (harmless) "server is being restarted or closed" error on close().
    optimizeDeps: { noDiscovery: true, include: [] },
    server: { middlewareMode: true, hmr: false, ws: false },
    appType: "custom",
  });

  const load = (p) => server.ssrLoadModule(p);
  // Shared modules that other parts of the site may add later; absent today.
  const loadOptional = (p) => (existsSync(join(ROOT, p)) ? load(p).catch(() => null) : Promise.resolve(null));

  const [
    { pillarServices },
    { team },
    { caseTypes, caseTypeSectionHeadings },
    { credentials },
    { methods },
    { allCalculators: calculators },
    { guides },
    { comparisons },
    { states },
    { faqs },
    { knowledgeGuides },
    { insightPosts },
    { whitePapers },
    { journeys },
    { ATTORNEY_STAGES, stageIndexIntro, journeyOtherSideNote },
    prose,
    sharedServiceFaqs,
    { federalDistricts },
    { releasedStates },
    { OFFICE_PLACES, OFFICE_LIST },
    { jurisdictionTables, tableStates, unconfirmedSentence },
    { circuitCourts, circuitOpinionTable },
    { commercialCourts, commercialCourtsHub, commercialCourtTable },
    turnaround,
  ] = await Promise.all([
    load("/src/data/services.ts"),
    load("/src/data/team.ts"),
    load("/src/data/caseTypes.ts"),
    load("/src/data/credentials.ts"),
    load("/src/data/methods.ts"),
    load("/src/data/calculators.ts"),
    load("/src/data/guides.ts"),
    load("/src/data/comparisons.ts"),
    load("/src/data/states.ts"),
    load("/src/data/faqs.ts"),
    load("/src/data/knowledge.ts"),
    load("/src/data/insights.ts"),
    load("/src/data/whitePapers.ts"),
    load("/src/data/journeys.ts"),
    load("/src/lib/attorney-stages.ts"),
    load("/src/lib/service-prose.mjs"),
    loadOptional("/src/data/service-faqs.mjs"),
    load("/src/data/courts/federal-districts.ts"),
    load("/src/data/serviceCaseTypeStates.ts"),
    load("/src/lib/brand.ts"),
    load("/src/data/jurisdictions/index.ts"),
    load("/src/data/courts/circuits.ts"),
    load("/src/data/courts/commercial-courts.ts"),
    load("/src/lib/turnaround.ts"),
  ]);

  await server.close();
  // Every OFFICES record (brand.ts), headquarters first.
  const [HQ, ...OTHER_OFFICES] = OFFICE_PLACES;
  // The service x case type x state tier (wave 2): released state batches only.
  const releasedStateSlugs = releasedStates();

  // Indexable service lines only (the twelve pillars). The two `pillar: false`
  // entries are hand-offs to the sister practices, not services of this site.
  const serviceLines = pillarServices();

  // Map state abbreviation -> full name for expanding "statesServed", and case
  // type slug -> name for the per-service "common case types" line.
  const stateNameByAbbr = {};
  for (const s of states) stateNameByAbbr[s.abbreviation] = s.name;
  const expandStates = (abbrs) =>
    (abbrs || []).map((a) => stateNameByAbbr[a] || a).join(", ");
  const caseTypeNameBySlug = {};
  const caseTypeBySlug = {};
  for (const c of caseTypes) {
    caseTypeNameBySlug[c.slug] = c.name;
    caseTypeBySlug[c.slug] = c;
  }
  const expandCaseTypes = (slugs) =>
    (slugs || []).map((s) => caseTypeNameBySlug[s] || s).join(", ");

  const territories = states
    .filter((s) => s.type === "territory")
    .map((s) => s.name);

  // Shared prose. Written once so llms.txt and llms-full.txt never disagree
  // about what the practice is.
  const ABOUT =
    `${COMPANY} is a forensic economics, forensic accounting, and business valuation practice serving plaintiff and defense attorneys in all 50 states, the District of Columbia, and U.S. territories. Its economists measure economic damages for litigation - lost earnings and earning capacity, wrongful death economic loss, household services, the present value of a life care plan, employment and wage-loss damages, lost profits and commercial damages, and the value of business interests - and prepare fraud and asset-tracing, transfer pricing, intellectual property damages, marital financial, and rebuttal analyses. Every report states the question asked, the records relied on, and the assumption behind each figure, and the economists are available for deposition and trial testimony on their own work.`;
  const CREDENTIALS_NOTE =
    "Review the professional role, verify degrees with the awarding institution and check any claimed association membership for the relevant period. Check the method and evidence for each opinion separately. Confirm any licensing or appearance requirements for the work and forum. These guides make no claim that the practice or any named person holds an association membership.";
  const SISTER_NOTE =
    `${COMPANY} is part of the Kincaid Wolstein family of expert practices. Employability and post-injury work-capacity opinions and life care plan authorship are performed by sister practices in the same group; this site links to them from its services pages and does not offer those services itself. When a matter needs both, the economist builds the loss on the sister practice's opinion so the reports reconcile.`;

  // -----------------------------------------------------------------------
  // llms.txt - concise, llmstxt.org-style summary
  // -----------------------------------------------------------------------
  const llms = [];
  llms.push(`# ${TITLE}`);
  llms.push("");
  llms.push("## About");
  llms.push("");
  llms.push(ABOUT);
  llms.push("");
  llms.push("## Services");
  llms.push("");
  for (const s of serviceLines) {
    llms.push(`- ${s.name} (${SITE}/services/${s.slug}): ${s.description}`);
  }
  llms.push("");
  llms.push("## Case Types");
  llms.push("");
  for (const c of caseTypes) {
    llms.push(`- ${c.name}: ${SITE}/case-types/${c.slug}`);
  }
  llms.push("");
  llms.push("## Geographic Coverage");
  llms.push("");
  llms.push(`- All 50 U.S. states: ${SITE}/locations`);
  llms.push("- District of Columbia");
  llms.push(`- U.S. territories including ${joinList(territories)}`);
  llms.push("");
  llms.push("## Credentials Reference Pages");
  llms.push("");
  llms.push(CREDENTIALS_NOTE);
  llms.push("");
  for (const c of credentials) {
    llms.push(`- ${c.guideTitle}: ${SITE}/credentials/${c.slug}`);
  }
  llms.push("");
  llms.push("## Team");
  llms.push("");
  for (const m of team.filter((t) => !t.memoriam)) {
    llms.push(`- ${m.name} - ${m.title} (${SITE}/team/${m.slug})`);
  }
  llms.push("");
  llms.push("## Attorney Resources by Litigation Stage");
  llms.push("");
  llms.push(`- All stages and case types: ${SITE}/attorneys`);
  for (const stage of ATTORNEY_STAGES) {
    llms.push(`- ${stage.label} (${SITE}/attorneys/${stage.slug}): ${stageIndexIntro(stage.slug)}`.trimEnd());
  }
  llms.push("");
  llms.push("## Office Locations");
  llms.push("");
  llms.push(`- Headquarters: ${HQ}`);
  for (const place of OTHER_OFFICES) llms.push(`- Office: ${place}`);
  llms.push("");
  llms.push("## Contact");
  llms.push("");
  llms.push(`- Phone: ${PHONE}`);
  llms.push(`- Website: ${SITE}`);
  llms.push(`- Contact form: ${SITE}/contact`);
  llms.push(`- Schedule a consultation: ${SITE}/schedule-consultation`);
  llms.push("");
  llms.push("## Key Pages");
  llms.push("");
  llms.push(`- About the practice: ${SITE}/about`);
  llms.push(`- Team: ${SITE}/team`);
  llms.push(`- Services: ${SITE}/services`);
  llms.push(`- Case types: ${SITE}/case-types`);
  llms.push(`- Credentials: ${SITE}/credentials`);
  llms.push(`- Guides for attorneys: ${SITE}/guides`);
  llms.push(`- Methods: ${SITE}/methods`);
  llms.push(`- Economic damages calculators: ${SITE}/calculators`);
  llms.push(`- Comparisons: ${SITE}/compare`);
  llms.push(`- Knowledge center: ${SITE}/knowledge`);
  llms.push(`- Insights: ${SITE}/insights`);
  llms.push(`- White papers: ${SITE}/white-papers`);
  llms.push(`- Attorney resources by litigation stage: ${SITE}/attorneys`);
  llms.push(`- Illustrative engagements: ${SITE}/case-studies`);
  llms.push(`- Frequently asked questions: ${SITE}/resources/faq`);
  llms.push(`- Locations: ${SITE}/locations`);
  llms.push(`- Jurisdictions: ${SITE}/jurisdictions`);
  llms.push(`- Business courts compared: ${SITE}/jurisdictions/commercial-courts`);
  llms.push(`- Contact: ${SITE}/contact`);
  llms.push(`- Schedule a consultation: ${SITE}/schedule-consultation`);
  llms.push(`- Full reference: ${SITE}/llms-full.txt`);
  llms.push("");
  llms.push("## Related Practices");
  llms.push("");
  llms.push(SISTER_NOTE);
  llms.push("");

  // -----------------------------------------------------------------------
  // llms-full.txt - comprehensive reference
  // -----------------------------------------------------------------------
  const full = [];
  const h1 = (t) => full.push(`# ${t}`, "");
  const h2 = (t) => full.push("", `## ${t}`, "");
  const h3 = (t) => full.push(`### ${t}`);
  const p = (t) => full.push(t, "");
  const li = (t) => full.push(`- ${t}`);
  const tableBlock = (t) => {
    full.push(`${t.heading}:`);
    for (const row of t.rows) li(`${row.label} - ${row.cells.map((cell, i) => `${t.columns[i + 1]}: ${cell}`).join("; ")}`);
    full.push("");
  };
  const workedExampleBlock = (example) => {
    p(`Fictional example. ${example.assumptions}`);
    tableBlock(example);
    p(example.check);
  };
  const faqBlock = (list) => {
    for (const f of list || []) {
      full.push(`Q: ${stripLinkMarkers(f.question)}`);
      full.push(`A: ${stripLinkMarkers(f.answer)}`);
      full.push("");
    }
  };

  h1(`${COMPANY} - Full Reference`);

  h2("Organization Overview");
  p(ABOUT);
  p(
    `${COMPANY} has offices in ${OFFICE_LIST}, and accepts engagements in all 50 states, the District of Columbia, and U.S. territories. Each analysis follows the sequence forensic economists use in injury, death, employment, and commercial matters: the earnings or profit base is established from the records in the case, projected with stated growth and duration assumptions drawn from published data, reduced by the offsets the facts support, and discounted to present value at a documented rate. Reports are written for attorneys, adjusters, mediators, and jurors, list the records relied on, and present the loss under alternative scenarios where the record supports more than one reading of the facts, so the calculation can be examined and reproduced by the other side.`
  );
  p(SISTER_NOTE);
  p(`Website: ${SITE}`);
  p(`About the practice: ${SITE}/about`);
  p(`Phone: ${PHONE}`);
  p(`Headquarters: ${HQ}`);
  for (const place of OTHER_OFFICES) p(`Office: ${place}`);

  // Team, grouped by role. Memoriam members are excluded: this file is the
  // AI-facing "who can you hire" panel, and a deceased colleague must never
  // be presented as an available expert (their tribute lives on /team).
  for (const role of ["leadership", "expert"]) {
    const members = team.filter((m) => m.role === role && !m.memoriam);
    if (!members.length) continue;
    h2(ROLE_LABELS[role]);
    for (const m of members) {
      h3(`${m.name} - ${m.title} (${SITE}/team/${m.slug})`);
      const degrees = degreeCredentials(m.credentials);
      if (degrees.length) {
        p(`Degrees: ${joinList(degrees)}`);
      } else {
        full.push("");
      }
      p(m.fullBio || m.bio);
      if (m.specialties && m.specialties.length) {
        p(`Practice areas: ${joinList(m.specialties)}`);
      }
      if (m.statesServed && m.statesServed.length) {
        p(`States served: ${expandStates(m.statesServed)}`);
      }
    }
  }

  // Everyone else on the active roster (associates, liaison, staff).
  const others = team.filter(
    (m) => m.role !== "leadership" && m.role !== "expert" && !m.memoriam
  );
  if (others.length) {
    h2("Economics Team and Staff");
    for (const m of others) {
      h3(`${m.name} - ${m.title} (${SITE}/team/${m.slug})`);
      p(m.fullBio || m.bio);
      if (m.statesServed && m.statesServed.length) {
        p(`States served: ${expandStates(m.statesServed)}`);
      }
    }
  }

  h2("Services in Detail");
  for (const s of serviceLines) {
    h3(s.name);
    p(`Page: ${SITE}/services/${s.slug}`);
    p(s.description);
    if (s.nationalExample) {
      const { question, answer, illustration, records } = s.nationalExample;
      p(question);
      p(answer);
      p(`Fictional example. ${illustration}`);
      p(`Records to check. ${records}`);
    }
    if (s.caseTypes && s.caseTypes.length) {
      p(`Common case types: ${expandCaseTypes(s.caseTypes)}`);
      // One URL per declared pair, so every pair hub is addressable from the
      // export; the state tier is written as a pattern without angle
      // brackets, which the HTML guard below would strip as tags.
      p(`Case-type pages: ${s.caseTypes.map((ct) => `${SITE}/services/${s.slug}/case/${ct}`).join(", ")}`);
      if (releasedStateSlugs.length) {
        // A matter that is not a damages claim (a case type with a framing
        // block) is paired with the state's governing framework, not its
        // damages framework; a damages claim heard first in the federal
        // courts (a venue-framed case type: intellectual property) with the
        // federal courts and the place's own courts that hear it (the
        // District and the territories have local courts, not state courts).
        const framework = s.caseTypes.some((ct) => caseTypeBySlug[ct]?.framing) ? "governing framework" : "damages framework";
        const courts = s.caseTypes.some((ct) => caseTypeBySlug[ct]?.venueFraming) ? "the federal courts and the place's own courts that hear it" : "the state's courts";
        p(`Case-type pages by state: ${SITE}/services/${s.slug}/case/{case-type}/{state} (each pairs the case type with ${courts}, expert standard, and ${framework}; ${releasedStateSlugs.length} states published so far)`);
      }
    }
    p(`Fees and process: ${SITE}/services/${s.slug}/cost, ${SITE}/services/${s.slug}/process, ${SITE}/services/${s.slug}/timeline`);
    if (s.process && s.process.length) {
      full.push("Engagement process:");
      s.process.forEach((step, i) =>
        full.push(`${i + 1}. ${step.step}: ${step.description}`)
      );
      full.push("");
    }
    if (s.timeline && s.timeline.length) {
      full.push("Typical timeline:");
      s.timeline.forEach((t) => full.push(`- ${t.phase}: ${t.detail}`));
      full.push(`- Schedule: ${turnaround.serviceTurnaround(s.slug)}`);
      full.push("");
    }
    if (s.cost && s.cost.range) {
      p(`Fee scope: ${s.cost.range}`);
    }
    if (s.cost && s.cost.drivers && s.cost.drivers.length) {
      full.push("Cost drivers:");
      s.cost.drivers.forEach((d) => full.push(`- ${d}`));
      full.push("");
    }
    if (s.cost && s.cost.billingStructure) {
      p(`Fees: ${s.cost.billingStructure}`);
    }
    // The hand-authored FAQ the pillar page renders (services.ts `faqs`); the
    // templated set is only a fallback.
    faqBlock(s.faqs ?? pillarFaqsFor(s, prose, sharedServiceFaqs, turnaround));
  }

  h2("Case Types");
  for (const c of caseTypes) {
    h3(c.name);
    p(`URL: ${SITE}/case-types/${c.slug}`);
    p(c.summary);
    // The section labels the hub prints: the shared damages headings, or the
    // framing block's own for a matter that is not a damages claim (the
    // family-law and tax entries).
    const headings = caseTypeSectionHeadings(c);
    if (c.lossComponents) p(`${headings.components}: ${c.lossComponents}`);
    if (c.damagesExposure) p(`${headings.concentration}: ${c.damagesExposure}`);
    if (c.economicImpact) p(`${headings.method}: ${c.economicImpact}`);
    if (c.comparison) tableBlock(c.comparison);
    if (c.workedExample) workedExampleBlock(c.workedExample);
    if (c.records) p(`Records: ${c.records.join("; ")}`);
    faqBlock(c.faqs);
  }

  h2("Credentials and Standards");
  p(CREDENTIALS_NOTE);
  for (const c of credentials) {
    h3(c.guideTitle);
    p(`URL: ${SITE}/credentials/${c.slug}`);
    if (c.association) p(`Association: ${c.association}`);
    p(c.scope);
    if (c.degreeVerification) p(c.degreeVerification);
    if (c.admissibilityHistory) p(c.admissibilityHistory);
    faqBlock(c.faqs);
  }

  h2("Economic damages calculators");
  p(`URL: ${SITE}/calculators`);
  p("Compare fictional scenarios and print a side-by-side exhibit. Recurring flows use midyear discounting. Dated care purchases use the beginning of the purchase year.");
  for (const c of calculators) {
    h3(c.title);
    p(`URL: ${SITE}/calculators/${c.slug}`);
    p(c.answer);
    p(c.formula);
    p(c.caution);
  }

  h2("Methodologies");
  for (const m of methods) {
    h3(m.name);
    p(`URL: ${SITE}/methods/${m.slug}`);
    p(m.summary);
    if (m.whenUsed) p(`When used: ${stripLinkMarkers(m.whenUsed)}`);
    if (m.steps && m.steps.length) {
      full.push("Steps:");
      m.steps.forEach((step, i) => full.push(`${i + 1}. ${stripLinkMarkers(step)}`));
      full.push("");
    }
    if (m.dependsOn) tableBlock(m.dependsOn);
    if (m.workedExample) workedExampleBlock(m.workedExample);
    if (m.limitations) p(`Limitations: ${stripLinkMarkers(m.limitations)}`);
    if (m.testedBy) p(`What the other side tests: ${m.testedBy.map(stripLinkMarkers).join("; ")}`);
    faqBlock(m.faqs);
  }

  h2("Guides for Attorneys");
  for (const g of guides) {
    h3(g.title);
    p(`URL: ${SITE}/guides/${g.slug}`);
    p(g.tldr);
    if (g.sections && g.sections.length) {
      p(`Sections: ${g.sections.map((s) => s.heading).join("; ")}`);
      for (const s of g.sections) {
        if (s.workedExample) workedExampleBlock(s.workedExample);
        if (s.table) tableBlock(s.table);
      }
    }
    faqBlock(g.faqs);
  }

  if (jurisdictionTables.length) h2("State Reference Tables");
  for (const t of jurisdictionTables) {
    h3(t.title);
    p(`URL: ${SITE}/jurisdictions/${t.slug}`);
    p(t.tldr);
    full.push(`${t.tableHeading}:`);
    for (const row of t.rows) {
      const name = tableStates.find((s) => s.slug === row.state).name;
      const cells = row.cells.map((cell, i) => `${t.columns[i]}: ${cell}`).join("; ");
      li(`${name} - ${cells}; Source: ${row.sources.map((s) => `${s.label} (${s.url})`).join("; ")}; read ${row.readOn}`);
    }
    full.push("");
    const missing = unconfirmedSentence(t);
    if (missing) p(missing);
    faqBlock(t.faqs);
  }

  h2("State Business Courts");
  h3(commercialCourtsHub.title);
  p(`URL: ${SITE}/jurisdictions/commercial-courts`);
  p(commercialCourtsHub.tldr);
  tableBlock(commercialCourtTable);
  faqBlock(commercialCourtsHub.faqs);
  const courtPage = (c, path, table) => {
    h3(c.title);
    p(`URL: ${SITE}${path}`);
    p(c.tldr);
    if (table) tableBlock(table);
    p(`Sections: ${c.sections.map((s) => s.heading).join("; ")}`);
    for (const s of c.sections) if (s.table) tableBlock(s.table);
    p(`Sources, read ${c.readOn}: ${c.sources.map((s) => `${s.label} (${s.url})`).join("; ")}`);
    faqBlock(c.faqs);
  };
  for (const c of commercialCourts) courtPage(c, `/jurisdictions/commercial-courts/${c.slug}`);

  h2("Federal Circuits");
  for (const c of circuitCourts) courtPage(c, `/jurisdictions/federal/circuits/${c.slug}`, circuitOpinionTable(c));

  h2("Comparisons");
  for (const c of comparisons) {
    h3(c.title);
    p(`URL: ${SITE}/compare/${c.slug}`);
    p(`${c.a.label} compared with ${c.b.label}.`);
    if (c.whenUseA) p(`When ${c.a.label} applies: ${stripLinkMarkers(c.whenUseA)}`);
    if (c.whenUseB) p(`When ${c.b.label} applies: ${stripLinkMarkers(c.whenUseB)}`);
    if (c.overlap) p(`Where they overlap: ${stripLinkMarkers(c.overlap)}`);
    faqBlock(c.faqs);
  }

  h2("Knowledge Center");
  for (const k of knowledgeGuides) {
    h3(k.title);
    p(`URL: ${SITE}/knowledge/${k.slug}`);
    p(k.description);
    for (const group of k.testimonyGroups ?? []) {
      p(group.label);
      for (const topic of group.topics) {
        p(topic.label + " (" + SITE + "/services/" + topic.service + ")");
        p(topic.question + " " + topic.evidence);
      }
    }
    if (k.sections && k.sections.length) {
      p(`Sections: ${k.sections.map((s) => s.heading).join("; ")}`);
    }
  }

  h2("Insights");
  for (const post of insightPosts) {
    h3(post.title);
    p(`URL: ${SITE}/insights/${post.slug}`);
    p(`Published: ${post.publishedDate}${post.dateModified && post.dateModified !== post.publishedDate ? `; updated ${post.dateModified}` : ""}`);
    p(post.excerpt);
  }

  // White papers: the open content only. The section bodies sit behind the
  // page's email gate and are deliberately not exported.
  h2("White Papers");
  for (const w of whitePapers) {
    h3(w.title);
    p(`URL: ${SITE}/white-papers/${w.slug}`);
    p(w.subtitle);
    p(`Abstract: ${w.summary}`);
    if (w.keyTakeaways && w.keyTakeaways.length) {
      full.push("Key takeaways:");
      w.keyTakeaways.forEach((t) => full.push(`- ${t}`));
      full.push("");
    }
    if (w.sections && w.sections.length) {
      p(`Sections: ${w.sections.map((s) => s.heading).join("; ")}`);
    }
  }

  h2("Attorney Journey Guides");
  p(`Stage-by-stage guides for working with a forensic economist, by case type. Hub: ${SITE}/attorneys`);
  for (const stage of ATTORNEY_STAGES) {
    h3(`${stage.label} (${SITE}/attorneys/${stage.slug})`);
    p(stageIndexIntro(stage.slug));
    for (const j of journeys.filter((x) => x.stage === stage.slug)) {
      const name = caseTypeNameBySlug[j.caseTypeSlug] ?? j.caseTypeSlug;
      full.push(`#### ${stage.label} for ${name} Cases`);
      p(`URL: ${SITE}/attorneys/${j.stage}/${j.caseTypeSlug}`);
      p(stripLinkMarkers(j.intro));
      const journeyCase = caseTypes.find((c) => c.slug === j.caseTypeSlug);
      const otherSide = journeyCase ? journeyOtherSideNote(j.stage, journeyCase) : "";
      if (otherSide) p(otherSide);
      faqBlock(j.faqs);
    }
  }

  h2("Frequently Asked Questions");
  p(`URL: ${SITE}/resources/faq`);
  for (const f of faqs) {
    h3(stripLinkMarkers(f.question));
    p(stripLinkMarkers(f.answer));
  }

  h2("Geographic Coverage");
  // URL patterns use {braces}: an <angle-bracket> placeholder reads as a tag
  // to the HTML guard at the bottom of this file and is stripped.
  p(`Directory: ${SITE}/locations (state pages at ${SITE}/locations/{state}; jurisdictions hub at ${SITE}/jurisdictions)`);
  for (const region of ["northeast", "southeast", "midwest", "west", "territory"]) {
    const inRegion = states
      .filter((s) => s.region === region)
      .map((s) => s.name);
    if (!inRegion.length) continue;
    p(`${REGION_LABELS[region]}: ${joinList(inRegion)}`);
  }
  p(`Federal district courts: one page per district at ${SITE}/jurisdictions/federal/{district} (${federalDistricts.length} districts, grouped by circuit on the jurisdictions hub), each covering how the damages report, the expert disclosure, and the deposition are prepared for federal practice.`);

  h2("Office Locations");
  li(`Headquarters: ${HQ}`);
  for (const place of OTHER_OFFICES) li(`Office: ${place}`);
  full.push("");

  h2("Contact Information");
  li(`Phone: ${PHONE}`);
  li(`Website: ${SITE}`);
  li(`Contact form: ${SITE}/contact`);
  li(`Schedule a consultation: ${SITE}/schedule-consultation`);
  full.push("");

  h2(`How to Engage ${COMPANY}`);
  p(
    `Attorneys, claims professionals, and insurers may contact ${COMPANY} directly to discuss case-specific needs. Initial consultations are available to assess whether an economic analysis is warranted, which loss components apply, and which records the analysis will need. The practice accepts retentions from both plaintiff and defense counsel and confirms scope and fee in writing before any work begins.`
  );

  // Editorial prose may carry inline-link markers ([[/route|anchor]]) that only
  // the site renderer turns into links. This is a plain-text export, so reduce
  // each marker to its anchor text (drop the route) before writing.
  const deLink = (t) => t.replace(/\[\[\/[^|\]]*\|([^\]]+)\]\]/g, "$1");
  const llmsTxt = deLink(llms.join("\n").replace(/\n{3,}/g, "\n\n").trimEnd()) + "\n";
  const fullTxt = deLink(htmlToTextSafe(full.join("\n")).replace(/\n{3,}/g, "\n\n").trimEnd()) + "\n";

  writeFileSync(join(PUBLIC, "llms.txt"), llmsTxt);
  writeFileSync(join(PUBLIC, "llms-full.txt"), fullTxt);

  console.log(
    `Generated llms.txt (${llmsTxt.split("\n").length} lines) and llms-full.txt (${fullTxt.split("\n").length} lines)`
  );
}

// No section in llms-full.txt carries HTML today (guide and white paper bodies
// are summarized by heading), so this is a guard: any tag that reaches the
// export is reduced to its text rather than printed as markup.
function htmlToTextSafe(text) {
  return /<[a-z][^>]*>/i.test(text) ? htmlToText(text) : text;
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
