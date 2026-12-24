import type { LocationPage } from "./types";
import { texasPages } from "./texas";
import { floridaPages } from "./florida";
import { californiaPages } from "./california";
import { otherPages } from "./other";

export type { LocationPage };
export const locationPages: LocationPage[] = [...texasPages, ...floridaPages, ...californiaPages, ...otherPages];

export const getLocationPage = (stateSlug: string, citySlug: string): LocationPage | undefined =>
  locationPages.find((p) => p.state === stateSlug && p.slug === citySlug);
