import { describe, expect, it } from "vitest";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { OFFICES, OFFICE_LIST, OFFICE_PLACES, OFFICE_PLACES_SHORT, ORG_NAME, ORG_SHORT, joinPlaces } from "@/lib/brand";
import { homepageFaqs } from "@/data/home-faqs.mjs";
import { consultationOffices } from "@/data/consultation";

// The homepage FAQ and the llms files went on listing two offices after the
// third opened (found 2026-12-23). Prose lists now derive from OFFICES in
// brand.ts, and this file fails on any list that names some of the offices
// and not the others.
const ROOT = process.cwd();
const cities = OFFICES.map((o) => o.addressLocality);
const read = (p: string) => readFileSync(join(ROOT, p), "utf8");

describe("office lists", () => {
  it("OFFICE_LIST names every office in full", () => {
    expect(OFFICE_LIST).toBe("Hackensack, New Jersey; Richmond, Virginia; and Smithfield, Rhode Island");
    expect(OFFICE_PLACES_SHORT).toEqual(["Hackensack, NJ", "Richmond, VA", "Smithfield, RI"]);
    expect(joinPlaces(["A, B"])).toBe("A, B");
    expect(joinPlaces(["A, B", "C, D"])).toBe("A, B and C, D");
  });

  it("the homepage FAQ and the consultation offices name every office", () => {
    const answer = homepageFaqs(ORG_NAME, ORG_SHORT).find((f) => /Where does/.test(f.question))!.answer;
    for (const place of OFFICE_PLACES) expect(answer).toContain(place);
    expect(consultationOffices.map((o) => o.location)).toEqual(OFFICE_PLACES);
  });

  it("llms.txt and llms-full.txt list every office", () => {
    for (const place of OFFICE_PLACES) {
      expect(read("public/llms.txt")).toMatch(new RegExp(`- (Headquarters|Office): ${place}`));
      expect(read("public/llms-full.txt")).toMatch(new RegExp(`- (Headquarters|Office): ${place}`));
    }
    expect(read("public/llms-full.txt")).toContain(`has offices in ${OFFICE_LIST}`);
  });

  it("every page that spells out an office block spells out all of them", () => {
    for (const page of ["src/pages/Contact.tsx", "src/pages/ScheduleConsultation.tsx"]) {
      for (const city of cities) expect(read(page), `${page}: ${city}`).toContain(city);
    }
    for (const page of ["src/pages/Home.tsx", "src/pages/About.tsx"]) expect(read(page), page).toMatch(/OFFICE_(LIST|PLACES_SHORT)/);
  });

  it("no line of source names two offices and leaves one out", () => {
    const files: string[] = [];
    const walk = (dir: string) => {
      for (const name of readdirSync(dir)) {
        const p = join(dir, name);
        if (statSync(p).isDirectory()) walk(p);
        else if (/\.(tsx?|mjs)$/.test(name) && !/\.test\./.test(name)) files.push(p);
      }
    };
    for (const d of ["src", "scripts", "lib"]) walk(join(ROOT, d));
    const partial: string[] = [];
    for (const f of files) {
      readFileSync(f, "utf8").split("\n").forEach((line, i) => {
        if (/^\s*(\/\/|\*|\/\*)/.test(line)) return; // comments are not copy
        const named = cities.filter((c) => line.includes(c));
        if (named.length > 1 && named.length < cities.length) partial.push(`${relative(ROOT, f)}:${i + 1}`);
      });
    }
    expect(partial).toEqual([]);
  });
});
