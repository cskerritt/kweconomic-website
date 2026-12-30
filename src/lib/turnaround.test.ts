import { describe, expect, it } from "vitest";
import { faqs } from "@/data/faqs";
import { guides } from "@/data/guides";
import { homepageFaqs } from "@/data/home-faqs.mjs";
import { journeys } from "@/data/journeys";
import { services } from "@/data/services";
import {
  TURNAROUND_OPTIONS,
  COMPLEX_TURNAROUND,
  DEFAULT_TURNAROUND,
  STANDARD_TURNAROUND,
  serviceTurnaround,
  turnaroundLabel,
  type TurnaroundOption,
} from "./turnaround";

describe("turnaround constants", () => {
  it("offers Standard first so it is the default-selected option", () => {
    expect(TURNAROUND_OPTIONS[0].value).toBe("standard");
  });

  it("has exactly the two allowed values", () => {
    expect(TURNAROUND_OPTIONS.map((o) => o.value)).toEqual(["standard", "rush"]);
  });

  it("defaults to standard", () => {
    expect(DEFAULT_TURNAROUND).toBe("standard");
  });

  it("renders display labels with no day numbers", () => {
    expect(turnaroundLabel("rush")).toBe("Rush");
    expect(turnaroundLabel("standard")).toBe("Standard");
  });

  it("contains no day numbers anywhere in the module surface", () => {
    const joined = JSON.stringify(TURNAROUND_OPTIONS) + DEFAULT_TURNAROUND;
    expect(joined).not.toMatch(/\d/);
    const opt: TurnaroundOption = "rush";
    expect(opt).toBe("rush");
  });
});

// Decided 2026-12-30: standard matters state the 60 days, complex matters the
// schedule set at the start, and nothing promises a shorter time or a time for
// one phase.
describe("the schedule for finished work", () => {
  const COUNT = "(?:\\d+|one|two|three|four|five|six|seven|eight|ten|several|a few|few|a couple of)";
  const PROMISE = new RegExp(`\\b(?:about|within|in|takes?|allow|typically|once) (?:a|${COUNT})(?: (?:to|or) ${COUNT})?[ -](?:business )?(?:day|week|month)s?\\b|\\b${COUNT} (?:to|or) ${COUNT} (?:day|week)s\\b|\\bseveral weeks\\b|\\bin days\\b|turned around|within weeks|week before (?:testimony|a hearing|the deposition)|weeks before the deposition`, "i");
  const COMPLEX_CASES = ["fraud-and-embezzlement", "tax-and-transfer-pricing-dispute", "intellectual-property-infringement", "trade-secret-and-unfair-competition"];

  it("reads as decided for each pillar", () => {
    expect(STANDARD_TURNAROUND).toBe("Reports are typically completed within 60 days of receiving the records.");
    expect(serviceTurnaround("lost-earnings-and-earning-capacity")).toBe(STANDARD_TURNAROUND);
    for (const slug of ["fraud-and-asset-tracing", "intellectual-property-damages", "transfer-pricing-expert-witness"]) expect(serviceTurnaround(slug)).toBe(COMPLEX_TURNAROUND);
  });

  it("gives service phases no duration", () => {
    for (const s of services) for (const p of s.timeline ?? []) expect(`${p.phase} ${p.detail}`, s.slug).not.toMatch(/\b(?:day|week|month)s?\b/i);
  });

  it("is stated once on each considering and retaining page, by the kind of matter", () => {
    for (const j of journeys) {
      const text = [j.timeline, ...j.faqs.flatMap((f) => [f.question, f.answer]), ...j.checklist, ...j.questionsToAsk].join(" ");
      const label = `${j.stage}/${j.caseTypeSlug}`;
      expect(j.timeline.replace(STANDARD_TURNAROUND, ""), label).not.toMatch(PROMISE);
      expect(j.timeline.replace(STANDARD_TURNAROUND, ""), label).not.toMatch(/\b(?:one|two|three|\d+) (?:day|week|month)s?\b/i);
      if (j.stage !== "considering" && j.stage !== "retaining") continue;
      const complex = COMPLEX_CASES.includes(j.caseTypeSlug);
      expect(text.split(STANDARD_TURNAROUND).length - 1, label).toBe(complex ? 0 : 1);
      if (complex) expect(j.timeline, label).toContain("is set at the start of the engagement");
    }
  });

  it("is the only schedule the FAQs and the rebuttal guide give", () => {
    for (const f of [...faqs, ...homepageFaqs("KW Economics", "KWE")]) {
      if (!/how long does an economic damages report take/i.test(f.question)) continue;
      expect(f.answer).toContain(STANDARD_TURNAROUND);
      expect(f.answer).toContain("the schedule is set at the start of the engagement");
      expect(f.answer).toContain("by agreement");
      expect(f.answer.replace(STANDARD_TURNAROUND, "")).not.toMatch(PROMISE);
    }
    expect(JSON.stringify(guides)).not.toMatch(/apportionment opinion in days|Faster than an affirmative report/);
  });
});
