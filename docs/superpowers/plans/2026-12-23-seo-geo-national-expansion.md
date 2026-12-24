# SEO, GEO and national expansion: kwvrs.com and kweconomics.com (2026-12-23)

Source: Chris's brief of 2026-12-23. One branch per repo, `seo/geo-expansion-p1-2026-12-23`. Each phase ships as one pull request per site, with a private preview before merge.

## What the audit found (live, 2026-12-23)

| Brief item | Live state | Action |
| --- | --- | --- |
| Rhode Island office on kweconomics.com | Footer, /contact and /locations have it. The homepage FAQ and llms.txt do not | Fix both |
| Person markup on kwvrs team pages | On 32 of 34; the two without it are memorial profiles. Three carry `sameAs` | Memorial Person node without `worksFor`; `sameAs` only from opened, confirmed listings |
| FAQPage on kwvrs location pages | Missing wherever the FAQ is computed (owner rule X3 / J-W3-3) | The brief reverses X3 |
| FAQPage on kweconomics.com | Present on every tier sampled | None |
| Named authors | kweconomics.com names Chris; kwvrs uses the Organization (owner rule W6) | Needs the names from Chris |
| 94 federal district pages | Live on kweconomics.com under /jurisdictions/federal/ | Do not duplicate; add circuit hubs |
| Trade secret, prejudgment interest, new business, lost profits vs. value, fair value guides | Live on kweconomics.com | Extend; do not add a second URL |
| Self-employed claimant guide | Live on kwvrs.com | Extend; do not add a second URL |
| /deposition-prep-for-vocational-experts | 301 to /services/expert-witness-testimony | Repoint |
| llms-full.txt life care planning URL | Lists the non-canonical /knowledge URL | Emit the canonical |

## Phase 1 (this change)

kwvrs.com
- FAQPage on every page that prints a "Frequently asked" section, built from the same array the page renders.
- Person nodes on the two memorial profiles; affiliation stated in the Organization node.
- `/deposition-prep-for-vocational-experts` -> `/attorneys/preparing-deposition`.
- llms.txt expanded; llms-full.txt canonical fix.
- New: `/services/expert-rebuttal` (hub, Rebuttal Audit Checklist table), `/guides/vocational-expert-rebuttal-reports`, `/guides/life-care-plan-review-and-rebuttal`, `/guides/critiquing-opposing-economic-damages-reports`.

kweconomics.com
- Rhode Island office in the homepage FAQ and llms.txt; affiliation stated in the Organization node.
- New hubs, each with its considering / retaining / preparing-deposition / trial pages: `/case-types/trade-secret-and-unfair-competition`, `/case-types/business-interruption`, `/case-types/wage-and-hour-class-action`.
- New case types are national: no state fan-out (56 templated pages each) until there is state-specific substance.

Files: `src/lib/schema.ts`, `src/data/*`, page templates, `scripts/generate-llms.mjs`, sitemaps, `server.js` (kwvrs redirect), guard tests, `docs/ENGINEERING_GUIDE.md` / `README.md`.

## Phase 2

kwvrs.com
- `/case-types/birth-injury`, `/case-types/employment-discrimination`, `/case-types/maritime-jones-act-longshore`, `/case-types/fela-railroad-injury`, `/case-types/commercial-trucking` (child of motor vehicle accident)
- `/guides/pediatric-life-care-plans`, `/guides/expert-testimony-rule-2023-amendment`, `/guides/challenging-a-vocational-or-life-care-opinion`, `/guides/executive-compensation-loss`, `/guides/life-care-plan-present-value-medical-inflation`, `/guides/coordinated-vocational-and-economic-reports`, `/resources/glossary`
- Extend `/guides/economic-damages-self-employed-claimants`

kweconomics.com
- `/case-types/post-acquisition-and-earn-out-dispute`, `/case-types/shareholder-oppression`, `/case-types/franchise-and-dealership-termination`, `/case-types/construction-delay-and-disruption`, with attorney-stage pages
- `/methods/head-start-damages`, `/methods/period-of-restoration-analysis`, `/methods/extended-home-office-overhead`, `/methods/time-records-damages-model`
- `/jurisdictions/new-business-rule`, `/jurisdictions/prejudgment-interest`, `/guides/admissibility-checklist-lost-profits-valuation`
- Extend `/guides/lost-profits-vs-lost-business-value`

## Phase 3

- State clusters, four guides each on kwvrs.com: `/guides/<state>-expert-admissibility`, `-damages-rules`, `-workers-compensation-vocational-evidence`, `-life-care-plans`. Order: New Jersey, Virginia, Rhode Island; then New York, Delaware, California, Texas; then Florida, Pennsylvania, Illinois, Ohio; then the rest and DC. Fair-value and commercial rules by state go on kweconomics.com.
- Metros: a city enters only with its own OEWS record, courts and local facts (`src/data/cities/`, `labor/`, `courts/`).
- Courts: `/jurisdictions/federal/circuits/<circuit>` (13) on both sites; district pages stay on kweconomics.com; `/jurisdictions/commercial-courts/{delaware-court-of-chancery,new-york-commercial-division,new-jersey-chancery-division,texas-business-court}` on kweconomics.com.

## Standing rules the brief touches

- The site cites rules by name, never by number (2026-09-04). Phase 2's expert-testimony pages need Chris's decision on an exception.
- `sameAs` only after the page is opened and names the person and the firm.
- No reviewer is named on a page that person has not reviewed.

## Gate

Lint, tsc, vitest, full build, JSON-LD validation and an internal link crawl over `dist/`; Fable final review; private preview; merge on Chris's OK.
