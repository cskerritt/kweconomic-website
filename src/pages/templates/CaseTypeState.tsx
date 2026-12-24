import { placeName, placeAttr } from "@/data/geo-prose.mjs";
import { useParams, Link } from "react-router-dom";
import {
  statePageCaseTypes,
  getCaseType,
  caseTypeStateHeading,
  caseTypeStateDescription,
  caseTypeStateLead,
  caseTypeStateStepsIntro,
  caseTypeStateFramework,
  caseTypeStateFrameworkQuestion,
  caseTypeStateServiceDescription,
  caseTypeSectionHeadings,
  caseTypeStateCourts,
  caseTypeExpertStandard,
  caseTypeCourtSelection,
  caseTypeVenuesHeading,
  caseTypeStateCourtsQuestion,
  caseTypeStateForums,
  caseTypeCourtsNameFederalCourts,
  caseTypeStateSources,
  type CaseTypeCategory,
} from "@/data/caseTypes";
import { states } from "@/data/states";
import { pillarServices, servicesForCaseType } from "@/data/services";
import { isReleased, serviceCaseStatePath } from "@/data/serviceCaseTypeStates";
import { ATTORNEY_STAGES } from "@/lib/attorney-stages";
import { retainableExperts } from "@/data/team";
import { getCourtsByState, selectTrialCourts, courtSystemLabel } from "@/data/courts/state-courts";
import { circuitOfState } from "@/data/courts/federal-districts";
import { getRegulationsByState } from "@/data/regulations/state-regs";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQBlock from "@/components/FAQBlock";
import SourcesBlock from "@/components/SourcesBlock";
import AuthorByline from "@/components/AuthorByline";
import NextSteps from "@/components/NextSteps";
import SchemaOrg from "@/components/SchemaOrg";
import { graphSchema, serviceSchema, faqPageSchema, breadcrumbSchema, ORG_URL } from "@/lib/schema";
import { usePageMeta } from "@/hooks/use-page-meta";
import { ORG_NAME } from "@/lib/brand";
import { caseTypeStateTitle } from "@/lib/page-titles.mjs";
import NotFound from "@/pages/NotFound";

const LINK = "kw-link";

// The state modules are keyed on the case type's category: injury and death
// matters get the wrongful death / survival / collateral source paragraph
// (damagesContext) and the compensation forum; employment, commercial,
// family, and tax matters get the fault, interest, and cap paragraph
// (generalContext), which a framing entry replaces with its own framework
// paragraph. The trial courts listed follow the category
// (caseTypes.ts caseTypeCourtSelection: tax and intellectual property
// matters take the business selection, after the federal tax forums or the
// federal district courts and courts of appeals the entry lists itself).
const INJURY_CATEGORIES: ReadonlySet<CaseTypeCategory> = new Set(["personal-injury", "wrongful-death", "med-mal", "workers-comp"]);

const listNames = (names: string[]) => {
  if (names.length <= 1) return names.join("");
  if (names.length === 2) return `${names[0]} and ${names[1]}`;
  return `${names.slice(0, -1).join(", ")}, and ${names[names.length - 1]}`;
};

// "the United States District Court for the District of New Jersey". The
// territorial districts are named "District Court of Guam" and "District Court
// for the Northern Mariana Islands", so the prefix is not repeated for them.
const federalCourts = (names: string[]) => {
  if (names.length === 1) {
    return /^District Court\b/.test(names[0])
      ? `the United States ${names[0]}`
      : `the United States District Court for the ${names[0]}`;
  }
  return `the United States District Courts for the ${listNames(names)}`;
};

export default function CaseTypeState() {
  const { typeSlug = "", stateSlug = "" } = useParams();
  // A national case type (nationalOnly) has no state pages: its state addresses are the 404 page.
  const found = getCaseType(typeSlug);
  const caseType = found && !found.nationalOnly ? found : undefined;
  const state = states.find((s) => s.slug === stateSlug);

  const url =
    caseType && state ? `${ORG_URL}/case-types/${caseType.slug}/${state.slug}` : "";
  usePageMeta(
    caseType && state
      ? {
          // Shared with scripts/prerender.mjs (wrapped in a template literal
          // so the prerender parity guard can slot it): the titleBase plus
          // the place, then "<shortName> Economist" where the full stem
          // cannot fit beside the place, and the state abbreviation only
          // where no stem fits beside the full place name in the tag.
          // The description helper reads the entry's `framing` block where it
          // carries one (the family-law matter) and the shared
          // economic-damages sentence otherwise.
          title: `${caseTypeStateTitle(caseType, state, ORG_NAME)}`,
          description: `${caseTypeStateDescription(caseType, placeName(state.name))}`,
          canonical: url,
        }
      : null,
  );

  if (!caseType || !state) return <NotFound />;

  const place = placeName(state.name);
  const lower = caseType.name.toLowerCase();
  const isInjury = INJURY_CATEGORIES.has(caseType.category);
  // Only the economists counsel may retain by name (team.ts retention rule).
  const expertsInState = retainableExperts().filter((m) => m.statesServed.includes(state.abbreviation));
  const author = retainableExperts()[0];
  const courts = getCourtsByState(state.slug);
  const regulations = getRegulationsByState(state.slug);
  const selection = caseTypeCourtSelection(caseType);
  const trialCourts = courts ? selectTrialCourts(courts, selection.kind, selection.limit) : [];
  const federalVenues = courts?.federalDistricts ?? [];
  const circuit = circuitOfState(state.slug);
  // A matter heard outside the state's courts lists its own forums first
  // (the tax and transfer pricing dispute: the federal tax forums and the
  // state's tax appeal process; intellectual property infringement: the
  // federal district courts serving the state, the Federal Circuit, and the
  // regional circuit); every other entry lists none.
  const venues = [
    ...caseTypeStateForums(caseType, place, placeAttr(state.name), { federalDistricts: federalVenues.map((d) => d.name), circuit }),
    ...trialCourts,
  ];
  // The framework paragraph: the state module's damages text (tort for the
  // injury and death categories, fault-interest-caps otherwise), or the
  // entry's own framing paragraph for a matter that is not a damages claim.
  const frameworkText = regulations
    ? caseTypeStateFramework(caseType, place, isInjury ? regulations.damagesContext : regulations.generalContext, circuit)
    : "";
  // The state's expert standard closes on how an economic damages report
  // meets it; a framing entry prints the state's inquiry with its own close.
  const expertStandard = regulations ? caseTypeExpertStandard(caseType, place, regulations) : "";
  // The H1, lead, headings, and framework question read the entry's `framing`
  // block where it carries one; scripts/prerender.mjs reads the same helpers.
  const h1 = caseTypeStateHeading(caseType, place);
  const headings = caseTypeSectionHeadings(caseType);
  const courtList = listNames(trialCourts.map((c) => `the ${c.name} (${c.description})`));

  // Two FAQs that exist only for this case type in this state; the hub's own
  // FAQs are linked, not repeated, so the FAQPage node is not a duplicate.
  // A workers' compensation claim is decided by the compensation forum, so
  // its courts answer names the forum first and the civil courts only for
  // the third-party action. An answer that already names the federal
  // district courts (intellectual property) takes no second federal sentence.
  const localFaqs = [
    ...(courts
      ? [
          {
            question: caseTypeStateCourtsQuestion(caseType, state.name, place),
            answer: [
              caseType.category === "workers-comp" && regulations
                ? `${caseType.name} claims in ${place} proceed before the ${regulations.compensationForum}, and third-party actions arising from the same injury are heard in ${courtList}. Final appeals run to the ${courts.supremeCourt}.`
                : caseTypeStateCourts(
                    caseType,
                    { place, courtList, supremeCourt: courts.supremeCourt, stateSlug: state.slug, federalDistricts: federalVenues.map((d) => d.name), circuit },
                    "sentence",
                  ),
              federalVenues.length > 0 && !caseTypeCourtsNameFederalCourts(caseType)
                ? `Matters within federal jurisdiction proceed in ${federalCourts(federalVenues.map((d) => d.name))}.`
                : "",
              courts.venueNote ?? "",
            ]
              .filter(Boolean)
              .join(" "),
          },
        ]
      : []),
    ...(regulations
      ? [
          {
            question: caseTypeStateFrameworkQuestion(caseType, place),
            answer: `${frameworkText} ${expertStandard}`,
          },
        ]
      : []),
  ];

  return (
    <article className="max-w-5xl mx-auto px-4 py-8">
      <Breadcrumbs items={[
        { name: "Home", url: "/" },
        { name: "Case Types", url: "/case-types" },
        { name: caseType.name, url: `/case-types/${caseType.slug}` },
        { name: state.name, url: `/case-types/${caseType.slug}/${state.slug}` },
      ]} />
      <h1 className="font-serif text-4xl text-navy mb-4">{h1}</h1>
      <AuthorByline slug={author?.slug} datePublished={caseType.datePublished} dateModified={caseType.dateModified} />
      <p className="text-lg text-neutral-700 mb-6">{caseTypeStateLead(caseType, ORG_NAME, place)}</p>

      <section id="definition" className="mb-8">
        <p className="text-neutral-700">
          {caseType.summaryShort}{" "}
          <Link to={`/case-types/${caseType.slug}`} className={LINK}>
            Read the full {lower} analysis guide
          </Link>
          .
        </p>
      </section>

      {(courts || regulations) && (
        <section id="jurisdictional-notes" className="mb-6">
          <h2 className="font-serif text-2xl text-navy mb-2">{caseTypeVenuesHeading(caseType, state.name)}</h2>
          {regulations && <p className="text-neutral-700 mb-3">{expertStandard}</p>}
          {courts && (
            <div className="mb-3">
              <h3 className="font-semibold text-navy mb-1">Where these cases are heard</h3>
              <ul className="list-disc ml-5 text-neutral-700 space-y-1">
                {venues.map((c) => (
                  <li key={c.name}><strong>{c.name}</strong> - {c.description}</li>
                ))}
              </ul>
              <p className="text-sm text-neutral-600 mt-2">
                Highest court: {courts.supremeCourt}.
                {federalVenues.length > 0 && ` Federal venues: ${federalVenues.map((d) => d.abbreviation).join(", ").replace(/\.$/, "")}.`}
                {courts.filingPortalUrl && (
                  <>
                    {" "}Court system:{" "}
                    <a href={courts.filingPortalUrl} rel="noopener" target="_blank" className={LINK}>
                      {courtSystemLabel(courts.filingPortalUrl)}
                    </a>
                    .
                  </>
                )}
              </p>
              {courts.venueNote && <p className="text-sm text-neutral-600 mt-1">{courts.venueNote}</p>}
              {regulations && caseType.category === "workers-comp" && (
                <p className="text-neutral-700 mt-2">
                  <strong className="text-navy">Compensation forum:</strong> {regulations.compensationForum}. Third-party actions arising from the same injury proceed in the civil courts listed above, and the report separates what the compensation system pays from what the civil claim adds.
                </p>
              )}
              {regulations && isInjury && caseType.category !== "workers-comp" && (
                <p className="text-neutral-700 mt-2">
                  Outside the civil courts, wage-loss disputes in workers&#x27; compensation matters proceed before the <strong>{regulations.compensationForum}</strong>.
                </p>
              )}
            </div>
          )}
          {regulations && (
            <div>
              <h3 className="font-semibold text-navy mb-1">{headings.framework}</h3>
              <p className="text-neutral-700">{frameworkText}</p>
            </div>
          )}
        </section>
      )}

      <section id="analysis" className="mb-6">
        <h2 className="font-serif text-2xl text-navy mb-2">{headings.method}</h2>
        <p className="text-neutral-700 mb-2">{caseTypeStateStepsIntro(caseType, place)}</p>
        <ol className="list-decimal ml-5 text-neutral-700 space-y-1">
          {caseType.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>

      {expertsInState.length > 0 && (
        <section id="experts" className="mb-6">
          <h2 className="font-serif text-2xl text-navy mb-2">Experts serving {place}</h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {expertsInState.slice(0, 6).map((m) => (
              <li key={m.slug}>
                <Link to={`/team/${m.slug}`} className={LINK}>{m.name}</Link>
                <span className="text-neutral-600"> - {m.title}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section id="attorney-guides" className="mb-6">
        <h2 className="font-serif text-2xl text-navy mb-2">Attorney guides for {lower} cases</h2>
        <ul className="list-disc ml-5 text-neutral-700 space-y-1">
          {ATTORNEY_STAGES.map((stage) => (
            <li key={stage.slug}>
              <Link to={`/attorneys/${stage.slug}/${caseType.slug}`} className={LINK}>
                {stage.label} for {caseType.name} Cases
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="related-state-pages" className="mb-6">
        <h2 className="font-serif text-2xl text-navy mb-2">More {state.name} resources</h2>
        <ul className="list-disc ml-5 text-neutral-700 space-y-1">
          <li>
            <Link to={`/locations/${state.slug}`} className={LINK}>
              Forensic economists in {place}
            </Link>
          </li>
          {pillarServices()
            .filter((s) => caseType.relevantServices.includes(s.slug))
            .map((s) => (
              <li key={s.slug}>
                <Link to={`/services/${s.slug}/${state.slug}`} className={LINK}>
                  {s.shortName} in {place}
                </Link>
              </li>
            ))}
        </ul>
      </section>

      {/* The pillars that declare this case type, each at its own state page
          where the state's batch has shipped (src/data/serviceCaseTypeStates.ts)
          and at the pair page otherwise. */}
      <section id="services-in-state" className="mb-6">
        <h2 className="font-serif text-2xl text-navy mb-2">Services for {lower} cases in {place}</h2>
        <ul className="list-disc ml-5 text-neutral-700 space-y-1">
          {servicesForCaseType(caseType.slug).map((s) => (
            <li key={s.slug}>
              <Link
                to={isReleased(s.slug, caseType.slug, state.slug) ? serviceCaseStatePath(s.slug, caseType.slug, state.slug) : `/services/${s.slug}/case/${caseType.slug}`}
                className={LINK}
              >
                {s.name} for {lower} cases{isReleased(s.slug, caseType.slug, state.slug) ? ` in ${place}` : ""}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="other-case-types" className="mb-6">
        <h2 className="font-serif text-2xl text-navy mb-2">Other case types in {place}</h2>
        <ul className="grid grid-cols-2 md:grid-cols-3 gap-2 text-sm">
          {statePageCaseTypes()
            .filter((ct) => ct.slug !== caseType.slug)
            .map((ct) => (
              <li key={ct.slug}>
                <Link to={`/case-types/${ct.slug}/${state.slug}`} className={LINK}>
                  {ct.name}
                </Link>
              </li>
            ))}
        </ul>
      </section>

      <FAQBlock faqs={localFaqs} title={`Frequently asked: ${lower} cases in ${place}`} />
      <section id="more-questions" aria-labelledby="more-questions-heading" className="mt-8">
        <h2 id="more-questions-heading" className="font-serif text-2xl text-navy mb-2">More questions about {lower} analysis</h2>
        <ul className="list-disc ml-5 text-neutral-700 space-y-1">
          {caseType.faqs.map((f) => (
            <li key={f.question}>
              <Link to={`/case-types/${caseType.slug}#faq-heading`} className={LINK}>{f.question}</Link>
            </li>
          ))}
        </ul>
      </section>
      {/* The first five hub sources, or a venue-framed entry's state list
          behind the forum, framework, and expert-standard copy above. */}
      <SourcesBlock sources={caseTypeStateSources(caseType)} />
      <div className="mt-12">
        <NextSteps context={`${lower} cases in ${place}`} />
      </div>

      <SchemaOrg data={graphSchema([
        // The page canonical is the Service entity's @id and url (no
        // /services/<case-type>/<state> route exists).
        serviceSchema({
          url,
          name: h1,
          description: caseTypeStateServiceDescription(caseType, place),
          areaServed: { "@type": state.type === "state" ? "State" : "AdministrativeArea", name: state.name },
          dateModified: caseType.dateModified,
        }),
        faqPageSchema(localFaqs, url),
        breadcrumbSchema([
          { name: "Home", url: `${ORG_URL}/` },
          { name: "Case Types", url: `${ORG_URL}/case-types` },
          { name: caseType.name, url: `${ORG_URL}/case-types/${caseType.slug}` },
          { name: state.name, url },
        ]),
      ])} />
    </article>
  );
}
