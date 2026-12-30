import { describe, expect, it } from "vitest";
import { stateRegulations } from "@/data/regulations/state-regs";
import { divorceCourtsIn } from "@/data/courts/family-courts.mjs";
import { COMPENSATION_IS_TRIAL_COURT, compensationCourtsSentence, compensationForumLine } from "./compensation-forum";

const input = { claims: "Workers' Compensation", place: "Alabama", courtList: "the Circuit Court (General)", supremeCourt: "Supreme Court of Alabama" };

describe("workers' compensation sentences", () => {
  it("name the court once where the trial court hears the claim", () => {
    const s = compensationCourtsSentence({ ...input, forum: "Alabama Circuit Court" });
    expect(s.match(/Circuit Court/g)).toHaveLength(1);
    expect(s).toMatch(/^Contested workers' compensation claims in Alabama/);
    expect(compensationForumLine("Alabama Circuit Court").match(/Circuit Court/g)).toHaveLength(1);
  });
  it("name the board first and the civil courts for the third-party action elsewhere", () => {
    const s = compensationCourtsSentence({ ...input, place: "Ohio", forum: "Industrial Commission of Ohio" });
    expect(s).toContain("proceed before the Industrial Commission of Ohio, and third-party actions");
  });
  it("cover every row whose forum is a trial court", () => {
    const courts = stateRegulations.map((r) => r.compensationForum).filter((f) => /Circuit Court|District Court|Superior Court/.test(f));
    expect(courts).toEqual([...COMPENSATION_IS_TRIAL_COURT]);
  });
});

describe("the divorce court of one Louisiana parish", () => {
  it("is the Family Court in East Baton Rouge and the District Court elsewhere", () => {
    expect(divorceCourtsIn("louisiana", "East Baton Rouge Parish").map((c) => c.name)).toEqual(["Family Court of East Baton Rouge Parish"]);
    expect(divorceCourtsIn("louisiana", "Orleans Parish").map((c) => c.name)).toEqual(["District Court"]);
    expect(divorceCourtsIn("texas", "Harris County")).toHaveLength(2);
  });
});
