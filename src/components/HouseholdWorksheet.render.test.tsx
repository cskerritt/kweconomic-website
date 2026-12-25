import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import PillarGuide from "@/pages/templates/PillarGuide";
import { guides } from "@/data/guides";
import { renderRoute, visibleText } from "@/test-utils/markup";

const slug = "household-services-in-personal-injury";
const route = (name: string) => renderRoute("/guides/" + name, "/guides/:slug", PillarGuide);
const page = route(slug);
const sheet = page.split('id="household-worksheet"')[1].split("</section>")[0];
const prose = visibleText(sheet);

describe("household services worksheet", () => {
  it("subtracts only matching aide hours during the first half of the year", () => {
    for (const line of [
      "Fictional example", "8 hours a week preparing meals", "can still manage 3",
      "Weeks 1 to 26", "5 lost − 2 already priced = 3 hours per week", "3 hours × 26 weeks = 78 hours",
      "Weeks 27 to 52", "5 lost − 0 already priced = 5 hours per week", "5 hours × 26 weeks = 130 hours",
      "78 + 130 = 208 hours", "hours only", "supported local replacement rate",
    ]) expect(prose).toContain(line);
    expect(prose).toContain(`${(8 - 3) * 52 - 2 * 26} hours`);
  });

  it("renders the full example and a printable paper worksheet without interactive data collection", () => {
    expect(page.match(/id="household-worksheet"/g)).toHaveLength(1);
    expect(page).toContain('href="#household-worksheet"');
    expect(page).toContain('href="/calculators/household-services"');
    expect(sheet).toContain('aria-labelledby="household-worksheet-title"');
    expect(sheet).toContain('id="household-worksheet-title"');
    expect(sheet).toContain("<figcaption");
    expect(sheet).toContain("<caption");
    expect(sheet.match(/scope="col"/g)).toHaveLength(6);
    expect(sheet.match(/<td /g)).toHaveLength(18);
    expect(sheet).toContain("Print worksheet");
    expect(sheet).not.toContain('id="economic-exhibit"');
    expect(sheet).not.toMatch(/<(?:form|input|select|textarea|iframe)\b|contenteditable/i);
    const src = readFileSync("src/components/HouseholdWorksheet.tsx", "utf8");
    expect(src).not.toMatch(/fetch\(|sendBeacon|analytics|localStorage|sessionStorage|XMLHttpRequest/);
    expect(src).toContain('node.id = "economic-exhibit"');
    expect(src).toContain('"afterprint"');
  });

  it("leaves all other pillar guides alone", () => {
    for (const guide of guides.filter(g => g.slug !== slug)) {
      expect(route(guide.slug), guide.slug).not.toContain("household-worksheet");
    }
  });
});
