import type { StateCourtSystem } from "../../types";
import { divorceCourts } from "./family-courts.mjs";

/**
 * Per-state court systems. The trial-court descriptions are rendered on the
 * case-type x state and credential x state pages, so they carry no dollar
 * thresholds (indexed figures go stale and nothing on the page dates them),
 * no editorial parentheticals, and no statute nicknames. Keep each entry's
 * first trial court as its general-jurisdiction court: the geo narratives
 * (src/data/narratives.ts and scripts/lib/geo-inputs.mjs) read it by position.
 */
export interface StateCourtSystemEntry extends StateCourtSystem {
  /** One sentence for a jurisdiction whose venue picture needs explaining
   * (a territory with no local federal district court). Rendered after the
   * highest-court line. */
  venueNote?: string;
}

export const stateCourts: StateCourtSystemEntry[] = [
  // Alabama
  {
    stateSlug: "alabama",
    trialCourts: [
      { name: "Circuit Court", description: "General jurisdiction trial court; hears larger civil cases, domestic relations cases and all felony cases" },
      { name: "District Court", description: "Limited jurisdiction; smaller civil cases, misdemeanors, juvenile cases, small claims" },
      { name: "Probate Court", description: "Wills, estates, guardianships, mental health commitments" },
    ],
    appellateCourts: [
      { name: "Alabama Court of Civil Appeals", description: "Hears smaller civil appeals, workers' compensation and domestic relations appeals, and appeals from most administrative agencies" },
      { name: "Alabama Court of Criminal Appeals", description: "Hears appeals of felony and misdemeanor cases, including city ordinance violations, and post-conviction writs" },
    ],
    supremeCourt: "Supreme Court of Alabama",
    federalDistricts: [
      { name: "Northern District of Alabama", abbreviation: "N.D. Ala." },
      { name: "Middle District of Alabama", abbreviation: "M.D. Ala." },
      { name: "Southern District of Alabama", abbreviation: "S.D. Ala." },
    ],
    filingPortalUrl: "https://judicial.alabama.gov",
  },
  // Alaska
  {
    stateSlug: "alaska",
    trialCourts: [
      { name: "Superior Court", description: "General jurisdiction trial court; handles all civil and criminal matters" },
      { name: "District Court", description: "Limited jurisdiction; civil cases below the superior court threshold, misdemeanors, small claims" },
    ],
    appellateCourts: [
      { name: "Alaska Court of Appeals", description: "Reviews criminal cases, juvenile delinquency, and driver's license revocations" },
    ],
    supremeCourt: "Alaska Supreme Court",
    federalDistricts: [
      { name: "District of Alaska", abbreviation: "D. Alaska" },
    ],
    filingPortalUrl: "https://courts.alaska.gov",
  },
  // Arizona
  {
    stateSlug: "arizona",
    trialCourts: [
      { name: "Superior Court", description: "General jurisdiction; larger civil cases, felonies, family law, probate" },
      { name: "Justice Court", description: "Smaller civil cases, misdemeanors, small claims" },
      { name: "Municipal Court", description: "City ordinance violations and Class 1 misdemeanors within municipal limits" },
    ],
    appellateCourts: [
      { name: "Arizona Court of Appeals", description: "Two divisions; Division One (Phoenix) and Division Two (Tucson) review superior court decisions" },
    ],
    supremeCourt: "Arizona Supreme Court",
    federalDistricts: [
      { name: "District of Arizona", abbreviation: "D. Ariz." },
    ],
    filingPortalUrl: "https://www.azcourts.gov",
  },
  // Arkansas
  {
    stateSlug: "arkansas",
    trialCourts: [
      { name: "Circuit Court", description: "General jurisdiction; civil, criminal, domestic, probate, and juvenile matters" },
      { name: "District Court", description: "Limited jurisdiction; smaller civil cases, misdemeanors, small claims" },
    ],
    appellateCourts: [
      { name: "Arkansas Court of Appeals", description: "Intermediate appellate court reviewing circuit court decisions" },
    ],
    supremeCourt: "Arkansas Supreme Court",
    federalDistricts: [
      { name: "Eastern District of Arkansas", abbreviation: "E.D. Ark." },
      { name: "Western District of Arkansas", abbreviation: "W.D. Ark." },
    ],
    filingPortalUrl: "https://courts.arkansas.gov",
  },
  // California
  {
    stateSlug: "california",
    trialCourts: [
      { name: "Superior Court", description: "Unified general jurisdiction trial court in each county; handles all civil and criminal matters" },
    ],
    appellateCourts: [
      { name: "Court of Appeal, First Appellate District", description: "Covers San Francisco Bay Area" },
      { name: "Court of Appeal, Second Appellate District", description: "Covers Los Angeles and Ventura" },
      { name: "Court of Appeal, Third Appellate District", description: "Covers Sacramento and surrounding counties" },
      { name: "Court of Appeal, Fourth Appellate District", description: "Covers San Diego, Riverside, and Orange County" },
      { name: "Court of Appeal, Fifth Appellate District", description: "Covers Central Valley" },
      { name: "Court of Appeal, Sixth Appellate District", description: "Covers San Jose/Santa Clara" },
    ],
    supremeCourt: "Supreme Court of California",
    federalDistricts: [
      { name: "Northern District of California", abbreviation: "N.D. Cal." },
      { name: "Eastern District of California", abbreviation: "E.D. Cal." },
      { name: "Central District of California", abbreviation: "C.D. Cal." },
      { name: "Southern District of California", abbreviation: "S.D. Cal." },
    ],
    filingPortalUrl: "https://www.courts.ca.gov",
  },
  // Colorado
  {
    stateSlug: "colorado",
    trialCourts: [
      { name: "District Court", description: "General jurisdiction; civil cases in any amount, domestic relations, criminal, juvenile, probate and mental health cases" },
      { name: "County Court", description: "Limited jurisdiction; smaller civil cases, misdemeanors, traffic" },
      { name: "Water Court", description: "Exclusive jurisdiction over water rights, the use and administration of water, and all other water matters" },
      { name: "Denver Probate Court", description: "Denver only; probate, estates, guardianships, conservatorships and mental health cases" },
      { name: "Denver Juvenile Court", description: "Denver only; juvenile cases, including adoption, paternity, child custody and child support" },
    ],
    appellateCourts: [
      { name: "Colorado Court of Appeals", description: "Intermediate appellate court; usually the first court of appeals for district court, Denver Probate Court and Denver Juvenile Court decisions; also reviews decisions of several state agencies" },
    ],
    supremeCourt: "Colorado Supreme Court",
    federalDistricts: [
      { name: "District of Colorado", abbreviation: "D. Colo." },
    ],
    filingPortalUrl: "https://www.coloradojudicial.gov",
  },
  // Connecticut
  {
    stateSlug: "connecticut",
    trialCourts: [
      { name: "Superior Court", description: "General jurisdiction; hears all cases except those only the Probate Court can decide, including civil, criminal, family, juvenile and housing matters" },
      { name: "Probate Court", description: "Decedents' estates, trusts, guardianships, adoptions" },
    ],
    appellateCourts: [
      { name: "Appellate Court", description: "Intermediate appellate court; reviews Superior Court decisions for errors of law, except appeals taken directly to the Supreme Court" },
    ],
    supremeCourt: "Connecticut Supreme Court",
    federalDistricts: [
      { name: "District of Connecticut", abbreviation: "D. Conn." },
    ],
    filingPortalUrl: "https://www.jud.ct.gov",
  },
  // Delaware
  {
    stateSlug: "delaware",
    trialCourts: [
      { name: "Superior Court", description: "General jurisdiction; larger civil cases, felonies" },
      { name: "Court of Chancery", description: "Equity jurisdiction; nationally prominent for corporate and business disputes" },
      { name: "Family Court", description: "All matters involving juveniles, domestic relations, and child support" },
      { name: "Court of Common Pleas", description: "Mid-sized civil cases, lesser criminal offenses" },
      { name: "Justice of the Peace Court", description: "Smaller civil cases, minor criminal offenses, landlord-tenant" },
    ],
    appellateCourts: [],
    supremeCourt: "Delaware Supreme Court",
    federalDistricts: [
      { name: "District of Delaware", abbreviation: "D. Del." },
    ],
    filingPortalUrl: "https://courts.delaware.gov",
  },
  // District of Columbia
  {
    stateSlug: "district-of-columbia",
    trialCourts: [
      { name: "Superior Court of the District of Columbia", description: "General jurisdiction trial court; civil, criminal, family, probate, and tax matters" },
    ],
    appellateCourts: [
      { name: "District of Columbia Court of Appeals", description: "Highest local court; reviews Superior Court decisions and is the final authority on local DC law" },
    ],
    supremeCourt: "District of Columbia Court of Appeals",
    federalDistricts: [
      { name: "District of Columbia", abbreviation: "D.D.C." },
    ],
    filingPortalUrl: "https://www.dccourts.gov",
  },
  // Florida
  {
    stateSlug: "florida",
    trialCourts: [
      { name: "Circuit Court", description: "General jurisdiction; larger civil cases, felonies, juvenile delinquency and dependency, divorce, probate, guardianship" },
      { name: "County Court", description: "Limited jurisdiction; smaller civil cases, small claims, misdemeanors, traffic, landlord-tenant" },
    ],
    appellateCourts: [
      { name: "First District Court of Appeal", description: "Covers the First, Second, Third, Eighth and Fourteenth circuits (Tallahassee)" },
      { name: "Second District Court of Appeal", description: "Covers Hillsborough, Pasco, Pinellas, Manatee, Sarasota and DeSoto counties" },
      { name: "Third District Court of Appeal", description: "Covers Miami-Dade and Monroe counties" },
      { name: "Fourth District Court of Appeal", description: "Covers Southeast Florida (West Palm Beach)" },
      { name: "Fifth District Court of Appeal", description: "Covers the Fourth, Fifth, Seventh and Eighteenth circuits (Daytona Beach)" },
      { name: "Sixth District Court of Appeal", description: "Covers the Ninth, Tenth and Twentieth circuits (Lakeland)" },
    ],
    supremeCourt: "Florida Supreme Court",
    federalDistricts: [
      { name: "Northern District of Florida", abbreviation: "N.D. Fla." },
      { name: "Middle District of Florida", abbreviation: "M.D. Fla." },
      { name: "Southern District of Florida", abbreviation: "S.D. Fla." },
    ],
    filingPortalUrl: "https://www.flcourts.gov",
  },
  // Georgia
  {
    stateSlug: "georgia",
    trialCourts: [
      { name: "Superior Court", description: "General jurisdiction; civil cases, felonies, domestic relations, equity" },
      { name: "State Court", description: "Civil actions regardless of amount except those reserved to the superior court, misdemeanors" },
      { name: "Juvenile Court", description: "All matters involving minors" },
      { name: "Probate Court", description: "Wills, estates, guardianships, mental health" },
      { name: "Magistrate Court", description: "Smaller civil cases, warrants, preliminary hearings" },
    ],
    appellateCourts: [
      { name: "Georgia Court of Appeals", description: "Intermediate appellate court" },
    ],
    supremeCourt: "Supreme Court of Georgia",
    federalDistricts: [
      { name: "Northern District of Georgia", abbreviation: "N.D. Ga." },
      { name: "Middle District of Georgia", abbreviation: "M.D. Ga." },
      { name: "Southern District of Georgia", abbreviation: "S.D. Ga." },
    ],
    filingPortalUrl: "https://www.gasupreme.us",
  },
  // Hawaii
  {
    stateSlug: "hawaii",
    trialCourts: [
      { name: "Circuit Court", description: "General jurisdiction; larger civil cases, felonies, family court division" },
      { name: "District Court", description: "Smaller civil cases, misdemeanors, small claims, traffic" },
      { name: "Family Court", description: "Division of the circuit court; matters involving children, divorce, child support, paternity, custody and domestic violence" },
    ],
    appellateCourts: [
      { name: "Intermediate Court of Appeals", description: "Hears nearly all appeals from the trial courts and some state agencies" },
    ],
    supremeCourt: "Hawaii Supreme Court",
    federalDistricts: [
      { name: "District of Hawaii", abbreviation: "D. Haw." },
    ],
    filingPortalUrl: "https://www.courts.state.hi.us",
  },
  // Idaho
  {
    stateSlug: "idaho",
    trialCourts: [
      { name: "District Court", description: "General jurisdiction; larger civil cases, felonies, appeals from the magistrate division and judicial review of certain government decisions" },
      { name: "Magistrate Division of the District Court", description: "Smaller civil cases, small claims, misdemeanors, traffic, family law cases including divorce and child custody, probate, guardianships and juvenile cases" },
    ],
    appellateCourts: [
      { name: "Idaho Court of Appeals", description: "Reviews district court decisions; primarily criminal cases" },
    ],
    supremeCourt: "Idaho Supreme Court",
    federalDistricts: [
      { name: "District of Idaho", abbreviation: "D. Idaho" },
    ],
    filingPortalUrl: "https://isc.idaho.gov",
  },
  // Illinois
  {
    stateSlug: "illinois",
    trialCourts: [
      { name: "Circuit Court", description: "General jurisdiction; 25 judicial circuits across the state, 24 of them numbered and one the Circuit Court of Cook County" },
    ],
    appellateCourts: [
      { name: "Appellate Court, First District", description: "Covers Cook County (Chicago)" },
      { name: "Appellate Court, Second District", description: "Covers northern Illinois" },
      { name: "Appellate Court, Third District", description: "Covers central-northern Illinois" },
      { name: "Appellate Court, Fourth District", description: "Covers central Illinois" },
      { name: "Appellate Court, Fifth District", description: "Covers southern Illinois" },
    ],
    supremeCourt: "Illinois Supreme Court",
    federalDistricts: [
      { name: "Northern District of Illinois", abbreviation: "N.D. Ill." },
      { name: "Central District of Illinois", abbreviation: "C.D. Ill." },
      { name: "Southern District of Illinois", abbreviation: "S.D. Ill." },
    ],
    filingPortalUrl: "https://www.illinoiscourts.gov",
  },
  // Indiana
  {
    stateSlug: "indiana",
    trialCourts: [
      { name: "Circuit Court", description: "General jurisdiction; civil and criminal cases" },
      { name: "Superior Court", description: "General jurisdiction; civil and criminal cases" },
      { name: "Marion County Small Claims Courts", description: "Township courts in Marion County only; small claims in contract and tort, and landlord-tenant possession cases" },
      { name: "City and Town Courts", description: "Limited jurisdiction; city or town ordinance violations, misdemeanors and infractions" },
      { name: "St. Joseph Probate Court", description: "St. Joseph County only; probate, paternity, juvenile and adoption cases" },
    ],
    appellateCourts: [
      { name: "Indiana Court of Appeals", description: "Intermediate appellate court; hears appeals from the trial courts and some state agencies" },
      { name: "Indiana Tax Court", description: "Tax appeals from final determinations of the Indiana Department of State Revenue and the Indiana Board of Tax Review, and certain Department of Local Government Finance appeals" },
    ],
    supremeCourt: "Indiana Supreme Court",
    federalDistricts: [
      { name: "Northern District of Indiana", abbreviation: "N.D. Ind." },
      { name: "Southern District of Indiana", abbreviation: "S.D. Ind." },
    ],
    filingPortalUrl: "https://www.in.gov/courts",
  },
  // Iowa
  {
    stateSlug: "iowa",
    trialCourts: [
      { name: "District Court", description: "General jurisdiction; civil, criminal, juvenile and probate matters; its magistrates and district associate judges hear lesser matters" },
      { name: "Iowa Business Court", description: "Complex commercial and business cases above a statutory amount or seeking primarily injunctive or declaratory relief, concurrent with the District Court" },
    ],
    appellateCourts: [
      { name: "Iowa Court of Appeals", description: "Intermediate appellate court; reviews appeals transferred to it by the Iowa Supreme Court" },
    ],
    supremeCourt: "Iowa Supreme Court",
    federalDistricts: [
      { name: "Northern District of Iowa", abbreviation: "N.D. Iowa" },
      { name: "Southern District of Iowa", abbreviation: "S.D. Iowa" },
    ],
    filingPortalUrl: "https://www.iowacourts.gov",
  },
  // Kansas
  {
    stateSlug: "kansas",
    trialCourts: [
      { name: "District Court", description: "General jurisdiction; all civil and criminal cases, including divorce and domestic relations" },
    ],
    appellateCourts: [
      { name: "Kansas Court of Appeals", description: "Intermediate appellate court" },
    ],
    supremeCourt: "Kansas Supreme Court",
    federalDistricts: [
      { name: "District of Kansas", abbreviation: "D. Kan." },
    ],
    filingPortalUrl: "https://www.kscourts.org",
  },
  // Kentucky
  {
    stateSlug: "kentucky",
    trialCourts: [
      { name: "Circuit Court", description: "General jurisdiction; larger civil cases, felonies, domestic relations" },
      { name: "District Court", description: "Smaller civil cases, misdemeanors, probate, small claims, juvenile" },
      { name: "Family Court", description: "Division of Circuit Court; in counties that have one, primary jurisdiction in cases involving families and children, including dissolution of marriage, spousal support, child custody and support" },
    ],
    appellateCourts: [
      { name: "Kentucky Court of Appeals", description: "Intermediate appellate court; hears most appeals from Circuit Court, including Family Court" },
    ],
    supremeCourt: "Kentucky Supreme Court",
    federalDistricts: [
      { name: "Eastern District of Kentucky", abbreviation: "E.D. Ky." },
      { name: "Western District of Kentucky", abbreviation: "W.D. Ky." },
    ],
    filingPortalUrl: "https://kycourts.gov",
  },
  // Louisiana
  {
    stateSlug: "louisiana",
    trialCourts: [
      { name: "District Court", description: "General jurisdiction; civil and criminal cases at the parish level" },
      { name: "City Court", description: "Smaller civil cases, up to a limit set by law for each court; ordinance violations, misdemeanors, traffic" },
      { name: "Parish Court", description: "Smaller civil cases and minor criminal cases; appeals go directly to the courts of appeal" },
      { name: "Family Court of East Baton Rouge Parish", description: "The state's only stand-alone family court; divorce, spousal and child support, custody and community property matters in East Baton Rouge Parish" },
      { name: "Juvenile Court", description: "Delinquency, child in need of care and adoption cases in Caddo, East Baton Rouge, Jefferson and Orleans parishes" },
    ],
    appellateCourts: [
      { name: "Court of Appeal, First Circuit", description: "Covers Baton Rouge and southeast Louisiana" },
      { name: "Court of Appeal, Second Circuit", description: "Covers northern Louisiana" },
      { name: "Court of Appeal, Third Circuit", description: "Covers central and southwest Louisiana" },
      { name: "Court of Appeal, Fourth Circuit", description: "Covers Orleans, Plaquemines and St. Bernard parishes" },
      { name: "Court of Appeal, Fifth Circuit", description: "Covers Jefferson, St. Charles, St. James and St. John the Baptist parishes" },
    ],
    supremeCourt: "Louisiana Supreme Court",
    federalDistricts: [
      { name: "Eastern District of Louisiana", abbreviation: "E.D. La." },
      { name: "Middle District of Louisiana", abbreviation: "M.D. La." },
      { name: "Western District of Louisiana", abbreviation: "W.D. La." },
    ],
    filingPortalUrl: "https://www.lasc.org",
  },
  // Maine
  {
    stateSlug: "maine",
    trialCourts: [
      { name: "Superior Court", description: "General jurisdiction; civil cases, jury trials in major criminal cases" },
      { name: "District Court", description: "Civil and criminal cases, small claims, family matters" },
      { name: "Probate Court", description: "Wills, estates, guardianships in each county" },
    ],
    appellateCourts: [],
    supremeCourt: "Maine Supreme Judicial Court",
    federalDistricts: [
      { name: "District of Maine", abbreviation: "D. Me." },
    ],
    filingPortalUrl: "https://www.courts.maine.gov",
  },
  // Maryland
  {
    stateSlug: "maryland",
    trialCourts: [
      { name: "Circuit Court", description: "General jurisdiction; major civil cases, more serious criminal cases, and juvenile and family law cases such as divorce, custody and child support" },
      { name: "District Court", description: "Smaller civil cases, misdemeanors, motor vehicle, landlord-tenant" },
      { name: "Orphans' Court", description: "Probate matters, administration of estates" },
    ],
    appellateCourts: [
      { name: "Appellate Court of Maryland", description: "Intermediate appellate court (formerly Court of Special Appeals)" },
    ],
    supremeCourt: "Supreme Court of Maryland",
    federalDistricts: [
      { name: "District of Maryland", abbreviation: "D. Md." },
    ],
    filingPortalUrl: "https://www.mdcourts.gov",
  },
  // Massachusetts
  {
    stateSlug: "massachusetts",
    trialCourts: [
      { name: "Superior Court", description: "General jurisdiction; larger civil cases, equitable and injunctive relief, all crimes including first-degree murder" },
      { name: "District Court", description: "Smaller civil cases, small claims, all misdemeanors and many felonies" },
      { name: "Boston Municipal Court", description: "Smaller civil cases, small claims and criminal matters for the City of Boston and the Town of Winthrop" },
      { name: "Probate and Family Court", description: "Domestic relations, probate, adoptions" },
      { name: "Land Court", description: "Specialized court for real property disputes" },
      { name: "Housing Court", description: "Landlord-tenant disputes and housing code enforcement" },
      { name: "Juvenile Court", description: "Matters involving minors" },
    ],
    appellateCourts: [
      { name: "Appeals Court", description: "Intermediate appellate court" },
    ],
    supremeCourt: "Supreme Judicial Court",
    federalDistricts: [
      { name: "District of Massachusetts", abbreviation: "D. Mass." },
    ],
    filingPortalUrl: "https://www.mass.gov/courts",
  },
  // Michigan
  {
    stateSlug: "michigan",
    trialCourts: [
      { name: "Circuit Court", description: "General jurisdiction; larger civil cases, felonies; its family division hears divorce, paternity, adoption and juvenile cases" },
      { name: "District Court", description: "Smaller civil cases, misdemeanors, small claims, traffic" },
      { name: "Court of Claims", description: "Civil actions against the State of Michigan and its agencies" },
      { name: "Probate Court", description: "Estates, trusts, guardianships, mental health" },
    ],
    appellateCourts: [
      { name: "Michigan Court of Appeals", description: "Intermediate appellate court; hears appeals from the trial courts" },
    ],
    supremeCourt: "Michigan Supreme Court",
    federalDistricts: [
      { name: "Eastern District of Michigan", abbreviation: "E.D. Mich." },
      { name: "Western District of Michigan", abbreviation: "W.D. Mich." },
    ],
    filingPortalUrl: "https://www.courts.michigan.gov",
  },
  // Minnesota
  {
    stateSlug: "minnesota",
    trialCourts: [
      { name: "District Court", description: "General jurisdiction; all civil, criminal, family, and probate matters" },
    ],
    appellateCourts: [
      { name: "Minnesota Court of Appeals", description: "Intermediate appellate court" },
    ],
    supremeCourt: "Minnesota Supreme Court",
    federalDistricts: [
      { name: "District of Minnesota", abbreviation: "D. Minn." },
    ],
    filingPortalUrl: "https://www.mncourts.gov",
  },
  // Mississippi
  {
    stateSlug: "mississippi",
    trialCourts: [
      { name: "Circuit Court", description: "General jurisdiction; civil cases, felonies" },
      { name: "Chancery Court", description: "Equity jurisdiction; domestic relations, probate, real property, contract" },
      { name: "County Court", description: "In more populous counties only; civil cases up to a statutory limit" },
      { name: "Justice Court", description: "Small civil cases, misdemeanors" },
    ],
    appellateCourts: [
      { name: "Mississippi Court of Appeals", description: "Intermediate appellate court" },
    ],
    supremeCourt: "Mississippi Supreme Court",
    federalDistricts: [
      { name: "Northern District of Mississippi", abbreviation: "N.D. Miss." },
      { name: "Southern District of Mississippi", abbreviation: "S.D. Miss." },
    ],
    filingPortalUrl: "https://courts.ms.gov",
  },
  // Missouri
  {
    stateSlug: "missouri",
    trialCourts: [
      { name: "Circuit Court", description: "General jurisdiction; all civil, criminal, domestic, and probate matters" },
    ],
    appellateCourts: [
      { name: "Missouri Court of Appeals, Eastern District", description: "Covers St. Louis and eastern Missouri" },
      { name: "Missouri Court of Appeals, Western District", description: "Covers Kansas City and western Missouri" },
      { name: "Missouri Court of Appeals, Southern District", description: "Covers southern Missouri" },
    ],
    supremeCourt: "Missouri Supreme Court",
    federalDistricts: [
      { name: "Eastern District of Missouri", abbreviation: "E.D. Mo." },
      { name: "Western District of Missouri", abbreviation: "W.D. Mo." },
    ],
    filingPortalUrl: "https://www.courts.mo.gov",
  },
  // Montana
  {
    stateSlug: "montana",
    trialCourts: [
      { name: "District Court", description: "General jurisdiction; felonies, probate, most civil cases at law and in equity, and appeals from the lower courts" },
      { name: "Justice Court", description: "Smaller civil cases, misdemeanors, small claims" },
      { name: "City Court", description: "City or town ordinance violations; shares the justice court's misdemeanor and smaller civil jurisdiction" },
      { name: "Municipal Court", description: "In some cities; the justice court's misdemeanor and smaller civil jurisdiction plus city ordinance cases" },
      { name: "Water Court", description: "Adjudicates water rights; statewide jurisdiction" },
      { name: "Workers' Compensation Court", description: "Disputes under the Workers' Compensation Act and the Occupational Disease Act" },
    ],
    appellateCourts: [],
    supremeCourt: "Montana Supreme Court",
    federalDistricts: [
      { name: "District of Montana", abbreviation: "D. Mont." },
    ],
    filingPortalUrl: "https://courts.mt.gov",
  },
  // Nebraska
  {
    stateSlug: "nebraska",
    trialCourts: [
      { name: "District Court", description: "General jurisdiction; civil and criminal cases, including divorce, and appeals from most county court cases" },
      { name: "County Court", description: "Limited jurisdiction; smaller civil cases, misdemeanors, probate, small claims and most juvenile matters outside Douglas, Lancaster and Sarpy counties" },
      { name: "Separate Juvenile Court", description: "Douglas, Lancaster and Sarpy counties; cases of neglected, dependent and delinquent children" },
      { name: "Workers' Compensation Court", description: "Statewide; claims for workers' compensation benefits" },
    ],
    appellateCourts: [
      { name: "Nebraska Court of Appeals", description: "Intermediate appellate court; hears most appeals, in panels" },
    ],
    supremeCourt: "Nebraska Supreme Court",
    federalDistricts: [
      { name: "District of Nebraska", abbreviation: "D. Neb." },
    ],
    filingPortalUrl: "https://nebraskajudicial.gov",
  },
  // Nevada
  {
    stateSlug: "nevada",
    trialCourts: [
      { name: "District Court", description: "General jurisdiction; larger civil cases, felonies, and family and juvenile matters, which a family division hears in Clark and Washoe counties" },
      { name: "Justice Court", description: "Smaller civil cases, misdemeanors, small claims, traffic" },
      { name: "Municipal Court", description: "Violations of city ordinances" },
    ],
    appellateCourts: [
      { name: "Nevada Court of Appeals", description: "Hears appeals the Supreme Court assigns to it" },
    ],
    supremeCourt: "Nevada Supreme Court",
    federalDistricts: [
      { name: "District of Nevada", abbreviation: "D. Nev." },
    ],
    filingPortalUrl: "https://nvcourts.gov",
  },
  // New Hampshire
  {
    stateSlug: "new-hampshire",
    trialCourts: [
      { name: "Superior Court", description: "General jurisdiction; civil cases with jury trials, felonies" },
      { name: "Circuit Court", description: "Three divisions: District for civil and criminal matters, Family for domestic relations, and Probate" },
    ],
    appellateCourts: [],
    supremeCourt: "New Hampshire Supreme Court",
    federalDistricts: [
      { name: "District of New Hampshire", abbreviation: "D.N.H." },
    ],
    filingPortalUrl: "https://www.courts.nh.gov",
  },
  // New Jersey
  {
    stateSlug: "new-jersey",
    trialCourts: [
      { name: "Superior Court, Law Division", description: "General civil and criminal matters; jury trials" },
      { name: "Superior Court, Chancery Division", description: "Equity and probate matters; its Family Part hears family matters" },
      { name: "Superior Court, Family Division", description: "Domestic relations, juvenile, and family matters" },
      { name: "Tax Court", description: "Reviews local property tax assessments and state tax determinations" },
      { name: "Municipal Court", description: "Disorderly persons offenses, municipal ordinances, traffic violations" },
    ],
    appellateCourts: [
      { name: "Superior Court, Appellate Division", description: "Intermediate appellate court; reviews all trial court decisions" },
    ],
    supremeCourt: "Supreme Court of New Jersey",
    federalDistricts: [
      { name: "District of New Jersey", abbreviation: "D.N.J." },
    ],
    filingPortalUrl: "https://www.njcourts.gov",
  },
  // New Mexico
  {
    stateSlug: "new-mexico",
    trialCourts: [
      { name: "District Court", description: "General jurisdiction; all civil, criminal, and domestic matters" },
      { name: "Magistrate Court", description: "Smaller civil cases, misdemeanors, petty misdemeanors" },
      { name: "Municipal Court", description: "City ordinance violations and petty misdemeanors" },
      { name: "Bernalillo County Metropolitan Court", description: "Limited jurisdiction court covering Albuquerque; smaller civil cases, misdemeanors, traffic" },
    ],
    appellateCourts: [
      { name: "New Mexico Court of Appeals", description: "Intermediate appellate court" },
    ],
    supremeCourt: "New Mexico Supreme Court",
    federalDistricts: [
      { name: "District of New Mexico", abbreviation: "D.N.M." },
    ],
    filingPortalUrl: "https://www.nmcourts.gov",
  },
  // New York
  {
    stateSlug: "new-york",
    trialCourts: [
      { name: "Supreme Court", description: "General jurisdiction trial court; major civil cases, including divorce, separation and annulment; in New York City, also felony cases" },
      { name: "County Court", description: "Outside New York City; felonies and smaller civil cases" },
      { name: "Family Court", description: "Matters involving children and families; custody, support, neglect, juvenile delinquency" },
      { name: "Surrogate's Court", description: "Probate, estates, adoptions" },
      { name: "City Court", description: "Smaller civil cases in cities outside New York City" },
      { name: "District Court", description: "Nassau County and the western towns of Suffolk County; smaller civil cases, misdemeanors and lesser offenses" },
      { name: "Town and Village Justice Court", description: "Local matters; small civil cases" },
      { name: "Court of Claims", description: "Claims against New York State" },
      { name: "Civil Court of the City of New York", description: "Civil cases up to a statutory limit within New York City, with a small claims part and a housing part for landlord-tenant cases" },
      { name: "Criminal Court of the City of New York", description: "Misdemeanors and violations within New York City" },
    ],
    appellateCourts: [
      { name: "Appellate Division, First Department", description: "Covers Manhattan and the Bronx" },
      { name: "Appellate Division, Second Department", description: "Covers Brooklyn, Queens, Staten Island, and several downstate counties" },
      { name: "Appellate Division, Third Department", description: "Covers the Capital Region, the North Country and the Southern Tier (Albany)" },
      { name: "Appellate Division, Fourth Department", description: "Covers western and central New York" },
      { name: "Appellate Term", description: "Sits in the First and Second Departments; hears appeals from the Civil and Criminal Courts of the City of New York and, in the Second Department, from District, City, Town and Village Courts" },
    ],
    supremeCourt: "Court of Appeals",
    federalDistricts: [
      { name: "Southern District of New York", abbreviation: "S.D.N.Y." },
      { name: "Eastern District of New York", abbreviation: "E.D.N.Y." },
      { name: "Northern District of New York", abbreviation: "N.D.N.Y." },
      { name: "Western District of New York", abbreviation: "W.D.N.Y." },
    ],
    filingPortalUrl: "https://iapps.courts.state.ny.us/nyscef",
  },
  // North Carolina
  {
    stateSlug: "north-carolina",
    trialCourts: [
      { name: "Superior Court", description: "General jurisdiction; larger civil cases, felonies" },
      { name: "District Court", description: "Smaller civil cases, misdemeanors, domestic relations, juvenile" },
      // A special Superior Court, so a trial court (it sat under the
      // appellate courts until the 2026-10-06 review). N.C. Gen. Stat.
      // 7A-45.4(a) lets any party designate as a mandatory complex business
      // case one that involves trademark law, intellectual property, or trade
      // secrets, among others (read on ncleg.gov, 2026-10-06).
      { name: "North Carolina Business Court", description: "Special Superior Court for designated complex business cases, including trade secret, intellectual property, and trademark disputes" },
    ],
    appellateCourts: [
      { name: "North Carolina Court of Appeals", description: "Intermediate appellate court" },
    ],
    supremeCourt: "Supreme Court of North Carolina",
    federalDistricts: [
      { name: "Eastern District of North Carolina", abbreviation: "E.D.N.C." },
      { name: "Middle District of North Carolina", abbreviation: "M.D.N.C." },
      { name: "Western District of North Carolina", abbreviation: "W.D.N.C." },
    ],
    filingPortalUrl: "https://www.nccourts.gov",
  },
  // North Dakota
  {
    stateSlug: "north-dakota",
    trialCourts: [
      { name: "District Court", description: "General jurisdiction; civil and criminal cases, and serves as the juvenile court" },
      { name: "Municipal Court", description: "Violations of city ordinances, including Class B misdemeanors, infractions and traffic violations" },
    ],
    appellateCourts: [],
    supremeCourt: "North Dakota Supreme Court",
    federalDistricts: [
      { name: "District of North Dakota", abbreviation: "D.N.D." },
    ],
    filingPortalUrl: "https://www.ndcourts.gov",
  },
  // Ohio
  {
    stateSlug: "ohio",
    trialCourts: [
      { name: "Court of Common Pleas", description: "General jurisdiction; larger civil cases, felonies; General, Domestic Relations, Probate and Juvenile divisions, which may be combined in some counties" },
      { name: "Municipal Court", description: "Smaller civil cases, misdemeanors, traffic" },
      { name: "County Court", description: "Serves areas of a county not served by a municipal court; smaller civil cases, misdemeanors, traffic" },
      { name: "Court of Claims", description: "Claims against the State of Ohio" },
    ],
    appellateCourts: [
      { name: "Ohio Courts of Appeals", description: "Intermediate appellate courts; hear appeals from the common pleas, municipal and county courts" },
    ],
    supremeCourt: "Supreme Court of Ohio",
    federalDistricts: [
      { name: "Northern District of Ohio", abbreviation: "N.D. Ohio" },
      { name: "Southern District of Ohio", abbreviation: "S.D. Ohio" },
    ],
    filingPortalUrl: "https://www.supremecourt.ohio.gov",
  },
  // Oklahoma
  {
    stateSlug: "oklahoma",
    trialCourts: [
      { name: "District Court", description: "General jurisdiction; all civil and criminal matters" },
    ],
    appellateCourts: [
      { name: "Oklahoma Court of Civil Appeals", description: "Intermediate appellate court for civil matters" },
      { name: "Oklahoma Court of Criminal Appeals", description: "Court of last resort for criminal matters" },
    ],
    supremeCourt: "Oklahoma Supreme Court",
    federalDistricts: [
      { name: "Northern District of Oklahoma", abbreviation: "N.D. Okla." },
      { name: "Eastern District of Oklahoma", abbreviation: "E.D. Okla." },
      { name: "Western District of Oklahoma", abbreviation: "W.D. Okla." },
    ],
    filingPortalUrl: "https://www.oscn.net",
  },
  // Oregon
  {
    stateSlug: "oregon",
    trialCourts: [
      { name: "Circuit Court", description: "General jurisdiction; civil, criminal, family, and probate matters" },
      { name: "Oregon Tax Court", description: "Statewide jurisdiction over property tax and other state tax disputes" },
    ],
    appellateCourts: [
      { name: "Oregon Court of Appeals", description: "Intermediate appellate court" },
    ],
    supremeCourt: "Oregon Supreme Court",
    federalDistricts: [
      { name: "District of Oregon", abbreviation: "D. Or." },
    ],
    filingPortalUrl: "https://www.courts.oregon.gov",
  },
  // Pennsylvania
  {
    stateSlug: "pennsylvania",
    trialCourts: [
      { name: "Court of Common Pleas", description: "General jurisdiction; major civil and criminal cases, family matters such as divorce, alimony, child custody and support, orphans' court matters and appeals from the minor courts" },
      { name: "Magisterial District Court", description: "Smaller civil cases, summary offenses, traffic, landlord-tenant" },
      { name: "Philadelphia Municipal Court", description: "Smaller civil cases in Philadelphia; traffic and misdemeanors" },
      { name: "Pittsburgh Municipal Court", description: "Traffic offenses, non-traffic summary offenses, city ordinance violations and criminal preliminary hearings in Pittsburgh, before magisterial district judges" },
    ],
    appellateCourts: [
      { name: "Superior Court of Pennsylvania", description: "Reviews criminal, civil, and family matters from courts of common pleas" },
      { name: "Commonwealth Court of Pennsylvania", description: "Intermediate appellate court for matters involving state and local governments and regulatory agencies; appeals from state agencies and the Courts of Common Pleas, and original civil actions by or against the Commonwealth" },
    ],
    supremeCourt: "Supreme Court of Pennsylvania",
    federalDistricts: [
      { name: "Eastern District of Pennsylvania", abbreviation: "E.D. Pa." },
      { name: "Middle District of Pennsylvania", abbreviation: "M.D. Pa." },
      { name: "Western District of Pennsylvania", abbreviation: "W.D. Pa." },
    ],
    filingPortalUrl: "https://www.pacourts.us",
  },
  // Rhode Island
  {
    stateSlug: "rhode-island",
    trialCourts: [
      { name: "Superior Court", description: "General jurisdiction; larger civil cases, felonies" },
      { name: "District Court", description: "Smaller civil cases, misdemeanors, small claims, traffic" },
      { name: "Family Court", description: "All domestic relations and juvenile matters" },
      { name: "Probate Court", description: "Wills, estates, guardianships at the municipal level" },
      { name: "Workers' Compensation Court", description: "Workers' compensation disputes" },
    ],
    appellateCourts: [],
    supremeCourt: "Rhode Island Supreme Court",
    federalDistricts: [
      { name: "District of Rhode Island", abbreviation: "D.R.I." },
    ],
    filingPortalUrl: "https://www.courts.ri.gov",
  },
  // South Carolina
  {
    stateSlug: "south-carolina",
    trialCourts: [
      { name: "Circuit Court", description: "General jurisdiction; larger civil cases, felonies; two divisions, Common Pleas for civil and General Sessions for criminal matters" },
      { name: "Family Court", description: "All domestic relations, juvenile, and adoption matters" },
      { name: "Probate Court", description: "Wills, estates, guardianships, mental health commitments" },
      { name: "Magistrate Court", description: "Smaller civil cases, misdemeanors, traffic" },
      { name: "Municipal Court", description: "City ordinance violations and traffic within municipal limits" },
    ],
    appellateCourts: [
      { name: "South Carolina Court of Appeals", description: "Intermediate appellate court" },
    ],
    supremeCourt: "Supreme Court of South Carolina",
    federalDistricts: [
      { name: "District of South Carolina", abbreviation: "D.S.C." },
    ],
    filingPortalUrl: "https://www.sccourts.org",
  },
  // South Dakota
  {
    stateSlug: "south-dakota",
    trialCourts: [
      { name: "Circuit Court", description: "General jurisdiction; civil and criminal cases, including family relations cases such as divorce" },
      { name: "Magistrate Court", description: "Smaller civil cases, misdemeanors, small claims, preliminary hearings" },
    ],
    appellateCourts: [],
    supremeCourt: "South Dakota Supreme Court",
    federalDistricts: [
      { name: "District of South Dakota", abbreviation: "D.S.D." },
    ],
    filingPortalUrl: "https://ujs.sd.gov",
  },
  // Tennessee
  {
    stateSlug: "tennessee",
    trialCourts: [
      { name: "Circuit Court", description: "General jurisdiction; civil and criminal cases, including divorce, and appeals from General Sessions, Juvenile and Municipal Courts" },
      { name: "Chancery Court", description: "Equity jurisdiction; contract disputes, injunctions, name changes, and divorce and adoption, which circuit courts also hear" },
      { name: "Criminal Court", description: "Felony criminal cases" },
      { name: "Juvenile Court", description: "Matters involving minors" },
      { name: "Probate Court", description: "Wills and estates" },
      { name: "General Sessions Court", description: "Smaller civil cases, misdemeanors, preliminary hearings; jurisdiction varies by county and may include divorce" },
    ],
    appellateCourts: [
      { name: "Tennessee Court of Appeals", description: "Intermediate appellate court for civil cases" },
      { name: "Tennessee Court of Criminal Appeals", description: "Intermediate appellate court for criminal cases" },
    ],
    supremeCourt: "Tennessee Supreme Court",
    federalDistricts: [
      { name: "Eastern District of Tennessee", abbreviation: "E.D. Tenn." },
      { name: "Middle District of Tennessee", abbreviation: "M.D. Tenn." },
      { name: "Western District of Tennessee", abbreviation: "W.D. Tenn." },
    ],
    filingPortalUrl: "https://www.tncourts.gov",
  },
  // Texas
  {
    stateSlug: "texas",
    trialCourts: [
      { name: "District Court", description: "General jurisdiction; civil cases, felonies, domestic relations" },
      { name: "County Court at Law", description: "Statutory county courts; civil cases up to a limit that is higher in some courts, misdemeanors, and in some counties family law cases" },
      { name: "Constitutional County Court", description: "Smaller civil cases, probate, Class A and B misdemeanors" },
      { name: "Justice Court", description: "Smaller civil cases, Class C misdemeanors, small claims" },
      { name: "Business Court", description: "Statewide specialized trial court; certain complex business disputes above a statutory amount, concurrent with the district courts" },
      { name: "Statutory Probate Court", description: "In the more populated counties; probate, guardianship and mental health matters" },
      { name: "Municipal Court", description: "Class C misdemeanors and city ordinance violations" },
    ],
    appellateCourts: [
      { name: "Courts of Appeals", description: "Regional intermediate appellate courts; civil and criminal appeals from district and county courts" },
      { name: "Fifteenth Court of Appeals", description: "Statewide intermediate appellate court for civil cases; exclusive jurisdiction over appeals in cases brought by or against the state and appeals from the Business Court" },
      { name: "Texas Court of Criminal Appeals", description: "Highest court for criminal cases" },
    ],
    supremeCourt: "Supreme Court of Texas",
    federalDistricts: [
      { name: "Northern District of Texas", abbreviation: "N.D. Tex." },
      { name: "Southern District of Texas", abbreviation: "S.D. Tex." },
      { name: "Eastern District of Texas", abbreviation: "E.D. Tex." },
      { name: "Western District of Texas", abbreviation: "W.D. Tex." },
    ],
    filingPortalUrl: "https://www.txcourts.gov",
  },
  // Utah
  {
    stateSlug: "utah",
    trialCourts: [
      { name: "District Court", description: "General jurisdiction; all civil cases, felonies, domestic relations cases such as divorce, and probate" },
      { name: "Justice Court", description: "Operated by cities and counties; small claims, class B and C misdemeanors, ordinance violations and infractions" },
      { name: "Juvenile Court", description: "Youth who violate the law, and abused, neglected or dependent children" },
      { name: "Business and Chancery Court", description: "Statewide; contract and business cases above a statutory amount or seeking solely equitable relief, shared with the District Court" },
    ],
    appellateCourts: [
      { name: "Utah Court of Appeals", description: "Intermediate appellate court; Juvenile Court appeals, and District Court domestic relations and criminal appeals below a first-degree or capital felony" },
    ],
    supremeCourt: "Utah Supreme Court",
    federalDistricts: [
      { name: "District of Utah", abbreviation: "D. Utah" },
    ],
    filingPortalUrl: "https://www.utcourts.gov",
  },
  // Vermont
  {
    stateSlug: "vermont",
    trialCourts: [
      { name: "Superior Court", description: "General jurisdiction; the state's trial court, with civil, criminal, family and probate divisions and a statewide environmental division" },
    ],
    appellateCourts: [],
    supremeCourt: "Vermont Supreme Court",
    federalDistricts: [
      { name: "District of Vermont", abbreviation: "D. Vt." },
    ],
    filingPortalUrl: "https://www.vtcourts.gov",
  },
  // Virginia
  {
    stateSlug: "virginia",
    trialCourts: [
      { name: "Circuit Court", description: "General jurisdiction; larger civil cases, felonies, divorce, wills and estates, appeals from the district courts" },
      { name: "General District Court", description: "Smaller civil cases, misdemeanors, traffic, small claims" },
      { name: "Juvenile and Domestic Relations District Court", description: "All matters involving juveniles; family matters such as custody, support and visitation; family abuse cases and criminal cases between family or household members" },
    ],
    appellateCourts: [
      { name: "Court of Appeals of Virginia", description: "Intermediate appellate court; hears appeals of right from circuit court civil judgments, traffic and criminal convictions, and Workers' Compensation Commission decisions" },
    ],
    supremeCourt: "Supreme Court of Virginia",
    federalDistricts: [
      { name: "Eastern District of Virginia", abbreviation: "E.D. Va." },
      { name: "Western District of Virginia", abbreviation: "W.D. Va." },
    ],
    filingPortalUrl: "https://www.vacourts.gov",
  },
  // Washington
  {
    stateSlug: "washington",
    trialCourts: [
      { name: "Superior Court", description: "General jurisdiction; all civil, criminal, and domestic matters" },
      { name: "District Court", description: "Civil cases up to a statutory limit, misdemeanors, traffic, small claims" },
      { name: "Municipal Court", description: "City ordinance violations within municipal limits" },
    ],
    appellateCourts: [
      { name: "Court of Appeals, Division I", description: "Covers King, San Juan, Island, Skagit, Whatcom, and Snohomish counties" },
      { name: "Court of Appeals, Division II", description: "Covers Pierce, Mason, Thurston, and other southwest counties" },
      { name: "Court of Appeals, Division III", description: "Covers eastern Washington" },
    ],
    supremeCourt: "Washington Supreme Court",
    federalDistricts: [
      { name: "Western District of Washington", abbreviation: "W.D. Wash." },
      { name: "Eastern District of Washington", abbreviation: "E.D. Wash." },
    ],
    filingPortalUrl: "https://www.courts.wa.gov",
  },
  // West Virginia
  {
    stateSlug: "west-virginia",
    trialCourts: [
      { name: "Circuit Court", description: "General jurisdiction; civil and equity cases, felonies and certain misdemeanors, and appeals from magistrate and municipal courts" },
      { name: "Magistrate Court", description: "Limited jurisdiction; small claims and smaller civil cases, misdemeanors, and preliminary examinations in felony cases" },
      { name: "Family Court", description: "Divorce, annulment, separate maintenance, paternity, allocation of parental responsibility and family support, and final hearings in domestic violence civil proceedings" },
      { name: "Municipal Court", description: "Municipal ordinance violations" },
    ],
    appellateCourts: [
      { name: "Intermediate Court of Appeals", description: "Opened July 2022; appeals of final orders and judgments in civil, family, workers' compensation, administrative, and guardianship and conservatorship cases" },
    ],
    supremeCourt: "Supreme Court of Appeals of West Virginia",
    federalDistricts: [
      { name: "Northern District of West Virginia", abbreviation: "N.D.W. Va." },
      { name: "Southern District of West Virginia", abbreviation: "S.D.W. Va." },
    ],
    filingPortalUrl: "https://www.courtswv.gov",
  },
  // Wisconsin
  {
    stateSlug: "wisconsin",
    trialCourts: [
      { name: "Circuit Court", description: "General jurisdiction; all civil, criminal, family, and probate matters" },
    ],
    appellateCourts: [
      { name: "Wisconsin Court of Appeals", description: "Intermediate appellate court" },
    ],
    supremeCourt: "Wisconsin Supreme Court",
    federalDistricts: [
      { name: "Eastern District of Wisconsin", abbreviation: "E.D. Wis." },
      { name: "Western District of Wisconsin", abbreviation: "W.D. Wis." },
    ],
    filingPortalUrl: "https://www.wicourts.gov",
  },
  // Wyoming
  {
    stateSlug: "wyoming",
    trialCourts: [
      { name: "District Court", description: "General jurisdiction; felonies, larger civil cases, family law, juvenile and probate matters, and appeals from lower courts" },
      { name: "Circuit Court", description: "Civil cases below the district court threshold, misdemeanors, small claims, traffic" },
      { name: "Chancery Court", description: "Statewide; commercial, business and trust cases seeking declaratory or injunctive relief or a money recovery above a statutory amount; bench trials" },
      { name: "Municipal Court", description: "Violations of city ordinances" },
    ],
    appellateCourts: [],
    supremeCourt: "Wyoming Supreme Court",
    federalDistricts: [
      { name: "District of Wyoming", abbreviation: "D. Wyo." },
    ],
    filingPortalUrl: "https://www.wyocourts.gov",
  },
  // U.S. territories (added 2026-06-27)
  {
    stateSlug: "puerto-rico",
    trialCourts: [
      { name: "Court of First Instance (Tribunal de Primera Instancia)", description: "General jurisdiction trial court of the Commonwealth, organized into Superior and Municipal divisions; hears civil and criminal matters" },
    ],
    appellateCourts: [
      { name: "Puerto Rico Court of Appeals (Tribunal de Apelaciones)", description: "Intermediate appellate court reviewing decisions of the Court of First Instance" },
    ],
    supremeCourt: "Supreme Court of Puerto Rico (Tribunal Supremo de Puerto Rico)",
    federalDistricts: [
      { name: "District of Puerto Rico", abbreviation: "D.P.R." },
    ],
  },
  {
    stateSlug: "us-virgin-islands",
    trialCourts: [
      { name: "Superior Court of the Virgin Islands", description: "General jurisdiction trial court for local civil and criminal matters" },
    ],
    appellateCourts: [],
    supremeCourt: "Supreme Court of the Virgin Islands",
    federalDistricts: [
      { name: "District Court of the Virgin Islands", abbreviation: "D.V.I." },
    ],
  },
  {
    stateSlug: "guam",
    trialCourts: [
      { name: "Superior Court of Guam", description: "General jurisdiction trial court for local civil and criminal matters" },
    ],
    appellateCourts: [],
    supremeCourt: "Supreme Court of Guam",
    federalDistricts: [
      { name: "District Court of Guam", abbreviation: "D. Guam" },
    ],
  },
  {
    stateSlug: "american-samoa",
    trialCourts: [
      { name: "High Court of American Samoa (Trial Division)", description: "General jurisdiction; felonies, larger civil cases, domestic relations, probate and admiralty matters" },
      { name: "District Court of American Samoa", description: "Limited jurisdiction; smaller civil cases, small claims, misdemeanors, traffic, adoptions, reciprocal support enforcement and public health cases" },
      { name: "High Court of American Samoa (Land and Titles Division)", description: "Exclusive jurisdiction over matai titles and land controversies" },
    ],
    appellateCourts: [
      { name: "High Court of American Samoa (Appellate Division)", description: "Highest local court; reviews decisions of the High Court trial divisions" },
    ],
    supremeCourt: "High Court of American Samoa, Appellate Division",
    federalDistricts: [],
    venueNote: "American Samoa has no separate supreme court and no local U.S. district court; the High Court exercises limited federal jurisdiction, and other federal matters are generally heard in the U.S. District Courts for the District of Hawaii or the District of Columbia.",
  },
  {
    stateSlug: "northern-mariana-islands",
    trialCourts: [
      { name: "Superior Court of the Commonwealth of the Northern Mariana Islands", description: "General jurisdiction trial court for local civil and criminal matters" },
    ],
    appellateCourts: [],
    supremeCourt: "Supreme Court of the Commonwealth of the Northern Mariana Islands",
    federalDistricts: [
      { name: "District Court for the Northern Mariana Islands", abbreviation: "D.N. Mar. I." },
    ],
  },
];

export function getCourtsByState(stateSlug: string): StateCourtSystemEntry | undefined {
  return stateCourts.find((c) => c.stateSlug === stateSlug);
}

export type TrialCourt = StateCourtSystem["trialCourts"][number];

/** Which courts a page should list: the courts that hear an injury,
 * employment, or other damages claim of any size ("general"); the courts that
 * hear divorce ("family", from family-courts.mjs); the chancery and business
 * courts and then the general list for a commercial dispute ("commercial");
 * or, for the commercial and shareholder claims of a tax or transfer pricing
 * dispute ("business"), the chancery and business courts and the
 * general-jurisdiction courts alone, without a business court open only above
 * a statutory amount (the pages name these courts with no room to say so). */
export type CourtSelection = "general" | "family" | "commercial" | "business";

const GENERAL_JURISDICTION = /general jurisdiction|general civil/i;
const COMMERCIAL = /chancery|business|commercial/i;
const AMOUNT_LIMITED_BUSINESS_COURT = /above a statutory amount/i;

/**
 * Courts outside the general-jurisdiction ones that a damages claim of the
 * size an economist reports on can be filed in: a court with no dollar limit
 * (Georgia's State Court), a county court whose own description states its
 * limit, and the court for claims against the state itself. Named one by one,
 * so an equity, family, probate, or limited court is never listed by default.
 */
export const ALSO_HEARS_DAMAGES_CLAIMS: Record<string, readonly string[]> = {
  georgia: ["State Court"],
  michigan: ["Court of Claims"],
  mississippi: ["County Court"],
  "new-york": ["Court of Claims"],
  ohio: ["Court of Claims"],
  texas: ["County Court at Law"],
};

const courtText = (c: TrialCourt) => `${c.name} ${c.description}`;

/**
 * The trial courts to show for a page, most relevant first (see
 * CourtSelection). Falls back to the first `limit` courts only when nothing
 * is eligible.
 */
export function selectTrialCourts(courts: StateCourtSystem, kind: CourtSelection = "general", limit = 3): TrialCourt[] {
  const all = courts.trialCourts;
  if (kind === "family") {
    const divorce = divorceCourts(courts.stateSlug).map(({ name, description }) => ({ name, description }));
    if (divorce.length > 0) return divorce;
  }
  const also = ALSO_HEARS_DAMAGES_CLAIMS[courts.stateSlug] ?? [];
  const preferred = kind === "commercial" || kind === "business"
    ? all.filter((c) => COMMERCIAL.test(courtText(c)) && !(kind === "business" && AMOUNT_LIMITED_BUSINESS_COURT.test(c.description)))
    : [];
  const general = all.filter((c) => GENERAL_JURISDICTION.test(c.description) && !preferred.includes(c));
  const rest = kind === "business" ? [] : all.filter((c) => also.includes(c.name) && !preferred.includes(c) && !general.includes(c));
  const picked = [...preferred, ...general, ...rest].slice(0, limit);
  return picked.length > 0 ? picked : all.slice(0, limit);
}

/** Display label for the state court system link ("njcourts.gov"). */
export function courtSystemLabel(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "state court system";
  }
}
