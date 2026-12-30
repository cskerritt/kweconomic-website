import { describe, it, expect } from "vitest";
import { ALSO_HEARS_DAMAGES_CLAIMS, getCourtsByState, selectTrialCourts, stateCourts } from "./state-courts";
import { DIVORCE_COURTS, divorceCourtsPhrase } from "./family-courts.mjs";
import { caseTypeCourtSelection, caseTypeStateFramework, caseTypes } from "../caseTypes";
import { getRegulationsByState } from "../regulations/state-regs";
import { americanSamoaCities } from "../cities/american-samoa";
import { getCityNarrative, getStateNarrative, serviceStateVenueParagraph } from "../narratives";
import { placeName } from "../geo-prose.mjs";
import { getServiceBySlug } from "../services";
import { states } from "../states";

// Written out here, not read from the data, so a change to either side fails:
// the courts each judiciary's own pages name for divorce (October 2026).
const DIVORCE: Record<string, string> = {
  alabama: "Circuit Court", alaska: "Superior Court", arizona: "Superior Court", arkansas: "Circuit Court",
  california: "Superior Court", colorado: "District Court", connecticut: "Superior Court", delaware: "Family Court",
  "district-of-columbia": "Family Court of the Superior Court of the District of Columbia", florida: "Circuit Court",
  georgia: "Superior Court", hawaii: "Family Court", idaho: "Magistrate Division of the District Court",
  illinois: "Circuit Court", indiana: "Circuit Court|Superior Court", iowa: "District Court", kansas: "District Court",
  kentucky: "Circuit Court|Family Court", louisiana: "District Court|Family Court of East Baton Rouge Parish",
  maine: "District Court", maryland: "Circuit Court", massachusetts: "Probate and Family Court",
  michigan: "Family Division of Circuit Court", minnesota: "District Court", mississippi: "Chancery Court",
  missouri: "Circuit Court", montana: "District Court", nebraska: "District Court", nevada: "District Court",
  "new-hampshire": "Circuit Court, Family Division", "new-jersey": "Superior Court, Chancery Division, Family Part",
  "new-mexico": "District Court", "new-york": "Supreme Court", "north-carolina": "District Court",
  "north-dakota": "District Court", ohio: "Court of Common Pleas", oklahoma: "District Court", oregon: "Circuit Court",
  pennsylvania: "Court of Common Pleas", "rhode-island": "Family Court", "south-carolina": "Family Court",
  "south-dakota": "Circuit Court", tennessee: "Circuit Court|Chancery Court|General Sessions Court",
  texas: "District Court|County Court at Law", utah: "District Court", vermont: "Family Division of the Superior Court",
  virginia: "Circuit Court", washington: "Superior Court", "west-virginia": "Family Court", wisconsin: "Circuit Court",
  wyoming: "District Court",
  "puerto-rico": "Superior Court of the Court of First Instance (Tribunal de Primera Instancia, Sala Superior)",
  "us-virgin-islands": "Family Division of the Superior Court of the Virgin Islands", guam: "Superior Court of Guam",
  "american-samoa": "High Court of American Samoa",
  "northern-mariana-islands": "Family Court of the Superior Court of the Commonwealth of the Northern Mariana Islands",
};

// The body that hears a disputed workers' compensation claim (October 2026).
const COMPENSATION: Record<string, RegExp> = {
  alabama: /^Alabama Circuit Court$/, colorado: /Office of Administrative Courts/, michigan: /Board of Magistrates/, wisconsin: /Department of Workforce Development/, "district-of-columbia": /Office of Hearings and Adjudication/,
  florida: /Judges of Compensation Claims/, minnesota: /Court of Administrative Hearings/, montana: /Workers' Compensation Court/,
  nebraska: /Workers' Compensation Court/, nevada: /Hearings Division/, "north-dakota": /Office of Administrative Hearings/,
  ohio: /Industrial Commission/, oregon: /Workers' Compensation Board/, pennsylvania: /Office of Adjudication/,
  "rhode-island": /Workers' Compensation Court/, tennessee: /Court of Workers' Compensation Claims/,
  washington: /Board of Industrial Insurance Appeals/, "west-virginia": /Board of Review/,
  wyoming: /Office of Administrative Hearings or the Wyoming Medical Commission/, "puerto-rico": /Industrial Commission/,
  "us-virgin-islands": /Hearings and Appeals Unit/,
};

const names = (slug: string, kind: "general" | "family" | "commercial" | "business", limit?: number) =>
  selectTrialCourts(getCourtsByState(slug)!, kind, limit).map((c) => c.name);

describe("courts listed for divorce", () => {
  it("are exactly the courts that hear divorce, in every jurisdiction", () => {
    expect(Object.keys(DIVORCE_COURTS).sort()).toEqual(states.map((s) => s.slug).sort());
    for (const s of states) expect(names(s.slug, "family").join("|"), s.slug).toBe(DIVORCE[s.slug]);
  });
  it("carry their county qualifier in the list and in prose", () => {
    for (const [slug, { courts }] of Object.entries(DIVORCE_COURTS)) {
      for (const c of courts) {
        expect(c.description, slug).toMatch(/divorce/);
        expect(c.description, slug).not.toMatch(/[()–—]|\$\d/);
        if (c.where) expect(c.description, slug).toMatch(/counties|Parish/);
      }
    }
    expect(divorceCourtsPhrase("texas")).toBe("the District Court or, in some counties, the County Court at Law");
    expect(divorceCourtsPhrase("louisiana")).toBe("the District Court or, in East Baton Rouge Parish, the parish Family Court");
    expect(divorceCourtsPhrase("indiana")).toBe("the Circuit Court or the Superior Court");
    for (const s of states) expect(getStateNarrative(s).legalContextFamily, s.slug).toContain(`are heard in ${divorceCourtsPhrase(s.slug)}, where`);
  });
});

describe("courts listed for injury, death, and employment claims", () => {
  it("are general-jurisdiction courts or the few named exceptions, never an equity, family, probate, or small-claims court", () => {
    const general = caseTypes.filter((c) => !c.nationalOnly && caseTypeCourtSelection(c).kind === "general").map((c) => c.category);
    for (const category of ["personal-injury", "wrongful-death", "med-mal", "workers-comp", "employment"]) expect(general).toContain(category);
    for (const s of states) {
      for (const c of selectTrialCourts(getCourtsByState(s.slug)!, "general")) {
        const label = `${s.slug}: ${c.name}`;
expect(c.name, label).not.toMatch(/chancery|family|probate|orphans|surrogate|juvenile|metropolitan|municipal|magistrate|justice|workers/i);
        expect(c.description, label).not.toMatch(/equity jurisdiction|limited jurisdiction|small claims|smaller civil/i);
        if (!/general jurisdiction|general civil/i.test(c.description)) expect(ALSO_HEARS_DAMAGES_CLAIMS[s.slug], label).toContain(c.name);
      }
    }
  });
  it("leave out Delaware's Chancery and Common Pleas courts and Bernalillo's Metropolitan Court", () => {
    expect(names("delaware", "general")).toEqual(["Superior Court"]);
    for (const kind of ["general", "commercial", "business"] as const) expect(names("new-mexico", kind)).toEqual(["District Court"]);
    expect(names("mississippi", "general")).toEqual(["Circuit Court", "County Court"]);
  });
  it("name only courts the row carries", () => {
    for (const [slug, list] of Object.entries(ALSO_HEARS_DAMAGES_CLAIMS)) {
      for (const n of list) expect(getCourtsByState(slug)!.trialCourts.map((c) => c.name), slug).toContain(n);
    }
  });
});

describe("the court rows", () => {
  it("carry no judge or county counts", () => {
    for (const c of stateCourts) {
      for (const t of [...c.trialCourts, ...c.appellateCourts]) expect(t.description, c.stateSlug).not.toMatch(/\d+-judge|\d+ (counties|judicial districts|circuits across)/);
    }
  });
  it("name a business court open only above an amount on commercial lists, with that limit, and not on the business selection", () => {
    for (const [slug, name] of [["texas", "Business Court"], ["iowa", "Iowa Business Court"], ["utah", "Business and Chancery Court"], ["wyoming", "Chancery Court"]]) {
      expect(names(slug, "commercial"), slug).toContain(name);
      expect(names(slug, "business"), slug).not.toContain(name);
    }
  });
});

describe("the workers' compensation body", () => {
  it("is the one that hears a disputed claim", () => {
    for (const [slug, re] of Object.entries(COMPENSATION)) expect(getRegulationsByState(slug)!.compensationForum, slug).toMatch(re);
  });
});

describe("American Samoa's one court", () => {
  it("is named without a county or district", () => {
    const s = states.find((x) => x.slug === "american-samoa")!;
    for (const c of americanSamoaCities) {
      const n = getCityNarrative(s, c.name, c.slug, c.county);
      for (const t of [n.venue, n.familyVenue, n.ipVenue].filter(Boolean)) {
        expect(t).toContain("the High Court of American Samoa.");
        expect(t).not.toContain("sitting in");
      }
    }
  });
});

describe("state law summaries corrected on 2026-12-30", () => {
  const regs = (slug: string) => {
    const r = getRegulationsByState(slug)!;
    return [r.damagesContext, r.generalContext];
  };
  it("note a separate limit on total recovery in malpractice claims, without a figure", () => {
    for (const slug of ["colorado", "indiana", "louisiana", "nebraska", "new-mexico"]) {
      for (const t of regs(slug)) {
        expect(t, slug).toMatch(/separate statute limits total recovery in some medical malpractice claims,? and counsel confirms whether it applies/);
        expect(t, slug).not.toMatch(/\$|\d/);
      }
    }
  });
  it("state the fault bars as the Florida and Wyoming statutes do", () => {
    for (const t of regs("florida")) {
      expect(t).toContain("found more than half at fault for the plaintiff's own harm");
      expect(t).toContain("other than medical negligence");
      expect(t).not.toContain("more at fault than");
    }
    for (const t of regs("wyoming")) {
      expect(t).toContain("more than half of the total fault of all actors");
      expect(t).not.toContain("combined fault of the defendants");
    }
  });
  it("leave the income tax forum to counsel in the three territories with their own income tax", () => {
    const tax = caseTypes.find((c) => c.slug === "tax-and-transfer-pricing-dispute")!;
    const FORUM = /Tax Court|Court of Federal Claims|\bCircuit\b/;
    for (const s of states) {
      const place = placeName(s.name);
      const territory = ["guam", "northern-mariana-islands", "us-virgin-islands"].includes(s.slug);
      const texts = [
        caseTypeStateFramework(tax, place, ""),
        getStateNarrative(s).legalContextTax,
        getCityNarrative(s, "Sample City", "sample-city").taxAnchor,
        serviceStateVenueParagraph(getServiceBySlug("transfer-pricing-expert-witness")!, s)!,
      ];
      for (const t of texts) {
        expect(t, s.slug).toMatch(/^[A-Z]/);
        if (territory) {
          expect(t, s.slug).not.toMatch(FORUM);
          expect(t, s.slug).toMatch(/counsel confirms/);
        }
      }
      if (!territory) expect(texts[2], s.slug).toMatch(FORUM);
    }
  });
});
