import { describe, expect, it, vi } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { allCalculators } from "@/data/calculators";
import { recordCalculatorAction } from "@/lib/public-metrics";
import ScenarioWorkbench from "./ScenarioWorkbench";
import { createScenarioEdits } from "./scenario-edits";

vi.mock("@/lib/public-metrics", () => ({ recordCalculatorAction: vi.fn() }));

describe("calculator actions per workbench visit", () => {
  it("prerenders all ten valid scenarios without recording interactions", () => {
    expect(allCalculators).toHaveLength(10);
    for (const tool of allCalculators) {
      const markup = renderToStaticMarkup(createElement(ScenarioWorkbench, { tool }));
      expect(markup).toContain("Fictional example");
      expect(markup).toContain("Selected rates");
    }
    expect(recordCalculatorAction).not.toHaveBeenCalled();
  });

  it("ignores initial examples, rerenders, browser autofill and synthetic changes", () => {
    const record = vi.fn();
    const visit = createScenarioEdits(record);
    visit.rendered(false);
    visit.rendered(true);
    for (const [trusted, type, autofill] of [
      [true, undefined, false], [true, "insertReplacementText", false],
      [true, "insertText", true], [false, "insertText", false],
    ] as const) {
      visit.changed(trusted, type, autofill);
      visit.rendered(true);
    }
    expect(record).not.toHaveBeenCalled();
  });

  it("counts the first edit, waits for a valid custom result, and ignores resets", () => {
    const record = vi.fn();
    const visit = createScenarioEdits(record);
    visit.changed(true, "deleteContentBackward", false);
    visit.rendered(false);
    visit.rendered(false);
    visit.rendered(true);
    visit.changed(true, "insertReplacementText", false);
    visit.rendered(true);
    expect(record.mock.calls).toEqual([["calculator_start"]]);
    visit.changed(true, "insertFromPaste", false);
    visit.rendered(true);
    visit.rendered(true);
    visit.changed(true, "insertText", false);
    visit.rendered(true);
    expect(record.mock.calls).toEqual([["calculator_start"], ["calculator_complete"]]);
  });

  it("allows a valid first edit to count both steps on each new visit", () => {
    const record = vi.fn();
    for (const type of ["insertText", "insertCompositionText", "insertFromDrop"]) {
      const visit = createScenarioEdits(record);
      visit.changed(true, type, false);
      visit.rendered(true);
    }
    expect(record.mock.calls).toEqual(Array(3).fill([["calculator_start"], ["calculator_complete"]]).flat());
  });
});
