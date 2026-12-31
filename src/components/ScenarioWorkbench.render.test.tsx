import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import ScenarioWorkbench from "./ScenarioWorkbench";
import { allCalculators } from "@/data/calculators";

// Math.pow differs in its last digit between browser engines, so a chart
// coordinate printed unrounded makes Safari reject the prerendered page.
describe("the projection chart", () => {
  it.each(allCalculators.map((c) => [c.slug, c] as const))("prints coordinates of two decimals at most on %s", (_slug, tool) => {
    const html = renderToStaticMarkup(<ScenarioWorkbench tool={tool} />);
    const drawn = [...html.matchAll(/points="([^"]*)"|d="(M6 [\d.]+h308)"/g)].map((m) => m[1] ?? m[2]);
    expect(drawn.join(" ")).not.toMatch(/\.\d{3,}/);
    const lines = drawn.filter((d) => d.startsWith("M6"));
    expect(new Set(lines).size).toBe(lines.length);
  });
});
