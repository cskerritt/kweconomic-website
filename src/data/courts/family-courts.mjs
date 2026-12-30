// The courts that hear a divorce in each state, the District, and each
// territory, and nothing else: not the general civil courts beside them, nor a
// family court that hears support and custody but cannot grant a divorce (New
// York's). Checked against each judiciary's own pages in October 2026.
// `where` is set on a court that exists, or hears divorce, only in some
// counties or parishes; `phrase` replaces the court's name in a sentence
// where the full name would repeat the place. Plain .mjs because
// geo-prose.mjs, which the build scripts also load, names the same courts.

const one = (name, description) => ({ courts: [{ name, description }] });
const GENERAL = "General jurisdiction trial court; hears divorce and other family matters";
const FAMILY = "Hears divorce and other family matters";
const FAMILY_PART = "The part of the general trial court that hears divorce and other family matters";

/** @type {Record<string, { courts: { name: string, description: string, where?: string, phrase?: string }[] }>} */
export const DIVORCE_COURTS = {
  alabama: one("Circuit Court", GENERAL),
  alaska: one("Superior Court", GENERAL),
  arizona: one("Superior Court", GENERAL),
  arkansas: one("Circuit Court", GENERAL),
  california: one("Superior Court", GENERAL),
  colorado: one("District Court", GENERAL),
  connecticut: one("Superior Court", GENERAL),
  delaware: one("Family Court", FAMILY),
  "district-of-columbia": one("Family Court of the Superior Court of the District of Columbia", FAMILY_PART),
  florida: one("Circuit Court", GENERAL),
  georgia: one("Superior Court", GENERAL),
  hawaii: one("Family Court", "Division of the circuit court; hears divorce and other family matters"),
  idaho: one("Magistrate Division of the District Court", "Hears family law cases, including divorce, child custody and child support"),
  illinois: one("Circuit Court", GENERAL),
  indiana: { courts: [{ name: "Circuit Court", description: GENERAL }, { name: "Superior Court", description: GENERAL }] },
  iowa: one("District Court", GENERAL),
  kansas: one("District Court", GENERAL),
  kentucky: {
    courts: [
      { name: "Circuit Court", description: GENERAL },
      { name: "Family Court", description: "Division of Circuit Court; hears divorce in the counties that have one", where: "in the counties that have one" },
    ],
  },
  louisiana: {
    courts: [
      { name: "District Court", description: GENERAL },
      { name: "Family Court of East Baton Rouge Parish", description: "Hears divorce in East Baton Rouge Parish only", where: "in East Baton Rouge Parish", phrase: "parish Family Court", county: "East Baton Rouge Parish" },
    ],
  },
  maine: one("District Court", "Hears divorce and other family matters, with civil and criminal cases"),
  maryland: one("Circuit Court", GENERAL),
  massachusetts: one("Probate and Family Court", FAMILY),
  michigan: one("Family Division of Circuit Court", FAMILY_PART),
  minnesota: one("District Court", GENERAL),
  mississippi: one("Chancery Court", "Equity court; hears divorce, separate maintenance, custody and other domestic matters"),
  missouri: one("Circuit Court", GENERAL),
  montana: one("District Court", GENERAL),
  nebraska: one("District Court", GENERAL),
  nevada: one("District Court", "General jurisdiction trial court; hears divorce, through its family division in Clark and Washoe counties"),
  "new-hampshire": one("Circuit Court, Family Division", FAMILY),
  "new-jersey": one("Superior Court, Chancery Division, Family Part", FAMILY_PART),
  "new-mexico": one("District Court", GENERAL),
  "new-york": one("Supreme Court", "General jurisdiction trial court; the only court in New York that hears divorce cases"),
  "north-carolina": one("District Court", "Hears divorce, alimony, child support and the division of marital property"),
  "north-dakota": one("District Court", GENERAL),
  ohio: one("Court of Common Pleas", "Hears divorce, dissolution of marriage and spousal support, through its Domestic Relations Division, which may be combined with other divisions in some counties"),
  oklahoma: one("District Court", GENERAL),
  oregon: one("Circuit Court", GENERAL),
  pennsylvania: one("Court of Common Pleas", GENERAL),
  "rhode-island": one("Family Court", FAMILY),
  "south-carolina": one("Family Court", FAMILY),
  "south-dakota": one("Circuit Court", GENERAL),
  tennessee: {
    courts: [
      { name: "Circuit Court", description: GENERAL },
      { name: "Chancery Court", description: "Equity court; also hears divorce" },
      { name: "General Sessions Court", description: "Hears divorce in some counties", where: "in some counties" },
    ],
  },
  texas: {
    courts: [
      { name: "District Court", description: GENERAL },
      { name: "County Court at Law", description: "Statutory county court; hears divorce in some counties", where: "in some counties" },
    ],
  },
  utah: one("District Court", GENERAL),
  vermont: one("Family Division of the Superior Court", FAMILY_PART),
  virginia: one("Circuit Court", GENERAL),
  washington: one("Superior Court", GENERAL),
  "west-virginia": one("Family Court", FAMILY),
  wisconsin: one("Circuit Court", GENERAL),
  wyoming: one("District Court", GENERAL),
  "puerto-rico": one(
    "Superior Court of the Court of First Instance (Tribunal de Primera Instancia, Sala Superior)",
    "Hears contested divorces; a divorce by agreement may instead be made before a notary",
  ),
  "us-virgin-islands": one("Family Division of the Superior Court of the Virgin Islands", FAMILY_PART),
  guam: one("Superior Court of Guam", GENERAL),
  "american-samoa": one("High Court of American Samoa", "Hears divorce matters"),
  "northern-mariana-islands": one("Family Court of the Superior Court of the Commonwealth of the Northern Mariana Islands", FAMILY_PART),
};

/** The divorce courts of a jurisdiction, or [] for a slug that is not one. */
export function divorceCourts(stateSlug) {
  return DIVORCE_COURTS[stateSlug]?.courts ?? [];
}

/** The courts that hear a divorce arising in one county: a court of a single
 * named parish is the only one listed there and is left out everywhere else. */
export function divorceCourtsIn(stateSlug, county) {
  const all = divorceCourts(stateSlug);
  const local = all.filter((c) => c.county === county);
  return local.length ? local : all.filter((c) => !c.county);
}

/** "the Circuit Court"; "the District Court or, in some counties, the County
 * Court at Law"; "" for an unknown slug. */
export function divorceCourtsPhrase(stateSlug, courts = divorceCourts(stateSlug)) {
  return courts
    .map((c, i) => `${i === 0 ? "" : c.where ? ` or, ${c.where}, ` : " or "}the ${c.phrase ?? c.name}`)
    .join("");
}
