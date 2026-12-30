import { placeName, placeAttr } from "@/data/geo-prose.mjs";
import { useParams, Link } from "react-router-dom";
import {
  credentials,
  getCredential,
  credentialStateAngle,
  credentialStateHeadings,
  type Credential,
} from "@/data/credentials";
import { states } from "@/data/states";
import { refsToSources } from "@/data/references";
import { pillarServices } from "@/data/services";
import { activeTeam } from "@/data/team";
import { getCourtsByState, courtSystemLabel } from "@/data/courts/state-courts";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQBlock from "@/components/FAQBlock";
import SourcesBlock from "@/components/SourcesBlock";
import AuthorByline from "@/components/AuthorByline";
import NextSteps from "@/components/NextSteps";
import SchemaOrg from "@/components/SchemaOrg";
import { graphSchema, credentialSchema, faqPageSchema, breadcrumbSchema, ORG_ID, ORG_URL } from "@/lib/schema";
import { usePageMeta } from "@/hooks/use-page-meta";
import NotFound from "@/pages/NotFound";

// services.ts names credentials as a label set ("Forensic Economist", "NAFE",
// "MBA", "PhD"); credentials.ts keys them by a punctuated, sometimes
// slash-separated abbreviation ("MBA / M.A. / Ph.D."). Compare on letters and
// digits only, and let any part of a slash-separated abbreviation match (same
// rule as CaseTypeHub.tsx). Used for the service x state list only; named
// economists never come from a label match (see `experts` below).
const normalizeCredential = (s: string) => s.replace(/[^a-z0-9]/gi, "").toLowerCase();
const abbreviationParts = (cred: Credential) => cred.abbreviation.split("/").map(normalizeCredential);
const holdsCredential = (labels: string[], cred: Credential) => {
  const parts = abbreviationParts(cred);
  return labels.some((label) => parts.includes(normalizeCredential(label)));
};

const LINK = "kw-link";

export default function CredentialState() {
  const { credSlug = "", stateSlug = "" } = useParams();
  const cred = getCredential(credSlug);
  const state = states.find((s) => s.slug === stateSlug);

  const url =
    cred && state ? `${ORG_URL}/credentials/${cred.slug}/${state.slug}` : "";
  // Title, H1, and description are keyed on the credential's category
  // (credentials.ts) and wrapped in template literals so the prerender parity
  // guard can slot them.
  const headings = cred && state ? credentialStateHeadings(cred, state.name) : undefined;
  usePageMeta(
    headings
      ? {
          title: `${headings.title}`,
          description: `${headings.description}`,
          canonical: url,
        }
      : null,
  );

  if (!cred || !state || !headings) return <NotFound />;

  const place = placeName(state.name);
  const attr = placeAttr(state.name);
  // Named holders come from the credential's own expertSlugs list and from
  // nowhere else: the membership pages carry an empty list until membership is
  // confirmed (spec 4.3), so no person is ever attached to NAFE or AAEFE here.
  // The same switch decides the byline: a named reviewer only where the
  // credential names him, the editorial byline on the membership pages.
  const experts = activeTeam.filter(
    (m) => cred.expertSlugs.includes(m.slug) && m.statesServed.includes(state.abbreviation)
  );
  const reviewer = activeTeam.find((m) => cred.expertSlugs.includes(m.slug));
  const courts = getCourtsByState(state.slug);
  // The New York entry points to a filing application, not a public court guide.
  const informationUrl = state.slug === "new-york" ? undefined : courts?.filingPortalUrl;
  const degreeVerification = cred.degreeVerification;
  const isDegreeGuide = cred.slug === "graduate-economics-degree";
  const affiliation = cred.category === "Professional Membership";
  const credential = isDegreeGuide
    ? credentialSchema({ slug: cred.slug, name: "Graduate degree", abbreviation: cred.abbreviation, category: cred.category, scope: cred.stateLead })
    : {
        "@type": affiliation ? "DefinedTerm" : "Occupation",
        "@id": `${url}#subject`,
        name: affiliation ? `${cred.abbreviation} membership` : "Forensic economist",
        description: cred.stateLead,
      };
  const sources = refsToSources(affiliation
    ? [cred.slug === "nafe-member" ? "NAFE" : "AAEFE", "BLS_OES"]
    : ["BLS_OES", "BLS_CPS"]);
  const verification = degreeVerification ?? (affiliation
    ? `Check the claimed affiliation with the ${cred.association}. A membership entry alone cannot establish a license or validate a calculation.`
    : "Forensic economist describes a professional role. Ask for training and experience with the specific damages method and a clear statement of the opinion’s limits.");
  const localFaqs = [{
    question: `What should counsel verify before requesting an economist for ${attr} testimony?`,
    answer: `${verification} For a matter in ${place}, confirm the forum’s requirements, any applicable licensing rules, conflicts, deadlines and availability for the proposed assignment.`,
  }];

  return (
    <article className="max-w-4xl mx-auto px-4 py-8">
      <Breadcrumbs items={[
        { name: "Home", url: "/" },
        { name: "Credentials", url: "/credentials" },
        { name: cred.abbreviation, url: `/credentials/${cred.slug}` },
        { name: state.name, url: `/credentials/${cred.slug}/${state.slug}` },
      ]} />
      <h1 className="font-serif text-4xl text-navy mb-4">{headings.h1}</h1>
      <AuthorByline slug={reviewer?.slug} datePublished={cred.datePublished} />
      <p className="text-lg text-neutral-700 mb-8">
        {cred.stateLead}
      </p>

      <section id="recognition" className="mb-6">
        <h2 className="font-serif text-2xl text-navy mb-2">Evaluating qualifications in {place}</h2>
        <p className="text-neutral-700 mb-3">
          {verification}
        </p>
        <p className="text-neutral-700 mb-3">{credentialStateAngle(cred, state.name)}</p>
        <p className="text-neutral-700">
          KW Economics considers assignments nationwide. Confirm the proposed scope, timing and attendance arrangements before relying on availability.
        </p>
      </section>

      {courts && (
        <section id="courts" className="mb-6">
          <h2 className="font-serif text-2xl text-navy mb-2">{state.name} courts and venues</h2>
          <p className="text-neutral-700 mb-2">
            Identify the forum in {place} and check its current requirements, deadlines and any orders specific to the matter.
          </p>
          <p className="text-sm text-neutral-600 mt-2">
            In federal court, review <a className={LINK} href="https://uscode.house.gov/us/usc/t28a/courtRules/Evid/aVII/rule702/">Federal Rule of Evidence 702</a>. Check the governing rules separately for other forums.
            {informationUrl && (
              <> Visit <a href={informationUrl} className={LINK}>{courtSystemLabel(informationUrl)}</a> to locate court information.</>
            )}
          </p>
        </section>
      )}

      {experts.length > 0 ? (
        <section id="experts" className="mb-6">
          <h2 className="font-serif text-2xl text-navy mb-2">{isDegreeGuide ? "Expert background for matters in " : "Background to review for a matter in "}{place}</h2>
          <p className="text-neutral-700 mb-3">
            Read the profile for background, then <Link to="/contact" className={LINK}>ask about availability</Link> for the proposed assignment. Confirm the scope, timing and local requirements. For testimony, ask counsel whether the forum permits an in-person or remote appearance.
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {experts.map((m) => (
              <li key={m.slug}>
                <Link to={`/team/${m.slug}`} className={LINK}>{m.name}</Link>
                <span className="text-neutral-600"> - {m.title}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : isDegreeGuide ? (
        <section id="experts" className="mb-6">
          <h2 className="font-serif text-2xl text-navy mb-2">Confirm availability for a matter in {place}</h2>
          <p className="text-neutral-700">
            <Link to="/contact" className={LINK}>Contact us</Link> to check availability for a consultation, analysis or report. For deposition or trial testimony, confirm the proposed date with the economist and ask counsel whether the forum permits an in-person or remote appearance.
          </p>
        </section>
      ) : (
        <section id="experts" className="mb-6">
          <h2 className="font-serif text-2xl text-navy mb-2">Checking availability for a matter in {place}</h2>
          <p className="text-neutral-700">
            <Link to="/contact" className={LINK}>Ask about availability</Link> for the proposed role in {place}. Specify whether the request involves review, a written opinion or testimony. Confirm the deadline. For testimony, ask counsel whether the forum permits an in-person or remote appearance.
          </p>
        </section>
      )}

      <section id="related-state-pages" className="mb-6">
        <h2 className="font-serif text-2xl text-navy mb-2">More {state.name} resources</h2>
        <ul className="list-disc ml-5 text-neutral-700 space-y-1">
          <li>
            <Link to={`/locations/${state.slug}`} className={LINK}>
              Economic evidence resources for {place}
            </Link>
          </li>
          {pillarServices()
            .filter((s) => holdsCredential(s.relevantCredentials, cred))
            .map((s) => (
              <li key={s.slug}>
                <Link to={`/services/${s.slug}/${state.slug}`} className={LINK}>
                  {s.shortName} resources for {place}
                </Link>
              </li>
            ))}
        </ul>
      </section>

      <section id="other-credentials" className="mb-6">
        <h2 className="font-serif text-2xl text-navy mb-2">Other qualifications to review in {place}</h2>
        <ul className="grid grid-cols-2 md:grid-cols-3 gap-2 text-sm">
          {credentials
            .filter((c) => c.slug !== cred.slug)
            .map((c) => (
              <li key={c.slug}>
                <Link to={`/credentials/${c.slug}/${state.slug}`} className={LINK}>
                  {c.abbreviation} information for {place}
                </Link>
              </li>
            ))}
        </ul>
      </section>

      <FAQBlock faqs={localFaqs} title={`Questions about expert review in ${place}`} />
      <section id="more-questions" aria-labelledby="more-questions-heading" className="mt-8">
        <h2 id="more-questions-heading" className="font-serif text-2xl text-navy mb-2">Questions about this topic</h2>
        <ul className="list-disc ml-5 text-neutral-700 space-y-1">
          {cred.faqs.map((f) => (
            <li key={f.question}>
              <Link to={`/credentials/${cred.slug}#faq-heading`} className={LINK}>{f.question}</Link>
            </li>
          ))}
        </ul>
      </section>
      <SourcesBlock sources={sources} />
      <div className="mt-12">
        <NextSteps />
      </div>

      <SchemaOrg data={graphSchema([
        credential,
        {
          "@type": "WebPage",
          "@id": `${url}#webpage`,
          url,
          name: headings.h1,
          about: { "@id": credential["@id"] },
          publisher: { "@id": ORG_ID },
        },
        faqPageSchema(localFaqs, url),
        breadcrumbSchema([
          { name: "Home", url: `${ORG_URL}/` },
          { name: "Credentials", url: `${ORG_URL}/credentials` },
          { name: cred.abbreviation, url: `${ORG_URL}/credentials/${cred.slug}` },
          { name: state.name, url },
        ]),
      ])} />
    </article>
  );
}
