// scripts/prerender-shells.test.mjs
//
// Build-output parity for the static shells scripts/prerender.mjs writes. For
// one route per template the shell in dist/ must advertise the same <title>,
// meta description, and H1 as the hydrated React page, and its JSON-LD graph
// must describe the same entities (same @type and @id, the same names,
// descriptions, dates, FAQ questions, and breadcrumb trail). The second half
// checks what a non-JS crawler is given: hub shells that link every child,
// the site FAQ on /resources/faq, a consultation line and breadcrumb on every
// shell, the share image tags, the not-found shell, and no sister-practice
// credential abbreviation anywhere in the shell text.
//
// dist/ is gitignored and only exists after `npm run build`; every block is
// gated on it the way scripts/sitemap-index.test.mjs gates its dist check.
// usePageMeta writes from an effect that never runs under
// renderToStaticMarkup, so it is replaced with a spy and the meta each page
// would publish is read back from the call; useStateCities is an effect-driven
// chunk load, replaced with a synchronous lookup for the two states rendered.
import { describe, expect, it, vi } from "vitest";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join, resolve } from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { usePageMeta } from "@/hooks/use-page-meta";
import { SITE_URL, ORG_NAME, DEFAULT_OG_IMAGE } from "@/lib/brand";
import { faqs as siteFaqs } from "@/data/faqs";
import { caseTypes, statePageCaseTypes } from "@/data/caseTypes";
import { credentials } from "@/data/credentials";
import { guides } from "@/data/guides";
import { comparisons } from "@/data/comparisons";
import { methods } from "@/data/methods";
import { states } from "@/data/states";
import { pillarServices, serviceCaseTypePairs } from "@/data/services";
import { federalDistricts } from "@/data/courts/federal-districts";
import { jurisdictionTables } from "@/data/jurisdictions";
import { placeName } from "@/data/geo-prose.mjs";
import { knowledgeGuides } from "@/data/knowledge";
import { insightPosts } from "@/data/insights";
import { whitePapers } from "@/data/whitePapers";
import { team } from "@/data/team";
import {
  PRIVACY_EFFECTIVE_DATE,
  PRIVACY_LAST_REVISED,
  PRIVACY_SHARING_HEADING,
  TERMS_EFFECTIVE_DATE,
  privacyIntro,
  privacySections,
  termsIntro,
  termsSections,
} from "@/data/legal-policies";
import {
  AFTER_HOURS_NOTE,
  CONSULTATION_LEAD,
  FORM_FOOTNOTE,
  FORM_INTAKE_NOTE,
  INFO_TO_HAVE_READY_INTRO,
  OFFICE_HOURS,
  consultationFormFields,
  consultationOffices,
  infoToHaveReady,
  whatToExpect,
} from "@/data/consultation";
import { FAMILY_SECTION, FAMILY_SECTION_TEXT, INTAKE_DISCLOSURE, INTAKE_ROUTING } from "@/data/intake";
import { retainableExperts } from "@/data/team";
import { ATTORNEY_STAGES } from "@/lib/attorney-stages";
import { SYNTHETIC_SERVICE_ALIAS } from "@/test-utils/jsonld";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Team from "@/pages/Team";
import Contact from "@/pages/Contact";
import ServicesHub from "@/pages/ServicesHub";
import LocationsHub from "@/pages/LocationsHub";
import FAQ from "@/pages/FAQ";
import KnowledgeHub from "@/pages/KnowledgeHub";
import InsightsHub from "@/pages/InsightsHub";
import CaseStudies from "@/pages/CaseStudies";
import ScheduleConsultation from "@/pages/ScheduleConsultation";
import WhitePapersHub from "@/pages/WhitePapersHub";
import Privacy from "@/pages/Privacy";
import Terms from "@/pages/Terms";
import NotFound from "@/pages/NotFound";
import CaseTypesHubPage from "@/pages/hubs/CaseTypesHubPage";
import CredentialsHubPage from "@/pages/hubs/CredentialsHubPage";
import GuidesHubPage from "@/pages/hubs/GuidesHubPage";
import ComparisonsHubPage from "@/pages/hubs/ComparisonsHubPage";
import MethodsHubPage from "@/pages/hubs/MethodsHubPage";
import JurisdictionsHubPage from "@/pages/hubs/JurisdictionsHubPage";
import CommercialCourtsHubPage from "@/pages/hubs/CommercialCourtsHubPage";
import CommercialCourtPage from "@/pages/templates/CommercialCourtPage";
import CircuitCourtPage from "@/pages/templates/CircuitCourtPage";
import JurisdictionReference from "@/pages/templates/JurisdictionReference";
import AttorneysHubPage from "@/pages/hubs/AttorneysHubPage";
import ExpertProfile from "@/pages/templates/ExpertProfile";
import ServicePillar from "@/pages/ServicePillar";
import ServiceTransactional from "@/pages/templates/ServiceTransactional";
import ServiceCaseType from "@/pages/templates/ServiceCaseType";
import ServiceCaseTypeState from "@/pages/templates/ServiceCaseTypeState";
import StateHub from "@/pages/StateHub";
import CityPage from "@/pages/CityPage";
import ServiceState from "@/pages/ServiceState";
import ServiceStateCity from "@/pages/ServiceStateCity";
import CaseTypeHub from "@/pages/templates/CaseTypeHub";
import CaseTypeState from "@/pages/templates/CaseTypeState";
import CredentialHub from "@/pages/templates/CredentialHub";
import CredentialState from "@/pages/templates/CredentialState";
import PillarGuide from "@/pages/templates/PillarGuide";
import MethodologyExplainer from "@/pages/templates/MethodologyExplainer";
import Comparison from "@/pages/templates/Comparison";
import KnowledgeArticle from "@/pages/KnowledgeArticle";
import InsightPost from "@/pages/InsightPost";
import WhitePaper from "@/pages/WhitePaper";
import JourneyStageIndex from "@/pages/templates/JourneyStageIndex";
import JourneyStage from "@/pages/templates/JourneyStage";
import FederalDistrict from "@/pages/templates/FederalDistrict";

vi.mock("@/hooks/use-page-meta", () => ({ usePageMeta: vi.fn() }));
vi.mock("@/hooks/use-state-cities", async () => {
  const { newJerseyCities } = await import("@/data/cities/new-jersey");
  const { districtOfColumbiaCities } = await import("@/data/cities/district-of-columbia");
  const { texasCities } = await import("@/data/cities/texas");
  const BY_STATE = { texas: texasCities, "new-jersey": newJerseyCities, "district-of-columbia": districtOfColumbiaCities };
  return {
    useStateCities: (stateSlug) => ({ cities: (stateSlug && BY_STATE[stateSlug]) || [], loading: false }),
  };
});

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
// PRERENDER_DIST points these checks at a scratch prerender output (the same
// override scripts/prerender.mjs takes); the build gate uses dist/.
const DIST = process.env.PRERENDER_DIST ? resolve(process.env.PRERENDER_DIST) : join(ROOT, "dist");
// Gate on the prerender's own marker: scripts/prerender.mjs writes dist/404.html
// after the route set, while `vite build` alone and the 40-byte dist/index.html
// stub test/server-contact.test.mjs provisions never do, so a stub cannot
// un-gate these checks in a shared worktree.
const hasDist = existsSync(join(DIST, "404.html"));
const shellPath = (route) => (route === "/" ? join(DIST, "index.html") : join(DIST, route, "index.html"));
const readShell = (route) => readFileSync(shellPath(route), "utf8");
const canonicalOf = (route) => (route === "/" ? `${SITE_URL}/` : `${SITE_URL}${route}`);

// Text as a reader sees it: entities decoded (the shell escapes with numeric
// and named entities, React with its own set), whitespace collapsed.
const decode = (s) =>
  s
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&middot;/g, "·")
    .replace(/&rarr;/g, "→")
    .replace(/&larr;/g, "←")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
const textOf = (html) => decode(html.replace(/<[^>]+>/g, ""));
const titleOf = (html) => decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "");
const descriptionOf = (html) => decode(html.match(/<meta name="description" content="([^"]*)" \/>/)?.[1] ?? "");
const h1Of = (html) => textOf(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? "");
const ldScripts = (html) => [...html.matchAll(/<script type="application\/ld\+json"([^>]*)>([\s\S]*?)<\/script>/g)];
const ldBlocks = (html) => ldScripts(html).map((m) => JSON.parse(m[2]));
const nodesOf = (html) => ldBlocks(html).flatMap((b) => b["@graph"] ?? [b]);
const hrefs = (html) => new Set([...html.matchAll(/<a\s[^>]*?href="([^"]+)"/g)].map((m) => m[1].replace(/&amp;/g, "&")));
const metaContent = (html, attr, name) => html.match(new RegExp(`<meta ${attr}="${name}" content="([^"]*)" />`))?.[1];

function render(path, routePath, Page, props) {
  vi.mocked(usePageMeta).mockClear();
  const html = renderToStaticMarkup(
    createElement(
      MemoryRouter,
      { initialEntries: [path] },
      createElement(Routes, null, createElement(Route, { path: routePath, element: createElement(Page, props ?? null) })),
    ),
  );
  const meta = vi.mocked(usePageMeta).mock.calls.at(-1)?.[0] ?? null;
  return { html, meta };
}

// One route per template. `route` is the URL, `pattern` the App.tsx route.
const ROUTES = [
  { route: "/", pattern: "/", Page: Home },
  { route: "/about", pattern: "/about", Page: About },
  { route: "/team", pattern: "/team", Page: Team },
  { route: "/contact", pattern: "/contact", Page: Contact },
  { route: "/services", pattern: "/services", Page: ServicesHub },
  { route: "/locations", pattern: "/locations", Page: LocationsHub },
  { route: "/resources/faq", pattern: "/resources/faq", Page: FAQ },
  { route: "/knowledge", pattern: "/knowledge", Page: KnowledgeHub },
  { route: "/insights", pattern: "/insights", Page: InsightsHub },
  { route: "/case-studies", pattern: "/case-studies", Page: CaseStudies },
  { route: "/schedule-consultation", pattern: "/schedule-consultation", Page: ScheduleConsultation },
  { route: "/white-papers", pattern: "/white-papers", Page: WhitePapersHub },
  { route: "/privacy", pattern: "/privacy", Page: Privacy },
  { route: "/terms", pattern: "/terms", Page: Terms },
  { route: "/case-types", pattern: "/case-types", Page: CaseTypesHubPage },
  { route: "/credentials", pattern: "/credentials", Page: CredentialsHubPage },
  { route: "/guides", pattern: "/guides", Page: GuidesHubPage },
  { route: "/compare", pattern: "/compare", Page: ComparisonsHubPage },
  { route: "/methods", pattern: "/methods", Page: MethodsHubPage },
  { route: "/jurisdictions", pattern: "/jurisdictions", Page: JurisdictionsHubPage },
  { route: "/attorneys", pattern: "/attorneys", Page: AttorneysHubPage },
  { route: `/team/${team[0].slug}`, pattern: "/team/:slug", Page: ExpertProfile },
  { route: "/services/lost-earnings-and-earning-capacity", pattern: "/services/:serviceSlug", Page: ServicePillar },
  { route: "/services/lost-earnings-and-earning-capacity/cost", pattern: "/services/:serviceSlug/cost", Page: ServiceTransactional, props: { variant: "cost" } },
  { route: "/services/lost-earnings-and-earning-capacity/process", pattern: "/services/:serviceSlug/process", Page: ServiceTransactional, props: { variant: "process" } },
  { route: "/services/lost-earnings-and-earning-capacity/timeline", pattern: "/services/:serviceSlug/timeline", Page: ServiceTransactional, props: { variant: "timeline" } },
  { route: "/services/lost-earnings-and-earning-capacity/case/personal-injury", pattern: "/services/:serviceSlug/case/:typeSlug", Page: ServiceCaseType },
  { route: "/services/business-valuation/case/partnership-and-shareholder-dispute", pattern: "/services/:serviceSlug/case/:typeSlug", Page: ServiceCaseType },
  { route: "/locations/new-jersey", pattern: "/locations/:stateSlug", Page: StateHub },
  { route: "/locations/district-of-columbia", pattern: "/locations/:stateSlug", Page: StateHub },
  { route: "/locations/new-jersey/hackensack", pattern: "/locations/:stateSlug/:citySlug", Page: CityPage },
  { route: "/locations/texas/galveston", pattern: "/locations/:stateSlug/:citySlug", Page: CityPage },
  { route: "/services/lost-earnings-and-earning-capacity/new-jersey", pattern: "/services/:serviceSlug/:stateSlug", Page: ServiceState },
  { route: "/services/lost-earnings-and-earning-capacity/new-jersey/hackensack", pattern: "/services/:serviceSlug/:stateSlug/:citySlug", Page: ServiceStateCity },
  { route: "/case-types/wrongful-death", pattern: "/case-types/:slug", Page: CaseTypeHub },
  { route: "/case-types/wrongful-death/new-jersey", pattern: "/case-types/:typeSlug/:stateSlug", Page: CaseTypeState },
  { route: "/case-types/wrongful-death/district-of-columbia", pattern: "/case-types/:typeSlug/:stateSlug", Page: CaseTypeState },
  { route: "/case-types/commercial-contract-dispute/texas", pattern: "/case-types/:typeSlug/:stateSlug", Page: CaseTypeState },
  // The one case type with a framing block (audit F08): the shell must carry
  // the family-law title, description, H1, and FAQ question the page does.
  { route: "/case-types/divorce-and-marital-dissolution", pattern: "/case-types/:slug", Page: CaseTypeHub },
  { route: "/case-types/divorce-and-marital-dissolution/alabama", pattern: "/case-types/:typeSlug/:stateSlug", Page: CaseTypeState },
  { route: "/services/business-valuation/new-jersey", pattern: "/services/:serviceSlug/:stateSlug", Page: ServiceState },
  // The transfer pricing pillar and the tax and transfer pricing dispute
  // (2026-10-05): the second framing entry, the tax legal context, and the
  // pillar whose name already ends in the role.
  { route: "/services/transfer-pricing-expert-witness", pattern: "/services/:serviceSlug", Page: ServicePillar },
  { route: "/services/transfer-pricing-expert-witness/new-jersey", pattern: "/services/:serviceSlug/:stateSlug", Page: ServiceState },
  { route: "/services/transfer-pricing-expert-witness/case/tax-and-transfer-pricing-dispute", pattern: "/services/:serviceSlug/case/:typeSlug", Page: ServiceCaseType },
  { route: "/case-types/tax-and-transfer-pricing-dispute", pattern: "/case-types/:slug", Page: CaseTypeHub },
  { route: "/case-types/tax-and-transfer-pricing-dispute/district-of-columbia", pattern: "/case-types/:typeSlug/:stateSlug", Page: CaseTypeState },
  { route: "/services/divorce-and-marital-financial-analysis/new-jersey/hackensack", pattern: "/services/:serviceSlug/:stateSlug/:citySlug", Page: ServiceStateCity },
  // Review fixes (2026-10-05): the tax forums, expert standard, and courts
  // answer on a state page with a business-court selection; the pair x state
  // tier (tax and divorce); the transfer pricing city page's tax anchor and
  // geo H1; the workers' compensation courts answer and a territorial
  // district's name, which the shells had printed differently from the page.
  { route: "/case-types/tax-and-transfer-pricing-dispute/new-york", pattern: "/case-types/:typeSlug/:stateSlug", Page: CaseTypeState },
  { route: "/services/transfer-pricing-expert-witness/case/tax-and-transfer-pricing-dispute/new-york", pattern: "/services/:serviceSlug/case/:typeSlug/:stateSlug", Page: ServiceCaseTypeState },
  { route: "/services/transfer-pricing-expert-witness/case/divorce-and-marital-dissolution", pattern: "/services/:serviceSlug/case/:typeSlug", Page: ServiceCaseType },
  { route: "/services/transfer-pricing-expert-witness/case/divorce-and-marital-dissolution/new-york", pattern: "/services/:serviceSlug/case/:typeSlug/:stateSlug", Page: ServiceCaseTypeState },
  { route: "/services/transfer-pricing-expert-witness/new-jersey/hackensack", pattern: "/services/:serviceSlug/:stateSlug/:citySlug", Page: ServiceStateCity },
  { route: "/case-types/workers-compensation/texas", pattern: "/case-types/:typeSlug/:stateSlug", Page: CaseTypeState },
  { route: "/case-types/wrongful-death/guam", pattern: "/case-types/:typeSlug/:stateSlug", Page: CaseTypeState },
  { route: "/team/francis-kumah", pattern: "/team/:slug", Page: ExpertProfile },
  // The intellectual property damages pillar and the intellectual property
  // infringement matter (2026-10-06): the pillar and a variant, the pillar's
  // geo pages (the federal-courts-first legal context, the District's single
  // district court, the IP city venue), its pairs and pair x state pages (a
  // place with no federal district court among them), the hub and three
  // state pages with the federal courts listed first, a journey, and a
  // federal district page that now lists the pillar.
  { route: "/services/intellectual-property-damages", pattern: "/services/:serviceSlug", Page: ServicePillar },
  { route: "/services/intellectual-property-damages/cost", pattern: "/services/:serviceSlug/cost", Page: ServiceTransactional, props: { variant: "cost" } },
  { route: "/services/intellectual-property-damages/new-jersey", pattern: "/services/:serviceSlug/:stateSlug", Page: ServiceState },
  { route: "/services/intellectual-property-damages/district-of-columbia", pattern: "/services/:serviceSlug/:stateSlug", Page: ServiceState },
  { route: "/services/intellectual-property-damages/new-jersey/hackensack", pattern: "/services/:serviceSlug/:stateSlug/:citySlug", Page: ServiceStateCity },
  { route: "/services/intellectual-property-damages/case/intellectual-property-infringement", pattern: "/services/:serviceSlug/case/:typeSlug", Page: ServiceCaseType },
  { route: "/services/intellectual-property-damages/case/commercial-contract-dispute", pattern: "/services/:serviceSlug/case/:typeSlug", Page: ServiceCaseType },
  { route: "/services/intellectual-property-damages/case/intellectual-property-infringement/american-samoa", pattern: "/services/:serviceSlug/case/:typeSlug/:stateSlug", Page: ServiceCaseTypeState },
  { route: "/services/lost-profits-and-commercial-damages/case/intellectual-property-infringement/texas", pattern: "/services/:serviceSlug/case/:typeSlug/:stateSlug", Page: ServiceCaseTypeState },
  { route: "/services/intellectual-property-damages/case/partnership-and-shareholder-dispute/delaware", pattern: "/services/:serviceSlug/case/:typeSlug/:stateSlug", Page: ServiceCaseTypeState },
  { route: "/case-types/business-interruption", pattern: "/case-types/:slug", Page: CaseTypeHub },
  { route: "/case-types/intellectual-property-infringement", pattern: "/case-types/:slug", Page: CaseTypeHub },
  { route: "/case-types/intellectual-property-infringement/new-york", pattern: "/case-types/:typeSlug/:stateSlug", Page: CaseTypeState },
  { route: "/case-types/intellectual-property-infringement/american-samoa", pattern: "/case-types/:typeSlug/:stateSlug", Page: CaseTypeState },
  { route: "/case-types/intellectual-property-infringement/guam", pattern: "/case-types/:typeSlug/:stateSlug", Page: CaseTypeState },
  { route: "/attorneys/trial/intellectual-property-infringement", pattern: "/attorneys/:stage/:caseTypeSlug", Page: JourneyStage },
  ...jurisdictionTables.slice(0, 1).map((t) => ({ route: `/jurisdictions/${t.slug}`, pattern: "/jurisdictions/:tableSlug", Page: JurisdictionReference })),
  { route: "/jurisdictions/commercial-courts", pattern: "/jurisdictions/commercial-courts", Page: CommercialCourtsHubPage },
  { route: "/jurisdictions/commercial-courts/delaware-court-of-chancery", pattern: "/jurisdictions/commercial-courts/:courtSlug", Page: CommercialCourtPage },
  { route: "/jurisdictions/federal/circuits/first-circuit", pattern: "/jurisdictions/federal/circuits/:circuitSlug", Page: CircuitCourtPage },
  { route: "/jurisdictions/federal/district-of-delaware", pattern: "/jurisdictions/federal/:districtSlug", Page: FederalDistrict },
  { route: "/credentials/forensic-economist", pattern: "/credentials/:slug", Page: CredentialHub },
  { route: "/credentials/forensic-economist/new-jersey", pattern: "/credentials/:credSlug/:stateSlug", Page: CredentialState },
  { route: "/credentials/nafe-member/district-of-columbia", pattern: "/credentials/:credSlug/:stateSlug", Page: CredentialState },
  { route: `/guides/${guides[0].slug}`, pattern: "/guides/:slug", Page: PillarGuide },
  { route: `/methods/${methods[0].slug}`, pattern: "/methods/:slug", Page: MethodologyExplainer },
  { route: `/compare/${comparisons[0].slug}`, pattern: "/compare/:slug", Page: Comparison },
  { route: `/knowledge/${knowledgeGuides[0].slug}`, pattern: "/knowledge/:slug", Page: KnowledgeArticle },
  { route: `/insights/${insightPosts[0].slug}`, pattern: "/insights/:slug", Page: InsightPost },
  { route: `/white-papers/${whitePapers[0].slug}`, pattern: "/white-papers/:slug", Page: WhitePaper },
  { route: `/attorneys/${ATTORNEY_STAGES[0].slug}`, pattern: "/attorneys/:stage", Page: JourneyStageIndex },
  { route: `/attorneys/${ATTORNEY_STAGES[0].slug}/personal-injury`, pattern: "/attorneys/:stage/:caseTypeSlug", Page: JourneyStage },
];

// Keys a rendered node may legitimately differ on. The page is now the one
// source of the graph, so this only absorbs the /team Person nodes'
// hasCredential list, which the test's mocked render orders differently from
// the build; it no longer hides a shell-versus-page difference.
const IGNORED_KEYS = new Set(["hasCredential"]);

function findMatch(shellNodes, node) {
  if (node["@id"]) {
    const byId = shellNodes.find((n) => n["@id"] === node["@id"]);
    if (byId) return byId;
  }
  return shellNodes.find((n) => n["@type"] === node["@type"] && (node.name === undefined || n.name === node.name));
}

/**
 * Every field of the hydrated node must appear with the same value on the shell
 * node. A Service node on either side identifies the page: its url is the page
 * canonical and its @id is `${canonical}#service` (src/lib/schema.ts takes the
 * page URL and derives nothing from a slug), so the two sides can never
 * disagree on the entity's address (2026-09-05 audit, T03).
 */
function expectNodeParity(reactNode, shellNode, canonical) {
  for (const [key, value] of Object.entries(reactNode)) {
    if (IGNORED_KEYS.has(key)) continue;
    expect(shellNode[key], `${canonical}: ${reactNode["@type"]}.${key}`).toEqual(value);
  }
  if (reactNode["@type"] === "Service") {
    expect(reactNode.url, `${canonical}: hydrated Service url`).toBe(canonical);
    expect(reactNode["@id"], `${canonical}: hydrated Service @id`).toBe(`${canonical}#service`);
    expect(shellNode.url, `${canonical}: shell Service url`).toBe(canonical);
    expect(shellNode["@id"], `${canonical}: shell Service @id`).toBe(`${canonical}#service`);
  }
}

describe.skipIf(!hasDist)("static shells mirror the hydrated page (requires dist/)", () => {
  for (const { route, pattern, Page, props } of ROUTES) {
    const canonical = canonicalOf(route);
    it(`${route}: title, description, H1, and JSON-LD graph`, () => {
      expect(existsSync(shellPath(route)), `no shell for ${route}`).toBe(true);
      const shell = readShell(route);
      const { html, meta } = render(route, pattern, Page, props);
      expect(meta, `${route} publishes page meta`).toBeTruthy();
      expect(titleOf(shell)).toBe(decode(meta.title));
      expect(descriptionOf(shell)).toBe(decode(meta.description));
      expect(shell).toContain(`<link rel="canonical" href="${canonical}" />`);
      expect(h1Of(shell)).toBe(h1Of(html));

      const reactNodes = nodesOf(html);
      const shellNodes = nodesOf(shell);
      for (const node of reactNodes) {
        const match = findMatch(shellNodes, node);
        expect(match, `${route}: shell has no ${node["@type"]} node ${node["@id"] ?? node.name ?? ""}`).toBeTruthy();
        expectNodeParity(node, match, canonical);
      }
      // A page without structured data (the legal pages) gets at most the
      // breadcrumb trail on the shell; everywhere else the node sets agree.
      if (reactNodes.length) {
        const extra = shellNodes.filter((n) => !findMatch(reactNodes, n));
        expect(extra.map((n) => `${n["@type"]} ${n["@id"] ?? n.name ?? ""}`), `${route}: shell-only nodes`).toEqual([]);
      }
    });
  }

  it("/404: the not-found shell carries the error page's title, a noindex directive, no canonical, and no JSON-LD", () => {
    const shell = readFileSync(join(DIST, "404.html"), "utf8");
    const { meta, html } = render("/nothing-here", "*", NotFound);
    expect(titleOf(shell)).toBe(meta.title);
    expect(descriptionOf(shell)).toBe(meta.description);
    expect(h1Of(shell)).toBe(h1Of(html));
    expect(shell).toContain('<meta name="robots" content="noindex,follow" />');
    expect(shell).not.toContain('rel="canonical"');
    expect(ldScripts(shell)).toHaveLength(0);
    expect(mainOf(shell)).toContain('href="tel:');
  });
});

describe.skipIf(!hasDist)("what a non-JS crawler is given (requires dist/)", () => {
  const sample = ROUTES.map((r) => r.route);

  it("every page carries exactly one JSON-LD graph (nothing tagged for removal) and it is a schema.org graph", () => {
    for (const route of sample) {
      expect(ldScripts(readShell(route)).length, `${route}: ld+json blocks`).toBe(1);
      for (const m of ldScripts(readShell(route))) {
        expect(m[1], `${route}: ld+json attributes`).not.toContain("data-prerender");
        const parsed = JSON.parse(m[2]);
        expect(parsed["@context"], route).toBe("https://schema.org");
        expect(Array.isArray(parsed["@graph"]), route).toBe(true);
      }
    }
  });

  it("every shell but the home page carries a visible breadcrumb trail and a BreadcrumbList", () => {
    for (const route of sample.filter((r) => r !== "/")) {
      const shell = readShell(route);
      expect(shell, route).toMatch(/<nav[^>]*aria-label="Breadcrumb"/);
      expect(nodesOf(shell).some((n) => n["@type"] === "BreadcrumbList"), route).toBe(true);
    }
  });

  it("every content shell ends with a consultation line and a tel: link", () => {
    const skip = new Set(["/contact", "/schedule-consultation"]);
    for (const route of sample.filter((r) => !skip.has(r))) {
      const shell = mainOf(readShell(route));
      expect(shell, route).toContain('href="tel:');
      expect(shell, route).toMatch(/Request a consultation|Request a Consultation/);
    }
  });

  it("the share image tags name the 1200x630 card crop, and the profile shell the portrait", () => {
    for (const route of sample.filter((r) => !r.startsWith("/team/"))) {
      const shell = readShell(route);
      expect(metaContent(shell, "property", "og:image"), route).toBe(DEFAULT_OG_IMAGE);
      expect(metaContent(shell, "property", "og:image:width"), route).toBe("1200");
      expect(metaContent(shell, "property", "og:image:height"), route).toBe("630");
      expect(metaContent(shell, "property", "og:image:alt"), route).toBeTruthy();
      expect(metaContent(shell, "name", "twitter:image"), route).toBe(DEFAULT_OG_IMAGE);
    }
    const profile = readShell(`/team/${team[0].slug}`);
    expect(metaContent(profile, "property", "og:image")).toBe(`${SITE_URL}${team[0].imageUrl}`);
    expect(metaContent(profile, "property", "og:image:alt")).toBe(team[0].name);
    expect(Number(metaContent(profile, "property", "og:image:width"))).toBeGreaterThan(0);
  });

  it("editorial shells are typed article with their published and modified times", () => {
    for (const route of [`/guides/${guides[0].slug}`, `/methods/${methods[0].slug}`, `/compare/${comparisons[0].slug}`, `/knowledge/${knowledgeGuides[0].slug}`, `/insights/${insightPosts[0].slug}`, `/white-papers/${whitePapers[0].slug}`, `/attorneys/${ATTORNEY_STAGES[0].slug}/personal-injury`]) {
      const shell = readShell(route);
      expect(metaContent(shell, "property", "og:type"), route).toBe("article");
      expect(metaContent(shell, "property", "article:published_time"), route).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(metaContent(shell, "property", "article:modified_time"), route).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
    expect(metaContent(readShell("/services"), "property", "og:type")).toBe("website");
  });

  it("/resources/faq renders every site FAQ as <details> (answers open without JS) and marks the same set up as FAQPage", () => {
    const shell = readShell("/resources/faq");
    expect((shell.match(/<details[ >]/g) ?? []).length).toBe(siteFaqs.length);
    const faqNode = nodesOf(shell).find((n) => n["@type"] === "FAQPage");
    expect(faqNode.mainEntity.map((q) => q.name)).toEqual(siteFaqs.map((f) => f.question.replace(/\[\[\/[^|\]]*\|([^\]]+)\]\]/g, "$1")));
    expect(faqNode.dateModified).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  it("hub shells link every child page (derived from the data files, not hard-coded counts)", () => {
    // Child links must be in <main>: the header and footer chrome cannot satisfy a hub check.
    const expectLinks = (route, expected, { chrome = false } = {}) => {
      const found = hrefs(chrome ? readShell(route) : mainOf(readShell(route)));
      const missing = expected.filter((h) => !found.has(h));
      expect(missing, `${route} is missing child links`).toEqual([]);
    };
    const pillars = pillarServices();
    expectLinks("/services", pillars.map((s) => `/services/${s.slug}`));
    expectLinks("/locations", states.map((s) => `/locations/${s.slug}`));
    expectLinks("/jurisdictions", states.map((s) => `/locations/${s.slug}`));
    expectLinks("/case-types", caseTypes.map((c) => `/case-types/${c.slug}`));
    expectLinks("/credentials", credentials.map((c) => `/credentials/${c.slug}`));
    expectLinks("/guides", guides.map((g) => `/guides/${g.slug}`));
    expectLinks("/compare", comparisons.map((c) => `/compare/${c.slug}`));
    expectLinks("/methods", methods.map((m) => `/methods/${m.slug}`));
    expectLinks("/knowledge", knowledgeGuides.map((k) => `/knowledge/${k.slug}`));
    expectLinks("/insights", insightPosts.map((p) => `/insights/${p.slug}`));
    expectLinks("/white-papers", whitePapers.map((w) => `/white-papers/${w.slug}`));
    expectLinks("/attorneys", [
      ...ATTORNEY_STAGES.map((s) => `/attorneys/${s.slug}`),
      ...ATTORNEY_STAGES.flatMap((s) => caseTypes.map((c) => `/attorneys/${s.slug}/${c.slug}`)),
    ]);
    for (const stage of ATTORNEY_STAGES) {
      expectLinks(`/attorneys/${stage.slug}`, caseTypes.map((c) => `/attorneys/${stage.slug}/${c.slug}`));
    }
    expectLinks("/case-types/wrongful-death", [
      ...ATTORNEY_STAGES.map((s) => `/attorneys/${s.slug}/wrongful-death`),
      ...states.map((s) => `/case-types/wrongful-death/${s.slug}`),
    ]);
    expectLinks("/credentials/forensic-economist", states.map((s) => `/credentials/forensic-economist/${s.slug}`));
    expectLinks("/services/lost-earnings-and-earning-capacity", [
      ...states.map((s) => `/services/lost-earnings-and-earning-capacity/${s.slug}`),
      ...["cost", "process", "timeline"].map((v) => `/services/lost-earnings-and-earning-capacity/${v}`),
      ...pillars.find((s) => s.slug === "lost-earnings-and-earning-capacity").caseTypes.map((ct) => `/services/lost-earnings-and-earning-capacity/case/${ct}`),
    ]);
    expectLinks("/locations/new-jersey", [
      ...pillars.map((s) => `/services/${s.slug}/new-jersey`),
      ...statePageCaseTypes().map((c) => `/case-types/${c.slug}/new-jersey`),
      ...credentials.map((c) => `/credentials/${c.slug}/new-jersey`),
      "/locations/new-jersey/hackensack",
    ]);
    // The home shell reaches every hub the header and footer expose after hydration.
    expectLinks("/", [
      "/services", "/case-types", "/locations", "/team", "/about", "/contact", "/knowledge", "/guides",
      "/white-papers", "/insights", "/case-studies", "/credentials", "/methods", "/compare", "/attorneys",
      "/jurisdictions", "/resources/faq",
    ], { chrome: true });
  });

  it("no shell outside the city tiers carries a sister-practice credential abbreviation, an em or en dash, or a section sign", () => {
    // The city and service x city tiers repeat the state copy; the walk covers
    // every other shell (core, hubs, editorial, team, pillars, variants,
    // pairs, states, service x state, case-type and credential tiers).
    const BANNED = /CLCP|CNLCP|\bCRC\b|MSCC|[–—§]/;
    // The team roster pages print the members' background credentials (the page labels which are from another discipline); see prerender-meta.test.mjs.
    const teamPage = (r) => /^team(\/[^/]+)?\/index\.html$/.test(r);
    const skipDir = (rel) => /^(locations|services)\/[^/]+\/[^/]+$/.test(rel);
    const offenders = [];
    const walk = (dir, rel) => {
      for (const entry of readdirSync(dir)) {
        const p = join(dir, entry);
        const r = rel ? `${rel}/${entry}` : entry;
        if (statSync(p).isDirectory()) {
          if (r.startsWith("assets")) continue;
          if (skipDir(r)) continue;
          walk(p, r);
        } else if (entry === "index.html" || entry === "404.html") {
          const html = readFileSync(p, "utf8");
          const m = html.match(teamPage(r) ? /[–—§]/ : BANNED);
          if (m) offenders.push(`${r}: ${m[0]}`);
        }
      }
    };
    walk(DIST, "");
    expect(offenders).toEqual([]);
  });

  it("brand: every sampled shell names the practice in its title or description", () => {
    for (const route of sample) {
      const shell = readShell(route);
      expect(`${titleOf(shell)} ${descriptionOf(shell)}`, route).toContain(ORG_NAME);
    }
  });
});

// The five shells the 2026-09-05 site audit found thin (T01: an H1 and a
// paragraph or two before JavaScript). Each must carry the page's substance:
// the policy sections, the consultation process and the form's field labels,
// the paper abstracts, and the profile biography. "Body text" is the root
// content minus the breadcrumb and the nav link rows.
const THIN_SHELLS = ["/privacy", "/terms", "/schedule-consultation", "/white-papers", "/team/zachary-sperling"];
// The page's own content: <main> only, so the header and footer chrome cannot satisfy a check.
const mainOf = (html) => html.match(/<main\b[^>]*>([\s\S]*)<\/main>/)?.[1] ?? "";
const bodyTextOf = (html) => textOf(mainOf(html).replace(/<nav[\s>][\s\S]*?<\/nav>/g, " ").replace(/<script[\s\S]*?<\/script>/g, " "));
// Visible markup of <main>: the inline JSON-LD (knowsAbout lists and the like) is data, not page text.
const visibleMain = (html) => mainOf(html).replace(/<script[\s\S]*?<\/script>/g, " ");
const hasTime = (html, iso, label) => new RegExp(`<time[^>]*datetime="${iso}"[^>]*>${label ? label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") : ""}`, "i").test(html);
const wordCount = (text) => text.split(/\s+/).filter(Boolean).length;
const h2TextsOf = (html) => [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((m) => textOf(m[1]));
const expectText = (haystack, needle, label) => expect(haystack, label).toContain(decode(needle));
const paragraphsOf = (content) => content.split("\n\n").map((p) => p.trim()).filter(Boolean);

describe.skipIf(!hasDist)("the audited thin shells carry the page's substance (requires dist/)", () => {
  it("each white paper page carries the ungated teaser but none of the gated sections' text (owner decision: gated copy stays out of the static HTML)", () => {
    const plain = (h) => decode(h.replace(/<[^>]+>/g, " "));
    const sentence = (h) => plain(h).split(/(?<=[.?!])\s+/).find((s) => s.length > 60 && !s.includes("<"));
    for (const w of whitePapers) {
      const text = textOf(mainOf(readShell(`/white-papers/${w.slug}`)));
      const [teaser, ...gated] = w.sections;
      expect(text, `${w.slug} teaser`).toContain(sentence(teaser.bodyHtml));
      expect(gated.length, `${w.slug} has gated sections`).toBeGreaterThan(0);
      for (const g of gated) {
        const s = sentence(g.bodyHtml);
        expect(s, `${w.slug}: ${g.heading} has a sentence to pin`).toBeTruthy();
        expect(text, `${w.slug}: gated "${g.heading}" must not be in the static HTML`).not.toContain(s);
      }
    }
  });

  it("each carries at least 120 words of body text outside the breadcrumb and nav rows", () => {
    for (const route of THIN_SHELLS) {
      expect(wordCount(bodyTextOf(readShell(route))), route).toBeGreaterThanOrEqual(120);
    }
  });

  it("/privacy and /terms render the effective date, the opening paragraph, and every section's heading and paragraphs", () => {
    for (const [route, intro, sections, date] of [
      ["/privacy", privacyIntro, privacySections, PRIVACY_EFFECTIVE_DATE],
      ["/terms", termsIntro, termsSections, TERMS_EFFECTIVE_DATE],
    ]) {
      const shell = readShell(route);
      const text = bodyTextOf(shell);
      expect(hasTime(shell, date.iso, date.label), `${route}: effective date`).toBe(true);
      if (route === "/privacy") {
        expect(hasTime(shell, PRIVACY_LAST_REVISED.iso, PRIVACY_LAST_REVISED.label), "last revised").toBe(true);
      }
      expectText(text, intro, route);
      const h2s = h2TextsOf(shell);
      for (const s of sections) {
        expect(h2s, `${route}: <h2>${s.heading}`).toContain(decode(s.heading));
        for (const p of paragraphsOf(s.content)) expectText(text, p, `${route}: ${s.heading}`);
      }
    }
  });

  it("/schedule-consultation renders the process steps, the preparation list, the form's field labels and choices, and the offices", () => {
    const shell = readShell("/schedule-consultation");
    const text = bodyTextOf(shell);
    expectText(text, CONSULTATION_LEAD, "lead");
    for (const s of whatToExpect) {
      expectText(text, s.heading, s.heading);
      expectText(text, s.body, s.heading);
    }
    expectText(text, INFO_TO_HAVE_READY_INTRO, "preparation intro");
    for (const item of infoToHaveReady) expectText(text, item, item);
    for (const f of consultationFormFields) {
      expectText(text, f.label, f.label);
      for (const o of f.options ?? []) expectText(text, o, `${f.label}: ${o}`);
    }
    expectText(text, FORM_FOOTNOTE, "footnote");
    for (const o of consultationOffices) {
      expectText(text, o.heading, o.heading);
      expectText(text, o.location, o.heading);
      expect(mainOf(shell), o.heading).toContain(`href="tel:${o.phone.replace(/-/g, "")}"`);
      if (o.email) expect(mainOf(shell), o.heading).toContain(`href="mailto:${o.email}"`);
    }
    for (const h of OFFICE_HOURS) { expectText(text, h.days, h.days); expectText(text, h.hours, h.days); }
    expectText(text, AFTER_HOURS_NOTE, "after hours");
  });

  it("/white-papers lists every paper with its title, subtitle, abstract, publication date, and link", () => {
    const shell = readShell("/white-papers");
    const text = bodyTextOf(shell);
    const links = hrefs(shell);
    for (const w of whitePapers) {
      expectText(text, w.title, w.slug);
      expectText(text, w.subtitle, w.slug);
      expectText(text, w.summary, w.slug);
      expect(links, w.slug).toContain(`/white-papers/${w.slug}`);
      expect(hasTime(shell, w.datePublished), w.slug).toBe(true);
    }
  });

  it("/team/zachary-sperling renders the title, the jurisdictions, every paragraph of the biography, and the specialties", () => {
    const m = team.find((t) => t.slug === "zachary-sperling");
    const shell = readShell("/team/zachary-sperling");
    const text = bodyTextOf(shell);
    expectText(text, m.title, "title");
    expectText(text, "Jurisdictions served:", "jurisdictions");
    const bio = m.fullBio ?? m.bio;
    expect(wordCount(bio), "biography length").toBeGreaterThanOrEqual(120);
    for (const p of paragraphsOf(bio)) expectText(text, p, "biography paragraph");
    for (const s of m.specialties) expectText(text, s, s);
  });
});

// The shared copy modules (src/data/legal-policies.ts, src/data/consultation.ts)
// duplicate text the React pages still hold locally; until the pages import
// from them this block, which needs no dist/, renders each page and pins every
// heading, paragraph, step, item, label, and office line to the module, so the
// shells and the hydrated pages cannot drift apart.
describe("shared copy modules match the React pages", () => {
  it("src/data/legal-policies.ts matches Privacy.tsx and Terms.tsx section for section", () => {
    for (const [route, Page, intro, sections, date] of [
      ["/privacy", Privacy, privacyIntro, privacySections, PRIVACY_EFFECTIVE_DATE],
      ["/terms", Terms, termsIntro, termsSections, TERMS_EFFECTIVE_DATE],
    ]) {
      const { html } = render(route, route, Page);
      const text = textOf(html);
      // renderToStaticMarkup keeps the JSX attribute casing (dateTime).
      expect(html, route).toMatch(new RegExp(`<time datetime="${date.iso}">${date.label}</time>`, "i"));
      expectText(text, intro, route);
      expect(h2TextsOf(html), route).toEqual(sections.map((s) => decode(s.heading)));
      for (const s of sections) {
        for (const p of paragraphsOf(s.content)) expectText(text, p, `${route}: ${s.heading}`);
      }
    }
  });

  // Audit F06 / F08: where an inquiry goes is one module (src/data/intake.ts)
  // on the contact form, the consultation form, /about, and the privacy
  // policy, and the /about sister-practices section is the same module, so the
  // React copy and the shells (checked against dist/ below) cannot drift.
  it("src/data/intake.ts matches About.tsx, Contact.tsx, ScheduleConsultation.tsx, and the privacy policy", () => {
    const about = textOf(render("/about", "/about", About).html);
    expect(about).toContain(FAMILY_SECTION.heading);
    for (const s of FAMILY_SECTION_TEXT) expectText(about, s.trim(), `about: ${s.slice(0, 40)}`);
    const contact = textOf(render("/contact", "/contact", Contact).html);
    expectText(contact, INTAKE_DISCLOSURE, "contact");
    expect(contact).not.toContain("We do not share inquiries with third parties");
    const schedule = textOf(render("/schedule-consultation", "/schedule-consultation", ScheduleConsultation).html);
    expectText(schedule, FORM_INTAKE_NOTE, "schedule");
    expect(FORM_INTAKE_NOTE).toBe(INTAKE_DISCLOSURE);
    // The policy carries the routing sentence; the forms' note adds the pointer to the policy itself.
    expect(INTAKE_DISCLOSURE.startsWith(INTAKE_ROUTING)).toBe(true);
    expect(INTAKE_DISCLOSURE).not.toMatch(/not shared outside/);
    expect(privacySections.find((s) => s.heading === PRIVACY_SHARING_HEADING)?.content).toContain(INTAKE_ROUTING);
  });

  it("src/data/consultation.ts matches ScheduleConsultation.tsx", () => {
    const { html } = render("/schedule-consultation", "/schedule-consultation", ScheduleConsultation);
    const text = textOf(html);
    expectText(text, CONSULTATION_LEAD, "lead");
    expectText(text, FORM_INTAKE_NOTE, "intake note");
    for (const s of whatToExpect) {
      expectText(text, s.heading, s.heading);
      expectText(text, s.body, s.heading);
    }
    expectText(text, INFO_TO_HAVE_READY_INTRO, "preparation intro");
    for (const item of infoToHaveReady) expectText(text, item, item);
    for (const f of consultationFormFields) {
      expectText(text, f.label, f.label);
      for (const o of f.options ?? []) expectText(text, o, `${f.label}: ${o}`);
    }
    expectText(text, FORM_FOOTNOTE, "footnote");
    for (const o of consultationOffices) {
      expectText(text, o.heading, o.heading);
      expectText(text, o.location, o.heading);
      expectText(text, o.phoneDisplay, o.heading);
      if (o.email) expectText(text, o.email, o.heading);
    }
    for (const h of OFFICE_HOURS) {
      expectText(text, h.days, h.days);
      expectText(text, h.hours, h.days);
    }
    expectText(text, AFTER_HOURS_NOTE, "after hours");
  });
});

// 2026-09-05 audit, T03 and T06/T09: every shell's Service entity is the page
// itself, and the service x case-type tier on disk is exactly the declared
// pairs (serviceCaseTypePairs()); the undeclared pairs of the former all-pairs
// grid have no shell and server.js 301s their addresses to the pillar.
describe.skipIf(!hasDist)("service entities and the service x case-type tier (requires dist/)", () => {
  const canonicalHrefOf = (html) => html.match(/<link rel="canonical" href="([^"]+)" \/>/)?.[1];

  it("every shell's Service node has the page canonical as url and canonical#service as @id, and no shell names a synthetic /services alias", () => {
    const offenders = [];
    let serviceShells = 0;
    const walk = (dir, rel) => {
      for (const entry of readdirSync(dir)) {
        const p = join(dir, entry);
        const r = rel ? `${rel}/${entry}` : entry;
        if (statSync(p).isDirectory()) {
          if (r.startsWith("assets")) continue;
          walk(p, r);
        } else if (entry === "index.html") {
          const html = readFileSync(p, "utf8");
          const canonical = canonicalHrefOf(html);
          for (const m of ldScripts(html)) {
            if (SYNTHETIC_SERVICE_ALIAS.test(m[2])) offenders.push(`${r}: synthetic alias ${m[2].match(SYNTHETIC_SERVICE_ALIAS)[0]}`);
          }
          for (const node of nodesOf(html)) {
            if (node["@type"] !== "Service") continue;
            serviceShells++;
            if (node.url !== canonical) offenders.push(`${r}: Service url ${node.url} != ${canonical}`);
            if (node["@id"] !== `${canonical}#service`) offenders.push(`${r}: Service @id ${node["@id"]}`);
          }
        }
      }
    };
    walk(DIST, "");
    expect(offenders).toEqual([]);
    // The pillars, variants, pairs, state hubs, cities, service x state,
    // service x city, case-type x state, and credential x state tiers all
    // carry one; a walk that finds none has read the wrong tree.
    expect(serviceShells).toBeGreaterThan(1000);
  });

  it("the service x case-type tier on disk is exactly the declared pairs", () => {
    const found = [];
    const servicesDir = join(DIST, "services");
    for (const svc of readdirSync(servicesDir)) {
      const caseDir = join(servicesDir, svc, "case");
      if (!existsSync(caseDir) || !statSync(caseDir).isDirectory()) continue;
      for (const ct of readdirSync(caseDir)) {
        if (existsSync(join(caseDir, ct, "index.html"))) found.push(`/services/${svc}/case/${ct}`);
      }
    }
    expect(found.sort()).toEqual(serviceCaseTypePairs().map((p) => p.path).sort());
    for (const undeclared of [
      "/services/business-valuation/case/medical-malpractice",
      "/services/business-valuation/case/personal-injury",
      "/services/divorce-and-marital-financial-analysis/case/personal-injury",
    ]) {
      expect(existsSync(shellPath(undeclared)), `${undeclared} has a shell`).toBe(false);
    }
  });

  it("every declared pair shell links back to its pillar and its case-type hub", () => {
    for (const { service, caseTypeSlug, path } of serviceCaseTypePairs()) {
      const found = hrefs(readShell(path));
      expect(found.has(`/services/${service.slug}`), `${path} links its pillar`).toBe(true);
      expect(found.has(`/case-types/${caseTypeSlug}`), `${path} links its case-type hub`).toBe(true);
    }
  });
});

// 2026-09-05 audit repairs, checked on the built shells: F09 (no tort or
// compensation forum and no "economic damages analyses" opener on the
// commercial and family-financial pillars' 224 state and 2,108 city shells),
// F08 (the divorce hub and its 56 state shells carry the family-law framing),
// F06 (the shared intake copy on /about, /contact, and
// /schedule-consultation, and no paragraph on the consultation shell the page
// does not render), C02 (the responsible economist linked from the pillar,
// service x geo, and place shells; "Updated" on the editorial byline), and
// C04 (References on the variant and stage-index shells).
describe.skipIf(!hasDist)("the audit repairs reach the static shells (requires dist/)", () => {
  const COMMERCIAL_AND_FAMILY = [
    "business-valuation",
    "lost-profits-and-commercial-damages",
    "fraud-and-asset-tracing",
    "transfer-pricing-expert-witness",
    "divorce-and-marital-financial-analysis",
  ];
  const expert = retainableExperts()[0];

  it("F09: no commercial or family-financial service x state shell names the tort or workers' compensation forum", () => {
    const offenders = [];
    for (const pillar of COMMERCIAL_AND_FAMILY) {
      for (const st of states) {
        // The state court panel lists the state's courts as data (Rhode Island has a Workers' Compensation Court); the rule is about the page's own copy.
        const shell = readShell(`/services/${pillar}/${st.slug}`).replace(/<div id="court-system-panel"[\s\S]*?Federal Districts/, " ");
        if (/orkers' compensation|wage-loss benefits/.test(decode(shell))) offenders.push(`${pillar}/${st.slug}: compensation forum`);
        if (shell.includes("personal injury, wrongful death, employment, and commercial damages claims")) offenders.push(`${pillar}/${st.slug}: tort forum`);
      }
    }
    expect(offenders).toEqual([]);
  });

  it("F09: no commercial or family-financial service x city shell opens its place paragraph with the economic damages sentence", () => {
    const offenders = [];
    let shells = 0;
    for (const pillar of COMMERCIAL_AND_FAMILY) {
      for (const st of states) {
        const dir = join(DIST, "services", pillar, st.slug);
        if (!existsSync(dir)) continue;
        for (const entry of readdirSync(dir)) {
          const file = join(dir, entry, "index.html");
          if (!statSync(join(dir, entry)).isDirectory() || !existsSync(file)) continue;
          shells++;
          if (readFileSync(file, "utf8").includes("prepares economic damages analyses for cases venued")) offenders.push(`${pillar}/${st.slug}/${entry}`);
        }
      }
    }
    expect(shells).toBeGreaterThan(2000);
    expect(offenders).toEqual([]);
  });

  it("F08: the divorce hub and every divorce state shell carry the family-law title, H1, and description", () => {
    const hub = readShell("/case-types/divorce-and-marital-dissolution");
    expect(titleOf(hub)).toBe(`Divorce Financial Analysis | ${ORG_NAME}`);
    expect(h1Of(hub)).toBe("Financial Analysis for Divorce and Marital Dissolution");
    expect(textOf(hub)).not.toMatch(/Economic Damages Analysis|Where the damages concentrate|What the economic claim consists of/);
    for (const st of states) {
      const shell = readShell(`/case-types/divorce-and-marital-dissolution/${st.slug}`);
      expect(titleOf(shell), st.slug).toMatch(/^Divorce Financial Expert in /);
      expect(h1Of(shell), st.slug).toMatch(/^Financial Analysis for Divorce and Marital Dissolution in /);
      expect(descriptionOf(shell), st.slug).toMatch(/^Income analysis, business valuation, and funds tracing for divorce and marital dissolution in /);
      expect(textOf(shell), st.slug).not.toMatch(/Economic Damages Expert|economic damages in|Damages framework|damages framework/);
    }
  });

  it("the tax and transfer pricing hub and every state shell carry the arm's length title, H1, description, and courts sentence (2026-10-05)", () => {
    const hub = readShell("/case-types/tax-and-transfer-pricing-dispute");
    expect(titleOf(hub)).toBe(`Tax and Transfer Pricing Dispute Economist | ${ORG_NAME}`);
    expect(h1Of(hub)).toBe("Economic Analysis for Tax and Transfer Pricing Disputes");
    expect(textOf(hub)).not.toMatch(/Economic Damages Analysis|Where the damages concentrate|What the economic claim consists of/);
    for (const st of states) {
      const shell = readShell(`/case-types/tax-and-transfer-pricing-dispute/${st.slug}`);
      expect(titleOf(shell), st.slug).toMatch(/^Transfer Pricing Economist in /);
      expect(h1Of(shell), st.slug).toMatch(/^Economic Analysis for Tax and Transfer Pricing Disputes in /);
      expect(descriptionOf(shell), st.slug).toMatch(/^Arm's length analysis for tax and transfer pricing disputes in /);
      expect(textOf(shell), st.slug).not.toMatch(/Economic Damages Expert|economic damages in|Damages framework|contributory negligence|prejudgment interest/);
      expect(textOf(shell), st.slug).toContain("Federal income tax disputes over related-party prices are heard in the United States Tax Court");
    }
    // The pillar's own pair page and a state page of it.
    const pair = readShell("/services/transfer-pricing-expert-witness/case/tax-and-transfer-pricing-dispute");
    expect(titleOf(pair)).toBe(`Transfer Pricing Expert for Tax Dispute | ${ORG_NAME}`);
    expect(textOf(pair)).toContain("What the economic analysis consists of");
    expect(textOf(pair)).not.toContain("What the economic claim consists of");
    const pairState = readShell("/services/transfer-pricing-expert-witness/case/tax-and-transfer-pricing-dispute/texas");
    expect(titleOf(pairState)).toBe(`Transfer Pricing for Tax Dispute in Texas | ${ORG_NAME}`);
    expect(textOf(pairState)).toContain("KW Economics prepares transfer pricing analysis for tax and transfer pricing dispute matters involving businesses in Texas:");
    expect(textOf(pairState)).not.toMatch(/loss claim consists of|damages rules and venues|income, valuation, and tracing questions/);
  });

  // Review fixes (2026-10-05): the tax shells name the federal tax forums
  // ahead of the state's courts, print the federal evidence rules around the
  // state's own inquiry (never the state's damages-report sentence), carry
  // the appeals inside the courts answer, and close the pair x state
  // framework FAQ on the transfer pricing work.
  it("the tax shells name their forums and the federal evidence rules, and print no damages-report wording (review fixes 2026-10-05)", () => {
    const DAMAGES_REPORT = /damages report|An economic damages|economic damages testimony|lost earnings, household services|past and future amounts/;
    for (const st of states) {
      const shell = readShell(`/case-types/tax-and-transfer-pricing-dispute/${st.slug}`);
      const text = textOf(shell);
      expect(text, st.slug).toContain(`${st.name} forums and expert standards`);
      expect(text, st.slug).toContain("United States Tax Court - Hears a challenge to an IRS notice of deficiency before the tax is paid");
      expect(text, st.slug).toContain("Federal tax forums test expert testimony under the federal rules of evidence, which the Tax Court applies by statute");
      expect(text, st.slug).not.toMatch(DAMAGES_REPORT);
      expect(text, st.slug).not.toContain("Final appeals run to");
      expect(text, st.slug).not.toMatch(/same federal arm's length rules|Court of Claims \(Claims against/);
    }
    for (const pillar of ["transfer-pricing-expert-witness", "business-valuation", "expert-rebuttal-and-report-review"]) {
      const shell = readShell(`/services/${pillar}/case/tax-and-transfer-pricing-dispute/new-york`);
      const text = textOf(shell);
      expect(text, pillar).toContain("New York forums and expert standards");
      expect(text, pillar).toContain("(for a business based in New York, the Second Circuit)");
      expect(text, pillar).toContain("The report states each transaction, method choice, and comparable screen with its source");
      expect(text, pillar).not.toMatch(DAMAGES_REPORT);
    }
    // The divorce shells close the state's inquiry on the family-law work.
    const divorce = textOf(readShell("/case-types/divorce-and-marital-dissolution/new-york"));
    expect(divorce).toContain("A financial analysis for a divorce meets that inquiry");
    expect(divorce).not.toMatch(DAMAGES_REPORT);
  });

  it("the service x case type x state tier is linked from outside itself: the pair hub's state list and the case-type x state services list (review fixes 2026-10-05)", () => {
    const pairHub = readShell("/services/transfer-pricing-expert-witness/case/tax-and-transfer-pricing-dispute");
    const links = hrefs(pairHub);
    for (const st of states) {
      expect(links.has(`/services/transfer-pricing-expert-witness/case/tax-and-transfer-pricing-dispute/${st.slug}`), st.slug).toBe(true);
    }
    expect(textOf(pairHub)).toContain("How transfer pricing analysis applies to Tax and Transfer Pricing Dispute");
    expect(textOf(pairHub)).not.toContain("How Transfer Pricing Expert Witness applies");
    const stateShell = readShell("/case-types/tax-and-transfer-pricing-dispute/texas");
    expect(hrefs(stateShell).has("/services/transfer-pricing-expert-witness/case/tax-and-transfer-pricing-dispute/texas")).toBe(true);
    expect(textOf(stateShell)).toContain("Services for tax and transfer pricing dispute cases in Texas");
    // The same holds for every other pair hub and case type.
    expect(hrefs(readShell("/services/lost-earnings-and-earning-capacity/case/personal-injury")).has("/services/lost-earnings-and-earning-capacity/case/personal-injury/california")).toBe(true);
    expect(hrefs(readShell("/case-types/wrongful-death/ohio")).has("/services/wrongful-death-economic-loss/case/wrongful-death/ohio")).toBe(true);
  });

  it("the transfer pricing geo shells carry the role in the title and H1, and the city place paragraph names the tax forums (review fixes 2026-10-05)", () => {
    const tx = readShell("/services/transfer-pricing-expert-witness/texas");
    expect(titleOf(tx)).toBe(`Transfer Pricing Expert Witness in Texas | ${ORG_NAME}`);
    expect(h1Of(tx)).toBe("Transfer Pricing Expert Witness in Texas");
    const houston = readShell("/services/transfer-pricing-expert-witness/texas/houston");
    expect(titleOf(houston)).toBe(`Transfer Pricing Expert in Houston, TX | ${ORG_NAME}`);
    expect(h1Of(houston)).toBe("Transfer Pricing Expert Witness in Houston, TX");
    expect(textOf(houston)).toContain("A federal tax dispute for a business based in Houston is heard in the United States Tax Court");
    expect(textOf(houston)).not.toMatch(/Employers such as [^.]* shape the Houston labor market/);
    expect(textOf(houston)).toContain("the forums and disclosure rules that apply to transfer pricing disputes involving Texas businesses");
    expect(textOf(tx)).toContain("no later than thirty days before the call of the trial calendar");
  });

  it("Francis Kumah's profile, /about, and the federal district shells carry no transfer pricing claim (review fixes 2026-10-05)", () => {
    const francis = readShell("/team/francis-kumah");
    expect(visibleMain(francis)).not.toMatch(/transfer pricing|intercompany/i);
    expect(hrefs(mainOf(francis)).has("/services/transfer-pricing-expert-witness")).toBe(false);
    expect(hrefs(mainOf(readShell("/team/christopher-skerritt"))).has("/services/transfer-pricing-expert-witness")).toBe(true);
    const about = readShell("/about");
    expect(h2TextsOf(about)).toContain("Our Team");
    expect(h2TextsOf(about)).not.toContain("Our Economists");
    for (const d of ["district-court-of-guam", "southern-district-of-new-york"]) {
      expect(hrefs(mainOf(readShell(`/jurisdictions/federal/${d}`))).has("/services/transfer-pricing-expert-witness"), d).toBe(false);
    }
    // The territorial district names keep their own form in the courts answer.
    expect(textOf(readShell("/case-types/wrongful-death/guam"))).toContain("Matters within federal jurisdiction proceed in the United States District Court of Guam.");
    expect(textOf(readShell("/case-types/wrongful-death/guam"))).not.toContain("District Court for the District Court of Guam");
  });

  // The intellectual property pillar and case type (2026-10-06), on the built
  // shells: every state, the District, and every territory carries the
  // federal-courts-first forum framing, the pillar's geo shells carry the
  // role in the title and H1 and the IP legal context, and the tier is
  // reachable by link from outside itself.
  it("the intellectual property hub and every state shell name the federal courts first and keep the damages framing (2026-10-06)", () => {
    const hub = readShell("/case-types/intellectual-property-infringement");
    expect(titleOf(hub)).toBe(`Intellectual Property Infringement Economist | ${ORG_NAME}`);
    expect(h1Of(hub)).toBe("Intellectual Property Infringement Economic Damages Analysis");
    expect(descriptionOf(hub)).toMatch(/^Patent, trademark, copyright, and trade secret damages:/);
    expect(textOf(hub)).toContain("What the economic claim consists of");
    for (const st of states) {
      const shell = readShell(`/case-types/intellectual-property-infringement/${st.slug}`);
      const text = textOf(shell);
      const place = placeName(st.name);
      expect(titleOf(shell), st.slug).toMatch(/^IP Infringement Economist in /);
      expect(h1Of(shell), st.slug).toBe(`Intellectual Property Infringement Economic Damages Expert in ${place}`);
      expect(descriptionOf(shell).length, st.slug).toBeGreaterThanOrEqual(140);
      expect(descriptionOf(shell).length, st.slug).toBeLessThanOrEqual(160);
      expect(text, st.slug).toContain("Patent and copyright claims arise under federal law that only the federal courts may hear");
      expect(text, st.slug).toContain("United States Court of Appeals for the Federal Circuit");
      expect(text, st.slug).toContain("Patent, copyright, and trademark damages are set by federal statute");
      expect(text, st.slug).not.toMatch(/Matters within federal jurisdiction proceed in|damages rules and venues|a present value built|contributory negligence|comparative fault/);
      if (st.slug === "american-samoa") expect(text).toContain("American Samoa has no federal district court of its own");
      else expect(text.indexOf("United States District Court"), st.slug).toBeLessThan(text.indexOf("Federal Circuit"));
      // The services-in-state list links every declaring pillar's pair x state shell.
      for (const pillar of ["intellectual-property-damages", "lost-profits-and-commercial-damages", "business-valuation", "expert-rebuttal-and-report-review"]) {
        expect(hrefs(shell).has(`/services/${pillar}/case/intellectual-property-infringement/${st.slug}`), `${st.slug} ${pillar}`).toBe(true);
      }
    }
  });

  it("the intellectual property pillar's state and city shells carry the role and the federal-courts-first legal context (2026-10-06)", () => {
    const tx = readShell("/services/intellectual-property-damages/texas");
    expect(titleOf(tx)).toBe(`Intellectual Property Damages Expert in Texas | ${ORG_NAME}`);
    expect(h1Of(tx)).toBe("Intellectual Property Damages Expert in Texas");
    expect(textOf(tx)).toContain("Patent and copyright claims are heard only in the federal courts, which for a case filed in Texas means the federal district courts serving Texas, though a case involving a business there may be filed in another district where venue lies");
    // State-law claims brought on their own go to the state's courts; joined
    // with a patent or copyright claim they are heard with it in federal court.
    expect(textOf(tx)).toContain("Texas's District Court is the primary trial-level forum for the trade secret, unfair competition, contract, and license claims under Texas law brought on their own; joined with a patent or copyright claim, they are usually heard with it in federal court.");
    expect(textOf(tx)).not.toMatch(/orkers' compensation|wage-loss benefits|personal injury, wrongful death, employment, and commercial damages claims/);
    for (const st of states) {
      const shell = readShell(`/services/intellectual-property-damages/${st.slug}`);
      expect(textOf(shell), st.slug).toContain("Patent and copyright claims are heard only in the federal courts");
      expect(descriptionOf(shell).length, st.slug).toBeGreaterThanOrEqual(140);
      expect(descriptionOf(shell).length, st.slug).toBeLessThanOrEqual(160);
      // The description, cut from the hero, names the rights.
      expect(descriptionOf(shell), st.slug).toContain("Patent, trademark, copyright, and trade");
      expect(textOf(shell), st.slug).not.toMatch(/travel with an infringement claim|Islands's/);
      expect(hrefs(shell).has("/case-types/intellectual-property-infringement/" + st.slug), st.slug).toBe(true);
    }
    // Delaware names the courts the case-type pages list, two deep.
    expect(textOf(readShell("/services/intellectual-property-damages/delaware"))).toContain("Delaware's Court of Chancery and Superior Court are the primary trial-level forums");
    const houston = readShell("/services/intellectual-property-damages/texas/houston");
    expect(titleOf(houston)).toBe(`IP Damages Expert in Houston, TX | ${ORG_NAME}`);
    expect(h1Of(houston)).toBe("Intellectual Property Damages Expert in Houston, TX");
    expect(textOf(houston)).toContain("Patent and copyright claims involving a business in Houston are heard only in federal court, usually together with the related claims under Texas law; a license or royalty dispute brought on its own is typically heard in the District Court sitting in Harris County.");
    expect(descriptionOf(houston)).toContain("Patent, trademark, copyright, and trade secret damages");
    expect(textOf(houston)).toContain("An appeal in a patent case goes to the United States Court of Appeals for the Federal Circuit from every federal district court");
    expect(textOf(houston)).not.toMatch(/Civil claims arising in Houston|Employers such as [^.]* shape the Houston labor market/);
  });

  it("the intellectual property pair hubs link every state shell, and every federal district shell lists the pillar (2026-10-06)", () => {
    for (const { service, caseTypeSlug, path } of serviceCaseTypePairs().filter((p) => p.caseTypeSlug === "intellectual-property-infringement" || p.service.slug === "intellectual-property-damages")) {
      const links = hrefs(readShell(path));
      for (const st of states) expect(links.has(`${path}/${st.slug}`), `${service.slug} x ${caseTypeSlug} -> ${st.slug}`).toBe(true);
    }
    expect(textOf(readShell("/services/intellectual-property-damages/case/intellectual-property-infringement"))).toContain(
      "How intellectual property damages analysis applies to Intellectual Property Infringement",
    );
    for (const d of federalDistricts) {
      expect(hrefs(readShell(`/jurisdictions/federal/${d.slug}`)).has("/services/intellectual-property-damages"), d.slug).toBe(true);
    }
    // Only the directing economist's profile lists the practice area.
    expect(hrefs(mainOf(readShell("/team/christopher-skerritt"))).has("/services/intellectual-property-damages")).toBe(true);
    for (const slug of ["zachary-sperling", "francis-kumah"]) {
      const profile = readShell(`/team/${slug}`);
      expect(hrefs(mainOf(profile)).has("/services/intellectual-property-damages"), slug).toBe(false);
      expect(visibleMain(profile), slug).not.toMatch(/intellectual property|patent|trademark|copyright|trade secret/i);
    }
  });

  it("F06: the about, contact, and consultation shells print the shared intake copy and nothing the pages do not", () => {
    const about = bodyTextOf(readShell("/about"));
    expect(about).toContain(FAMILY_SECTION.heading);
    for (const s of FAMILY_SECTION_TEXT) expectText(about, s.trim(), `about: ${s.slice(0, 40)}`);
    expectText(bodyTextOf(readShell("/contact")), INTAKE_DISCLOSURE, "contact");
    const schedule = bodyTextOf(readShell("/schedule-consultation"));
    expectText(schedule, FORM_INTAKE_NOTE, "schedule");
    expect(schedule).not.toContain("discuss your case requirements");
  });

  it("C02: the pillar, service x geo, and place shells link the responsible economist, and the editorial byline says Updated", () => {
    for (const route of [
      "/services/business-valuation",
      "/services/fraud-and-asset-tracing/texas",
      "/services/business-valuation/new-jersey/hackensack",
      "/locations/new-jersey",
      "/locations/new-jersey/hackensack",
    ]) {
      const shell = readShell(route);
      expect(hrefs(shell).has(`/team/${expert.slug}`), `${route} links the profile`).toBe(true);
      expect(textOf(shell), route).toContain(`${expert.title}, who is available to testify to`);
    }
    const pillar = readShell("/services/business-valuation");
    expect(decode(pillar.replace(/<!-- -->/g, "").replace(/<[^>]+>/g, " "))).toMatch(/By KW Economics Editorial Team · Updated/);
    expect(pillar).toMatch(/<a[^>]*href="\/team"[^>]*>KW Economics Editorial Team<\/a>/);
    expect(pillar).not.toContain("Reviewed <time");
  });

  it("C04: the variant and stage-index shells carry a References block; the stage index names its reviewer", () => {
    for (const variant of ["cost", "process", "timeline"]) {
      const shell = readShell(`/services/business-valuation/${variant}`);
      expect(h2TextsOf(shell), variant).toContain("References");
      expect(shell, variant).toMatch(/<a href="https:\/\/[^"]+"[^>]*rel="noopener[^"]*"/);
    }
    for (const stage of ATTORNEY_STAGES) {
      const shell = readShell(`/attorneys/${stage.slug}`);
      expect(h2TextsOf(shell), stage.slug).toContain("References");
      expect(hrefs(shell).has(`/team/${expert.slug}`), `${stage.slug} names its reviewer`).toBe(true);
    }
  });
});
