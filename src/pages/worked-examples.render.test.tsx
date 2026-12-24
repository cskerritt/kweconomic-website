import { describe, expect, it } from "vitest";
import { renderRoute, visibleText } from "@/test-utils/markup";
import CaseTypeHub from "./templates/CaseTypeHub";
import MethodologyExplainer from "./templates/MethodologyExplainer";
import PillarGuide from "./templates/PillarGuide";

const dollars = (n: number) => "$" + n.toLocaleString("en-US");

function example(path: string) {
  const base = path.split("/")[1];
  const Page = base === "methods" ? MethodologyExplainer : base === "guides" ? PillarGuide : CaseTypeHub;
  const html = renderRoute(path, `/${base}/:slug`, Page);
  const sections = html.match(/<section id="worked-example"[^]*?<\/section>/g);
  expect(sections).toHaveLength(1);
  const section = sections![0];
  expect(section).toContain("Fictional example");
  expect(section).toContain('role="region"');
  expect(section).toContain('<caption class="sr-only">');
  expect(section.match(/scope="col"/g)).toHaveLength(3);
  expect(section.match(/scope="row"/g)?.length).toBeGreaterThanOrEqual(2);
  return visibleText(section).replace(/[ |]+/g, " ");
}

describe("worked examples in public HTML", () => {
  it("distinguishes vesting from the choice of pension start age", () => {
    const text = example("/methods/fringe-benefits-valuation");
    const full = 5 * 120;
    expect(text).toContain("$0 under the assumed rule");
    expect(text).toContain(`5 × $120 = ${dollars(full)}`);
    expect(text).toContain(`80% × ${dollars(full)} = ${dollars(0.8 * full)}`);
  });

  it("nets the May return against the original quarter's commission", () => {
    const text = example("/methods/wage-growth-and-earnings-projection");
    const paid = (140000 - 100000) * 0.05;
    const recovered = 10000 * 0.05;
    for (const amount of [paid, recovered, paid - recovered]) expect(text).toContain(dollars(amount));
    expect(text).toContain("first-quarter sales");
  });

  it("separates the K-1 amount from cash deposits and the bill paid directly", () => {
    const text = example("/guides/income-determination-in-divorce");
    const salary = 60000, distribution = 15000, allocation = 40000, bill = 3000;
    for (const amount of [salary + allocation, salary + distribution, salary + distribution + bill]) {
      expect(text).toContain(`= ${dollars(amount)}`);
    }
    expect(text).toContain("does not determine the amount to use for support");
  });

  it("applies the same earn-out threshold to both overhead treatments", () => {
    const text = example("/case-types/post-acquisition-and-earn-out-dispute");
    for (const cost of [82, 82 - 4]) {
      const profit = 100 - cost;
      expect(text).toContain(`100 − ${cost} = ${profit} units ${profit >= 20 ? 10 : 0} units`);
    }
  });

  it("attributes alternative shares of the profit on the disputed shirts only", () => {
    const text = example("/case-types/intellectual-property-infringement");
    const profit = 1000 - 700 - 180;
    for (const amount of [profit, profit / 5, 2 * profit / 5]) expect(text).toContain(`${amount} profit units`);
    expect(text).toContain("neither is a benchmark");
  });
});
