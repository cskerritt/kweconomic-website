export interface DivorceCourt {
  name: string;
  description: string;
  /** Set where the court exists, or hears divorce, only in some counties. */
  where?: string;
  phrase?: string; county?: string;
}
export const DIVORCE_COURTS: Record<string, { courts: DivorceCourt[] }>;
export function divorceCourts(stateSlug: string): DivorceCourt[];
export function divorceCourtsIn(stateSlug: string, county: string): DivorceCourt[];
export function divorceCourtsPhrase(stateSlug: string, courts?: DivorceCourt[]): string;
