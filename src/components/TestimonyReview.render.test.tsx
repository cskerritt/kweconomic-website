import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { getGuide } from "@/data/guides";
import TestimonyReview from "./TestimonyReview";

const html = renderToStaticMarkup(<MemoryRouter><TestimonyReview /></MemoryRouter>);
const panels = [...html.matchAll(/<details\b[^>]*>([\s\S]*?)<\/details>/g)].map((m) => m[1]);

describe("economic testimony review", () => {
  it("offers three accessible question sets with no client interaction required to render the content", () => {
    expect(html).toContain('aria-labelledby="testimony-review"');
    expect(html.match(/id="testimony-review"/g)).toHaveLength(1);
    expect(html).not.toMatch(/<(?:input|script|form|textarea|h1)\b/);
    expect(panels).toHaveLength(3);
    for (const [idx, topic] of ["disclosure", "deposition", "rebuttal"].entries()) {
      expect(panels[idx]).toMatch(new RegExp("^<summary[^>]*>[^<]*" + topic, "i"));
      expect(panels[idx]).toContain("Records to locate or request");
      expect(panels[idx].match(/<li>[^<]+\?[^<]*<\/li>/g)).toHaveLength(2);
    }
  });

  it("connects each stage with the appropriate federal rule and an existing guide", () => {
    const sections = ["26(a)(2)(B)", "702(b)", "26(a)(2)(D)(ii)"];
    const guides = new Set<string>();
    for (const [idx, panel] of panels.entries()) {
      expect(panel).toContain(sections[idx]);
      const document = idx === 1 ? "evidence" : "civil-procedure";
      expect(panel).toContain('href="https://www.uscourts.gov/sites/default/files/document/federal-rules-of-' + document + '.pdf#page=');
      const slug = panel.match(/href="\/guides\/([a-z-]+)"/)?.[1];
      expect(slug).toBeTruthy();
      if (slug) {
        expect(getGuide(slug)).toBeDefined();
        guides.add(slug);
      }
    }
    expect(guides.size).toBe(3);
    expect(html).toContain("court orders");
  });
});
