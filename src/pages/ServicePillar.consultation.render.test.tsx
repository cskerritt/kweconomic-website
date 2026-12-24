import { describe, expect, it, vi } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import ServicePillar from "./ServicePillar";

vi.mock("@/hooks/use-page-meta", () => ({ usePageMeta: vi.fn() }));

function render(slug: string) {
  return renderToStaticMarkup(
    createElement(
      MemoryRouter,
      { initialEntries: [`/services/${slug}`] },
      createElement(Routes, null, createElement(Route, {
        path: "/services/:serviceSlug",
        element: createElement(ServicePillar),
      })),
    ),
  );
}

describe("Service consultation guidance", () => {
  it("keeps the contact path and supporting resource for lost-earnings-and-earning-capacity", () => {
    const html = render("lost-earnings-and-earning-capacity");
    expect(html).toMatch(/<a\b[^>]*href="\/contact"[^>]*>\s*Discuss a Lost Earnings Analysis/);
    expect(html).toContain("What changed when the worker returned to work?");
    expect(html).toContain("securely.");
    expect(html.split('href="/compare/forensic-economist-vs-vocational-expert"')).toHaveLength(2);
  });

  it("keeps the contact path and supporting resource for expert-rebuttal-and-report-review", () => {
    const html = render("expert-rebuttal-and-report-review");
    expect(html).toMatch(/<a\b[^>]*href="\/contact"[^>]*>\s*Discuss a Damages Report Review/);
    expect(html).toContain("Which assumption changes the damages estimate?");
    expect(html).toContain("securely.");
    expect(html.split('href="/guides/how-to-rebut-an-economic-damages-report"')).toHaveLength(2);
  });

  it("leaves other consultation paths alone", () => {
    const html = render("household-services-valuation");
    expect(html).toContain("Request a Consultation");
    expect(html).toContain('href="/contact"');
    expect(html).not.toContain("What changed when the worker returned to work?");
    expect(html).not.toContain("Which assumption changes the damages estimate?");
  });
});
