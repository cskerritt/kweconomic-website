// Page copy for the location-only cities (City.locationOnly). Every paragraph is built from that city's own
// facts (location-facts.ts, labor/location-labor.ts); the shared wording is kept to the minimum so that no two
// of these pages read as one page with the names swapped. No figures in prose: comparisons only.
import { locationFacts, type LocationFact } from "./location-facts";
import { getLocationLabor, LOCATION_LABOR_YEAR, NATIONAL_LABOR } from "./labor/location-labor";
import { refsToSources } from "./references";

export const getLocationFact = (stateSlug: string, citySlug: string): LocationFact | undefined =>
  locationFacts.find((f) => f.state === stateSlug && f.slug === citySlug);

const list = (a: string[]) => (a.length < 3 ? a.join(" and ") : `${a.slice(0, -1).join(", ")}, and ${a[a.length - 1]}`);
const compare = (area: number, nation: number, tolerance: number) =>
  Math.abs(area - nation) <= tolerance ? "close to" : area > nation ? "above" : "below";

export function locationContent(fact: LocationFact) {
  const labor = getLocationLabor(fact.cbsa)!;
  const wage = compare(labor.medianHourlyWage, NATIONAL_LABOR.medianHourlyWage, NATIONAL_LABOR.medianHourlyWage * 0.02);
  const jobless = compare(labor.unemploymentRate, NATIONAL_LABOR.unemploymentRate, 0.2);
  const groups = labor.concentrated.map((g) => g.label);
  const siblings = locationFacts.filter((f) => f.cbsa === fact.cbsa && f.slug !== fact.slug).map((f) => f.city);
  const federal = `the ${fact.district}${fact.division ? `, ${fact.division}` : ""}`;

  const answer = `A state court civil case arising in ${fact.city} is ordinarily a matter for ${fact.court}, and the federal court for ${fact.county} is ${federal}.`;
  const courts = [
    fact.otherCounties.length
      ? `${fact.city} extends beyond ${fact.county} into ${list(fact.otherCounties)}, so confirm the county of the event or filing before naming the state court or the federal division.`
      : "",
    fact.divisionCounties
      ? `By statute that ${fact.division ? "division" : "district"} takes in ${fact.divisionCounties}.`
      : "",
    `The statute places federal court at ${fact.heldAt}.`,
  ].filter(Boolean).join(" ");
  const area = `BLS reports wages and unemployment for ${fact.city} as part of the ${fact.msaName} metropolitan area, which is made up of ${fact.metroCounties.join("; ")}.${siblings.length ? ` ${list(siblings)} shares this wage area.` : ""}`;
  const rows = [
    { measure: "Median hourly wage, all occupations", reading: `${wage} the national median` },
    { measure: "Annual average unemployment rate", reading: `${jobless} the national rate` },
    { measure: "Occupation groups with a larger share of jobs than nationally", reading: groups.length ? list(groups) : "none stands out" },
  ];
  const difference = `In ${LOCATION_LABOR_YEAR} the area median wage was ${wage} the national median and unemployment was ${jobless} the national rate. ${
    groups.length
      ? `Jobs in ${list(groups)} occupations made up a noticeably larger share of employment than in the country as a whole.`
      : "No major occupation group stood out from the national mix."
  }`;
  const faqs = [
    { question: `Which courts hear a damages case arising in ${fact.city}?`, answer: `${answer} Venue in a particular matter is a question for counsel.` },
    { question: `Which counties make up the wage area for ${fact.city}?`, answer: `The ${fact.msaName} metropolitan area: ${fact.metroCounties.join("; ")}.` },
    { question: `How does the labor market around ${fact.city} differ from the national one?`, answer: difference },
  ];
  const use = groups.length
    ? `A claim involving ${groups[0]} work can be checked against area data for that occupation, while the starting point remains the person's own earnings records.`
    : "The starting point is the person's own earnings records, with area data for the occupation as a check.";
  const sources = refsToSources([fact.courtRef, fact.uscRef, "CENSUS_CBSA_2023", "BLS_OES", "BLS_LAUS"]);
  return { labor, answer, courts, area, rows, use, faqs, sources };
}
