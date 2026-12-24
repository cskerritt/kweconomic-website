import { states } from "../states";
import { collateralSourceRule } from "./collateralSourceRule";
import { fairValueBuyout } from "./fairValueBuyout";
import { newBusinessRule } from "./newBusinessRule";
import { prejudgmentInterest } from "./prejudgmentInterest";
import type { JurisdictionTable } from "./types";
import { wrongfulDeathDamages } from "./wrongfulDeathDamages";

export type { JurisdictionRow, JurisdictionTable, RowSource } from "./types";

/** The state-by-state reference tables, one page each at /jurisdictions/<slug> (JurisdictionReference.tsx). */
export const jurisdictionTables: JurisdictionTable[] = [newBusinessRule, prejudgmentInterest, wrongfulDeathDamages, collateralSourceRule, fairValueBuyout];

/** The jurisdictions a table can cover: the 50 states and the District of Columbia, in states.ts order by name. */
export const tableStates = states.filter((s) => s.type !== "territory").sort((a, b) => a.name.localeCompare(b.name));

/** Names of the states a table has no confirmed source for, alphabetical. The page states them in one sentence. */
export const unconfirmedStates = (table: JurisdictionTable): string[] =>
  tableStates.filter((s) => !table.rows.some((r) => r.state === s.slug)).map((s) => (s.slug === "district-of-columbia" ? "the District of Columbia" : s.name));

/** The one plain sentence under the table (also in llms-full.txt); empty when every state has a row. */
export function unconfirmedSentence(table: JurisdictionTable): string {
  const names = unconfirmedStates(table);
  if (!names.length) return "";
  const list = names.length === 1 ? names[0] : `${names.slice(0, -1).join(", ")}${names.length > 2 ? "," : ""} and ${names[names.length - 1]}`;
  return `No official or published source was confirmed for ${list}, so ${names.length === 1 ? "that jurisdiction is" : "those jurisdictions are"} left out of the table.`;
}
