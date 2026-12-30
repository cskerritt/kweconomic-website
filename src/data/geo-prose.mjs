// Geographic prose templates - the ONE source of truth for the state/city
// narratives and geo FAQ blocks. Written as plain ESM so that both the React
// runtime (src/data/narratives.ts, src/data/geographicFaqs.ts) and the
// prerenderer (scripts/prerender.mjs, which cannot import TypeScript) render
// byte-identical copy. Inputs are plain data; the callers do the data joins.
//
// Content rules (economics framing): local wage levels, the cost of living,
// and the local industry mix are context for how an analysis is built, never
// a claim about a party, and they enter a pillar's prose only where that
// pillar's work uses them: the personal-loss pillars measure earnings and
// household services against local wage data, the commercial pillars read
// the local market only through normalization, comparables, and the but-for
// projection, fraud and tracing uses none of it, and the matrimonial pillar
// measures actual income (see SERVICE_GEO and its `category` field). The
// place-level paragraphs the templates share across every pillar (the state
// and city narratives) are written so they hold for all of them. No invented
// statistics: the prose never prints unemployment rates, wage figures, or
// dollar amounts. Population and MSA name are allowed; employer names are
// allowed as context only. Citation-free: no statutes, rule numbers, damage
// caps, or case law. Hyphens only (no em/en dashes).
//
// Service.shortName is a heading label ("Fraud & Tracing"); the service x
// state / city templates render it through the shared prose helpers
// (workPhrase: "fraud and tracing analysis") so that neither the hero
// sentence nor the geo FAQ ever prints a loss subject as the thing supplied.
// The same short name keys SERVICE_GEO, the per-pillar angle those templates
// render after the hero's first sentence and in their FAQ blocks.

import { capFirst, workPhrase } from "../lib/service-prose.mjs";
import { divorceCourtsIn, divorceCourtsPhrase } from "./courts/family-courts.mjs";

/** The first five employer names for a metro, in data order. Context for the
 * local earnings picture on a metro page; never a statement about a party. */
export function majorEmployers(topEmployers) {
  return (topEmployers ?? []).slice(0, 5);
}

const fmtPopulation = (n) => {
  if (typeof n !== "number" || !(n > 0)) return "";
  if (n >= 1_000_000) {
    const m = n / 1_000_000;
    return `${m >= 10 ? Math.round(m) : m.toFixed(1)} million`;
  }
  // Below a million, round to the nearest thousand so "about" is honest.
  return (Math.round(n / 1000) * 1000).toLocaleString("en-US");
};

/** Whether a court's own name already names the place ("Superior Court of
 * Guam", "Superior Court of the Virgin Islands" for the U.S. Virgin Islands). */
const courtNamesPlace = (stateName, court) => {
  const bare = placeAttr(stateName);
  return court.includes(bare) || court.includes(bare.replace(/^U\.S\. /, ""));
};

/** "New Jersey's Superior Court" but "The Superior Court of Guam" and "The
 * Superior Court of the Virgin Islands" (no doubled place). */
const forumPhrase = (stateName, court) =>
  courtNamesPlace(stateName, court) ? `The ${court}` : capFirst(`${placePossessive(stateName)} ${court}`);

/** The local forum of the intellectual property state paragraph: one court
 * as forumPhrase() reads it, or the two the case-type pages list ("Delaware's
 * Court of Chancery and Superior Court", "The North Carolina Business Court
 * and North Carolina's Superior Court"). */
const forumListPhrase = (stateName, courts) => {
  if (courts.length <= 1) return forumPhrase(stateName, courts[0]);
  const [a, b] = courts;
  if (!courtNamesPlace(stateName, a) && !courtNamesPlace(stateName, b)) return capFirst(`${placePossessive(stateName)} ${a} and ${b}`);
  return `${forumPhrase(stateName, a)} and ${courtNamesPlace(stateName, b) ? `the ${b}` : `${placePossessive(stateName)} ${b}`}`;
};

const listNames = (names) => {
  if (names.length === 0) return "";
  if (names.length === 1) return names[0];
  if (names.length === 2) return `${names[0]} and ${names[1]}`;
  return `${names.slice(0, -1).join(", ")}, and ${names[names.length - 1]}`;
};

/** Island territories whose wage markets are compact and whose benchmarks
 * sometimes have to be borrowed from the mainland. The District of Columbia
 * carries region "territory" in states.ts but is not an island; it takes the
 * northeast sentence and its own metropolitan framing. */
export const ISLAND_SLUGS = new Set([
  "puerto-rico",
  "us-virgin-islands",
  "guam",
  "american-samoa",
  "northern-mariana-islands",
]);

/** The places whose own trade secret law the intellectual property prose
 * makes no claim about. The Uniform Law Commission's enactment record for the
 * Uniform Trade Secrets Act covers most states, the District of Columbia,
 * Puerto Rico, and the U.S. Virgin Islands, and the states that have not
 * enacted it recognize the claim by their own statute or the common law; for
 * these three territories the copy names only the contract and license
 * claims their courts hear and leaves the trade secret law to counsel
 * (src/data/caseTypes.ts CaseTypeVenueFraming.stateClaims reads the same
 * set). */
export const LOCAL_TRADE_SECRET_LAW_UNSTATED = new Set(["guam", "northern-mariana-islands", "american-samoa"]);

/** The places whose names take the article in running prose. */
const ARTICLE_PLACES = new Set(["District of Columbia", "U.S. Virgin Islands", "Northern Mariana Islands"]);

/** "the District of Columbia", "the U.S. Virgin Islands", and "the Northern
 * Mariana Islands" read as place names; every other name does as-is. */
export const placeName = (stateName) => (ARTICLE_PLACES.has(stateName) ? `the ${stateName}` : stateName);

/** Attributive form for slots where the name modifies a noun ("District of
 * Columbia wage levels", "the District of Columbia market", "a question of
 * District of Columbia law"): never carries the article placeName() adds, so
 * "a the" and "the the" cannot be rendered. Accepts a raw state name or a
 * placeName() result. */
export const placeAttr = (name) => name.replace(/^the /, "");

/** The running-prose name, for callers that hold either a raw state name or a
 * placeName() result; the same form as placeName(). */
export const prosePlace = (name) => placeName(name);

/** The places with no federal district court of their own (src/data/courts/
 * state-courts.ts lists no federalDistricts for them; geo-prose.test.ts keeps
 * the two in step). */
export const NO_FEDERAL_DISTRICT_COURT = new Set(["American Samoa"]);

/** Territories with an income tax of their own beside the federal one, where
 * the forum for a business's income tax dispute, and the appellate court whose
 * decisions govern it, are left for counsel to confirm rather than named.
 * Accepts a raw state name or a placeName() result. */
const TERRITORIAL_INCOME_TAX = new Set(["Guam", "Northern Mariana Islands", "U.S. Virgin Islands"]);
export const hasTerritorialIncomeTax = (name) => TERRITORIAL_INCOME_TAX.has(name.replace(/^the /, ""));

/** The federal district courts a claim arising in the place can reach, as a
 * noun phrase. Accepts a raw state name or a placeName() result. */
export const federalDistrictCourts = (name) =>
  NO_FEDERAL_DISTRICT_COURT.has(name)
    ? `a federal district court elsewhere (${name} has no federal district court of its own)`
    : `the federal district courts serving ${placeName(name)}`;

/** Possessive of the running-prose form: "Texas's", "the District of
 * Columbia's", "the U.S. Virgin Islands'" (a plural name takes the apostrophe
 * alone). Accepts a raw state name or a placeName() result. */
export const placePossessive = (name) => {
  const p = prosePlace(name);
  return /Islands$/.test(p) ? `${p}'` : `${p}'s`;
};

/** Attributive form of a city name: "The Bronx" becomes "Bronx" so that "the
 * Bronx area" and "Bronx wage levels" read naturally. Non-attributive slots
 * ("cases venued in The Bronx") keep the full name. */
export const cityAttr = (cityName) => cityName.replace(/^The /, "");

/** "a"/"an" by first letter. Used only for the pillar service names, where the
 * letter rule is exact ("an Employment and Wage Loss Damages engagement"); the
 * place and city slots are worded so that no indefinite article precedes a
 * proper name ("a Alabama case" is never rendered). */
const indefiniteArticle = (phrase) => (/^[aeiou]/i.test(phrase) ? "an" : "a");

/** The territories outside the American Community Survey and without the full
 * set of Bureau of Labor Statistics wage series. Puerto Rico is in both. */
const LOCAL_DATA_PLACES = new Set(["U.S. Virgin Islands", "Guam", "American Samoa", "Northern Mariana Islands"]);
/** Accepts a raw state name or a placeName() result. */
const hasMainlandSeries = (name) => !LOCAL_DATA_PLACES.has(name.replace(/^the /, ""));
const LOCAL_DATA = "local wage and household data where published, with each mainland benchmark named";

/** Regional wage and cost-of-living framing. General, supportable, no figures:
 * each sentence says how the local market enters the analysis, not what the
 * market pays. */
const REGION_WAGES = {
  northeast: (s) =>
    `Earnings in ${s} are shaped by regional wage markets that do not stop at ${s === "the District of Columbia" ? "the District line" : "the state line"}, so an earnings projection is anchored to the plaintiff's own work history and to wage data for the area where the plaintiff actually worked, whichever side of the line that is, rather than to a ${s === "the District of Columbia" ? "" : "statewide or "}national average.`,
  southeast: (s) =>
    `Wage levels and the cost of living in ${s} differ between its metropolitan counties and its rural ones, so an earnings projection is anchored to the plaintiff's own work history and to wage data for the area where the plaintiff actually worked rather than to a statewide average.`,
  midwest: (s) =>
    `Earnings histories in ${s} often reflect manufacturing, agriculture, health care, and logistics employment with distinct wage paths and benefit packages, so the projection is built from the plaintiff's own records and from wage data for the plaintiff's own occupation and area rather than from a statewide average.`,
  west: (s) =>
    `Wage levels and the cost of living in ${s} vary between its metropolitan areas and its rural areas, so an earnings projection is anchored to the plaintiff's own work history and to wage data for the area where the plaintiff actually worked rather than to a statewide average.`,
  territory: (s) =>
    `Wage levels and the cost of living in ${s} differ from the mainland, and earnings histories often include mainland employment or federal pay scales, so the projection is built from the plaintiff's own records and from local wage data rather than from mainland averages.`,
};

/**
 * State narrative.
 * `ipTrialCourtNames` are the courts the intellectual property case-type
 * pages list for the claims under the place's own law (the "business"
 * selection, two deep: src/data/caseTypes.ts caseTypeCourtSelection), so the
 * pillar's legal context names the same courts; it falls back to the
 * general-jurisdiction court.
 * @param {{ orgName: string, stateName: string, stateSlug?: string, region?: string, population?: number,
 *   trialCourtName?: string, ipTrialCourtNames?: string[], supremeCourt?: string, federalDistrictCount?: number,
 *   compensationForum?: string }} input
 * @returns {{ directAnswer: string, economicContext: string, legalContext: string }}
 */
export function buildStateNarrative(input) {
  const {
    orgName,
    stateName,
    stateSlug,
    region,
    population,
    trialCourtName,
    ipTrialCourtNames,
    supremeCourt,
    federalDistrictCount = 0,
    compensationForum,
  } = input;

  const place = placeName(stateName);
  const isIsland = ISLAND_SLUGS.has(stateSlug ?? "");
  const isDistrict = stateSlug === "district-of-columbia";
  const regionKey = region === "territory" && !isIsland ? "northeast" : region;
  const regionWages = REGION_WAGES[regionKey] ?? REGION_WAGES.southeast;
  const directAnswer = [
    `${orgName} prepares economic damages analyses - lost earnings, wrongful death economic loss, household services, employment damages, and business damages - for matters venued in ${place}.`,
    regionWages(place),
    "Plaintiff and defense.",
  ].join(" ");

  const pop = fmtPopulation(population);
  let scope;
  if (isIsland) {
    scope = pop
      ? `With about ${pop} residents, ${place} is a compact wage market, and the analysis uses local wage and household data where it exists and names every mainland benchmark it borrows.`
      : `${capFirst(place)} is a compact wage market, and the analysis uses local wage and household data where it exists and names every mainland benchmark it borrows.`;
  } else if (isDistrict) {
    scope = pop
      ? `With about ${pop} residents inside a much larger metropolitan wage market, ${place} is analyzed with occupational wage data from the Bureau of Labor Statistics for the Washington metropolitan area and with household and housing cost data from the American Community Survey.`
      : `${capFirst(place)} sits inside a much larger metropolitan wage market and is analyzed with occupational wage data from the Bureau of Labor Statistics for the Washington metropolitan area and with household and housing cost data from the American Community Survey.`;
  } else {
    scope = pop
      ? `With about ${pop} residents, ${place} contains more than one distinct wage market, and the analysis uses the one the plaintiff actually worked in: occupational wage data from the Bureau of Labor Statistics for that metropolitan or nonmetropolitan area, and household and housing cost data from the American Community Survey.`
      : `${capFirst(place)} contains more than one distinct wage market, and the analysis uses the one the plaintiff actually worked in: occupational wage data from the Bureau of Labor Statistics for that metropolitan or nonmetropolitan area, and household and housing cost data from the American Community Survey.`;
  }
  const economicContext = [
    scope,
    `Fringe benefits, worklife expectancy, wage growth, and the discount rate are each documented with their source so every figure in the projection can be traced and tested at deposition.`,
  ].join(" ");

  const forum = trialCourtName ?? "general-jurisdiction trial court";
  // "the District of Columbia" already carries its article.
  const placeThe = place.startsWith("the ") ? place : `the ${place}`;
  const appeals = supremeCourt ? `Final appeals in ${placeThe} court system run to the ${supremeCourt}.` : "";
  const federal =
    federalDistrictCount > 0
      ? `${capFirst(place)} is served by ${federalDistrictCount} federal district court${federalDistrictCount === 1 ? "" : "s"}, where the same analyses are offered under the federal expert-disclosure framework.`
      : "";
  // The shared legal context (state hub, personal-loss and rebuttal pillars):
  // the tort forum and the workers' compensation forum.
  const legalContext = [
    `${forumPhrase(stateName, forum)} is the primary trial-level forum for the personal injury, wrongful death, employment, and commercial damages claims these analyses support.`,
    compensationForum
      ? `Workers' compensation claims, where the dispute is over wage-loss benefits rather than tort damages, are heard by the ${compensationForum}.`
      : "",
    appeals,
    federal,
  ]
    .filter(Boolean)
    .join(" ");
  // The commercial pillars (valuation, lost profits, fraud and tracing) name
  // the claims they support and never the compensation forum, which hears no
  // claim of theirs; the family-financial pillar names the matrimonial part
  // and stops at the appellate sentence (no federal forum hears a divorce).
  // serviceStateLegalContext() picks by pillar category (audit F09).
  const legalContextCommercial = [
    `${forumPhrase(stateName, forum)} is the primary trial-level forum for the shareholder, partnership, contract, and fraud claims these analyses support.`,
    appeals,
    federal,
  ]
    .filter(Boolean)
    .join(" ");
  const legalContextFamily = [
    `Matrimonial matters in ${place} are heard in ${divorceCourtsPhrase(stateSlug) || "the family or domestic relations part of the trial courts"}, where income available for support, the value of a business interest, and the character of an asset as separate or marital are decided.`,
    appeals,
  ]
    .filter(Boolean)
    .join(" ");
  // The transfer pricing pillar: the federal tax forums hear a federal
  // dispute wherever the business is based (under one statute and one set of
  // regulations, though the business's location decides which circuit's
  // appellate decisions govern), so the paragraph names them first, then the
  // state's own forum for the civil claims and its tax appeal process, then
  // the appellate and federal sentences.
  const legalContextTax = [
    hasTerritorialIncomeTax(stateName)
      ? `${capFirst(place)} has an income tax of its own beside the federal one, and counsel confirms the forum for an income tax dispute over a related-party price and the appellate decisions that govern it; the arm's length analysis is built the same way for each forum.`
      : "Federal transfer pricing disputes are heard in the United States Tax Court or, on a refund claim, in a federal district court or the Court of Federal Claims; the same statute and regulations apply wherever the business is based, but where it is based decides which federal court of appeals' decisions govern.",
    `${forumPhrase(stateName, forum)} is the primary trial-level forum for the commercial and shareholder claims that turn on an intercompany price, and a dispute over ${placePossessive(stateName)} own tax follows its administrative and appeal process.`,
    appeals,
    federal,
  ]
    .filter(Boolean)
    .join(" ");

  // The intellectual property pillar: patent and copyright claims are heard
  // only in the federal courts, so the paragraph names the federal district
  // courts serving the place first, for a case filed there (a case involving
  // a business in the place can be filed in another district where venue
  // lies), or says the place has none, so the claim is filed where venue
  // lies, with the Federal Circuit for patent appeals; then the place's own
  // courts, the ones the case-type pages list, for the claims under its law
  // brought on their own (joined with a patent or copyright claim, those
  // claims are usually heard with it in federal court); then the appellate
  // sentence. No claim is made about the trade secret law of the
  // territories in LOCAL_TRADE_SECRET_LAW_UNSTATED.
  const placeP = prosePlace(stateName);
  const ipLocalClaims = LOCAL_TRADE_SECRET_LAW_UNSTATED.has(stateSlug ?? "")
    ? "the contract and license claims"
    : "the trade secret, unfair competition, contract, and license claims";
  const ipForums = ipTrialCourtNames?.length ? ipTrialCourtNames : [forum];
  const legalContextIp = [
    federalDistrictCount > 0
      ? `Patent and copyright claims are heard only in the federal courts, which for a case filed in ${placeP} means the federal district court${federalDistrictCount === 1 ? "" : "s"} serving ${placeP}, though a case involving a business there may be filed in another district where venue lies; appeals in patent cases go to the United States Court of Appeals for the Federal Circuit, and trademark and trade secret claims can be filed in federal court or in ${placePossessive(stateName)} own courts.`
      : `Patent and copyright claims are heard only in the federal courts, and ${placeP} has no federal district court of its own, so such a claim involving a business there is filed in a federal district court where venue lies, with appeals in patent cases to the United States Court of Appeals for the Federal Circuit.`,
    `${forumListPhrase(stateName, ipForums)} ${ipForums.length > 1 ? "are the primary trial-level forums" : "is the primary trial-level forum"} for ${ipLocalClaims} under ${placeAttr(stateName)} law brought on their own; joined with a patent or copyright claim, they are usually heard with it in federal court.`,
    appeals,
  ]
    .filter(Boolean)
    .join(" ");

  return { directAnswer, economicContext, legalContext, legalContextCommercial, legalContextFamily, legalContextTax, legalContextIp };
}

/**
 * The legal-context paragraph a service x state page prints under its hero
 * (ServiceState.tsx + prerender): the shared tort-and-compensation paragraph
 * on the personal-loss and rebuttal pillars, the commercial variant on the
 * valuation, lost profits, and fraud pillars, the matrimonial variant on the
 * family-financial pillar, the tax variant on the transfer pricing pillar,
 * and the federal-courts-first variant on the intellectual property pillar.
 * Takes the raw Service.shortName.
 * @param {string | undefined} serviceShortName
 * @param {{ legalContext: string, legalContextCommercial: string, legalContextFamily: string, legalContextTax: string, legalContextIp: string }} stateNarrative
 * @returns {string}
 */
export function serviceStateLegalContext(serviceShortName, stateNarrative) {
  const category = serviceGeoCategory(serviceShortName);
  if (category === "commercial") return stateNarrative.legalContextCommercial;
  if (category === "family-financial") return stateNarrative.legalContextFamily;
  if (category === "tax") return stateNarrative.legalContextTax;
  if (category === "intellectual-property") return stateNarrative.legalContextIp;
  return stateNarrative.legalContext;
}

/**
 * City narrative. The city page renders the whole of it (`directAnswer`,
 * whose first sentence names the economic damages analyses the hub covers,
 * then `blurb`). The service x city template (every pillar, both render
 * paths) renders serviceCityPlaceParagraph() as its place paragraph under the
 * pillar's own hero, which is the `anchor` sentence alone with the sides
 * sentence: the hero already names the pillar's work, so the shared "prepares
 * economic damages analyses" opener never prints under a valuation, tracing,
 * or matrimonial hero (audit F09). The anchor is written to hold for every
 * pillar: it says which area's data an analysis uses where it uses local data
 * at all, never that earnings or household services are being measured. The
 * transfer pricing pillar takes `taxAnchor` instead (where a tax dispute for
 * a business based in the city is heard), and the intellectual property
 * pillar `ipAnchor` (where the appeals that govern its damages go). The hero
 * also takes `venue`, `familyVenue`, or, on the intellectual property
 * pillar, `ipVenue`.
 * `ipTrialCourtNames` are the courts the intellectual property case-type
 * pages list for the claims under the place's own law (see
 * buildStateNarrative), which `ipVenue` names.
 * @param {{ orgName: string, stateName: string, cityName: string, county?: string,
 *   msaName?: string, employers?: string[], hasMetroData?: boolean,
 *   trialCourtName?: string, ipTrialCourtNames?: string[] }} input
 * @returns {{ directAnswer: string, anchor: string, taxAnchor: string, ipAnchor: string, blurb: string, venue: string, familyVenue: string, ipVenue: string }}
 */
export function buildCityNarrative(input) {
  const {
    orgName,
    stateName,
    cityName,
    county,
    msaName,
    employers = [],
    hasMetroData = false,
    trialCourtName,
    ipTrialCourtNames,
    stateSlug,
  } = input;

  const named = employers.slice(0, 3);
  const cityA = cityAttr(cityName);
  let anchor;
  if (named.length > 0) {
    anchor = `Employers such as ${listNames(named)} shape the ${cityA} labor market, and where an analysis turns on local economic conditions it measures them against ${cityA}-area data and the records of the person or business at issue rather than against a citywide average.`;
  } else if (msaName) {
    anchor = `${cityName} sits in the ${msaName} metropolitan area, and where an analysis calls for local economic data, the figures for that area, rather than a statewide average, are the ones used.`;
  } else {
    anchor = `For ${cityName}, local economic data, where an analysis calls for it, comes from the metropolitan or nonmetropolitan area that covers ${county ?? cityName} rather than from a statewide average, so each local figure reflects the market at issue rather than the state as a whole.`;
  }
  const directAnswer = [
    `${orgName} prepares economic damages analyses for cases venued in ${cityName}, ${placeName(stateName)}.`,
    anchor,
    "Plaintiff and defense.",
  ].join(" ");
  // The transfer pricing pillar's place sentence: its comparables are chosen
  // for the transactions rather than the city, so the labor-market anchor
  // has nothing to say about its number; where a dispute for a business based
  // in the city is heard does. The civil venue sentence stays in the hero.
  const taxAnchor = hasTerritorialIncomeTax(stateName)
    ? `For a business based in ${cityName}, counsel confirms the forum for an income tax dispute, federal or territorial.`
    : `A federal tax dispute for a business based in ${cityName} is heard in the United States Tax Court, which holds trials in cities across the country, or, on a refund claim, in a federal district court or the Court of Federal Claims; a dispute over ${placePossessive(stateName)} own tax follows its administrative and appeal process.`;
  // The intellectual property pillar's place sentence: its licenses and
  // market data are chosen for the technology rather than the city, so the
  // labor-market anchor has nothing to say about its number; where the
  // appeals that govern a case involving the city go does. True in every
  // place, the District and the territories included.
  const ipAnchor = `An appeal in a patent case goes to the United States Court of Appeals for the Federal Circuit from every federal district court, so its damages decisions govern a patent case involving a business in ${cityName} wherever the case is filed; appeals in copyright, trademark, and trade secret cases go to the regional court of appeals for the district that heard them.`;

  const blurbParts = [];
  // The venue sentence is also returned on its own (`venue`, "" when the city
  // carries no county) so serviceCityDirectAnswer() can place it after the
  // pillar's own angle instead of re-parsing the blurb. `familyVenue` is the
  // matrimonial form the family-financial pillar takes instead: the courts
  // data names the general-jurisdiction court, and several states hear
  // divorce in a separate family court, so that sentence names the courts in
  // courts/family-courts.mjs.
  let venue = "";
  let familyVenue = "";
  // The intellectual property form: patent and copyright claims are heard
  // only in federal court, usually with the related claims under the place's
  // own law, so the county's courts (the ones the case-type pages list) are
  // named for a license or royalty dispute brought on its own.
  let ipVenue = "";
  if (county) {
    // When the court's own name already names the county ("Superior Court of
    // the District of Columbia"), the "sitting in" clause would only repeat it.
    let court;
    let familyCourt;
    // American Samoa's High Court is one court for the whole territory, so
    // no county or district is named for it.
    const oneCourt = stateName === "American Samoa";
    if (oneCourt) {
      court = "the High Court of American Samoa";
      familyCourt = court;
    } else if (!trialCourtName) {
      court = `the trial court sitting in ${county}`;
      familyCourt = `the family or domestic relations part of the trial courts sitting in ${county}`;
    } else if (trialCourtName.includes(county)) {
      court = `the ${trialCourtName}`;
      familyCourt = `the family or domestic relations part of the ${trialCourtName}`;
    } else {
      court = `the ${trialCourtName} sitting in ${county}`;
      familyCourt = `the family or domestic relations part of the trial courts sitting in ${county}`;
    }
    // The verified divorce court by name; the county follows only where one
    // court hears divorce statewide and its name does not already carry the place.
    const here = divorceCourtsIn(stateSlug, county);
    const divorce = here.length === 1 && here[0].county ? `the ${here[0].name}` : divorceCourtsPhrase(stateSlug, here);
    if (divorce && !oneCourt) {
      const sits = here.length === 1 && !divorce.includes(county) && !courtNamesPlace(stateName, divorce);
      familyCourt = sits ? `${divorce} sitting in ${county}` : divorce;
    }
    venue = `Civil claims arising in ${cityName} are typically heard in ${court}.`;
    familyVenue = `Matrimonial matters in ${cityName} are typically heard in ${familyCourt}.`;
    const ipNames = ipTrialCourtNames?.length ? ipTrialCourtNames : trialCourtName ? [trialCourtName] : [];
    const ipCourt = oneCourt
      ? court
      : ipNames.length
      ? `${ipNames.map((n) => `the ${n}`).join(" or ")}${ipNames.some((n) => n.includes(county)) ? "" : ` sitting in ${county}`}`
      : court;
    ipVenue = `Patent and copyright claims involving a business in ${cityName} are heard only in federal court, usually together with the related claims under ${placeAttr(stateName)} law; a license or royalty dispute brought on its own is typically heard in ${ipCourt}.`;
    blurbParts.push(venue);
  }
  blurbParts.push(
    hasMetroData || named.length > 0 || msaName
      ? `The report documents the source behind every wage, benefit, and growth figure so counsel can trace each component of the loss to ${cityA}-area data or to the plaintiff's own records.`
      : `Where no ${cityA}-area figure exists, the report states which broader benchmark it uses and why, so no component of the loss rests on an undocumented assumption.`,
  );
  blurbParts.push(
    `Deposition and trial testimony are available for ${cityA} matters, in person or by remote appearance where the forum allows.`,
  );
  const blurb = blurbParts.join(" ");

  return { directAnswer, anchor, taxAnchor, ipAnchor, blurb, venue, familyVenue, ipVenue };
}

/**
 * The place paragraph a service x city page prints under its hero
 * (ServiceStateCity.tsx + prerender): the city narrative's anchor sentence
 * (which area's data an analysis uses, where it uses local data at all) and
 * the sides sentence. The hero above it already names the pillar's work, so
 * this paragraph never opens with the hub's "prepares economic damages
 * analyses" sentence (audit F09: that sentence printed under every valuation,
 * tracing, and matrimonial hero). The family-financial pillar closes with the
 * matrimonial sides sentence its FAQ uses; the transfer pricing pillar prints
 * the narrative's `taxAnchor` (its comparables are chosen for the
 * transactions, not the city, so the labor-market anchor does not apply to
 * it) and closes on "Either side."; the intellectual property pillar prints
 * `ipAnchor` (where the appeals that govern its damages go); every other
 * pillar keeps the anchor, and every pillar but the two whose sides are
 * not plaintiff and defense closes on "Plaintiff and defense." Takes the raw
 * Service.shortName.
 * @param {string | undefined} serviceShortName
 * @param {{ anchor: string, taxAnchor?: string, ipAnchor?: string }} cityNarrative
 * @returns {string}
 */
export function serviceCityPlaceParagraph(serviceShortName, cityNarrative) {
  const category = serviceGeoCategory(serviceShortName);
  if (category === "tax") return `${cityNarrative.taxAnchor ?? cityNarrative.anchor} Either side.`;
  if (category === "intellectual-property") return `${cityNarrative.ipAnchor ?? cityNarrative.anchor} Plaintiff and defense.`;
  const sides =
    category === "family-financial"
      ? "The report can be prepared for one spouse, for both, or for the court."
      : "Plaintiff and defense.";
  return `${cityNarrative.anchor} ${sides}`;
}

// ---------------------------------------------------------------------------
// Pillar angles for the service x state and service x city templates.
//
// These templates once appended the shared state or city narrative (BLS wage
// data, fringe benefits, household services) to every pillar, so a business
// valuation page answered a lost earnings question and sibling service pages
// in the same place shared most of their body copy. Each pillar now carries
// its own angle: what the claim consists of, which records drive it, and how
// the number is built in the place. Keyed by Service.shortName exactly as
// written in services.ts, because the short name is the only service field
// the declared hero and FAQ signatures carry on both render paths (the
// prerender reads it by regex, the pages from the TS module). A short name
// without an entry falls back to the sentence it rendered before, so a renamed
// pillar degrades rather than breaks; narratives.parity.test.mjs pins every
// pillar to an entry.
//
// Slot rules: `place` follows in/across/throughout ("the District of
// Columbia"); `attr` and `cityA` are attributive ("District of Columbia law",
// "Bronx-area wage data") and never take an article of their own; no slot is
// preceded by a/an, so "a Alabama" and "a Elizabeth" cannot render. The
// life-care pillar may say "life care plan" but never names the plan's author
// by discipline. Hyphens only; no figures, statutes, or rates.
//
// category: the kind of analysis, which decides how, if at all, local wage,
//   price, and market data enter the pillar's prose and its sidebar panel:
//   "personal-loss" (earnings and household services measured against local
//   wage data), "commercial" (valuation, lost profits, fraud and tracing: the
//   local market enters only through normalization, comparables, and the
//   but-for projection, and not at all in a tracing), "family-financial"
//   (actual income, business cash flow, tracing; the matrimonial forum),
//   "tax" (transfer pricing: the group's own agreements and records and
//   comparables chosen for the transactions; the federal tax forums),
//   "intellectual-property" (the parties' own sales, cost, and license
//   records and licenses chosen for the technology; the federal courts that
//   alone hear patent and copyright claims), and "rebuttal". serviceGeoCategory() reads it; the EconomicContextWidget
//   drops the workers' compensation forum outside personal-loss and rebuttal.
// state(place, attr): one or two sentences after the hero's first sentence.
// city(cityName, cityA, place): one or two sentences after the city hero's
//   first. The hero then takes the city narrative's venue sentence: the
//   civil one on every pillar but the family-financial one, which takes the
//   matrimonial sentence.
// records: the records list in the engagement FAQ.
// engagement(records): replaces the shared engagement answer on the pillars
//   whose engagement is not a damages report.
// coverage(attr): replaces the shared tail of the coverage answer ("built
//   from the records that drive the claim and from data for the <attr>
//   market") where market data is not what the pillar builds from.
// deliverables(orgName): replaces the shared deliverables answer of the city
//   FAQ where "economic damages reports" would misname the work product.
// cityFaq(cityName, cityA, place): replaces the city FAQ's wage-levels
//   question on the pillars where wage levels are not the subject.
// context(place, attr): the sidebar panel's caption on the service x state
//   page (EconomicContextWidget), saying how local data enters this pillar's
//   number; the personal-loss pillars share the default earnings caption.
// disclosure(orgName, place, attr): replaces the shared answer of the state
//   FAQ "When is expert disclosure due ...?" on a pillar whose disputes are
//   tried in a forum whose own rule fixes the report date (transfer pricing:
//   the Tax Court) or mostly in the federal courts (intellectual property).
// ---------------------------------------------------------------------------

/** Alabama's wrongful death recovery is punitive (state-regs.ts
 * damagesContext), so its wrongful death pages carry this in place of the
 * pecuniary-loss sentence. */
export const ALABAMA_WRONGFUL_DEATH =
  "Alabama's wrongful death recovery is punitive in character rather than a computation of pecuniary loss, so counsel confirms whether and for what purpose an economic projection is used. Where one is requested, the decedent's earnings, benefits, and household services are projected and discounted with each component kept separate.";

/** Whose counsel the pillar serves: a matrimonial matter has spouses, not a
 * plaintiff and a defense. */
const counselSides = (serviceShortName) =>
  serviceGeoCategory(serviceShortName) === "family-financial" ? "either spouse's counsel" : "plaintiff and defense counsel";

export const SERVICE_GEO = {
  "Lost Earnings": {
    category: "personal-loss",
    state: (place) =>
      `The projection starts from the plaintiff's own earnings history, tests it against ${hasMainlandSeries(place) ? `occupational wage data from the Bureau of Labor Statistics for the metropolitan or nonmetropolitan area of ${place} where the plaintiff worked` : LOCAL_DATA}, carries it over a documented worklife expectancy with wage growth, and discounts it to present value. Fringe benefits are valued from the employer's plan documents or from published employer-cost data, and any post-injury earning capacity is offset against the but-for path rather than assumed away.`,
    city: (cityName, cityA) =>
      `In ${cityName} the earnings base is tested against occupational wage data for the ${cityA} area, and the fringe benefits, worklife expectancy, wage growth, and discount rate behind the projection are each documented with their source so the loss can be traced and tested at deposition.`,
    records:
      "tax returns, wage statements, personnel and benefit plan records, and the medical or work-capacity opinions that define the post-injury earnings path",
  },
  "Wrongful Death": {
    category: "personal-loss",
    state: (place, attr) =>
      place === "Alabama"
        ? ALABAMA_WRONGFUL_DEATH
        : `The decedent's earnings and fringe benefits are projected over a documented worklife expectancy, reduced by the decedent's own personal consumption where the ${attr} measure of damages calls for it, and combined with the replacement cost of the household services the decedent would have provided. Each stream is discounted to present value, and the report keeps the components separate so counsel can include or remove any of them as ${attr} law requires.`,
    city: (cityName, cityA) =>
      `For a death case arising in ${cityName}, the decedent's earnings are measured against ${cityA}-area wage data and the decedent's own records, household services are priced at ${cityA}-area replacement rates, and each component is presented on its own so it can be included or removed under the governing measure of damages.`,
    records: "the decedent's tax returns, pay and benefit records, and the household's composition and routine",
  },
  "Personal Injury": {
    category: "personal-loss",
    state: (place) =>
      `One report carries every economic component of the injury claim: lost earnings and fringe benefits measured against the plaintiff's own records and wage data for the area of ${place} where the plaintiff worked, lost household services priced at local replacement rates, and the present value of future medical and care costs supplied by the treating providers or a life care plan, all reduced with consistent growth, discount, and life expectancy assumptions.`,
    city: (cityName, cityA) =>
      `For an injury claim arising in ${cityName}, lost earnings are measured against ${cityA}-area wage data and the plaintiff's own records, household services are priced at ${cityA}-area replacement rates, and any future care costs supplied by the treating providers or a life care plan are carried forward and discounted with the same assumptions.`,
    records: "tax returns, pay and benefit records, and the treating providers' or life care plan's statement of future care",
  },
  "Household Services": {
    category: "personal-loss",
    state: (place) =>
      `The hours the injured or deceased person devoted to meal preparation, cleaning, home and vehicle maintenance, shopping, and the care of others are drawn from national time-use data adjusted to the household's own composition and routine, priced at the wage a replacement worker earns for each task in the area of ${place} where the household lives, carried over the relevant life or worklife expectancy, and discounted to present value.`,
    city: (cityName, cityA) =>
      `For a household in ${cityName}, each category of lost services is priced at the ${cityA}-area replacement wage for that task rather than at a statewide figure, and the hours rest on the household's own composition and pre-injury routine.`,
    records: "the household's composition, the person's pre-injury routine, and any records of paid help",
  },
  "Life Care Plan Costing": {
    category: "personal-loss",
    state: (place) =>
      `The plan's items, frequencies, durations, and unit costs are carried forward with medical cost growth appropriate to each category, discounted over the applicable life expectancy, and presented item by item so counsel and the trier of fact in ${place} can follow each line from the plan to its present value. Authorship of the plan stays with its author; the economist's role is the translation of the plan into a damages figure.`,
    city: (cityName, cityA) =>
      `For a plan prepared for a claimant in ${cityName}, each item is priced as the plan states it, grown at the medical cost index appropriate to its category, and discounted over the applicable life expectancy, with any ${cityA}-area adjustment to a unit cost stated and sourced.`,
    records: "the life care plan itself, its unit-cost sources, and the life expectancy opinion it rests on",
  },
  "Employment Damages": {
    category: "personal-loss",
    state: (place) =>
      `Back pay is reconstructed from the employee's own pay and benefit records, including the raises, bonuses, and benefit accruals the position carried, and front pay is projected over a documented period and discounted to present value. Interim earnings and mitigation are measured against wage data for the employee's occupation in the area of ${place} where the employee worked, and the report presents each element so it can be adjusted to the remedies available under the governing law.`,
    city: (cityName, cityA) =>
      `For an employment claim arising in ${cityName}, the but-for pay path comes from the employee's own records and the mitigation analysis rests on wage data for the employee's occupation in the ${cityA} area, with each element presented separately for the remedy that applies.`,
    records: "pay stubs, W-2s, the personnel file, benefit plan documents, and the record of interim earnings",
  },
  "Business Valuation": {
    category: "commercial",
    state: (place, attr) =>
      `The business is valued from its own financial statements, tax returns, and governing agreements under the income, market, and asset approaches, with the standard of value, the valuation date, and any discounts for lack of control or marketability set by the matter and by ${attr} law as counsel confirms it. Regional market data enters only where the normalization of the company's results or the market-approach comparables call for it, the same valuation methods apply in every ${attr} venue, and every input is documented so the conclusion can be tested at deposition.`,
    city: (cityName, cityA) =>
      `For a business based in ${cityName}, the valuation date and the standard of value are inputs that counsel defines for the matter, the company's own financial statements, tax returns, and governing agreements drive the income, market, and asset approaches, and ${cityA}-area market conditions inform the normalization of its results and the market-approach comparables where local data exists. The same valuation methods apply for either side, and every input is documented so the value can be tested at deposition.`,
    records: "financial statements, tax returns, the general ledger, and the governing agreements",
    engagement: (records) =>
      `A complete engagement typically includes a records request tailored to the interest being valued (${records}), confirmation with counsel of the valuation date, the standard of value, and the purpose of the valuation, normalization of the financial statements, application of the income, market, and asset approaches as the facts support, a report that documents each input and reconciles the indications of value, review and rebuttal of any opposing valuation report, and deposition and trial testimony when required. Scope and turnaround are calibrated to the case posture and the governing disclosure framework.`,
    deliverables: (orgName) =>
      `${orgName} provides full valuation reports, preliminary estimates of value for settlement evaluation, reviews and rebuttals of opposing valuation reports, and deposition and trial testimony, sized to both trial-track and settlement matters. The appropriate deliverable depends on case posture.`,
    cityFaq: (cityName, cityA) => ({
      question: `What data does a valuation of a business based in ${cityName} rest on?`,
      answer: `The company's own financial statements, tax returns, general ledger, and governing agreements come first. The ${cityA}-area market for its goods and services, comparable transactions, and the cost of capital for a business of its size and risk enter the income and market approaches, and every input is documented so the value can be traced and tested at deposition.`,
    }),
    context: (place, attr) =>
      `Valuation inputs come from the company's own records and its governing agreements. ${attr}-area market data enters only through the normalization of the company's results and the market-approach comparables where local data exists; the source behind each input is documented in the report.`,
  },
  "Lost Profits": {
    category: "commercial",
    state: (place, attr) =>
      `The but-for revenue path is built from the company's own financial history, the ${attr} market and industry mix it sells into, and the terms of the disputed relationship; the costs the company avoided by not earning that revenue are deducted, each claimed loss is linked to the conduct at issue, mitigation is credited, and the period of loss is reasoned through rather than assumed. Historical figures are restated for price level where the record spans several years, and future losses are discounted to present value at a documented rate built up from the risk-free yield curve and the risk of the profit stream, with the components kept separate so counsel can apply the damages rules that govern the ${attr} matter.`,
    city: (cityName, cityA) =>
      `For a business operating in ${cityName}, the but-for revenue path is built from the company's own financial history and from the ${cityA}-area market conditions and industry mix it sells into. The costs avoided by not earning that revenue are deducted, mitigation is credited, the period of loss is reasoned through rather than assumed, and each claimed loss is tied to the conduct at issue.`,
    records: "financial statements, budgets and forecasts, the disputed contract, and the company's customer and cost records",
    engagement: (records) =>
      `A complete engagement typically includes a records request tailored to the claim (${records}), a review of the record and the pleadings, a written statement of assumptions, a report that presents the but-for revenue path, the avoided costs, the mitigation offset, and the period of loss with the present value of any future loss, review and rebuttal of any opposing damages model, and deposition and trial testimony when required. Scope and turnaround are calibrated to the case posture and the governing disclosure framework.`,
    deliverables: (orgName) =>
      `${orgName} provides full lost profits and commercial damages reports, preliminary damages estimates for settlement evaluation, reviews and rebuttals of opposing damages models, and deposition and trial testimony, sized to both trial-track and settlement matters. The appropriate deliverable depends on case posture.`,
    cityFaq: (cityName, cityA) => ({
      question: `How is the but-for revenue path built for a business in ${cityName}?`,
      answer: `From the company's own financial history, the ${cityA}-area market conditions and industry mix it sells into, and the terms of the disputed relationship. The costs avoided by not earning the lost revenue are deducted, each claimed loss is linked to the conduct at issue, mitigation is credited, and the period of loss is reasoned through rather than assumed, with the source behind every figure documented so the damages figure can be traced and tested.`,
    }),
    context: (place, attr) =>
      `The but-for projection rests on the company's own financial history. ${attr}-area market conditions and industry mix enter it where the company sells into that market, and the avoided costs, the mitigation offset, and the period of loss are documented alongside it with their sources.`,
  },
  "Fraud & Tracing": {
    category: "commercial",
    state: (place, attr) =>
      `The work reconstructs the flow of funds through bank, ledger, and payment records, traces the funds at issue to where they came to rest, and quantifies the amount for each pattern identified, with the evidence trail documented so either side of a claim in ${place}, an insurer, or an investigating authority can examine it. The reconciliation and tracing are built the same way in every venue from the entity's own records; the ${attr} forum shapes discovery and the presentation of the schedules, and the report establishes what happened to the money without opining on intent.`,
    city: (cityName) =>
      `For an entity based in ${cityName}, the records reconciliation and the funds-flow tracing are venue-independent: they run through the entity's own bank, ledger, and payment records and the accounts the funds moved into, and each transfer is documented to its source so the loss for each scheme can be tested at deposition. The local forum governs discovery and how the schedules are presented, and the report establishes what happened to the money without opining on intent.`,
    records: "bank statements, the general ledger, payment records, and the account records the funds moved into",
    engagement: (records) =>
      `A fraud and tracing engagement typically includes a records request (${records}), reconstruction of the funds flow and identification of the transactions that fall outside authorized activity, tracing of the diverted funds to where they came to rest, tracing schedules with the supporting documents indexed to each transaction and the loss quantified by scheme and period, and deposition and trial testimony when required. Scope and turnaround are calibrated to the transaction volume, the case posture, and the governing disclosure framework.`,
    coverage: () =>
      "with the analysis sized to the engagement scope and built from the entity's own bank, ledger, and payment records and the accounts the funds moved into.",
    deliverables: (orgName) =>
      `${orgName} provides tracing schedules with the supporting documents indexed to each transaction, quantifications by pattern and period, reports that document the tracing for either side of a civil claim, an insurance claim, or a referral, reviews and rebuttals of opposing accounting analyses, and deposition and trial testimony. The appropriate deliverable depends on case posture.`,
    cityFaq: (cityName) => ({
      question: `What records drive a fraud and tracing engagement for an entity based in ${cityName}?`,
      answer: `Bank statements, the general ledger, payment records, and the account records the funds at issue moved into. The tracing follows each transfer from its source to where the funds came to rest, quantifies the amount for each pattern identified, and documents the evidence trail so either side, an insurer, or an investigating authority can examine it. Whether the conduct was fraudulent is a question for the fact finder, and the report does not reach it.`,
    }),
    context: (place) =>
      `The tracing figure rests entirely on the entity's own bank, ledger, and payment records and is built the same way in every venue; ${place} enters as the forum for discovery and presentation, not as a data source.`,
  },
  "Divorce Financial Analysis": {
    category: "family-financial",
    state: (place, attr) =>
      `Income available for support is determined from the spouse's own tax, business, and pay records, including business cash flow and perquisites that never reach a pay stub, business interests in the marital estate are valued under the standard of value and the valuation date that ${attr} matrimonial practice applies, and separate and marital funds are traced through accounts and assets. The analysis measures the income the records show; what a spouse could earn in other work is a question for a vocational specialist rather than for the income analysis. Each finding is presented so it can be applied under either party's position.`,
    city: (cityName, cityA) =>
      `For a matrimonial matter in ${cityName}, the income analysis measures what a spouse actually receives in pay, business cash flow, and perquisites paid through a business, a marital business is valued from its own records and the ${cityA}-area market it serves, and separate and marital funds are traced through accounts and assets to their source. What a spouse could earn in other work is a question for a vocational specialist rather than for the income analysis.`,
    records: "tax returns, business financial statements, account statements, and the household's spending records",
    engagement: (records) =>
      `A matrimonial engagement typically includes a records request tailored to the questions at issue (${records}), reconstruction of income available for support from the business's books, bank records, and tax returns together, valuation of any business interest under the applicable standard of value, a lifestyle analysis where counsel asks for one, tracing of separate and marital funds through the account history, a report organized by question with schedules that tie to source documents, and deposition, settlement conference, and trial testimony when required. The report can be prepared for one spouse, for both, or for the court.`,
    deliverables: (orgName) =>
      `${orgName} provides income determinations for support, business valuations, lifestyle analyses, and tracing schedules as separate report sections that can be used on their own, reviews and rebuttals of opposing financial analyses, settlement conference support, and deposition and trial testimony, prepared for one spouse, for both, or for the court. The appropriate deliverable depends on the questions at issue and the case posture.`,
    cityFaq: (cityName) => ({
      question: `How are income and business value determined in a matrimonial matter venued in ${cityName}?`,
      answer: `Income available for support is determined from the spouse's own tax, business, and pay records, including business cash flow that never reaches a pay stub, a business interest in the marital estate is valued from its own financial statements and the local market it serves, and separate and marital funds are traced through accounts and assets. Each finding is presented so it can be applied under either party's position.`,
    }),
    context: (place, attr) =>
      `Income available for support is measured from the spouse's own tax, business, and account records, a marital business from its own statements and the ${attr}-area market it serves, and separate and marital funds by tracing; the source behind each figure is documented in the report.`,
  },
  "Transfer Pricing": {
    category: "tax",
    state: (place) =>
      `The analysis tests the prices charged between related companies, for goods, services, the use of intangibles, and intercompany loans, against the arm's length standard: the transactions are delineated from the intercompany agreements and the companies' actual conduct, the method that gives the most reliable result is selected, and the comparables and the arm's length range are documented screen by screen. A federal transfer pricing dispute applies the same statute and regulations wherever the business is based, though where it is based decides which federal court of appeals' decisions govern; in ${place}, the analysis also meets the jurisdiction's own tax on related-party income, where it reaches the transactions, and the commercial, shareholder, and matrimonial claims that turn on an intercompany price.`,
    city: (cityName, cityA) =>
      `For a business based in ${cityName}, the analysis runs on the group's own intercompany agreements, financial statements, and ledger and on comparable transactions and companies selected for the transactions at issue rather than for the city, so ${cityA}-area market conditions enter only where a comparability adjustment calls for them. Each transaction, screen, and adjustment is documented so the arm's length result can be tested at deposition.`,
    records:
      "the intercompany agreements, the transfer pricing documentation, legal-entity financial statements, and the general ledger detail of the intercompany accounts",
    engagement: (records) =>
      `A transfer pricing engagement typically includes a records request (${records}), the delineation of the controlled transactions and a functional analysis built from the agreements, the operating records, and interviews, the selection of the method under the best method rule with the rejected alternatives explained, a documented comparables search and arm's length range, a report that states the adjustment or restated profit by year and the result under the opposing analysis, and deposition and trial testimony when required. Scope and turnaround are calibrated to the forum, the case posture, and the governing disclosure framework.`,
    coverage: () =>
      "with the analysis sized to the engagement scope and built from the group's own intercompany agreements and financial records and from comparable transactions and companies selected for the transactions at issue rather than from data for the venue.",
    deliverables: (orgName) =>
      `${orgName} provides transfer pricing expert reports for tax and civil forums, preliminary reviews of a group's documentation or of a proposed adjustment, reviews and rebuttals of opposing transfer pricing analyses, and deposition and trial testimony. The appropriate deliverable depends on the forum and the case posture.`,
    cityFaq: (cityName) => ({
      question: `What records drive a transfer pricing analysis for a business based in ${cityName}?`,
      answer: `The intercompany agreements and their amendments, the transfer pricing documentation for each year at issue, legal-entity and segmented financial statements, and the general ledger detail of the intercompany accounts, together with the operating records and interviews the functional analysis rests on. The comparables come from financial data on independent companies and from license agreements between unrelated parties, selected for the transactions at issue rather than for the city.`,
    }),
    context: (place, attr) =>
      `The arm's length result rests on the group's own agreements and financial records and on comparables selected for the transactions at issue; ${place} enters as the forum for a state or local tax dispute or a civil claim and, where a comparability adjustment calls for it, through ${attr}-area market conditions.`,
    // Most transfer pricing disputes are tried in the Tax Court, whose rules
    // fix the report exchange (thirty days before the call of the trial
    // calendar, the report received as direct testimony).
    disclosure: (orgName, place, attr) =>
      `In the United States Tax Court each expert's report is served on the other side and submitted to the court no later than thirty days before the call of the trial calendar, and is received in evidence as the expert's direct testimony. In a refund suit in a federal district court or the Court of Federal Claims, or a commercial, shareholder, or matrimonial case in the ${attr} trial courts, the court's scheduling order ordinarily sets the date. ${orgName} confirms the disclosure date at retention and sizes the records request and turnaround to it; counsel confirms the governing deadline for the case.`,
  },
  // Intellectual property damages (2026-10-06): the federal statutes set the
  // patent, trademark, and copyright measures, which do not change with the
  // state, though the regional circuit's decisions govern how the copyright
  // and trademark measures are applied, and the numbers run on the parties'
  // own sales, cost, and license records rather than on local wage or market
  // data. No sentence names a place's trade secret law (the state(place)
  // slot carries no state slug), and the place enters through the contract
  // and license claims its own law can govern. Both angles open on the four
  // rights, so the meta descriptions cut from the heroes name them.
  "IP Damages": {
    category: "intellectual-property",
    state: (place) =>
      `Patent, trademark, copyright, and trade secret damages, measured claim by claim, take the form each statute provides: a reasonable royalty and the patentee's lost profits for a patent, the defendant's profits, actual damages, and corrective advertising for a trademark, actual damages and the infringer's profits for a copyright, and actual loss, unjust enrichment, or a reasonable royalty for a trade secret, each apportioned to the protected right and built from the parties' own sales, cost, and license records. The federal patent, trademark, and copyright measures do not change with the state, though the regional circuit's decisions govern how the copyright and trademark measures are applied; ${placePossessive(place)} own law can govern the contract and license claims, whether they are brought with an infringement claim or on their own, and counsel confirms which law governs each claim.`,
    city: (cityName, cityA) =>
      `Patent, trademark, copyright, and trade secret damages, measured claim by claim, rest on the parties' own sales, cost, and license records and on licenses and market data chosen for the technology and the accused products rather than for the city, so for a business based in ${cityName}, ${cityA}-area conditions enter only where the market for the accused product is local. Each royalty input, apportionment step, and sales figure is documented so the measure can be tested at deposition.`,
    records:
      "the accused products' sales, pricing, and cost data, the owner's sales and capacity records, and every license to the rights in suit and to comparable technology",
    engagement: (records) =>
      `An intellectual property damages engagement typically includes a records request (${records}), the identification of the rights, the accused products, and the recoverable period, a reasonable royalty built from the comparable licenses, the profit the protected feature made possible, and the user's alternatives, lost profits or the infringer's profits where the claims support them, apportionment to the protected right with the technical and survey experts' inputs stated, a report that shows the result under the opposing analysis, and deposition and trial testimony when required. Scope and turnaround are calibrated to the claims, the court's schedule, and the governing disclosure framework.`,
    coverage: () =>
      "with the analysis sized to the engagement scope and built from the parties' own sales, cost, and license records and from comparable licenses and market data selected for the technology at issue rather than from data for the venue.",
    deliverables: (orgName) =>
      `${orgName} provides expert reports on the damages in patent, trademark, copyright, and trade secret claims, royalty audits and damages analyses in license disputes, reviews and rebuttals of opposing damages reports, and deposition and trial testimony. The appropriate deliverable depends on the claims and the case posture.`,
    cityFaq: (cityName) => ({
      question: `What records drive an intellectual property damages analysis for a business based in ${cityName}?`,
      answer: `The accused products' unit sales, revenue, prices, and costs, the owner's own sales, margins, and capacity, and every license to the rights in suit and to comparable technology, with the negotiation files, together with the marking and notice records and the parties' forecasts from the date the infringement began. The licenses and market data are selected for the technology and the products at issue rather than for the city.`,
    }),
    context: (place, attr) =>
      `The damages rest on the parties' own sales, cost, and license records and on comparable licenses selected for the technology at issue; ${prosePlace(place)} enters as the forum for the claims under its own law and, where the market for the accused product is local, through ${attr}-area market conditions.`,
    // Patent and copyright claims are heard only in the federal courts (the
    // district courts between private parties), whose scheduling orders set
    // the report dates; in a patent case the damages reports usually follow
    // the construction of the claims.
    disclosure: (orgName, place, attr) =>
      `In the federal district courts, which hear patent and copyright infringement claims between private parties, the court's scheduling order sets the dates for the expert reports, and in a patent case the damages reports usually follow the court's construction of the claims. In a case heard in the ${attr} trial courts, such as a dispute over royalties owed under a license, the case management or scheduling order sets the date. ${orgName} confirms the disclosure date at retention and sizes the records request and turnaround to it; counsel confirms the governing deadline for the case.`,
  },
  Rebuttal: {
    category: "rebuttal",
    state: (place, attr) =>
      `The review tests the opposing report's assumptions, data sources, discount rate, worklife and life expectancy inputs, growth rates, mitigation treatment, and arithmetic against the record and the published data, identifies any input the record or published data do not support, and quantifies how the conclusion changes under supported inputs. The critique states its records, methods, and sources; counsel confirms the reliability standard and the disclosure practice of the ${attr} forum.`,
    city: (cityName, cityA) =>
      `For a report offered in a case venued in ${cityName}, each input is checked against the records that drive the claim and against the published data for the ${cityA} area, and the review states where the two analyses part ways and by how much.`,
    records: "the opposing report, its workpapers and data sources, and the underlying records it relied on",
    engagement: () =>
      `A rebuttal engagement typically includes a records request for the opposing report, its workpapers, and the data it relied on, a line-by-line review of the assumptions, inputs, and arithmetic, a written critique that quantifies how the conclusion changes under supported inputs, an affirmative alternative calculation where counsel wants one, and deposition and trial testimony when required. Scope and turnaround are calibrated to the case posture and the governing disclosure framework.`,
    cityFaq: (cityName) => ({
      question: `What does a rebuttal of an opposing economic report cover for a case venued in ${cityName}?`,
      answer: `The assumptions, data sources, discount rate, worklife and life expectancy inputs, growth rates, mitigation treatment, and arithmetic behind the opposing number, each checked against the record and the published data. The critique identifies any input the record or published data do not support and quantifies how the conclusion changes under supported inputs.`,
    }),
    context: (place) =>
      `The review checks the opposing report's inputs, whatever the loss stream, against the record and against the published data for ${place}, and states where the two analyses part ways and by how much.`,
  },
};

/**
 * The kind of analysis a pillar performs (see the SERVICE_GEO `category`
 * field): "personal-loss", "commercial", "family-financial", "tax",
 * "intellectual-property", or "rebuttal". A short name without an entry, or
 * none at all (the state hub and city pages), reads as personal-loss, the
 * framing the shared narratives carry.
 * @param {string | undefined} serviceShortName
 * @returns {"personal-loss" | "commercial" | "family-financial" | "tax" | "intellectual-property" | "rebuttal"}
 */
export function serviceGeoCategory(serviceShortName) {
  return (serviceShortName && SERVICE_GEO[serviceShortName]?.category) || "personal-loss";
}

/**
 * Caption of the geo sidebar's economic-context panel (EconomicContextWidget):
 * how, if at all, local data enters the number the page is about. The
 * personal-loss pillars and the hub pages (no service) share the earnings
 * caption; the commercial, family-financial, and rebuttal pillars carry their
 * own. `areaName` is a state or city name as the data spells it; it is read
 * as a place after a preposition ("the District of Columbia") and bare in the
 * attributive slot ("District of Columbia-area", "Bronx-area").
 * @param {string | undefined} serviceShortName
 * @param {string} areaName
 * @returns {string}
 */
export function economicContextCaption(serviceShortName, areaName) {
  const angle = serviceShortName ? SERVICE_GEO[serviceShortName] : undefined;
  const place = placeName(areaName);
  const attr = cityAttr(placeAttr(areaName));
  if (angle?.context) return angle.context(place, attr);
  return `Earnings and household-services figures are measured against ${attr}-area wage data and the plaintiff's own records; the source behind each figure is documented in the report.`;
}

/** The sentence a short name without a SERVICE_GEO entry renders on the city
 * hero (the state hero falls back to the state narrative's economic context). */
const defaultCityAngle = (cityA) =>
  `The report documents the source behind every figure so counsel can trace each component of the loss to ${cityA}-area data or to the records that drive the claim.`;

/** Service x State hero sentence (ServiceState.tsx + prerender). Takes the
 * raw Service.shortName and renders the work the pillar performs
 * ("KW Economics provides wrongful death analysis for matters venued in
 * Texas."), never the short name as the thing supplied, followed by the
 * pillar's own angle for the place. */
export function serviceStateDirectAnswer(orgName, serviceShortName, stateName, stateNarrative) {
  const place = placeName(stateName);
  const angle = SERVICE_GEO[serviceShortName];
  const body = angle ? angle.state(place, placeAttr(stateName)) : stateNarrative.economicContext;
  return `${orgName} provides ${workPhrase(serviceShortName)} for matters venued in ${place}. ${body} ${angle?.category === "family-financial" ? "Either spouse." : "Plaintiff and defense."}`;
}

/** Service x City hero sentence (ServiceStateCity.tsx + prerender). Same
 * work-phrase rule as the state sentence; then the pillar's angle for the
 * city, the city narrative's venue sentence (the matrimonial one on the
 * family-financial pillar, the civil one everywhere else), and testimony
 * availability (the intellectual property pillar takes the narrative's
 * `ipVenue`, which names federal court for the patent and copyright claims).
 * The angle comes before the venue so the first 160 characters
 * (the shells' meta description) name the subject of the page. */
export function serviceCityDirectAnswer(orgName, serviceShortName, stateName, cityName, cityNarrative) {
  const place = placeName(stateName);
  const cityA = cityAttr(cityName);
  const angle = SERVICE_GEO[serviceShortName];
  const parts = [
    `${orgName} provides ${workPhrase(serviceShortName)} for cases venued in ${cityName}, ${place}.`,
    angle ? angle.city(cityName, cityA, place) : defaultCityAngle(cityA),
  ];
  const venue =
    angle?.category === "family-financial"
      ? cityNarrative.familyVenue || cityNarrative.venue
      : angle?.category === "intellectual-property"
        ? cityNarrative.ipVenue || cityNarrative.venue
        : cityNarrative.venue;
  if (venue) parts.push(venue);
  parts.push(
    `Deposition and trial testimony are available for ${cityA} matters, in person or by remote appearance where the forum allows.`,
  );
  return parts.join(" ");
}

// ---------------------------------------------------------------------------
// Geo FAQ blocks. 3-4 Q&A pairs per template, economics framing, citation-free.
// ---------------------------------------------------------------------------

export function stateGeographicFaqs(orgName, stateName) {
  const place = placeName(stateName);
  const attr = placeAttr(stateName);
  return [
    {
      question: `Does ${orgName} provide forensic economics services for ${attr} cases?`,
      answer: `Yes. ${orgName} prepares lost earnings, wrongful death economic loss, household services, employment damages, lost profits, business valuation, transfer pricing, and intellectual property damages analyses, and reviews and rebuts opposing economic reports, for attorneys handling matters venued in ${place}, for plaintiff and defense counsel alike. Every earnings projection is anchored to the plaintiff's own records and to wage data for the area of ${place} where the plaintiff actually worked.`,
    },
    {
      question: `How does a forensic economist account for ${attr} wage levels in a lost earnings claim?`,
      answer: `The starting point is the plaintiff's own earnings history - tax returns, W-2s, pay records, and benefit statements - rather than an average. ${hasMainlandSeries(place) ? `Occupational wage data from the Bureau of Labor Statistics for the plaintiff's metropolitan or nonmetropolitan area in ${place} is used to test that history, to project a career that was still developing, and to value residual earnings after the injury, and household composition and housing cost data come from the American Community Survey.` : `The analysis uses ${LOCAL_DATA}, to test that history, to project a career that was still developing, and to value residual earnings after the injury.`} The source behind each figure is documented in the report.`,
    },
    {
      question: `Which courts in ${place} hear the damages claims your reports support?`,
      answer: `Personal injury, wrongful death, employment, and commercial damages claims are heard in ${placePossessive(stateName)} general-jurisdiction trial courts and, where jurisdiction allows, in ${federalDistrictCourts(place)}. Patent and copyright damages claims are heard only in the federal courts. ${stateName === "Alabama" ? "Contested workers' compensation claims are tried in the circuit court." : "Wage-loss disputes in workers' compensation matters proceed before the compensation forum rather than the civil courts."} Attorneys are responsible for confirming the venue and the governing damages rules for their specific case.`,
    },
    {
      question: `How is present value calculated for a wrongful death claim in ${place}?`,
      answer: `The decedent's earnings and fringe benefits are projected over a documented worklife expectancy, reduced by the decedent's own personal consumption where the measure of damages in ${place} calls for it, and combined with the value of the household services the decedent would have provided. Each future year is then discounted to present value at a documented rate tied to the growth assumptions, so the report shows the lump sum that replaces the lost stream today. Which components are recoverable is a question of ${attr} law that counsel confirms; the report is structured so each component can be included or removed.`,
    },
  ];
}

export function cityGeographicFaqs(orgName, stateName, cityName) {
  const place = placeName(stateName);
  const cityA = cityAttr(cityName);
  return [
    {
      question: `Does ${orgName} provide forensic economics services for cases venued in ${cityName}, ${place}?`,
      answer: `Yes. ${orgName} prepares economic damages analyses - lost earnings, wrongful death economic loss, household services, employment damages, and business damages - for attorneys handling matters venued in ${cityName}, ${place}, for plaintiff and defense counsel alike. Each projection uses the person's own records and wage data for the ${cityA} area where published, with any broader benchmark identified.`,
    },
    {
      question: `How does a forensic economist account for ${cityA} wage levels in a lost earnings claim?`,
      answer: `The plaintiff's own earnings history is the base of the projection. ${hasMainlandSeries(place) ? `Occupational wage data for the ${cityA} area from the Bureau of Labor Statistics is used` : `The analysis uses ${LOCAL_DATA},`} to test that history, to project a career that was still developing, and to value residual earnings after the injury, and the ${cityA}-area cost of living enters the replacement cost of household services. Every figure carries its source so it can be traced and tested at deposition.`,
    },
    {
      question: `Do you testify in ${cityName}, ${place}?`,
      answer: `Yes. ${orgName} economists testify at deposition, trial, and arbitration for ${cityA} matters, in person or by remote appearance where the forum allows. Counsel confirms the disclosure requirements of the forum. Consulting engagements without testimony are also available when counsel needs an early damages estimate or a review of an opposing report.`,
    },
  ];
}

/**
 * Service x State FAQ. `service` carries both names: the full name is the
 * proper noun in the engagement question ("a Wrongful Death Economic Loss
 * engagement"); the short name becomes the work phrase in the coverage
 * question ("provide wrongful death analysis"), so a loss subject is never
 * printed as the thing supplied.
 * @param {string} orgName
 * @param {{ name: string, shortName: string }} service
 * @param {string} stateName
 */
export function serviceStateGeographicFaqs(orgName, service, stateName) {
  const place = placeName(stateName);
  const attr = placeAttr(stateName);
  const svc = service.name;
  const work = workPhrase(service.shortName);
  const angle = SERVICE_GEO[service.shortName];
  const records = angle?.records ?? "tax returns, pay and benefit records, and business financial statements as applicable";
  const engagement = angle?.engagement
    ? angle.engagement(records)
    : `A complete engagement typically includes a records request tailored to the claim (${records}), a review of the record and the pleadings, a written statement of assumptions, a report that presents each loss component and its present value, review and rebuttal of any opposing report, and deposition and trial testimony when required. Scope and turnaround are calibrated to the case posture and the governing disclosure framework.`;
  const coverage = angle?.coverage
    ? angle.coverage(attr)
    : `with the analysis sized to the engagement scope and built from the records that drive the claim, with state and local data where published and national series where they are not, each identified in the report.`;
  return [
    {
      question: `Does ${orgName} provide ${work} in ${place}?`,
      answer: `Yes. ${orgName} provides ${work} for attorneys handling matters venued in ${place}, for ${counselSides(service.shortName)}, ${coverage}`,
    },
    {
      question: `What does ${indefiniteArticle(svc)} ${svc} engagement look like for a case venued in ${place}?`,
      answer: engagement,
    },
    {
      // Jurisdiction-neutral and identical on every pillar by design, except
      // where a pillar's disputes are tried in a forum whose own rule fixes
      // the date (the transfer pricing pillar and the Tax Court): the date is
      // set case by case, so the answer explains who sets it and how the
      // engagement is sized to it. "${attr} trial courts" rather than "state
      // court" so the District and the territories read correctly.
      question: `When is expert disclosure due for a case venued in ${place}?`,
      answer: angle?.disclosure
        ? angle.disclosure(orgName, place, attr)
        : `Expert disclosure in ${place} is scheduled case by case: in the ${attr} trial courts by the case management or scheduling order, and in ${federalDistrictCourts(place)} by the federal expert-disclosure framework, under which the written report, the materials considered, and the testimony history are served together. ${orgName} confirms the disclosure date at retention and sizes the records request and turnaround to it; counsel confirms the governing deadline for the case.`,
    },
  ];
}

/**
 * Service x City FAQ. Same service-name rule as the state FAQ.
 * @param {string} orgName
 * @param {{ name: string, shortName: string }} service
 * @param {string} stateName
 * @param {string} cityName
 */
export function serviceCityGeographicFaqs(orgName, service, stateName, cityName) {
  const place = placeName(stateName);
  const cityA = cityAttr(cityName);
  const work = workPhrase(service.shortName);
  const angle = SERVICE_GEO[service.shortName];
  // Wage levels are the subject on the injury, death, household, life-care,
  // and employment pillars; the commercial pillars and rebuttal ask about the
  // records that drive their own number instead.
  const second = angle?.cityFaq
    ? angle.cityFaq(cityName, cityA, place)
    : {
        question: `How are ${cityA} wage levels and cost of living handled in the analysis?`,
        answer: `Earnings and household services are measured against the plaintiff's own records and against wage data for the ${cityA} area, with data for ${place} as a whole used only where a local figure is unavailable and only with the substitution stated. The source behind every figure is documented so the loss can be traced and tested.`,
      };
  return [
    {
      question: `Does ${orgName} provide ${work} in ${cityName}, ${place}?`,
      answer: `Yes. ${orgName} provides ${work} for attorneys handling matters venued in ${cityName}, ${place}, for ${counselSides(service.shortName)}.`,
    },
    second,
    {
      question: `What deliverables are available for a case venued in ${cityName}?`,
      answer: angle?.deliverables
        ? angle.deliverables(orgName)
        : `${orgName} provides full economic damages reports, preliminary damages estimates for settlement evaluation, reviews and rebuttals of opposing economic reports, and deposition and trial testimony, sized to both trial-track and settlement matters. The appropriate deliverable depends on case posture.`,
    },
  ];
}
