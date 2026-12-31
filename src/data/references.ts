import type { Source, SourceType } from "./types";

/**
 * Canonical citation registry (single source of truth for every reference that
 * ships on the site's editorial pages).
 *
 * ANTI-FABRICATION LAW
 * --------------------
 * An entry may appear here ONLY if it entered under one of three tiers, recorded
 * in the `tier` field of every entry:
 *
 *   "verified"      (a) One of the pre-verified entries in the audit's
 *                       verified-references.json (DOIs/citations confirmed live).
 *                       The kweconomics.com build (2026-08-27) pruned every entry
 *                       cited only by life-care-planning or vocational content;
 *                       2 remain (the current U.S. life tables and the
 *                       Pennsylvania total-offset decision).
 *   "anchor"        (b) An institutional/legal anchor beyond doubt: Daubert,
 *                       Frye, FRE 702, FRCP 26, BLS program pages, Census ACS.
 *   "live-verified" (c) Confirmed with a live web fetch or browser session while
 *                       building this registry (see the session log). Volumes,
 *                       pages, DOIs, reporter cites, and URLs were each checked
 *                       against an authoritative source before adding.
 *
 * A citation that cannot be backed by one of these tiers is SKIPPED, never
 * approximated. Nothing outside this registry may ship as a reference, and
 * src/data/references.test.ts fails on any registry key that no data file
 * cites (no dead entries).
 *
 * RENDERING CONVENTION
 * --------------------
 * `apa` is the reference text ONLY (period-terminated, no trailing bare URL).
 * The clickable link is `url`; SourcesBlock renders it as a trailing hyperlink.
 * This keeps each reference to exactly one link and avoids showing a DOI/URL
 * twice. Legal materials use a Bluebook-style string in `apa`.
 *
 * HOUSE RULES: objective tone, hyphens only (no em/en dashes; APA page ranges
 * use hyphens here by house rule). Page copy is citation-free: references reach
 * the reader only through SourcesBlock, never as parentheticals in prose.
 *
 * LIVE-CHECK NOTES (2026-08-27): bls.gov, cdc.gov, and justia.com return 403 to
 * non-browser fetches, so those URLs are confirmed in a headless browser
 * session; aaefe.org serves a bot challenge to curl but renders in a browser;
 * the remaining URLs were confirmed HTTP 200 with curl on the date recorded.
 *
 * LIVE-CHECK NOTES (2026-10-05, transfer pricing sources): the eCFR section
 * permalinks (ecfr.gov/current/title-26/section-<n>) return HTTP 200 after
 * eCFR's own redirect to the section's canonical page, and each page's title
 * was matched to the section heading in `apa`; law.cornell.edu, irs.gov, and
 * ustaxcourt.gov returned HTTP 200 with curl and the cited text was read on
 * the page or in the PDF. The OECD DOI resolves through doi.org to the OECD
 * publication page, which serves a bot challenge to curl; its title, date,
 * and DOI were confirmed in a headless browser session and in the Crossref
 * registration record.
 *
 * LIVE-CHECK NOTES (2026-10-06, intellectual property damages sources): every
 * URL below returned HTTP 200 with curl on that date and the cited text was
 * read on the page or in the PDF. The statutes link to the U.S. Code on
 * law.cornell.edu, and each page's title was matched to the section heading
 * in `apa`; the Supreme Court opinions link to law.cornell.edu, whose pages
 * carry the slip opinion, so each U.S. Reports volume and first page was
 * confirmed through CourtListener's citation resolver
 * (courtlistener.com/c/U.S./<vol>/<page>/), which redirected to the named
 * case. The court of appeals and district court opinions decided before
 * 2018 link to the Caselaw Access Project of the Harvard Law School Library
 * (static.case.law), whose metadata confirmed the reporter, volume, first
 * page, court, and decision date of each; the Federal Circuit's 2025 en banc
 * opinion links to the court's own PDF, and its F.4th cite was confirmed
 * through the same resolver. justia.com still blocks non-browser fetches,
 * which is why these entries do not use it. The Uniform Trade Secrets Act
 * links to the Uniform Law Commission's final act page, whose attached PDF
 * (the act with the 1985 amendments and comments) was read; the USPTO pages
 * were read on uspto.gov.
 *
 * LIVE-CHECK NOTES (2026-10-06, intellectual property review fixes): the added
 * statutes (17 U.S.C. 412 and 1502; 28 U.S.C. 1332, 1367, 1400, and 1498)
 * link to LII, returned HTTP 200 with curl, and each page's title was matched
 * to the section heading in `apa`. CSIRO, Exmark (decided January 12, 2018),
 * and Sands, Taylor & Wood link to the Caselaw Access Project, whose pages
 * carry the reporter, court, and decision date, and their cites resolved
 * through CourtListener's citation resolver to the named cases. The three
 * trade secret opinions decided after 2018 link to the U.S. Courts
 * collection on govinfo.gov (the Government Publishing Office), whose PDFs
 * returned HTTP 200 and were read; the Second Circuit's own links are
 * session-bound, so govinfo serves all three. The Texas statute's public
 * page renders the chapter text from the Legislature's statute service,
 * where section 134A.004 and its amendment history were read.
 *
 * LIVE-CHECK NOTES (2026-12-23, national case-type sources): every URL in the
 * group returned HTTP 200 with curl and the cited text was read on the page.
 * The statutes, the federal regulations, the civil rule, and the Supreme
 * Court opinions link to LII; ecfr.gov and dol.gov refused curl that day, so
 * the regulations use LII's copy of the e-CFR and no Department of Labor
 * page is cited. The court of appeals and state opinions link to the
 * Caselaw Access Project, whose metadata confirmed each reporter, first page,
 * court, and decision date. The CISA guide was read on cisa.gov.
 *
 * LIVE-CHECK NOTES (2026-12-24, second group of national case-type sources):
 * the text was fetched that day with curl sending a browser user agent, and the
 * passages relied on were read in the fetched text, not every opinion from end
 * to end. Every URL in the group was requested again that day with curl's own
 * user agent and returned HTTP 200. The opinions link to the Caselaw Access
 * Project, whose metadata confirmed each reporter, first page, court, and
 * decision date, except Sipko v. Koger: the Court's opinion was read in full,
 * and because njcourts.gov returns HTTP 403 to curl the entry links to the
 * copy kept by the Rutgers Law School library, where the syllabus and the
 * marketability passages were checked. The statutes and the acquisition
 * regulation link to the publishers named in their URLs. nysenate.gov and
 * leginfo.legislature.ca.gov also refused curl, so New York's and New Jersey's
 * buyout statutes are described only as far as the cited opinions quote or
 * apply them.
 */

export type ReferenceTier = "verified" | "anchor" | "live-verified";

export interface Reference {
  id: string;
  /** Full APA 7 reference (Bluebook string for legal materials). No trailing URL. */
  apa: string;
  /** Canonical link, rendered by SourcesBlock as a trailing hyperlink. */
  url: string;
  type: SourceType;
  tier: ReferenceTier;
}

const R = (
  id: string,
  tier: ReferenceTier,
  type: SourceType,
  apa: string,
  url: string,
): Reference => ({ id, tier, type, apa, url });

export const REFERENCES: Record<string, Reference> = {
  // Location-only city pages (2026-12-24): federal districts, state trial courts, metro delineation.
  QCEW_48245: R(
    "QCEW_48245",
    "live-verified",
    "gov",
    "U.S. Bureau of Labor Statistics. (2024). Quarterly Census of Employment and Wages, annual averages by industry: Jefferson County, Texas.",
    "https://data.bls.gov/cew/data/api/2024/a/area/48245.csv",
  ),
  QCEW_48309: R(
    "QCEW_48309",
    "live-verified",
    "gov",
    "U.S. Bureau of Labor Statistics. (2024). Quarterly Census of Employment and Wages, annual averages by industry: McLennan County, Texas.",
    "https://data.bls.gov/cew/data/api/2024/a/area/48309.csv",
  ),
  QCEW_48121: R(
    "QCEW_48121",
    "live-verified",
    "gov",
    "U.S. Bureau of Labor Statistics. (2024). Quarterly Census of Employment and Wages, annual averages by industry: Denton County, Texas.",
    "https://data.bls.gov/cew/data/api/2024/a/area/48121.csv",
  ),
  QCEW_48027: R(
    "QCEW_48027",
    "live-verified",
    "gov",
    "U.S. Bureau of Labor Statistics. (2024). Quarterly Census of Employment and Wages, annual averages by industry: Bell County, Texas.",
    "https://data.bls.gov/cew/data/api/2024/a/area/48027.csv",
  ),
  QCEW_48423: R(
    "QCEW_48423",
    "live-verified",
    "gov",
    "U.S. Bureau of Labor Statistics. (2024). Quarterly Census of Employment and Wages, annual averages by industry: Smith County, Texas.",
    "https://data.bls.gov/cew/data/api/2024/a/area/48423.csv",
  ),
  QCEW_48329: R(
    "QCEW_48329",
    "live-verified",
    "gov",
    "U.S. Bureau of Labor Statistics. (2024). Quarterly Census of Employment and Wages, annual averages by industry: Midland County, Texas.",
    "https://data.bls.gov/cew/data/api/2024/a/area/48329.csv",
  ),
  QCEW_48135: R(
    "QCEW_48135",
    "live-verified",
    "gov",
    "U.S. Bureau of Labor Statistics. (2024). Quarterly Census of Employment and Wages, annual averages by industry: Ector County, Texas.",
    "https://data.bls.gov/cew/data/api/2024/a/area/48135.csv",
  ),
  QCEW_48215: R(
    "QCEW_48215",
    "live-verified",
    "gov",
    "U.S. Bureau of Labor Statistics. (2024). Quarterly Census of Employment and Wages, annual averages by industry: Hidalgo County, Texas.",
    "https://data.bls.gov/cew/data/api/2024/a/area/48215.csv",
  ),
  QCEW_48469: R(
    "QCEW_48469",
    "live-verified",
    "gov",
    "U.S. Bureau of Labor Statistics. (2024). Quarterly Census of Employment and Wages, annual averages by industry: Victoria County, Texas.",
    "https://data.bls.gov/cew/data/api/2024/a/area/48469.csv",
  ),
  QCEW_48181: R(
    "QCEW_48181",
    "live-verified",
    "gov",
    "U.S. Bureau of Labor Statistics. (2024). Quarterly Census of Employment and Wages, annual averages by industry: Grayson County, Texas.",
    "https://data.bls.gov/cew/data/api/2024/a/area/48181.csv",
  ),
  QCEW_48167: R(
    "QCEW_48167",
    "live-verified",
    "gov",
    "U.S. Bureau of Labor Statistics. (2024). Quarterly Census of Employment and Wages, annual averages by industry: Galveston County, Texas.",
    "https://data.bls.gov/cew/data/api/2024/a/area/48167.csv",
  ),
  QCEW_48037: R(
    "QCEW_48037",
    "live-verified",
    "gov",
    "U.S. Bureau of Labor Statistics. (2024). Quarterly Census of Employment and Wages, annual averages by industry: Bowie County, Texas.",
    "https://data.bls.gov/cew/data/api/2024/a/area/48037.csv",
  ),
  QCEW_48441: R(
    "QCEW_48441",
    "live-verified",
    "gov",
    "U.S. Bureau of Labor Statistics. (2024). Quarterly Census of Employment and Wages, annual averages by industry: Taylor County, Texas.",
    "https://data.bls.gov/cew/data/api/2024/a/area/48441.csv",
  ),
  QCEW_48451: R(
    "QCEW_48451",
    "live-verified",
    "gov",
    "U.S. Bureau of Labor Statistics. (2024). Quarterly Census of Employment and Wages, annual averages by industry: Tom Green County, Texas.",
    "https://data.bls.gov/cew/data/api/2024/a/area/48451.csv",
  ),
  QCEW_48485: R(
    "QCEW_48485",
    "live-verified",
    "gov",
    "U.S. Bureau of Labor Statistics. (2024). Quarterly Census of Employment and Wages, annual averages by industry: Wichita County, Texas.",
    "https://data.bls.gov/cew/data/api/2024/a/area/48485.csv",
  ),
  QCEW_12033: R(
    "QCEW_12033",
    "live-verified",
    "gov",
    "U.S. Bureau of Labor Statistics. (2024). Quarterly Census of Employment and Wages, annual averages by industry: Escambia County, Florida.",
    "https://data.bls.gov/cew/data/api/2024/a/area/12033.csv",
  ),
  QCEW_12115: R(
    "QCEW_12115",
    "live-verified",
    "gov",
    "U.S. Bureau of Labor Statistics. (2024). Quarterly Census of Employment and Wages, annual averages by industry: Sarasota County, Florida.",
    "https://data.bls.gov/cew/data/api/2024/a/area/12115.csv",
  ),
  QCEW_12071: R(
    "QCEW_12071",
    "live-verified",
    "gov",
    "U.S. Bureau of Labor Statistics. (2024). Quarterly Census of Employment and Wages, annual averages by industry: Lee County, Florida.",
    "https://data.bls.gov/cew/data/api/2024/a/area/12071.csv",
  ),
  QCEW_12105: R(
    "QCEW_12105",
    "live-verified",
    "gov",
    "U.S. Bureau of Labor Statistics. (2024). Quarterly Census of Employment and Wages, annual averages by industry: Polk County, Florida.",
    "https://data.bls.gov/cew/data/api/2024/a/area/12105.csv",
  ),
  QCEW_12127: R(
    "QCEW_12127",
    "live-verified",
    "gov",
    "U.S. Bureau of Labor Statistics. (2024). Quarterly Census of Employment and Wages, annual averages by industry: Volusia County, Florida.",
    "https://data.bls.gov/cew/data/api/2024/a/area/12127.csv",
  ),
  QCEW_12083: R(
    "QCEW_12083",
    "live-verified",
    "gov",
    "U.S. Bureau of Labor Statistics. (2024). Quarterly Census of Employment and Wages, annual averages by industry: Marion County, Florida.",
    "https://data.bls.gov/cew/data/api/2024/a/area/12083.csv",
  ),
  QCEW_12005: R(
    "QCEW_12005",
    "live-verified",
    "gov",
    "U.S. Bureau of Labor Statistics. (2024). Quarterly Census of Employment and Wages, annual averages by industry: Bay County, Florida.",
    "https://data.bls.gov/cew/data/api/2024/a/area/12005.csv",
  ),
  QCEW_06037: R(
    "QCEW_06037",
    "live-verified",
    "gov",
    "U.S. Bureau of Labor Statistics. (2024). Quarterly Census of Employment and Wages, annual averages by industry: Los Angeles County, California.",
    "https://data.bls.gov/cew/data/api/2024/a/area/06037.csv",
  ),
  QCEW_06097: R(
    "QCEW_06097",
    "live-verified",
    "gov",
    "U.S. Bureau of Labor Statistics. (2024). Quarterly Census of Employment and Wages, annual averages by industry: Sonoma County, California.",
    "https://data.bls.gov/cew/data/api/2024/a/area/06097.csv",
  ),
  QCEW_06071: R(
    "QCEW_06071",
    "live-verified",
    "gov",
    "U.S. Bureau of Labor Statistics. (2024). Quarterly Census of Employment and Wages, annual averages by industry: San Bernardino County, California.",
    "https://data.bls.gov/cew/data/api/2024/a/area/06071.csv",
  ),
  QCEW_06111: R(
    "QCEW_06111",
    "live-verified",
    "gov",
    "U.S. Bureau of Labor Statistics. (2024). Quarterly Census of Employment and Wages, annual averages by industry: Ventura County, California.",
    "https://data.bls.gov/cew/data/api/2024/a/area/06111.csv",
  ),
  QCEW_06083: R(
    "QCEW_06083",
    "live-verified",
    "gov",
    "U.S. Bureau of Labor Statistics. (2024). Quarterly Census of Employment and Wages, annual averages by industry: Santa Barbara County, California.",
    "https://data.bls.gov/cew/data/api/2024/a/area/06083.csv",
  ),
  QCEW_06089: R(
    "QCEW_06089",
    "live-verified",
    "gov",
    "U.S. Bureau of Labor Statistics. (2024). Quarterly Census of Employment and Wages, annual averages by industry: Shasta County, California.",
    "https://data.bls.gov/cew/data/api/2024/a/area/06089.csv",
  ),
  QCEW_06053: R(
    "QCEW_06053",
    "live-verified",
    "gov",
    "U.S. Bureau of Labor Statistics. (2024). Quarterly Census of Employment and Wages, annual averages by industry: Monterey County, California.",
    "https://data.bls.gov/cew/data/api/2024/a/area/06053.csv",
  ),
  QCEW_06107: R(
    "QCEW_06107",
    "live-verified",
    "gov",
    "U.S. Bureau of Labor Statistics. (2024). Quarterly Census of Employment and Wages, annual averages by industry: Tulare County, California.",
    "https://data.bls.gov/cew/data/api/2024/a/area/06107.csv",
  ),
  QCEW_53005: R(
    "QCEW_53005",
    "live-verified",
    "gov",
    "U.S. Bureau of Labor Statistics. (2024). Quarterly Census of Employment and Wages, annual averages by industry: Benton County, Washington.",
    "https://data.bls.gov/cew/data/api/2024/a/area/53005.csv",
  ),
  QCEW_17161: R(
    "QCEW_17161",
    "live-verified",
    "gov",
    "U.S. Bureau of Labor Statistics. (2024). Quarterly Census of Employment and Wages, annual averages by industry: Rock Island County, Illinois.",
    "https://data.bls.gov/cew/data/api/2024/a/area/17161.csv",
  ),
  QCEW_37147: R(
    "QCEW_37147",
    "live-verified",
    "gov",
    "U.S. Bureau of Labor Statistics. (2024). Quarterly Census of Employment and Wages, annual averages by industry: Pitt County, North Carolina.",
    "https://data.bls.gov/cew/data/api/2024/a/area/37147.csv",
  ),
  QCEW_37035: R(
    "QCEW_37035",
    "live-verified",
    "gov",
    "U.S. Bureau of Labor Statistics. (2024). Quarterly Census of Employment and Wages, annual averages by industry: Catawba County, North Carolina.",
    "https://data.bls.gov/cew/data/api/2024/a/area/37035.csv",
  ),
  MOS_FORT_HOOD: R(
    "MOS_FORT_HOOD",
    "live-verified",
    "gov",
    "U.S. Department of Defense, Military OneSource. Fort Hood: in-depth overview.",
    "https://installations.militaryonesource.mil/in-depth-overview/fort-hood",
  ),
  MOS_RED_RIVER: R(
    "MOS_RED_RIVER",
    "live-verified",
    "gov",
    "U.S. Department of Defense, Military OneSource. Red River Army Depot: in-depth overview.",
    "https://installations.militaryonesource.mil/in-depth-overview/red-river-army-depot",
  ),
  MOS_DYESS: R(
    "MOS_DYESS",
    "live-verified",
    "gov",
    "U.S. Department of Defense, Military OneSource. Dyess Air Force Base: in-depth overview.",
    "https://installations.militaryonesource.mil/in-depth-overview/dyess-afb",
  ),
  MOS_GOODFELLOW: R(
    "MOS_GOODFELLOW",
    "live-verified",
    "gov",
    "U.S. Department of Defense, Military OneSource. Goodfellow Air Force Base: in-depth overview.",
    "https://installations.militaryonesource.mil/in-depth-overview/goodfellow-afb",
  ),
  MOS_SHEPPARD: R(
    "MOS_SHEPPARD",
    "live-verified",
    "gov",
    "U.S. Department of Defense, Military OneSource. Sheppard Air Force Base: in-depth overview.",
    "https://installations.militaryonesource.mil/in-depth-overview/sheppard-afb",
  ),
  MOS_NAS_PENSACOLA: R(
    "MOS_NAS_PENSACOLA",
    "live-verified",
    "gov",
    "U.S. Department of Defense, Military OneSource. Naval Air Station Pensacola: in-depth overview.",
    "https://installations.militaryonesource.mil/in-depth-overview/naval-air-station-pensacola",
  ),
  MOS_TYNDALL: R(
    "MOS_TYNDALL",
    "live-verified",
    "gov",
    "U.S. Department of Defense, Military OneSource. Tyndall Air Force Base: in-depth overview.",
    "https://installations.militaryonesource.mil/in-depth-overview/tyndall-afb",
  ),
  MOS_ROCK_ISLAND: R(
    "MOS_ROCK_ISLAND",
    "live-verified",
    "gov",
    "U.S. Department of Defense, Military OneSource. Rock Island Arsenal: in-depth overview.",
    "https://installations.militaryonesource.mil/in-depth-overview/rock-island-arsenal",
  ),
  TX_GOV_24: R(
    "TX_GOV_24",
    "live-verified",
    "gov",
    "Texas Government Code, Chapter 24, District Courts. Texas Legislature Online.",
    "https://tcss.legis.texas.gov/resources/GV/htm/GV.24.htm",
  ),
  TX_GOV_25: R(
    "TX_GOV_25",
    "live-verified",
    "gov",
    "Texas Government Code, Chapter 25, Statutory County Courts. Texas Legislature Online.",
    "https://tcss.legis.texas.gov/resources/GV/htm/GV.25.htm",
  ),
  TXED_BEAUMONT: R(
    "TXED_BEAUMONT",
    "live-verified",
    "gov",
    "U.S. District Court, Eastern District of Texas. Beaumont location.",
    "https://www.txed.uscourts.gov/?q=location/beaumont",
  ),
  TXED_SHERMAN: R(
    "TXED_SHERMAN",
    "live-verified",
    "gov",
    "U.S. District Court, Eastern District of Texas. Sherman location.",
    "https://www.txed.uscourts.gov/?q=location/sherman",
  ),
  TXED_TYLER: R(
    "TXED_TYLER",
    "live-verified",
    "gov",
    "U.S. District Court, Eastern District of Texas. Tyler location.",
    "https://www.txed.uscourts.gov/?q=location/tyler",
  ),
  TXED_TEXARKANA: R(
    "TXED_TEXARKANA",
    "live-verified",
    "gov",
    "U.S. District Court, Eastern District of Texas. Texarkana location.",
    "https://www.txed.uscourts.gov/?q=location/texarkana",
  ),
  TXND_ABILENE: R(
    "TXND_ABILENE",
    "live-verified",
    "gov",
    "U.S. District Court, Northern District of Texas. Abilene location.",
    "https://www.txnd.uscourts.gov/location/abilene",
  ),
  TXND_SAN_ANGELO: R(
    "TXND_SAN_ANGELO",
    "live-verified",
    "gov",
    "U.S. District Court, Northern District of Texas. San Angelo location.",
    "https://www.txnd.uscourts.gov/location/san-angelo",
  ),
  TXND_WICHITA_FALLS: R(
    "TXND_WICHITA_FALLS",
    "live-verified",
    "gov",
    "U.S. District Court, Northern District of Texas. Wichita Falls location.",
    "https://www.txnd.uscourts.gov/location/wichita-falls",
  ),
  TXSD_MCALLEN: R(
    "TXSD_MCALLEN",
    "live-verified",
    "gov",
    "U.S. District Court, Southern District of Texas. McAllen office.",
    "https://www.txs.uscourts.gov/offices/mcallen",
  ),
  TXSD_VICTORIA: R(
    "TXSD_VICTORIA",
    "live-verified",
    "gov",
    "U.S. District Court, Southern District of Texas. Victoria office.",
    "https://www.txs.uscourts.gov/offices/victoria",
  ),
  TXSD_GALVESTON: R(
    "TXSD_GALVESTON",
    "live-verified",
    "gov",
    "U.S. District Court, Southern District of Texas. Galveston office.",
    "https://www.txs.uscourts.gov/offices/galveston",
  ),
  TXWD_OFFICES: R(
    "TXWD_OFFICES",
    "live-verified",
    "gov",
    "U.S. District Court, Western District of Texas. Office locations.",
    "https://www.txwd.uscourts.gov/court-information/office-locations/",
  ),
  OPM_FERS: R(
    "OPM_FERS",
    "live-verified",
    "gov",
    "U.S. Office of Personnel Management. FERS information.",
    "https://www.opm.gov/retirement-center/fers-information/",
  ),
  TWU_ABOUT: R(
    "TWU_ABOUT",
    "live-verified",
    "org",
    "Texas Woman's University. About TWU.",
    "https://twu.edu/about-twu/",
  ),
  UT_TYLER: R(
    "UT_TYLER",
    "live-verified",
    "org",
    "The University of Texas at Tyler. About.",
    "https://www.uttyler.edu/about/",
  ),
  PORT_GALVESTON: R(
    "PORT_GALVESTON",
    "live-verified",
    "gov",
    "Port of Galveston. Official website.",
    "https://www.portofgalveston.com/",
  ),
  UTMB_ABOUT: R(
    "UTMB_ABOUT",
    "live-verified",
    "org",
    "University of Texas Medical Branch. About UTMB.",
    "https://www.utmb.edu/about",
  ),
  USC_26_134: R(
    "USC_26_134",
    "live-verified",
    "gov",
    "Internal Revenue Code, certain military benefits, 26 U.S.C. 134. Legal Information Institute.",
    "https://www.law.cornell.edu/uscode/text/26/134",
  ),
  FERES_1950: R(
    "FERES_1950",
    "live-verified",
    "case-law",
    "Feres v. United States, 340 U.S. 135 (1950).",
    "https://www.law.cornell.edu/supremecourt/text/340/135",
  ),
  CFR_49_395_1: R(
    "CFR_49_395_1",
    "live-verified",
    "gov",
    "Hours of service of drivers, scope of rules, 49 C.F.R. 395.1. Legal Information Institute.",
    "https://www.law.cornell.edu/cfr/text/49/395.1",
  ),
  NFCU_PRESS: R(
    "NFCU_PRESS",
    "live-verified",
    "org",
    "Navy Federal Credit Union. Press releases.",
    "https://www.navyfederal.org/about/press-releases.html",
  ),
  FL_26_021: R(
    "FL_26_021",
    "live-verified",
    "gov",
    "Florida Statutes, section 26.021, judicial circuits.",
    "https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0000-0099/0026/Sections/0026.021.html",
  ),
  FL_26_012: R(
    "FL_26_012",
    "live-verified",
    "gov",
    "Florida Statutes, section 26.012, jurisdiction of circuit court.",
    "https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0000-0099/0026/Sections/0026.012.html",
  ),
  FLND_LOCATIONS: R(
    "FLND_LOCATIONS",
    "live-verified",
    "gov",
    "U.S. District Court, Northern District of Florida. Court locations.",
    "https://www.flnd.uscourts.gov/court-info/court-locations",
  ),
  FLMD_LOCATIONS: R(
    "FLMD_LOCATIONS",
    "live-verified",
    "gov",
    "U.S. District Court, Middle District of Florida. Hours and locations.",
    "https://www.flmd.uscourts.gov/locations",
  ),
  FLMD_RULE_104: R(
    "FLMD_RULE_104",
    "live-verified",
    "gov",
    "U.S. District Court, Middle District of Florida. Local Rule 1.04, divisions and place to file.",
    "https://www.flmd.uscourts.gov/local-rules/rule-104-divisions-and-place-file",
  ),
  FL_CIR_12: R(
    "FL_CIR_12",
    "live-verified",
    "gov",
    "Twelfth Judicial Circuit of Florida. Courthouse locations.",
    "https://www.jud12.flcourts.org/",
  ),
  FL_CIR_10: R(
    "FL_CIR_10",
    "live-verified",
    "gov",
    "Tenth Judicial Circuit of Florida. Courthouse locations.",
    "https://www.jud10.flcourts.org/courthouse-locations",
  ),
  FL_CIR_7: R(
    "FL_CIR_7",
    "live-verified",
    "gov",
    "Seventh Judicial Circuit of Florida. Court information.",
    "https://circuit7.org/",
  ),
  FL_CIR_5: R(
    "FL_CIR_5",
    "live-verified",
    "gov",
    "Fifth Judicial Circuit of Florida. Circuit overview.",
    "https://www.circuit5.org/",
  ),
  FL_CIR_14: R(
    "FL_CIR_14",
    "live-verified",
    "gov",
    "Fourteenth Judicial Circuit of Florida. Courthouse locations.",
    "https://jud14.flcourts.org/",
  ),
  VOLUSIA_CLERK: R(
    "VOLUSIA_CLERK",
    "live-verified",
    "gov",
    "Volusia County Clerk of the Circuit Court. Offices.",
    "https://www.clerk.org/",
  ),
  NHC_IAN: R(
    "NHC_IAN",
    "live-verified",
    "gov",
    "Bucci, L., Alaka, L., Hagen, A., Delgado, S., & Beven, J. National Hurricane Center tropical cyclone report: Hurricane Ian (AL092022).",
    "https://www.nhc.noaa.gov/data/tcr/AL092022_Ian.pdf",
  ),
  NWS_MICHAEL: R(
    "NWS_MICHAEL",
    "live-verified",
    "gov",
    "National Weather Service Tallahassee. Hurricane Michael, October 10, 2018.",
    "https://www.weather.gov/tae/20181010_Michael",
  ),
  FDEP_PHOSPHATE: R(
    "FDEP_PHOSPHATE",
    "live-verified",
    "gov",
    "Florida Department of Environmental Protection. Phosphate.",
    "https://floridadep.gov/water/mining-mitigation/content/phosphate",
  ),
  DAYTONA_EVENTS: R(
    "DAYTONA_EVENTS",
    "live-verified",
    "org",
    "Daytona Beach Area Convention and Visitors Bureau. Events.",
    "https://www.daytonabeach.com/events/",
  ),
  ERAU_ABOUT: R(
    "ERAU_ABOUT",
    "live-verified",
    "org",
    "Embry-Riddle Aeronautical University. About.",
    "https://erau.edu/about",
  ),
  CALTECH_ABOUT: R(
    "CALTECH_ABOUT",
    "live-verified",
    "org",
    "California Institute of Technology. About Caltech.",
    "https://www.caltech.edu/about",
  ),
  JPL_SITE: R(
    "JPL_SITE",
    "live-verified",
    "gov",
    "NASA Jet Propulsion Laboratory. Site information.",
    "https://www.jpl.nasa.gov/",
  ),
  LASC_FILING_LOCATOR: R(
    "LASC_FILING_LOCATOR",
    "live-verified",
    "gov",
    "Superior Court of California, County of Los Angeles. Filing Court Locator.",
    "https://www.lacourt.ca.gov/filinglocatornet/ui/filingsearch.aspx?CaseTypeCode=CIV",
  ),
  CACD_LOCATIONS: R(
    "CACD_LOCATIONS",
    "live-verified",
    "gov",
    "U.S. District Court, Central District of California. Locations.",
    "https://www.cacd.uscourts.gov/locations",
  ),
  CA_WAGE_ORDER_14: R(
    "CA_WAGE_ORDER_14",
    "live-verified",
    "gov",
    "California Code of Regulations, title 8, section 11140, agricultural occupations. Legal Information Institute.",
    "https://www.law.cornell.edu/regulations/california/8-CCR-11140",
  ),
  SONOMA_CIVIL: R(
    "SONOMA_CIVIL",
    "live-verified",
    "gov",
    "Superior Court of California, County of Sonoma. Civil division.",
    "https://sonoma.courts.ca.gov/divisions/civil",
  ),
  CAND_LOCAL_RULES: R(
    "CAND_LOCAL_RULES",
    "live-verified",
    "gov",
    "U.S. District Court, Northern District of California. Civil Local Rules, Rule 3-2.",
    "https://cand.uscourts.gov/rules-forms-fees/local-rules/civil-local-rules",
  ),
  CAND_LOCATIONS: R(
    "CAND_LOCATIONS",
    "live-verified",
    "gov",
    "U.S. District Court, Northern District of California. Court locations.",
    "https://cand.uscourts.gov/about-court/court-locations",
  ),
  SBSC_LOCATIONS: R(
    "SBSC_LOCATIONS",
    "live-verified",
    "gov",
    "Superior Court of California, County of San Bernardino. Courthouse locations.",
    "https://sanbernardino.courts.ca.gov/locations",
  ),
  VENTURA_LOCATIONS: R(
    "VENTURA_LOCATIONS",
    "live-verified",
    "gov",
    "Superior Court of California, County of Ventura. Courthouse locations.",
    "https://ventura.courts.ca.gov/locations",
  ),
  SBARB_LOCATIONS: R(
    "SBARB_LOCATIONS",
    "live-verified",
    "gov",
    "Superior Court of California, County of Santa Barbara. Courthouse locations.",
    "https://www.santabarbara.courts.ca.gov/general-information/locations-contact-info",
  ),
  SHASTA_LOCATIONS: R(
    "SHASTA_LOCATIONS",
    "live-verified",
    "gov",
    "Superior Court of California, County of Shasta. Courthouse locations.",
    "https://shasta.courts.ca.gov/locations",
  ),
  MONTEREY_LOCATIONS: R(
    "MONTEREY_LOCATIONS",
    "live-verified",
    "gov",
    "Superior Court of California, County of Monterey. Courthouse locations.",
    "https://www.monterey.courts.ca.gov/locations",
  ),
  TULARE_LOCATIONS: R(
    "TULARE_LOCATIONS",
    "live-verified",
    "gov",
    "Superior Court of California, County of Tulare. Courthouse locations.",
    "https://www.tulare.courts.ca.gov/locations",
  ),
  VENTURA_CIVIL: R(
    "VENTURA_CIVIL",
    "live-verified",
    "gov",
    "Superior Court of California, County of Ventura. Civil division.",
    "https://ventura.courts.ca.gov/divisions/civil",
  ),
  SBARB_ANACAPA: R(
    "SBARB_ANACAPA",
    "live-verified",
    "gov",
    "Superior Court of California, County of Santa Barbara. Anacapa Division.",
    "https://www.santabarbara.courts.ca.gov/location/santa-barbara-anacapa-division",
  ),
  PORT_HUENEME: R(
    "PORT_HUENEME",
    "live-verified",
    "gov",
    "Port of Hueneme. Official website.",
    "https://www.portofhueneme.org/",
  ),
  CAED_LOCAL_RULES: R(
    "CAED_LOCAL_RULES",
    "live-verified",
    "gov",
    "U.S. District Court, Eastern District of California. Local Rules (effective February 23, 2026).",
    "https://www.caed.uscourts.gov/caednew/assets/File/EDCA%20LOCAL%20RULES%20EFF_%2002-23-26.pdf",
  ),
  CAED_JURISDICTION: R(
    "CAED_JURISDICTION",
    "live-verified",
    "gov",
    "U.S. District Court, Eastern District of California. Court jurisdiction.",
    "https://www.caed.uscourts.gov/caednew/index.cfm/jury-info/court-jurisdiction/",
  ),
  HANFORD_CLEANUP: R(
    "HANFORD_CLEANUP",
    "live-verified",
    "gov",
    "U.S. Department of Energy, Hanford Site. About Hanford cleanup.",
    "https://www.hanford.gov/page.cfm/AboutHanfordCleanup",
  ),
  RCW_2_08_064: R(
    "RCW_2_08_064",
    "live-verified",
    "gov",
    "Revised Code of Washington, section 2.08.064, superior court judges.",
    "https://app.leg.wa.gov/rcw/default.aspx?cite=2.08.064",
  ),
  RCW_51_32_187: R(
    "RCW_51_32_187",
    "live-verified",
    "gov",
    "Revised Code of Washington, section 51.32.187, exposed workers.",
    "https://app.leg.wa.gov/rcw/default.aspx?cite=51.32.187",
  ),
  WAED_RICHLAND: R(
    "WAED_RICHLAND",
    "live-verified",
    "gov",
    "U.S. District Court, Eastern District of Washington. Richland.",
    "https://www.waed.uscourts.gov/locations/richland",
  ),
  ILCD_ROCK_ISLAND: R(
    "ILCD_ROCK_ISLAND",
    "live-verified",
    "gov",
    "U.S. District Court, Central District of Illinois. Rock Island court location.",
    "https://www.ilcd.uscourts.gov/court-info/court-locations/rock-island",
  ),
  ECU_HEALTH: R(
    "ECU_HEALTH",
    "live-verified",
    "org",
    "ECU Health. About us.",
    "https://www.ecuhealth.org/about-us/",
  ),
  NC_SUPERIOR: R(
    "NC_SUPERIOR",
    "live-verified",
    "gov",
    "North Carolina Judicial Branch. Superior court.",
    "https://www.nccourts.gov/courts/superior-court",
  ),
  NC_PITT: R(
    "NC_PITT",
    "live-verified",
    "gov",
    "North Carolina Judicial Branch. Pitt County Courthouse.",
    "https://www.nccourts.gov/locations/pitt-county/pitt-county-courthouse",
  ),
  NCED_HOME: R(
    "NCED_HOME",
    "live-verified",
    "gov",
    "U.S. District Court, Eastern District of North Carolina. Court information.",
    "https://www.nced.uscourts.gov/",
  ),
  USC_28_124: R(
    "USC_28_124",
    "verified",
    "gov",
    "Judicial Code, district court organization, 28 U.S.C. 124. Legal Information Institute.",
    "https://www.law.cornell.edu/uscode/text/28/124",
  ),
  USC_28_84: R(
    "USC_28_84",
    "verified",
    "gov",
    "Judicial Code, district court organization, 28 U.S.C. 84. Legal Information Institute.",
    "https://www.law.cornell.edu/uscode/text/28/84",
  ),
  USC_28_113: R(
    "USC_28_113",
    "verified",
    "gov",
    "Judicial Code, district court organization, 28 U.S.C. 113. Legal Information Institute.",
    "https://www.law.cornell.edu/uscode/text/28/113",
  ),
  USC_28_93: R(
    "USC_28_93",
    "verified",
    "gov",
    "Judicial Code, district court organization, 28 U.S.C. 93. Legal Information Institute.",
    "https://www.law.cornell.edu/uscode/text/28/93",
  ),
  COURT_ILLINOIS: R(
    "COURT_ILLINOIS",
    "verified",
    "gov",
    "Illinois Courts. (n.d.). Circuit court.",
    "https://www.illinoiscourts.gov/courts/circuit-court/",
  ),
  CENSUS_CBSA_2023: R(
    "CENSUS_CBSA_2023",
    "verified",
    "gov",
    "U.S. Census Bureau. (2023). Core based statistical areas delineation file.",
    "https://www.census.gov/geographies/reference-files/time-series/demo/metro-micro/delineation-files.html",
  ),
  // ---------------------------------------------------------------------------
  // TIER (a) VERIFIED - surviving canonical entries from verified-references.json
  // ---------------------------------------------------------------------------
  NCHS_LIFE_TABLES: R(
    "NCHS_LIFE_TABLES",
    "verified",
    "gov",
    "Arias, E., Xu, J., & Kochanek, K. D. (2025). United States life tables, 2023. National Vital Statistics Reports, 74(6), 1-63. National Center for Health Statistics.",
    "https://doi.org/10.15620/cdc/174591",
  ),
  KACZKOWSKI_V_BOLUBASZ: R(
    "KACZKOWSKI_V_BOLUBASZ",
    "verified",
    "case-law",
    "Kaczkowski v. Bolubasz, 491 Pa. 561, 421 A.2d 1027 (1980).",
    "https://law.justia.com/cases/pennsylvania/supreme-court/1980/491-pa-561-0.html",
  ),

  // ---------------------------------------------------------------------------
  // TIER (b) ANCHOR - institutional/legal anchors beyond doubt
  // ---------------------------------------------------------------------------
  // Legal anchors
  DAUBERT: R(
    "DAUBERT",
    "anchor",
    "case-law",
    "Daubert v. Merrell Dow Pharmaceuticals, Inc., 509 U.S. 579 (1993).",
    "https://supreme.justia.com/cases/federal/us/509/579/",
  ),
  FRYE: R(
    "FRYE",
    "anchor",
    "case-law",
    "Frye v. United States, 293 F. 1013 (D.C. Cir. 1923).",
    "https://static.case.law/f/293/html/1013-01.html",
  ),
  // Public credential authorities. Static links from the reviewed source list.
  FJC_DAMAGE_GUIDE_3E: R(
    "FJC_DAMAGE_GUIDE_3E",
    "anchor",
    "gov",
    "Federal Judicial Center. (2011). Reference guide on estimation of economic damages. In Reference manual on scientific evidence (3rd ed.).",
    "https://www.fjc.gov/sites/default/files/2012/SciMan3D10.pdf",
  ),
  AAEFE_BYLAWS_2021: R(
    "AAEFE_BYLAWS_2021",
    "anchor",
    "org",
    "American Academy of Economic and Financial Experts. (2021). Bylaws.",
    "https://aaefe.org/wp-content/uploads/2023/06/AAEFE_Bylaws_2021.pdf",
  ),
  AAEFE_ABOUT: R(
    "AAEFE_ABOUT",
    "anchor",
    "org",
    "American Academy of Economic and Financial Experts. (n.d.). About AAEFE.",
    "https://aaefe.org/about-aaefe/",
  ),
  WHARTON_PROGRAMS: R(
    "WHARTON_PROGRAMS",
    "anchor",
    "org",
    "University of Pennsylvania, The Wharton School. (n.d.). Doctoral programs. Facts and dates.",
    "https://doctoral-inside.wharton.upenn.edu/facts-dates/",
  ),
  PENN_ECON_PHD: R(
    "PENN_ECON_PHD",
    "anchor",
    "org",
    "University of Pennsylvania. (n.d.). Economics, PhD. Graduate catalog.",
    "https://catalog.upenn.edu/graduate/programs/economics-phd/",
  ),
  FRE_702: R(
    "FRE_702",
    "anchor",
    "case-law",
    "Fed. R. Evid. 702.",
    "https://www.law.cornell.edu/rules/fre/rule_702",
  ),
  FRCP_26: R(
    "FRCP_26",
    "anchor",
    "case-law",
    "Fed. R. Civ. P. 26.",
    "https://www.law.cornell.edu/rules/frcp/rule_26",
  ),
  // December 25, 2026. The publisher lists pages 749-830. Its chapter and
  // the NCBI Bookshelf text (NBK621604) identify the guide and its authors.
  NASEM_ECONOMIC_DAMAGES_2025: R(
    "NASEM_ECONOMIC_DAMAGES_2025",
    "live-verified",
    "org",
    "Allen, M. A., Brain, C., & Lacerda, F. (2025). Reference guide on estimation of economic damages. In National Academies of Sciences, Engineering, and Medicine and Federal Judicial Center, Reference manual on scientific evidence (4th ed., pp. 749-830). The National Academies Press.",
    "https://www.nationalacademies.org/read/26919/chapter/10",
  ),
  // BLS program pages (browser-confirmed; bls.gov blocks non-browser fetches)
  BLS_CPS: R(
    "BLS_CPS",
    "anchor",
    "gov",
    "U.S. Bureau of Labor Statistics. (n.d.). Current Population Survey (CPS). U.S. Department of Labor.",
    "https://www.bls.gov/cps/",
  ),
  BLS_OES: R(
    "BLS_OES",
    "anchor",
    "gov",
    "U.S. Bureau of Labor Statistics. (n.d.). Occupational Employment and Wage Statistics (OEWS). U.S. Department of Labor.",
    "https://www.bls.gov/oes/",
  ),
  BLS_ECEC: R(
    "BLS_ECEC",
    "anchor",
    "gov",
    "U.S. Bureau of Labor Statistics. (n.d.). Employer Costs for Employee Compensation (ECEC). U.S. Department of Labor.",
    "https://www.bls.gov/ecec/",
  ),
  BLS_ATUS: R(
    "BLS_ATUS",
    "anchor",
    "gov",
    "U.S. Bureau of Labor Statistics. (n.d.). American Time Use Survey (ATUS). U.S. Department of Labor.",
    "https://www.bls.gov/tus/",
  ),
  BLS_CEX: R(
    "BLS_CEX",
    "anchor",
    "gov",
    "U.S. Bureau of Labor Statistics. (n.d.). Consumer Expenditure Surveys (CE). U.S. Department of Labor.",
    "https://www.bls.gov/cex/",
  ),
  BLS_ECI: R(
    "BLS_ECI",
    "anchor",
    "gov",
    "U.S. Bureau of Labor Statistics. (n.d.). Employment Cost Index (ECI). U.S. Department of Labor.",
    "https://www.bls.gov/eci/",
  ),
  BLS_CPI: R(
    "BLS_CPI",
    "anchor",
    "gov",
    "U.S. Bureau of Labor Statistics. (n.d.). Consumer Price Index (CPI). U.S. Department of Labor.",
    "https://www.bls.gov/cpi/",
  ),
  BLS_CPI_MEDICAL: R(
    "BLS_CPI_MEDICAL",
    "anchor",
    "gov",
    "U.S. Bureau of Labor Statistics. (n.d.). Consumer Price Index: Medical care [Fact sheet]. U.S. Department of Labor.",
    "https://www.bls.gov/cpi/factsheets/medical-care.htm",
  ),
  // Census
  CENSUS_ACS: R(
    "CENSUS_ACS",
    "anchor",
    "gov",
    "U.S. Census Bureau. (n.d.). American Community Survey (ACS). U.S. Department of Commerce.",
    "https://www.census.gov/programs-surveys/acs",
  ),

  // ---------------------------------------------------------------------------
  // TIER (c) LIVE-VERIFIED - confirmed via web fetch/browser during this build
  // ---------------------------------------------------------------------------
  // Supreme Court (Daubert trilogy siblings + present value)
  KUMHO_TIRE: R(
    "KUMHO_TIRE",
    "live-verified",
    "case-law",
    "Kumho Tire Co. v. Carmichael, 526 U.S. 137 (1999).",
    "https://supreme.justia.com/cases/federal/us/526/137/",
  ),
  GE_JOINER: R(
    "GE_JOINER",
    "live-verified",
    "case-law",
    "General Electric Co. v. Joiner, 522 U.S. 136 (1997).",
    "https://supreme.justia.com/cases/federal/us/522/136/",
  ),
  JONES_LAUGHLIN_PFEIFER: R(
    "JONES_LAUGHLIN_PFEIFER",
    "live-verified",
    "case-law",
    "Jones & Laughlin Steel Corp. v. Pfeifer, 462 U.S. 523 (1983).",
    "https://supreme.justia.com/cases/federal/us/462/523/",
  ),
  // Secondary authority
  RESTATEMENT_TORTS_920A: R(
    "RESTATEMENT_TORTS_920A",
    "live-verified",
    "case-law",
    "Restatement (Second) of Torts sec. 920A (Am. L. Inst. 1979).",
    "https://www.law.cornell.edu/wex/collateral_source_rule",
  ),
  // Federal government program pages
  TREASURY_YIELD: R(
    "TREASURY_YIELD",
    "live-verified",
    "gov",
    "U.S. Department of the Treasury. (n.d.). Daily Treasury par yield curve rates.",
    "https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve",
  ),
  CDC_LIFE_TABLES: R(
    "CDC_LIFE_TABLES",
    "live-verified",
    "gov",
    "National Center for Health Statistics. (n.d.). Life tables. Centers for Disease Control and Prevention. Retrieved August 26, 2026.",
    "https://www.cdc.gov/nchs/products/life_tables.htm",
  ),
  // Peer-reviewed journals. The DOI below was resolved live on 2026-08-27 to
  // the Journal of Forensic Economics volume 22, issue 2 article beginning at
  // page 165 (the extended Markov worklife tables).
  SKOOG_CIECKA_KRUEGER_2011: R(
    "SKOOG_CIECKA_KRUEGER_2011",
    "live-verified",
    "peer-reviewed",
    "Skoog, G. R., Ciecka, J. E., & Krueger, K. V. (2011). The Markov process model of labor force activity: Extended tables of central tendency, shape, percentile points, and bootstrap standard errors. Journal of Forensic Economics, 22(2), 165-229.",
    "https://doi.org/10.5085/jfe.22.2.165",
  ),
  // Professional bodies and standards (forensic economics, accounting,
  // valuation). nafe.net canonicalizes to the bare host; the URLs below are
  // the final (non-redirecting) forms.
  NAFE: R(
    "NAFE",
    "live-verified",
    "org",
    "National Association of Forensic Economics. (n.d.). National Association of Forensic Economics. Retrieved August 27, 2026.",
    "https://nafe.net/",
  ),
  NAFE_ETHICS: R(
    "NAFE_ETHICS",
    "live-verified",
    "org",
    "National Association of Forensic Economics. (n.d.). NAFE's ethics statement. Retrieved August 27, 2026.",
    "https://nafe.net/ethics/",
  ),
  NAFE_JFE: R(
    "NAFE_JFE",
    "live-verified",
    "org",
    "National Association of Forensic Economics. (n.d.). Journal of Forensic Economics. Retrieved August 27, 2026.",
    "https://nafe.net/journal-of-forensic-economics/",
  ),
  AAEFE: R(
    "AAEFE",
    "live-verified",
    "org",
    "American Academy of Economic and Financial Experts. (n.d.). American Academy of Economic and Financial Experts. Retrieved August 27, 2026.",
    "https://aaefe.org/",
  ),
  AAEFE_JLE: R(
    "AAEFE_JLE",
    "live-verified",
    "org",
    "American Academy of Economic and Financial Experts. (n.d.). Journal of Legal Economics. Retrieved August 27, 2026.",
    "https://aaefe.org/journal-of-legal-economics/",
  ),
  AICPA_SSVS1: R(
    "AICPA_SSVS1",
    "live-verified",
    "org",
    "American Institute of Certified Public Accountants. (n.d.). Statement on Standards for Valuation Services (VS Section 100). AICPA & CIMA. Retrieved August 27, 2026.",
    "https://www.aicpa-cima.com/resources/download/statement-on-standards-for-valuation-services-vs-section-100",
  ),
  NACVA_STANDARDS: R(
    "NACVA_STANDARDS",
    "live-verified",
    "org",
    "National Association of Certified Valuators and Analysts. (n.d.). NACVA professional standards and ethics. Retrieved August 27, 2026.",
    "https://www.nacva.com/standards",
  ),
  ACFE: R(
    "ACFE",
    "live-verified",
    "org",
    "Association of Certified Fraud Examiners. (n.d.). Association of Certified Fraud Examiners. Retrieved August 27, 2026.",
    "https://www.acfe.com/",
  ),
  // Transfer pricing primary sources (live-verified 2026-10-05; see the
  // LIVE-CHECK NOTES above). The statute and the Treasury regulations are
  // legal materials, cited Bluebook-style with "sec." in place of the section
  // sign (house rule); the regulations link to the current eCFR text.
  IRC_482: R(
    "IRC_482",
    "live-verified",
    "case-law",
    "26 U.S.C. sec. 482 (allocation of income and deductions among taxpayers).",
    "https://www.law.cornell.edu/uscode/text/26/482",
  ),
  TREAS_REG_1_482_1: R(
    "TREAS_REG_1_482_1",
    "live-verified",
    "case-law",
    "Treas. Reg. sec. 1.482-1 (allocation of income and deductions among taxpayers).",
    "https://www.ecfr.gov/current/title-26/section-1.482-1",
  ),
  TREAS_REG_1_482_3: R(
    "TREAS_REG_1_482_3",
    "live-verified",
    "case-law",
    "Treas. Reg. sec. 1.482-3 (methods to determine taxable income in connection with a transfer of tangible property).",
    "https://www.ecfr.gov/current/title-26/section-1.482-3",
  ),
  TREAS_REG_1_482_4: R(
    "TREAS_REG_1_482_4",
    "live-verified",
    "case-law",
    "Treas. Reg. sec. 1.482-4 (methods to determine taxable income in connection with a transfer of intangible property).",
    "https://www.ecfr.gov/current/title-26/section-1.482-4",
  ),
  TREAS_REG_1_482_5: R(
    "TREAS_REG_1_482_5",
    "live-verified",
    "case-law",
    "Treas. Reg. sec. 1.482-5 (comparable profits method).",
    "https://www.ecfr.gov/current/title-26/section-1.482-5",
  ),
  TREAS_REG_1_482_6: R(
    "TREAS_REG_1_482_6",
    "live-verified",
    "case-law",
    "Treas. Reg. sec. 1.482-6 (profit split method).",
    "https://www.ecfr.gov/current/title-26/section-1.482-6",
  ),
  TREAS_REG_1_482_9: R(
    "TREAS_REG_1_482_9",
    "live-verified",
    "case-law",
    "Treas. Reg. sec. 1.482-9 (methods to determine taxable income in connection with a controlled services transaction).",
    "https://www.ecfr.gov/current/title-26/section-1.482-9",
  ),
  TREAS_REG_1_6662_6: R(
    "TREAS_REG_1_6662_6",
    "live-verified",
    "case-law",
    "Treas. Reg. sec. 1.6662-6 (transactions between persons described in section 482 and net section 482 transfer price adjustments).",
    "https://www.ecfr.gov/current/title-26/section-1.6662-6",
  ),
  TAX_COURT_RULE_143: R(
    "TAX_COURT_RULE_143",
    "live-verified",
    "case-law",
    "Tax Ct. R. Prac. & Proc. 143(g) (expert witness reports).",
    "https://ustaxcourt.gov/files/documents/rule-143.pdf",
  ),
  OECD_TP_GUIDELINES: R(
    "OECD_TP_GUIDELINES",
    "live-verified",
    "org",
    "OECD. (2022). OECD transfer pricing guidelines for multinational enterprises and tax administrations 2022. OECD Publishing.",
    "https://doi.org/10.1787/0e655865-en",
  ),
  IRS_TP_EXAM_PROCESS: R(
    "IRS_TP_EXAM_PROCESS",
    "live-verified",
    "gov",
    "Internal Revenue Service. (2020). Transfer pricing examination process (Publication 5300, Rev. 9-2020). U.S. Department of the Treasury.",
    "https://www.irs.gov/pub/irs-pdf/p5300.pdf",
  ),
  IRS_TP_DOCUMENTATION_FAQS: R(
    "IRS_TP_DOCUMENTATION_FAQS",
    "live-verified",
    "gov",
    "Internal Revenue Service. (n.d.). Transfer pricing documentation best practices frequently asked questions (FAQs). U.S. Department of the Treasury. Retrieved October 5, 2026.",
    "https://www.irs.gov/businesses/international-businesses/transfer-pricing-documentation-best-practices-frequently-asked-questions-faqs",
  ),
  IRS_MAP_OVERVIEW: R(
    "IRS_MAP_OVERVIEW",
    "live-verified",
    "gov",
    "Internal Revenue Service. (n.d.). Overview of the MAP process. U.S. Department of the Treasury. Retrieved October 5, 2026.",
    "https://www.irs.gov/businesses/overview-of-the-map-process",
  ),
  // Rev. Proc. 2015-40, the competent authority procedures; section 10
  // (arbitration) says a case the competent authorities cannot resolve in
  // the treaty's time goes to the panel, the taxpayer's analysis reaches the
  // panel through the U.S. competent authority as the treaty permits, and
  // the determination binds only if the taxpayer accepts it. Read on the
  // Internal Revenue Bulletin page 2026-10-05 (the review fixes); the IRS
  // MAP overview cites the same sections.
  IRS_REV_PROC_2015_40: R(
    "IRS_REV_PROC_2015_40",
    "live-verified",
    "gov",
    "Rev. Proc. 2015-40, 2015-35 I.R.B. 236 (procedures for requesting U.S. competent authority assistance under tax treaties).",
    "https://www.irs.gov/irb/2015-35_IRB#RP-2015-40",
  ),
  IRS_APMA: R(
    "IRS_APMA",
    "live-verified",
    "gov",
    "Internal Revenue Service. (n.d.). Advance Pricing and Mutual Agreement (APMA) Program. U.S. Department of the Treasury. Retrieved October 5, 2026.",
    "https://www.irs.gov/businesses/corporations/apma",
  ),
  // The calendar-year 2025 report, dated March 30, 2026, as listed on the
  // IRS "Annual APA statutory reports" page. Cited for how the methods,
  // tested parties, and ranges are applied in executed agreements; the pages
  // that cite it carry none of its figures.
  IRS_APMA_REPORT_2025: R(
    "IRS_APMA_REPORT_2025",
    "live-verified",
    "gov",
    "Internal Revenue Service. (2026). Announcement and report concerning advance pricing agreements [2025 APMA statutory report]. U.S. Department of the Treasury.",
    "https://www.irs.gov/pub/irs-drop/a-26-08.pdf",
  ),
  // Intellectual property damages primary sources (live-verified 2026-10-06;
  // see the LIVE-CHECK NOTES above). Statutes are cited Bluebook-style with
  // "sec." in place of the section sign (house rule). The pages that cite
  // these entries describe the rules; they carry no award, verdict, or
  // figure from any case.
  PATENT_284: R(
    "PATENT_284",
    "live-verified",
    "case-law",
    "35 U.S.C. sec. 284 (damages).",
    "https://www.law.cornell.edu/uscode/text/35/284",
  ),
  PATENT_286: R(
    "PATENT_286",
    "live-verified",
    "case-law",
    "35 U.S.C. sec. 286 (time limitation on damages).",
    "https://www.law.cornell.edu/uscode/text/35/286",
  ),
  PATENT_287: R(
    "PATENT_287",
    "live-verified",
    "case-law",
    "35 U.S.C. sec. 287 (limitation on damages and other remedies; marking and notice).",
    "https://www.law.cornell.edu/uscode/text/35/287",
  ),
  PATENT_289: R(
    "PATENT_289",
    "live-verified",
    "case-law",
    "35 U.S.C. sec. 289 (additional remedy for infringement of design patent).",
    "https://www.law.cornell.edu/uscode/text/35/289",
  ),
  LANHAM_ACT_1117: R(
    "LANHAM_ACT_1117",
    "live-verified",
    "case-law",
    "15 U.S.C. sec. 1117 (recovery for violation of rights).",
    "https://www.law.cornell.edu/uscode/text/15/1117",
  ),
  COPYRIGHT_504: R(
    "COPYRIGHT_504",
    "live-verified",
    "case-law",
    "17 U.S.C. sec. 504 (remedies for infringement: damages and profits).",
    "https://www.law.cornell.edu/uscode/text/17/504",
  ),
  DTSA_1836: R(
    "DTSA_1836",
    "live-verified",
    "case-law",
    "18 U.S.C. sec. 1836 (civil proceedings).",
    "https://www.law.cornell.edu/uscode/text/18/1836",
  ),
  DTSA_1838: R(
    "DTSA_1838",
    "live-verified",
    "case-law",
    "18 U.S.C. sec. 1838 (construction with other laws).",
    "https://www.law.cornell.edu/uscode/text/18/1838",
  ),
  DTSA_1839: R(
    "DTSA_1839",
    "live-verified",
    "case-law",
    "18 U.S.C. sec. 1839 (definitions).",
    "https://www.law.cornell.edu/uscode/text/18/1839",
  ),
  // Subsection (a): original federal jurisdiction over patent, plant variety,
  // copyright, and trademark claims, exclusive of every state, the District
  // of Columbia, and the territories for patent and copyright claims.
  JURISDICTION_1338: R(
    "JURISDICTION_1338",
    "live-verified",
    "case-law",
    "28 U.S.C. sec. 1338 (patents, plant variety protection, copyrights, mask works, designs, trademarks, and unfair competition).",
    "https://www.law.cornell.edu/uscode/text/28/1338",
  ),
  // Subsection (a)(1): the Federal Circuit hears the appeal in any civil
  // action arising under the patent laws, from every district court,
  // including the territorial courts of Guam, the Virgin Islands, and the
  // Northern Mariana Islands.
  FEDERAL_CIRCUIT_1295: R(
    "FEDERAL_CIRCUIT_1295",
    "live-verified",
    "case-law",
    "28 U.S.C. sec. 1295 (jurisdiction of the United States Court of Appeals for the Federal Circuit).",
    "https://www.law.cornell.edu/uscode/text/28/1295",
  ),
  // The act with the 1985 amendments and the commissioners' comments
  // (UTSA_final_85.pdf, attached to the final act page). Section 3 and its
  // comment: damages for actual loss and unjust enrichment without double
  // counting, a reasonable royalty in lieu of other measures on competent
  // evidence, recovery limited to the period of protection plus any head
  // start, and exemplary damages up to twice the award; sections 2(b), 4, 6,
  // and 7 cover the royalty injunction, fees, the three-year limitation, and
  // the displacement of other tort and restitution claims.
  UNIFORM_TRADE_SECRETS_ACT: R(
    "UNIFORM_TRADE_SECRETS_ACT",
    "live-verified",
    "case-law",
    "Unif. Trade Secrets Act with 1985 Amendments (Unif. L. Comm'n 1985).",
    "https://www.uniformlaws.org/viewdocument/final-act-128?CommunityKey=3a2538fb-e030-4e2d-a9e2-90373dc05792&tab=librarydocuments",
  ),
  USPTO_PATENT_ESSENTIALS: R(
    "USPTO_PATENT_ESSENTIALS",
    "live-verified",
    "gov",
    "U.S. Patent and Trademark Office. (n.d.). Patent essentials. U.S. Department of Commerce. Retrieved October 6, 2026.",
    "https://www.uspto.gov/patents/basics/essentials",
  ),
  USPTO_TRADE_SECRET_POLICY: R(
    "USPTO_TRADE_SECRET_POLICY",
    "live-verified",
    "gov",
    "U.S. Patent and Trademark Office. (n.d.). Trade secret policy. U.S. Department of Commerce. Retrieved October 6, 2026.",
    "https://www.uspto.gov/ip-policy/trade-secret-policy",
  ),
  // The fifteen-factor framework for the hypothetical negotiation (318 F.
  // Supp. at 1120) and the reasonable profit left to the licensee; the
  // Second Circuit modified the royalty and otherwise affirmed.
  GEORGIA_PACIFIC: R(
    "GEORGIA_PACIFIC",
    "live-verified",
    "case-law",
    "Georgia-Pacific Corp. v. United States Plywood Corp., 318 F. Supp. 1116 (S.D.N.Y. 1970), modified and aff'd, 446 F.2d 295 (2d Cir. 1971).",
    "https://static.case.law/f-supp/318/html/1116-01.html",
  ),
  // The four-factor lost profits test (575 F.2d at 1156). Two opinions begin
  // on this page of the reporter; 1152-02 is Panduit.
  PANDUIT: R(
    "PANDUIT",
    "live-verified",
    "case-law",
    "Panduit Corp. v. Stahlin Bros. Fibre Works, Inc., 575 F.2d 1152 (6th Cir. 1978).",
    "https://static.case.law/f2d/575/html/1152-02.html",
  ),
  // Lost profits on the patentee's market share of the infringing sales, a
  // reasonable royalty on the rest.
  STATE_INDUSTRIES_MOR_FLO: R(
    "STATE_INDUSTRIES_MOR_FLO",
    "live-verified",
    "case-law",
    "State Industries, Inc. v. Mor-Flo Industries, Inc., 883 F.2d 1573 (Fed. Cir. 1989).",
    "https://static.case.law/f2d/883/html/1573-01.html",
  ),
  // But-for causation and reasonable, objective foreseeability; lost sales of
  // a competing product the patent does not cover; unpatented items sold with
  // the patented one only where they form a functional unit.
  RITE_HITE: R(
    "RITE_HITE",
    "live-verified",
    "case-law",
    "Rite-Hite Corp. v. Kelley Co., 56 F.3d 1538 (Fed. Cir. 1995) (en banc).",
    "https://static.case.law/f3d/56/html/1538-01.html",
  ),
  // An acceptable noninfringing substitute that was available, though not on
  // the market, during the infringement.
  GRAIN_PROCESSING: R(
    "GRAIN_PROCESSING",
    "live-verified",
    "case-law",
    "Grain Processing Corp. v. American Maize-Products Co., 185 F.3d 1341 (Fed. Cir. 1999).",
    "https://static.case.law/f3d/185/html/1341-01.html",
  ),
  // The analytical method and the hypothetical negotiation (580 F.3d at
  // 1324-25, with validity and infringement assumed); lump-sum and running
  // royalty licenses compared.
  LUCENT_GATEWAY: R(
    "LUCENT_GATEWAY",
    "live-verified",
    "case-law",
    "Lucent Technologies, Inc. v. Gateway, Inc., 580 F.3d 1301 (Fed. Cir. 2009).",
    "https://static.case.law/f3d/580/html/1301-01.html",
  ),
  // The 25 percent rule of thumb held a fundamentally flawed tool and
  // inadmissible under Daubert and the Federal Rules of Evidence.
  UNILOC: R(
    "UNILOC",
    "live-verified",
    "case-law",
    "Uniloc USA, Inc. v. Microsoft Corp., 632 F.3d 1292 (Fed. Cir. 2011).",
    "https://static.case.law/f3d/632/html/1292-01.html",
  ),
  // The smallest salable patent-practicing unit, the entire market value rule
  // as a narrow exception, the hypothetical negotiation dated when the
  // infringement began (apart from the sec. 286 and 287 limits), and a
  // settlement license admitted in error.
  LASERDYNAMICS: R(
    "LASERDYNAMICS",
    "live-verified",
    "case-law",
    "LaserDynamics, Inc. v. Quanta Computer, Inc., 694 F.3d 51 (Fed. Cir. 2012).",
    "https://static.case.law/f3d/694/html/0051-01.html",
  ),
  // En banc, decided May 21, 2025: a damages expert's opinion that lump-sum
  // licenses reflected an agreed per-unit rate was not based on sufficient
  // facts or data under Rule 702(b); the court noted that the 2023 amendment,
  // which clarifies the proponent's burden, did not change the standard.
  ECOFACTOR_GOOGLE: R(
    "ECOFACTOR_GOOGLE",
    "live-verified",
    "case-law",
    "EcoFactor, Inc. v. Google LLC, 137 F.4th 1333 (Fed. Cir. 2025) (en banc).",
    "https://www.cafc.uscourts.gov/opinions-orders/23-1101.OPINION.5-21-2025_2518737.pdf",
  ),
  // Since the 1946 amendment only damages, not the infringer's profits as
  // such, are recoverable for a utility patent; the measure asks what the
  // patentee would have made had the infringer not infringed.
  ARO_MANUFACTURING: R(
    "ARO_MANUFACTURING",
    "live-verified",
    "case-law",
    "Aro Manufacturing Co. v. Convertible Top Replacement Co., 377 U.S. 476 (1964).",
    "https://www.law.cornell.edu/supremecourt/text/377/476",
  ),
  // Sec. 289: the article of manufacture may be the end product or a
  // component of it; total profit is computed on that article.
  SAMSUNG_V_APPLE: R(
    "SAMSUNG_V_APPLE",
    "live-verified",
    "case-law",
    "Samsung Electronics Co. v. Apple Inc., 580 U.S. 53 (2016).",
    "https://www.law.cornell.edu/supremecourt/text/15-777",
  ),
  // Enhanced damages under sec. 284 are discretionary and generally reserved
  // for egregious infringement behavior.
  HALO_ELECTRONICS: R(
    "HALO_ELECTRONICS",
    "live-verified",
    "case-law",
    "Halo Electronics, Inc. v. Pulse Electronics, Inc., 579 U.S. 93 (2016).",
    "https://www.law.cornell.edu/supremecourt/text/14-1513",
  ),
  // Willfulness is not a precondition to a profits award under 15 U.S.C.
  // 1117(a), though the defendant's mental state is a highly important
  // consideration.
  ROMAG_FASTENERS: R(
    "ROMAG_FASTENERS",
    "live-verified",
    "case-law",
    "Romag Fasteners, Inc. v. Fossil, Inc., 590 U.S. 212 (2020).",
    "https://www.law.cornell.edu/supremecourt/text/18-1233",
  ),
  // Decided February 26, 2025: the "defendant's profits" under sec. 1117(a)
  // are the named defendant's own, not those of affiliates that are not
  // parties.
  DEWBERRY_GROUP: R(
    "DEWBERRY_GROUP",
    "live-verified",
    "case-law",
    "Dewberry Group, Inc. v. Dewberry Engineers Inc., 604 U.S. 321 (2025).",
    "https://www.law.cornell.edu/supremecourt/text/23-900",
  ),
  // Sec. 504(b) permits actual damages, in appropriate circumstances, for the
  // fair market value of a license covering the infringing use.
  ON_DAVIS_V_GAP: R(
    "ON_DAVIS_V_GAP",
    "live-verified",
    "case-law",
    "On Davis v. The Gap, Inc., 246 F.3d 152 (2d Cir. 2001).",
    "https://static.case.law/f3d/246/html/0152-01.html",
  ),
  // Corrective advertising as trademark actual damages (added in the pillar
  // stage, live-verified 2026-10-06 on the Caselaw Access Project page and its
  // case metadata: 561 F.2d 1365, 10th Cir., decided September 2, 1977). In a
  // reverse confusion case under the false designation provision and the
  // common law, the court held the owner could recover a reasonable amount
  // equivalent to a corrective advertising campaign it had not yet run,
  // scaled to the markets where it did business and less than dollar for
  // dollar against the infringer's own campaign. The pages that cite it carry
  // none of the case's figures.
  BIG_O_TIRES: R(
    "BIG_O_TIRES",
    "live-verified",
    "case-law",
    "Big O Tire Dealers, Inc. v. Goodyear Tire & Rubber Co., 561 F.2d 1365 (10th Cir. 1977).",
    "https://static.case.law/f2d/561/html/1365-01.html",
  ),
  // Review fixes (live-verified 2026-10-06; see the LIVE-CHECK NOTES above).
  // The forums: a patent or copyright claim against the United States goes to
  // the Court of Federal Claims for reasonable and entire compensation
  // (sec. 1498(a) and (b)); patent venue lies where the defendant resides or
  // has committed acts of infringement and has a regular and established
  // place of business (sec. 1400(b)); state-law claims reach a district court
  // on diverse citizenship (sec. 1332(a)) or as part of the same case or
  // controversy (sec. 1367(a)); the Copyright Claims Board is an alternative
  // forum the parties use voluntarily (17 U.S.C. sec. 1502(a)).
  GOVERNMENT_USE_1498: R(
    "GOVERNMENT_USE_1498",
    "live-verified",
    "case-law",
    "28 U.S.C. sec. 1498 (patent and copyright cases).",
    "https://www.law.cornell.edu/uscode/text/28/1498",
  ),
  PATENT_VENUE_1400: R(
    "PATENT_VENUE_1400",
    "live-verified",
    "case-law",
    "28 U.S.C. sec. 1400 (patents and copyrights, mask works, and designs).",
    "https://www.law.cornell.edu/uscode/text/28/1400",
  ),
  DIVERSITY_1332: R(
    "DIVERSITY_1332",
    "live-verified",
    "case-law",
    "28 U.S.C. sec. 1332 (diversity of citizenship; amount in controversy; costs).",
    "https://www.law.cornell.edu/uscode/text/28/1332",
  ),
  SUPPLEMENTAL_1367: R(
    "SUPPLEMENTAL_1367",
    "live-verified",
    "case-law",
    "28 U.S.C. sec. 1367 (supplemental jurisdiction).",
    "https://www.law.cornell.edu/uscode/text/28/1367",
  ),
  COPYRIGHT_CLAIMS_BOARD_1502: R(
    "COPYRIGHT_CLAIMS_BOARD_1502",
    "live-verified",
    "case-law",
    "17 U.S.C. sec. 1502 (Copyright Claims Board).",
    "https://www.law.cornell.edu/uscode/text/17/1502",
  ),
  // No statutory damages or fees for infringement of an unpublished work
  // begun before registration, or for infringement begun after first
  // publication and before registration unless the work was registered
  // within three months after first publication.
  COPYRIGHT_412: R(
    "COPYRIGHT_412",
    "live-verified",
    "case-law",
    "17 U.S.C. sec. 412 (registration as prerequisite to certain remedies for infringement).",
    "https://www.law.cornell.edu/uscode/text/17/412",
  ),
  // Subsection (b): where willful and malicious misappropriation is proven
  // by clear and convincing evidence, the fact finder may award exemplary
  // damages of up to twice the award under subsection (a). The public page
  // renders the chapter from the Legislature's statute service
  // (tcss.legis.texas.gov/resources/CP/htm/CP.134A.htm), where the section
  // and its 2017 amendment note were read.
  TEXAS_UTSA_134A: R(
    "TEXAS_UTSA_134A",
    "live-verified",
    "case-law",
    "Tex. Civ. Prac. & Rem. Code Ann. sec. 134A.004 (damages).",
    "https://statutes.capitol.texas.gov/Docs/CP/htm/CP.134A.htm",
  ),
  // The rule the Federal Circuit called untenable: that every damages model
  // must begin with the smallest salable patent-practicing unit; licensing
  // negotiations priced on the end product that already apportion to the
  // patent are a reliable starting point.
  CSIRO_CISCO: R(
    "CSIRO_CISCO",
    "live-verified",
    "case-law",
    "Commonwealth Scientific & Industrial Research Organisation v. Cisco Systems, Inc., 809 F.3d 1295 (Fed. Cir. 2015).",
    "https://static.case.law/f3d/809/html/1295-01.html",
  ),
  // Decided January 12, 2018 (on the Caselaw Access Project): apportionment
  // can be done through the royalty base, the royalty rate, or both, and
  // using the accused product as the base and apportioning through the rate
  // is an acceptable methodology.
  EXMARK: R(
    "EXMARK",
    "live-verified",
    "case-law",
    "Exmark Manufacturing Co. v. Briggs & Stratton Power Products Group, LLC, 879 F.3d 1332 (Fed. Cir. 2018).",
    "https://static.case.law/f3d/879/html/1332-01.html",
  ),
  // A Lanham Act award redetermined with a reasonable royalty "as a baseline
  // or starting point" (the principles Judges Cudahy and Ripple joined).
  SANDS_TAYLOR_WOOD: R(
    "SANDS_TAYLOR_WOOD",
    "live-verified",
    "case-law",
    "Sands, Taylor & Wood Co. v. Quaker Oats Co., 978 F.2d 947 (7th Cir. 1992).",
    "https://static.case.law/f2d/978/html/0947-01.html",
  ),
  // Avoided costs under the federal trade secret statute: the Second Circuit
  // allows them as unjust enrichment where the misappropriation injured the
  // owner beyond its actual loss, such as by diminishing the secret's value
  // (68 F.4th at 809-12); the Seventh Circuit agreed (108 F.4th, footnote 10);
  // the Fifth Circuit declined to require that showing and removed the
  // overlap with the injunction instead (slip op. at 25-34). Each opinion
  // links to the copy in the U.S. Courts collection on govinfo.gov, and the
  // F.4th cites were confirmed through CourtListener's citation resolver.
  SYNTEL_TRIZETTO: R(
    "SYNTEL_TRIZETTO",
    "live-verified",
    "case-law",
    "Syntel Sterling Best Shores Mauritius Ltd. v. TriZetto Group, Inc., 68 F.4th 792 (2d Cir. 2023).",
    "https://www.govinfo.gov/content/pkg/USCOURTS-ca2-21-01370/pdf/USCOURTS-ca2-21-01370-0.pdf",
  ),
  MOTOROLA_HYTERA: R(
    "MOTOROLA_HYTERA",
    "live-verified",
    "case-law",
    "Motorola Solutions, Inc. v. Hytera Communications Corp., 108 F.4th 458 (7th Cir. 2024).",
    "https://www.govinfo.gov/content/pkg/USCOURTS-ca7-22-02370/pdf/USCOURTS-ca7-22-02370-0.pdf",
  ),
  CSC_TATA: R(
    "CSC_TATA",
    "live-verified",
    "case-law",
    "Computer Sciences Corp. v. Tata Consultancy Services Ltd., No. 24-10749 (5th Cir. Nov. 21, 2025).",
    "https://www.govinfo.gov/content/pkg/USCOURTS-ca5-24-10749/pdf/USCOURTS-ca5-24-10749-0.pdf",
  ),
  // National case-type sources (live-verified 2026-12-23; see the LIVE-CHECK
  // NOTES above). Trade secret and unfair competition, then business
  // interruption, then wage and hour. The pages that cite these entries carry
  // no figure, award, or outcome from any case.
  // Subsection (a): the civil action for a false designation of origin and for
  // misrepresentation in commercial advertising or promotion.
  LANHAM_ACT_1125: R(
    "LANHAM_ACT_1125",
    "live-verified",
    "case-law",
    "15 U.S.C. sec. 1125 (false designations of origin, false descriptions, and dilution forbidden).",
    "https://www.law.cornell.edu/uscode/text/15/1125",
  ),
  // Under California's version of the uniform act a royalty is available only
  // where neither the owner's loss nor the misappropriator's enrichment can be
  // proved, the example behind the pages' statement that some states allow the
  // royalty only as a fallback.
  CACIQUE_REISER: R(
    "CACIQUE_REISER",
    "live-verified",
    "case-law",
    "Cacique, Inc. v. Robert Reiser & Co., 169 F.3d 619 (9th Cir. 1999).",
    "https://static.case.law/f3d/169/html/0619-01.html",
  ),
  // California's statute voids employee noncompetition agreements unless a
  // statutory exception applies: the example of a state that will not enforce
  // most of them.
  EDWARDS_ARTHUR_ANDERSEN: R(
    "EDWARDS_ARTHUR_ANDERSEN",
    "live-verified",
    "case-law",
    "Edwards v. Arthur Andersen LLP, 44 Cal. 4th 937 (2008).",
    "https://static.case.law/cal-4th/44/html/0937-01.html",
  ),
  // Business interruption policy measuring net income plus continuing normal
  // operating expenses: an insured that would have run a net loss larger than
  // those expenses recovers nothing under that wording (certified question,
  // Tennessee law).
  DNE_CONTINENTAL: R(
    "DNE_CONTINENTAL",
    "live-verified",
    "case-law",
    "Continental Insurance Co. v. DNE Corp., 834 S.W.2d 930 (Tenn. 1992).",
    "https://static.case.law/sw2d/834/html/0930-01.html",
  ),
  // Under the policy's loss provision, pre-loss sales are the strongest evidence
  // of what the business would have done, and make-up sales after reopening are
  // not taken into account (Texas law).
  FINGER_FURNITURE: R(
    "FINGER_FURNITURE",
    "live-verified",
    "case-law",
    "Finger Furniture Co. v. Commonwealth Insurance Co., 404 F.3d 312 (5th Cir. 2005).",
    "https://static.case.law/f3d/404/html/0312-01.html",
  ),
  // The same reading of a materially identical provision where sales after
  // reopening ran above the pre-loss level (Mississippi law).
  CATLIN_IMPERIAL_PALACE: R(
    "CATLIN_IMPERIAL_PALACE",
    "live-verified",
    "case-law",
    "Catlin Syndicate Ltd. v. Imperial Palace of Mississippi, Inc., 600 F.3d 511 (5th Cir. 2010).",
    "https://static.case.law/f3d/600/html/0511-01.html",
  ),
  // The restoration period as the hypothetical time it would reasonably take to
  // repair, rebuild, or replace the store, not the time the surrounding complex
  // takes to rebuild.
  DUANE_READE: R(
    "DUANE_READE",
    "live-verified",
    "case-law",
    "Duane Reade, Inc. v. St. Paul Fire & Marine Insurance Co., 411 F.3d 384 (2d Cir. 2005).",
    "https://static.case.law/f3d/411/html/0384-01.html",
  ),
  // Business interruption and contingent business interruption clauses compared:
  // damage to property the insured uses or operates, against damage to property
  // of a supplier or customer.
  ZURICH_ABM: R(
    "ZURICH_ABM",
    "live-verified",
    "case-law",
    "Zurich American Insurance Co. v. ABM Industries, Inc., 397 F.3d 158 (2d Cir. 2005).",
    "https://static.case.law/f3d/397/html/0158-01.html",
  ),
  // Contingent business interruption and extra expense claims for higher
  // transport and raw material costs after damage to suppliers' property.
  ADM_PHOENIX: R(
    "ADM_PHOENIX",
    "live-verified",
    "case-law",
    "Archer-Daniels-Midland Co. v. Phoenix Assurance Co., 936 F. Supp. 534 (S.D. Ill. 1996).",
    "https://static.case.law/f-supp/936/html/0534-01.html",
  ),
  // Joint guide on ransomware preparation and response: restoration from
  // offline backups, and systems restored in an order set by how critical
  // each is to operations.
  CISA_RANSOMWARE_GUIDE: R(
    "CISA_RANSOMWARE_GUIDE",
    "live-verified",
    "gov",
    "Cybersecurity and Infrastructure Security Agency. (n.d.). #StopRansomware guide. U.S. Department of Homeland Security. Retrieved December 23, 2026.",
    "https://www.cisa.gov/stopransomware/ransomware-guide",
  ),
  // Overtime at one and one-half times the regular rate over forty hours in a
  // workweek, and the payments excluded from the regular rate (subsection (e)).
  FLSA_207: R(
    "FLSA_207",
    "live-verified",
    "case-law",
    "29 U.S.C. sec. 207 (maximum hours).",
    "https://www.law.cornell.edu/uscode/text/29/207",
  ),
  // Subsection (c): the employer's duty to make, keep, and preserve records of
  // wages and hours.
  FLSA_211: R(
    "FLSA_211",
    "live-verified",
    "case-law",
    "29 U.S.C. sec. 211 (collection of data).",
    "https://www.law.cornell.edu/uscode/text/29/211",
  ),
  // Subsection (b): unpaid overtime and an equal amount as liquidated damages,
  // and an action for employees similarly situated that each joins in writing.
  FLSA_216: R(
    "FLSA_216",
    "live-verified",
    "case-law",
    "29 U.S.C. sec. 216 (penalties).",
    "https://www.law.cornell.edu/uscode/text/29/216",
  ),
  // Two years, or three for a willful violation.
  FLSA_255: R(
    "FLSA_255",
    "live-verified",
    "case-law",
    "29 U.S.C. sec. 255 (statute of limitations).",
    "https://www.law.cornell.edu/uscode/text/29/255",
  ),
  // The court's discretion to reduce or withhold liquidated damages where the
  // employer shows good faith and reasonable grounds.
  FLSA_260: R(
    "FLSA_260",
    "live-verified",
    "case-law",
    "29 U.S.C. sec. 260 (liquidated damages).",
    "https://www.law.cornell.edu/uscode/text/29/260",
  ),
  // Regular rate and overtime computation, including salaried and fluctuating
  // hours pay.
  CFR_29_778: R(
    "CFR_29_778",
    "live-verified",
    "case-law",
    "29 C.F.R. pt. 778 (overtime compensation).",
    "https://www.law.cornell.edu/cfr/text/29/part-778",
  ),
  // Hours worked: work suffered or permitted, short rest periods counted, and
  // bona fide meal periods not counted where the employee is relieved of duty.
  CFR_29_785: R(
    "CFR_29_785",
    "live-verified",
    "case-law",
    "29 C.F.R. pt. 785 (hours worked).",
    "https://www.law.cornell.edu/cfr/text/29/part-785",
  ),
  // The payroll and time records an employer must keep.
  CFR_29_516: R(
    "CFR_29_516",
    "live-verified",
    "case-law",
    "29 C.F.R. pt. 516 (records to be kept by employers).",
    "https://www.law.cornell.edu/cfr/text/29/part-516",
  ),
  // Where the employer kept no adequate records, the employees may show the
  // amount and extent of the work as a matter of just and reasonable inference,
  // and the burden shifts to the employer (328 U.S. at 687-88).
  MT_CLEMENS: R(
    "MT_CLEMENS",
    "live-verified",
    "case-law",
    "Anderson v. Mt. Clemens Pottery Co., 328 U.S. 680 (1946).",
    "https://www.law.cornell.edu/supremecourt/text/328/680",
  ),
  // A representative sample may prove hours worked for a class where each member
  // could have relied on it in an individual action.
  TYSON_BOUAPHAKEO: R(
    "TYSON_BOUAPHAKEO",
    "live-verified",
    "case-law",
    "Tyson Foods, Inc. v. Bouaphakeo, 577 U.S. 442 (2016).",
    "https://www.law.cornell.edu/supremecourt/text/14-1146",
  ),
  // A class damages model must measure only the damages attributable to the
  // theory of liability the class pursues.
  COMCAST_BEHREND: R(
    "COMCAST_BEHREND",
    "live-verified",
    "case-law",
    "Comcast Corp. v. Behrend, 569 U.S. 27 (2013).",
    "https://www.law.cornell.edu/supremecourt/text/11-864",
  ),
  // Sampling may be an appropriate means of proof in some wage and hour class
  // actions, but the plan needs expert input, a tolerable margin of error, and
  // room for the employer's individual defenses (California law).
  DURAN_US_BANK: R(
    "DURAN_US_BANK",
    "live-verified",
    "case-law",
    "Duran v. U.S. Bank National Ass'n, 59 Cal. 4th 1 (2014).",
    "https://static.case.law/cal-4th/59/html/0001-01.html",
  ),
  FRCP_23: R(
    "FRCP_23",
    "live-verified",
    "case-law",
    "Fed. R. Civ. P. 23.",
    "https://www.law.cornell.edu/rules/frcp/rule_23",
  ),
  // Post-acquisition disputes (live-verified 2026-12-24). A purchase price
  // true-up is a narrow remedy measured with the accounting principles used
  // before; a challenge to those principles goes to the warranty provisions.
  CHICAGO_BRIDGE: R(
    "CHICAGO_BRIDGE",
    "live-verified",
    "case-law",
    "Chicago Bridge & Iron Co. N.V. v. Westinghouse Electric Co., 166 A.3d 912 (Del. 2017).",
    "https://static.case.law/a3d/166/html/0912-03.html",
  ),
  OSI_SYSTEMS: R(
    "OSI_SYSTEMS",
    "live-verified",
    "case-law",
    "OSI Systems, Inc. v. Instrumentarium Corp., 892 A.2d 1086 (Del. Ch. 2006).",
    "https://static.case.law/a2d/892/html/1086-01.html",
  ),
  WESTMORELAND_ENTECH: R(
    "WESTMORELAND_ENTECH",
    "live-verified",
    "case-law",
    "Westmoreland Coal Co. v. Entech, Inc., 100 N.Y.2d 352 (2003).",
    "https://static.case.law/ny-2d/100/html/0352-01.html",
  ),
  // No implied duty to maximize an earn-out the agreement does not impose.
  WINSHALL_VIACOM: R(
    "WINSHALL_VIACOM",
    "live-verified",
    "case-law",
    "Winshall v. Viacom International Inc., 76 A.3d 808 (Del. 2013).",
    "https://static.case.law/a3d/76/html/0808-01.html",
  ),
  AIRBORNE_SQUID: R(
    "AIRBORNE_SQUID",
    "live-verified",
    "case-law",
    "Airborne Health, Inc. v. Squid Soap, LP, 984 A.2d 126 (Del. Ch. 2009).",
    "https://static.case.law/a2d/984/html/0126-01.html",
  ),
  // New York law: value as warranted less true value at the time of the
  // transaction, without regard to later events.
  MERRILL_ALLEGHENY: R(
    "MERRILL_ALLEGHENY",
    "live-verified",
    "case-law",
    "Merrill Lynch & Co. v. Allegheny Energy, Inc., 500 F.3d 171 (2d Cir. 2007).",
    "https://static.case.law/f3d/500/html/0171-01.html",
  ),
  // The price paid is not by itself proof of the value of the business as
  // represented; a remedy is excluded only by clear contract language.
  INTERIM_SPHERION: R(
    "INTERIM_SPHERION",
    "live-verified",
    "case-law",
    "Interim Healthcare, Inc. v. Spherion Corp., 884 A.2d 513 (Del. Super. Ct. 2005).",
    "https://static.case.law/a2d/884/html/0513-01.html",
  ),
  // The fact of damage must be reasonably certain; the amount can be an estimate.
  SIGA_PHARMATHENE: R(
    "SIGA_PHARMATHENE",
    "live-verified",
    "case-law",
    "SIGA Technologies, Inc. v. PharmAthene, Inc., 132 A.3d 1108 (Del. 2015).",
    "https://static.case.law/a3d/132/html/1108-01.html",
  ),
  // Shareholder oppression and fair value (live-verified 2026-12-24).
  // Delaware: no minority or marketability discount at the shareholder level
  // in an appraisal; the company is valued first, without post-merger events.
  CAVALIER_HARNETT: R(
    "CAVALIER_HARNETT",
    "live-verified",
    "case-law",
    "Cavalier Oil Corp. v. Harnett, 564 A.2d 1137 (Del. 1989).",
    "https://static.case.law/a2d/564/html/1137-01.html",
  ),
  NIXON_BLACKWELL: R(
    "NIXON_BLACKWELL",
    "live-verified",
    "case-law",
    "Nixon v. Blackwell, 626 A.2d 1366 (Del. 1993).",
    "https://static.case.law/a2d/626/html/1366-01.html",
  ),
  DGCL_262: R(
    "DGCL_262",
    "live-verified",
    "case-law",
    "Del. Code Ann. tit. 8, sec. 262 (appraisal rights).",
    "https://delcode.delaware.gov/title8/c001/sc09/index.html",
  ),
  // New Jersey: the oppression statute's buyout provision is quoted in full,
  // and the marketability discount was applied against the oppressing seller.
  BALSAMIDES: R(
    "BALSAMIDES",
    "live-verified",
    "case-law",
    "Balsamides v. Protameen Chemicals, Inc., 160 N.J. 352 (1999).",
    "https://static.case.law/nj/160/html/0352-01.html",
  ),
  LAWSON_MARDON: R(
    "LAWSON_MARDON",
    "live-verified",
    "case-law",
    "Lawson Mardon Wheaton, Inc. v. Smith, 160 N.J. 383 (1999).",
    "https://static.case.law/nj/160/html/0383-01.html",
  ),
  // The Court's latest word: a marketability discount turns on fairness and equity, and was refused here.
  SIPKO_KOGER: R(
    "SIPKO_KOGER",
    "live-verified",
    "case-law",
    "Sipko v. Koger, Inc., 251 N.J. 162 (2022).",
    "https://njlaw.rutgers.edu/courts/supreme/a-74-20.opn.pdf",
  ),
  // New York: no minority discount in an appraisal or an elected buyout; a
  // discount for unmarketability may be applied; fault is not a fair value input.
  FRIEDMAN_BEWAY: R(
    "FRIEDMAN_BEWAY",
    "live-verified",
    "case-law",
    "Friedman v. Beway Realty Corp., 87 N.Y.2d 161 (1995).",
    "https://static.case.law/ny-2d/87/html/0161-01.html",
  ),
  // Franchise and dealership termination (live-verified 2026-12-24).
  // Lost profits or loss of going-concern value, never both for one loss; the
  // jury's award reflected the dealer's failure to seek another line.
  MAY_MARINE: R(
    "MAY_MARINE",
    "live-verified",
    "case-law",
    "C. A. May Marine Supply Co. v. Brunswick Corp., 649 F.2d 1049 (5th Cir. 1981).",
    "https://static.case.law/f2d/649/html/1049-01.html",
  ),
  // Colorado law: lost future profits on top of the sale value lost is a
  // double recovery.
  PROTECTORS_USFG: R(
    "PROTECTORS_USFG",
    "live-verified",
    "case-law",
    "Protectors Insurance Service, Inc. v. U.S. Fidelity & Guaranty Co., 132 F.3d 612 (10th Cir. 1998).",
    "https://static.case.law/f3d/132/html/0612-01.html",
  ),
  // Wisconsin law: damages are normally available, and whether a dealer had to
  // accept reinstatement in mitigation is a question of reasonableness.
  FRIEBURG_VAN_DALE: R(
    "FRIEBURG_VAN_DALE",
    "live-verified",
    "case-law",
    "Frieburg Farm Equipment, Inc. v. Van Dale, Inc., 978 F.2d 395 (7th Cir. 1992).",
    "https://static.case.law/f2d/978/html/0395-01.html",
  ),
  POSTAL_INSTANT_PRESS: R(
    "POSTAL_INSTANT_PRESS",
    "live-verified",
    "case-law",
    "Postal Instant Press, Inc. v. Sealy, 43 Cal. App. 4th 1704 (1996).",
    "https://static.case.law/cal-app-4th/43/html/1704-01.html",
  ),
  // Unpublished; North Carolina law.
  MEINEKE_RLB: R(
    "MEINEKE_RLB",
    "live-verified",
    "case-law",
    "Meineke Car Care Centers, Inc. v. RLB Holdings, LLC, 423 F. App'x 274 (4th Cir. 2011).",
    "https://static.case.law/f-appx/423/html/0274-02.html",
  ),
  // The market value of a lost income-producing asset is set at one point in
  // time by what a buyer would pay for the chance to earn the profits.
  SCHONFELD_HILLIARD: R(
    "SCHONFELD_HILLIARD",
    "live-verified",
    "case-law",
    "Schonfeld v. Hilliard, 218 F.3d 164 (2d Cir. 2000).",
    "https://static.case.law/f3d/218/html/0164-01.html",
  ),
  WISCONSIN_DEALERSHIP_135: R(
    "WISCONSIN_DEALERSHIP_135",
    "live-verified",
    "case-law",
    "Wis. Stat. sec. 135.06 (action for damages and injunctive relief).",
    "https://docs.legis.wisconsin.gov/statutes/statutes/135/06",
  ),
  DEALER_SUITS_1222: R(
    "DEALER_SUITS_1222",
    "live-verified",
    "case-law",
    "15 U.S.C. sec. 1222 (authorization of suits against manufacturers; amount of recovery; defenses).",
    "https://www.law.cornell.edu/uscode/text/15/1222",
  ),
  PMPA_2805: R(
    "PMPA_2805",
    "live-verified",
    "case-law",
    "15 U.S.C. sec. 2805 (enforcement provisions).",
    "https://www.law.cornell.edu/uscode/text/15/2805",
  ),
  FTC_FRANCHISE_436_5: R(
    "FTC_FRANCHISE_436_5",
    "live-verified",
    "gov",
    "16 C.F.R. sec. 436.5 (disclosure items).",
    "https://www.law.cornell.edu/cfr/text/16/436.5",
  ),
  // Construction delay and disruption (live-verified 2026-12-24). The Eichleay
  // formula's three steps and its strict prerequisites; the formula may not be
  // modified to fit a contract on which no work began.
  NICON_US: R(
    "NICON_US",
    "live-verified",
    "case-law",
    "Nicon, Inc. v. United States, 331 F.3d 878 (Fed. Cir. 2003).",
    "https://static.case.law/f3d/331/html/0878-01.html",
  ),
  // The standby, concurrency, and replacement-work questions in order.
  PJ_DICK_PRINCIPI: R(
    "PJ_DICK_PRINCIPI",
    "live-verified",
    "case-law",
    "P.J. Dick Inc. v. Principi, 324 F.3d 1364 (Fed. Cir. 2003).",
    "https://static.case.law/f3d/324/html/1364-01.html",
  ),
  // The formula is the exclusive means where its prerequisites are met; direct
  // field costs are not overhead.
  WICKHAM_FISCHER: R(
    "WICKHAM_FISCHER",
    "live-verified",
    "case-law",
    "Wickham Contracting Co. v. Fischer, 12 F.3d 1574 (Fed. Cir. 1994).",
    "https://static.case.law/f3d/12/html/1574-01.html",
  ),
  ALL_STATE_BOILER: R(
    "ALL_STATE_BOILER",
    "live-verified",
    "case-law",
    "West v. All State Boiler, Inc., 146 F.3d 1368 (Fed. Cir. 1998).",
    "https://static.case.law/f3d/146/html/1368-01.html",
  ),
  // New York: the formula cannot stand in for proof that overhead increased.
  BERLEY_NYC: R(
    "BERLEY_NYC",
    "live-verified",
    "case-law",
    "Berley Industries, Inc. v. City of New York, 45 N.Y.2d 683 (1978).",
    "https://static.case.law/ny-2d/45/html/0683-01.html",
  ),
  // Exceptions to a clause that bars damages for delay (New York law).
  CORINNO_CIVETTA: R(
    "CORINNO_CIVETTA",
    "live-verified",
    "case-law",
    "Corinno Civetta Construction Corp. v. City of New York, 67 N.Y.2d 297 (1986).",
    "https://static.case.law/ny-2d/67/html/0297-01.html",
  ),
  // Disruption distinguished from delay, and from a total cost claim.
  US_INDUSTRIES_BLAKE: R(
    "US_INDUSTRIES_BLAKE",
    "live-verified",
    "case-law",
    "U.S. Industries, Inc. v. Blake Construction Co., 671 F.2d 539 (D.C. Cir. 1982).",
    "https://static.case.law/f2d/671/html/0539-01.html",
  ),
  // The measured mile, and why the work compared need not be identical.
  JAMES_NORTH_ALLEGHENY: R(
    "JAMES_NORTH_ALLEGHENY",
    "live-verified",
    "case-law",
    "James Corp. v. North Allegheny School District, 938 A.2d 474 (Pa. Commw. Ct. 2007).",
    "https://static.case.law/a2d/938/html/0474-01.html",
  ),
  // A measured mile built on another contractor's crews, and an average of two
  // methods, rejected.
  SOUTHERN_COMFORT: R(
    "SOUTHERN_COMFORT",
    "live-verified",
    "case-law",
    "Southern Comfort Builders, Inc. v. United States, 67 Fed. Cl. 124 (2005).",
    "https://static.case.law/fed-cl/67/html/0124-01.html",
  ),
  // Total cost method: four conditions, used with caution and as a last resort.
  SERVIDONE: R(
    "SERVIDONE",
    "live-verified",
    "case-law",
    "Servidone Construction Corp. v. United States, 931 F.2d 860 (Fed. Cir. 1991).",
    "https://static.case.law/f2d/931/html/0860-01.html",
  ),
  // Concurrent delay: recovery only on a clear apportionment.
  ESSEX_ELECTRO: R(
    "ESSEX_ELECTRO",
    "live-verified",
    "case-law",
    "Essex Electro Engineers, Inc. v. Danzig, 224 F.3d 1283 (Fed. Cir. 2000).",
    "https://static.case.law/f3d/224/html/1283-01.html",
  ),
  // Critical path proof, concurrency, and extended field and home office overhead.
  SOLLITT_US: R(
    "SOLLITT_US",
    "live-verified",
    "case-law",
    "George Sollitt Construction Co. v. United States, 64 Fed. Cl. 229 (2005).",
    "https://static.case.law/fed-cl/64/html/0229-01.html",
  ),
  // Lost productivity is usually proved by expert opinion, which needs support.
  LURIA_BROS: R(
    "LURIA_BROS",
    "live-verified",
    "case-law",
    "Luria Bros. & Co. v. United States, 369 F.2d 701 (Ct. Cl. 1966).",
    "https://static.case.law/f2d/369/html/0701-01.html",
  ),
  // Cost of performance, excluding profit; no adjustment to the extent another
  // cause, including the contractor's own fault, would have delayed the work.
  FAR_SUSPENSION_OF_WORK: R(
    "FAR_SUSPENSION_OF_WORK",
    "live-verified",
    "gov",
    "FAR 52.242-14, Suspension of Work.",
    "https://www.acquisition.gov/far/52.242-14",
  ),
  // Head start damages (live-verified 2026-12-24). Damages stop when the defendant
  // would have discovered the secret without the misappropriation.
  SOKOL_DSC: R(
    "SOKOL_DSC",
    "live-verified",
    "case-law",
    "Sokol Crystal Products, Inc. v. DSC Communications Corp., 15 F.3d 1427 (7th Cir. 1994).",
    "https://static.case.law/f3d/15/html/1427-01.html",
  ),
  // The award was vacated because the evidence did not limit the covered sales to
  // a head start period (Texas law).
  TAOS_RENESAS: R(
    "TAOS_RENESAS",
    "live-verified",
    "case-law",
    "Texas Advanced Optoelectronic Solutions, Inc. v. Renesas Electronics America, Inc., 895 F.3d 1304 (Fed. Cir. 2018).",
    "https://static.case.law/f3d/895/html/1304-01.html",
  ),
  // Injunction for the time legitimate development would have taken, by reverse
  // engineering or independent development.
  K2_HEAD: R(
    "K2_HEAD",
    "live-verified",
    "case-law",
    "K-2 Ski Co. v. Head Ski Co., 506 F.2d 471 (9th Cir. 1974).",
    "https://static.case.law/f2d/506/html/0471-01.html",
  ),
  WINSTON_3M: R(
    "WINSTON_3M",
    "live-verified",
    "case-law",
    "Winston Research Corp. v. Minnesota Mining & Manufacturing Co., 350 F.2d 134 (9th Cir. 1965).",
    "https://static.case.law/f2d/350/html/0134-01.html",
  ),
  // Period of restoration (live-verified 2026-12-24). A theoretical, not an actual,
  // replacement time where the policy says so.
  BEAUTYTUFT: R(
    "BEAUTYTUFT",
    "live-verified",
    "case-law",
    "Beautytuft, Inc. v. Factory Insurance Ass'n, 431 F.2d 1122 (6th Cir. 1970).",
    "https://static.case.law/f2d/431/html/1122-01.html",
  ),
  // Quotes a policy computed on the time of actual interruption, capped by the time
  // diligent repair would take.
  OMAHA_PAPER: R(
    "OMAHA_PAPER",
    "live-verified",
    "case-law",
    "Omaha Paper Stock Co. v. Harbor Insurance Co., 596 F.2d 283 (8th Cir. 1979).",
    "https://static.case.law/f2d/596/html/0283-01.html",
  ),
  // No business interruption award for rent and salaries never paid after the fire.
  LITTLE_JOES: R(
    "LITTLE_JOES",
    "live-verified",
    "case-law",
    "Royal Indemnity Co. v. Little Joe's Catfish Inn, Inc., 636 S.W.2d 530 (Tex. App. 1982).",
    "https://static.case.law/sw2d/636/html/0530-01.html",
  ),
  // Home office overhead: standby and replacement work.
  MELKA_MARINE: R(
    "MELKA_MARINE",
    "live-verified",
    "case-law",
    "Melka Marine, Inc. v. United States, 187 F.3d 1370 (Fed. Cir. 1999).",
    "https://static.case.law/f3d/187/html/1370-01.html",
  ),
  SATELLITE_DALTON: R(
    "SATELLITE_DALTON",
    "live-verified",
    "case-law",
    "Satellite Electric Co. v. Dalton, 105 F.3d 1418 (Fed. Cir. 1997).",
    "https://static.case.law/f3d/105/html/1418-01.html",
  ),
  FRE_1006: R(
    "FRE_1006",
    "live-verified",
    "case-law",
    "Fed. R. Evid. 1006 (summaries to prove content).",
    "https://www.law.cornell.edu/rules/fre/rule_1006",
  ),
  // Admissibility of lost profits and valuation opinions (live-verified 2026-12-24).
  FRE_703: R(
    "FRE_703",
    "live-verified",
    "case-law",
    "Fed. R. Evid. 703 (bases of an expert's opinion testimony).",
    "https://www.law.cornell.edu/rules/fre/rule_703",
  ),
  // A yardstick needs proof that the businesses compared are closely comparable.
  ELEVEN_LINE: R(
    "ELEVEN_LINE",
    "live-verified",
    "case-law",
    "Eleven Line, Inc. v. North Texas State Soccer Ass'n, 213 F.3d 198 (5th Cir. 2000).",
    "https://static.case.law/f3d/213/html/0198-01.html",
  ),
  // A comparison of price declines in two markets, before and after one event (the plaintiffs called it a
  // before-and-after model), gave the whole difference to that event and was excluded.
  BLUE_DANE: R(
    "BLUE_DANE",
    "live-verified",
    "case-law",
    "Blue Dane Simmental Corp. v. American Simmental Ass'n, 178 F.3d 1035 (8th Cir. 1999).",
    "https://static.case.law/f3d/178/html/1035-01.html",
  ),
  // A projection resting on the witness's expertise, with no method shown, was excluded.
  ZENITH_WHTV: R(
    "ZENITH_WHTV",
    "live-verified",
    "case-law",
    "Zenith Electronics Corp. v. WH-TV Broadcasting Corp., 395 F.3d 416 (7th Cir. 2005).",
    "https://static.case.law/f3d/395/html/0416-01.html",
  ),
  // California: the trial court as gatekeeper against speculative lost profits testimony,
  // and the rule for unestablished businesses.
  SARGON: R(
    "SARGON",
    "live-verified",
    "case-law",
    "Sargon Enterprises, Inc. v. University of Southern California, 55 Cal. 4th 747 (2012).",
    "https://static.case.law/cal-4th/55/html/0747-01.html",
  ),
  // The choice of base period for a growth rate was a matter for cross-examination.
  MANPOWER_ISOP: R(
    "MANPOWER_ISOP",
    "live-verified",
    "case-law",
    "Manpower, Inc. v. Insurance Co. of the State of Pennsylvania, 732 F.3d 796 (7th Cir. 2013).",
    "https://static.case.law/f3d/732/html/0796-01.html",
  ),
};

/**
 * Resolve a list of registry ids to `Source[]` for a SourcesBlock. Throws on an
 * unknown id so a typo fails the build/tests loudly - an unregistered reference
 * can never ship (anti-fabrication law). `title` mirrors the APA text; it is only
 * used by SourcesBlock's non-APA fallback path, which registry sources never hit.
 */
export function refsToSources(ids: string[]): Source[] {
  return ids.map((id) => {
    const ref = REFERENCES[id];
    if (!ref) {
      throw new Error(
        `Unknown reference id "${id}". Add it to src/data/references.ts under a valid tier, or remove the citation.`,
      );
    }
    return { title: ref.apa, url: ref.url, type: ref.type, apa: ref.apa };
  });
}
