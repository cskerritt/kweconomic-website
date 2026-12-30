// Regex extractors that turn the TypeScript geo data files into the plain
// inputs src/data/geo-prose.mjs expects. Used by scripts/prerender.mjs (which
// cannot import TypeScript) and by src/data/narratives.parity.test.mjs, which
// pins these extractions to the real TS modules so the prerendered shells and
// the hydrated React pages carry identical prose.
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import * as geoProse from "../../src/data/geo-prose.mjs";

/** Split a `[{ stateSlug: "..." , ...}, ...]` data file into per-entry blocks. */
function blocksBy(content, key) {
  return content.split(new RegExp(`(?=\\n\\s*\\{\\s*\\n\\s*${key}:\\s*")`));
}

/** states.ts -> { [slug]: { name, region, population } } */
export function extractStateFacts(srcData) {
  const content = readFileSync(join(srcData, "states.ts"), "utf-8");
  const map = {};
  for (const block of blocksBy(content, "slug")) {
    const slug = block.match(/\bslug:\s*"([^"]+)"/)?.[1];
    if (!slug) continue;
    const population = block.match(/population:\s*(\d+)/)?.[1];
    map[slug] = {
      name: block.match(/\bname:\s*"([^"]+)"/)?.[1] ?? slug,
      region: block.match(/region:\s*"([^"]+)"/)?.[1],
      population: population ? parseInt(population, 10) : undefined,
    };
  }
  return map;
}

// Mirrors selectTrialCourts(courts, "business", 2) in
// src/data/courts/state-courts.ts, the selection the intellectual property
// case type takes (src/data/caseTypes.ts caseTypeCourtSelection): the
// chancery and business courts first, then the general-jurisdiction courts,
// two deep, with no back-fill. narratives.parity.test.mjs pins it to the TS
// selection through the narratives that name the courts.
const GENERAL_JURISDICTION = /general jurisdiction|general civil/i;
const COMMERCIAL = /chancery|business|commercial/i;
const AMOUNT_LIMITED_BUSINESS_COURT = /above a statutory amount/i;
function businessCourtNames(trialCourts, limit = 2) {
  const preferred = trialCourts.filter((c) => COMMERCIAL.test(`${c.name} ${c.description}`) && !AMOUNT_LIMITED_BUSINESS_COURT.test(c.description));
  const general = trialCourts.filter((c) => GENERAL_JURISDICTION.test(c.description) && !preferred.includes(c));
  const picked = [...preferred, ...general].slice(0, limit);
  return (picked.length ? picked : trialCourts.slice(0, limit)).map((c) => c.name);
}

/** courts/state-courts.ts -> { [slug]: { trialCourtName, ipTrialCourtNames, supremeCourt, federalDistrictCount } } */
export function extractStateCourtsMap(srcData) {
  const content = readFileSync(join(srcData, "courts", "state-courts.ts"), "utf-8");
  const map = {};
  for (const block of blocksBy(content, "stateSlug")) {
    const slug = block.match(/stateSlug:\s*"([^"]+)"/)?.[1];
    if (!slug) continue;
    const federalDistricts =
      (block.match(/federalDistricts:\s*\[([\s\S]*?)\]/)?.[1] ?? "").match(/\bname:\s*"/g)?.length ?? 0;
    const trialCourts = [
      ...(block.match(/trialCourts:\s*\[([\s\S]*?)\]/)?.[1] ?? "").matchAll(/\{\s*name:\s*"([^"]+)",\s*description:\s*"([^"]+)"\s*\}/g),
    ].map((m) => ({ name: m[1], description: m[2] }));
    map[slug] = {
      supremeCourt: block.match(/supremeCourt:\s*"([^"]+)"/)?.[1],
      trialCourtName: block.match(/trialCourts:\s*\[\s*\{\s*name:\s*"([^"]+)"/)?.[1],
      ipTrialCourtNames: businessCourtNames(trialCourts),
      federalDistrictCount: federalDistricts,
    };
  }
  return map;
}

/** regulations/state-regs.ts -> { [slug]: { compensationForum, damagesContext } } */
export function extractStateRegsMap(srcData) {
  const content = readFileSync(join(srcData, "regulations", "state-regs.ts"), "utf-8");
  const map = {};
  for (const block of blocksBy(content, "stateSlug")) {
    const slug = block.match(/stateSlug:\s*"([^"]+)"/)?.[1];
    if (!slug) continue;
    map[slug] = {
      compensationForum: block.match(/compensationForum:\s*"([^"]+)"/)?.[1],
      damagesContext: block.match(/damagesContext:\s*"([^"]+)"/)?.[1],
    };
  }
  return map;
}

/** labor/metro-labor.ts -> { ["state/city"]: { topEmployers } } (employer names are prose context only; no rates or wages are extracted). */
export function extractMetroMap(srcData) {
  const content = readFileSync(join(srcData, "labor", "metro-labor.ts"), "utf-8");
  const map = {};
  for (const block of blocksBy(content, "citySlug")) {
    const citySlug = block.match(/citySlug:\s*"([^"]+)"/)?.[1];
    const stateSlug = block.match(/stateSlug:\s*"([^"]+)"/)?.[1];
    if (!citySlug || !stateSlug) continue;
    const employersBlock = block.match(/topEmployers:\s*\[([\s\S]*?)\]/)?.[1] ?? "";
    map[`${stateSlug}/${citySlug}`] = {
      topEmployers: [...employersBlock.matchAll(/"([^"]+)"/g)].map((m) => m[1]),
    };
  }
  return map;
}

/** cities/<state>.ts -> [{ slug, name, county, msaName }] in file order. */
export function extractCityRows(srcData, stateSlug) {
  const content = readFileSync(join(srcData, "cities", `${stateSlug}.ts`), "utf-8");
  const rows = [];
  for (const block of blocksBy(content, "slug")) {
    const slug = block.match(/\bslug:\s*"([^"]+)"/)?.[1];
    if (!slug) continue;
    rows.push({
      slug,
      name: block.match(/\bname:\s*"([^"]+)"/)?.[1] ?? slug,
      county: block.match(/county:\s*"([^"]+)"/)?.[1],
      msaName: block.match(/msaName:\s*"([^"]+)"/)?.[1],
    });
  }
  return rows;
}

/** All city files -> { [stateSlug]: rows } */
export function extractCityDataByState(srcData) {
  const map = {};
  for (const file of readdirSync(join(srcData, "cities"))) {
    if (!file.endsWith(".ts") || file === "index.ts") continue;
    const stateSlug = file.replace(".ts", "");
    map[stateSlug] = extractCityRows(srcData, stateSlug);
  }
  return map;
}

/**
 * The prerender-side data joins. Returns the narrative builders bound to the
 * extracted maps so scripts/prerender.mjs and the parity test exercise the
 * same path.
 */
export function createGeoNarrators(srcData, orgName) {
  const stateFactsMap = extractStateFacts(srcData);
  const stateCourtsMap = extractStateCourtsMap(srcData);
  const stateRegsMap = extractStateRegsMap(srcData);
  const metroMap = extractMetroMap(srcData);

  /** Mirrors getStateNarrative() in src/data/narratives.ts. */
  function buildStateNarrative(state) {
    const facts = stateFactsMap[state.slug] ?? {};
    const courts = stateCourtsMap[state.slug];
    const regs = stateRegsMap[state.slug];
    return geoProse.buildStateNarrative({
      orgName,
      stateName: state.name,
      stateSlug: state.slug,
      region: facts.region,
      population: facts.population,
      trialCourtName: courts?.trialCourtName,
      ipTrialCourtNames: courts?.ipTrialCourtNames ?? [],
      supremeCourt: courts?.supremeCourt,
      federalDistrictCount: courts?.federalDistrictCount ?? 0,
      compensationForum: regs?.compensationForum,
    });
  }

  /** Mirrors getCityNarrative() in src/data/narratives.ts. */
  function buildCityNarrative(state, city) {
    const metro = metroMap[`${state.slug}/${city.slug}`];
    const courts = stateCourtsMap[state.slug];
    return geoProse.buildCityNarrative({
      orgName,
      stateName: state.name,
      stateSlug: state.slug,
      cityName: city.name,
      county: city.county,
      msaName: city.msaName,
      employers: geoProse.majorEmployers(metro?.topEmployers),
      hasMetroData: metro !== undefined,
      trialCourtName: courts?.trialCourtName,
      ipTrialCourtNames: courts?.ipTrialCourtNames ?? [],
    });
  }

  return { buildStateNarrative, buildCityNarrative, stateRegsMap, metroMap };
}
