import { describe, expect, it } from "vitest";
import { renderRoute, visibleText } from "@/test-utils/markup";
import PillarGuide from "@/pages/templates/PillarGuide";
import { guides } from "./guides";

const usd = (amount: number) => "$" + amount.toLocaleString("en-US");

function example(slug: string) {
  const guide = guides.find((g) => g.slug === slug)!;
  expect(guide.dateModified >= "2026-12-24").toBe(true);
  const sections = guide.sections!.filter((section) => section.workedExample);
  expect(sections).toHaveLength(1);
  const data = sections[0].workedExample!;
  const html = renderRoute("/guides/" + slug, "/guides/:slug", PillarGuide);
  const tables = html.match(/<section id="worked-example"[^]*?<\/section>/g) ?? [];
  expect(tables).toHaveLength(1);
  const table = tables[0];
  if (!table) throw new Error('Missing worked example: ' + slug);
  const output = visibleText(table).replace(/\s+/g, " ");
  for (const phrase of ["Fictional example", data.assumptions, data.check]) expect(output).toContain(phrase);
  expect(table).toContain("<h3");
  expect(table).toContain('role="region"');
  expect(table.match(/scope="col"/g)).toHaveLength(3);
  expect(table.match(/scope="row"/g)).toHaveLength(data.rows.length);
  expect(guide.sources!.length).toBeGreaterThan(0);
  return output;
}

describe("attorney guide scenarios in the initial HTML", () => {
  it("splits hours at the contract raise, including a separate benefit rate change", () => {
    const text = example("how-lost-earnings-are-calculated");
    const pay = 800 * 34 + 1000 * 36;
    const benefits = 800 * 7 + 1000 * 8;
    for (const [before, after] of [[pay, 60000], [benefits, 8000], [pay + benefits, 68000]]) {
      expect(text).toContain(`${usd(before)} − ${usd(after)} = ${usd(before - after)}`);
    }
    expect(text).toContain("fund remittances");
  });

  it("holds other inputs fixed while bridging the two reports", () => {
    const text = example("how-to-rebut-an-economic-damages-report");
    for (const [hours, offset] of [[200, 46000], [120, 46000], [120, 50000]]) {
      expect(text).toContain(usd(62000 + hours * 45 - offset));
    }
    expect(text).toContain(`${usd(80 * 45)} of the ${usd(80 * 45 + 4000)} difference`);
  });

  it("separates annual pension payments from a single employer deposit", () => {
    const text = example("fringe-benefits-in-a-lost-earnings-claim");
    expect(text).toContain(usd(60000 * 0.015) + " less per year in retirement");
    expect(text).toContain(usd(60000 * 0.04) + " less deposited that year");
    expect(text).toContain("different payment dates");
  });

  it("uses a common cutoff for all education paths and identifies the limited horizon", () => {
    const text = example("economic-damages-for-a-minor-plaintiff");
    const actual = (26 - 20) * 24000;
    for (const [age, wage] of [[18, 38000], [22, 55000]]) {
      const total = (26 - age) * wage;
      expect(text).toContain(`${usd(total)} − ${usd(actual)} = ${usd(total - actual)}`);
    }
    expect(text).toContain("Neither amount estimates lifetime damages.");
  });

  it("reconciles owner labor and residual profits to the change before owner compensation", () => {
    const text = example("economic-damages-for-a-self-employed-plaintiff");
    const labor = 90000 - 49000;
    const residual = (145000 - 90000) - (84000 - 49000);
    expect(text).toContain(`${usd(labor)} labor difference and ${usd(residual)} residual profit difference`);
    expect(text).toContain(`original ${usd(labor + residual)} change`);
    expect(text).toContain("count the labor difference twice");
  });
});
