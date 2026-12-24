import { describe, expect, it } from "vitest";
import MethodologyExplainer from "@/pages/templates/MethodologyExplainer";
import { renderRoute, visibleText } from "@/test-utils/markup";
import { getMethod } from "./methods";
import { REFERENCES } from "./references";

function scenario(slug: string, sources: string[]) {
  const method = getMethod(slug)!;
  expect(method.dateModified).toBe("2026-12-24");
  const urls = method.sources.map((s) => s.url);
  for (const id of sources) expect(urls).toContain(REFERENCES[id].url);
  const html = renderRoute(`/methods/${slug}`, "/methods/:slug", MethodologyExplainer);
  const matches = html.match(/<section id="worked-example"[^]*?<\/section>/g)!;
  expect(matches).toHaveLength(1);
  const section = matches[0];
  expect(section).toContain("Fictional example");
  expect(section).toContain('role="region"');
  expect(section.match(/scope="col"/g)).toHaveLength(3);
  expect(section.match(/scope="row"/g)).toHaveLength(method.workedExample!.rows.length);
  return visibleText(section).replace(/[ |]+/g, " ");
}

const dollars = (n: number) => "$" + n.toLocaleString("en-US");

describe("economic testimony method examples in public HTML", () => {
  it("keeps the earnings base constant across two personal expense definitions", () => {
    const text = scenario("personal-consumption-tables", ["BLS_CEX"]);
    const income = 72000, maintenance = 12000, discretionary = 6000;
    for (const amount of [maintenance, maintenance + discretionary]) {
      expect(text).toContain(`${dollars(income)} − ${dollars(amount)} = ${dollars(income - amount)}`);
    }
    expect(text).toContain("Keep unpaid household work on a separate schedule");
  });

  it("nets replacement wages and benefits by month and separates future amounts", () => {
    const text = scenario("mitigation-and-offsets", ["BLS_ECEC"]);
    const expected = 5000 + 500;
    const residual = 4000 + 400;
    expect(text).toContain(`${dollars(2 * expected)} + ${dollars(4 * (expected - residual))} ` +
      dollars(6 * expected - 4 * residual));
    expect(text).toContain(`${dollars(6 * (expected - residual))} before discounting`);
    expect(text).toContain("increase the past shortfall by $400");
  });

  it("compounds medical prices and discounts one payment over equal periods", () => {
    const slug = "net-discount-rate-sensitivity";
    const text = scenario(slug, ["BLS_CPI_MEDICAL", "TREASURY_YIELD"]);
    expect(getMethod(slug)!.summary).toContain("(1 + discount rate) ÷ (1 + growth rate) − 1");
    for (const [growth, discount] of [[3, 4], [4, 4], [5, 4], [3, 5]]) {
      const future = 10000 * (1 + growth / 100) ** 10;
      const pv = Math.round(future / (1 + discount / 100) ** 10);
      expect(text).toContain(`(1.0${growth} ÷ 1.0${discount})¹⁰ = ${dollars(pv)}`);
    }
  });

  it("reconciles partial reopening receipts and leaves continuing rent in place", () => {
    const text = scenario("period-of-restoration-analysis", ["DUANE_READE", "BEAUTYTUFT"]);
    const week1 = 20000 * 0.6, week2 = (20000 - 12000) * 0.6;
    expect(text).toContain(`${dollars(week1)} + ${dollars(week2)} ${dollars(week1 + week2)}`);
    expect(text).toContain(`combined amount becomes ${dollars(week1 + week2 + 1000)}`);
    expect(text).toContain("ordinary rent again would count it twice");
  });

  it("allocates each disputed product once and evaluates accessory sales separately", () => {
    const text = scenario("reasonable-royalty-analysis", ["STATE_INDUSTRIES_MOR_FLO", "EXMARK", "RITE_HITE"]);
    for (const units of [300, 300 - 120]) {
      expect(text).toContain(`1,000 − ${units} = ${1000 - units}`);
    }
    expect(text).toContain("convoyed sales separate");
    expect(text).toContain("function together");
  });
});
