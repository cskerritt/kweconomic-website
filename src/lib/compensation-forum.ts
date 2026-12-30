// Workers' compensation sentences for the two jurisdiction shapes: a separate
// board, commission or agency, or (Alabama) the state's own trial court, which
// also hears the third-party action, so the court is named once.
export const COMPENSATION_IS_TRIAL_COURT: ReadonlySet<string> = new Set(["Alabama Circuit Court"]);

export function compensationCourtsSentence(
  { claims, place, forum, courtList, supremeCourt }: { claims: string; place: string; forum: string; courtList: string; supremeCourt: string },
): string {
  return COMPENSATION_IS_TRIAL_COURT.has(forum)
    ? `Contested ${claims.toLowerCase()} claims in ${place} are tried in the Circuit Court, which also hears third-party actions arising from the same injury. Final appeals run to the ${supremeCourt}.`
    : `${claims} claims in ${place} proceed before the ${forum}, and third-party actions arising from the same injury are heard in ${courtList}. Final appeals run to the ${supremeCourt}.`;
}

export function compensationForumLine(forum: string): string {
  return COMPENSATION_IS_TRIAL_COURT.has(forum)
    ? "the Circuit Court, which tries contested claims. Third-party actions arising from the same injury proceed in the same court, and the report separates what the compensation system pays from what the civil claim adds."
    : `${forum}. Third-party actions arising from the same injury proceed in the civil courts listed above, and the report separates what the compensation system pays from what the civil claim adds.`;
}
