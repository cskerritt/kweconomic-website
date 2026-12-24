import {
  ORG_NAME,
  SITE_URL,
  ORG_PHONE,
  ORG_CITY,
  ORG_STATE,
  ORG_COUNTRY,
  ORG_LOGO,
  DEFAULT_OG_IMAGE,
  OFFICES,
  ORG_AFFILIATION,
  SAME_AS,
  KNOWS_ABOUT,
} from "./brand";
import { team } from "@/data/team";
export { ORG_NAME, ORG_PHONE, ORG_CITY, ORG_STATE, ORG_COUNTRY, ORG_LOGO, OFFICES };
export const ORG_URL = SITE_URL;
export const ORG_ID = `${ORG_URL}/#org`;
export const WEBSITE_ID = `${ORG_URL}/#website`;

const DEFAULT_OPENING_HOURS = [
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "09:00",
    closes: "17:00",
  },
];

type JsonLd = Record<string, unknown>;

// Strip the [[/route|anchor]] inline-link markers (see src/lib/richtext.tsx) down
// to their anchor text, so structured-data text stays clean prose and no marker
// syntax leaks into any JSON-LD node. Every builder that accepts editorial copy
// (headline, description, FAQ answers, HowTo steps) runs its text through this.
export function stripLinkMarkers(text: string): string {
  return text.replace(/\[\[\/[^|\]]*\|([^\]]+)\]\]/g, "$1");
}

/** Drop the keys whose value is undefined so an optional field never serializes as null or "undefined". */
function compact<T extends JsonLd>(node: T): T {
  return Object.fromEntries(Object.entries(node).filter(([, v]) => v !== undefined)) as T;
}

export function organizationSchema(): JsonLd {
  return {
    "@type": "ProfessionalService",
    "@id": ORG_ID,
    name: ORG_NAME,
    // The affiliation with the sister practices, in words. schema.org defines
    // `affiliation` for a Person only, and `parentOrganization`,
    // `subOrganization`, `department`, and `ownershipFundingInfo` each assert
    // a structure or ownership nobody has confirmed, and `memberOf` would name
    // an umbrella organization that is not itself an entity, so the statement is the
    // Thing-level `description` and `sameAs` keeps the two addresses.
    description: ORG_AFFILIATION,
    url: ORG_URL,
    telephone: ORG_PHONE,
    logo: ORG_LOGO,
    image: ORG_LOGO,
    address: {
      "@type": "PostalAddress",
      addressLocality: ORG_CITY,
      addressRegion: ORG_STATE,
      addressCountry: ORG_COUNTRY,
    },
    areaServed: { "@type": "Country", name: "United States" },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: ORG_PHONE,
      contactType: "customer service",
      areaServed: "US",
      availableLanguage: "en",
    },
    sameAs: [...SAME_AS],
    knowsAbout: [...KNOWS_ABOUT],
  };
}

export function websiteSchema(): JsonLd {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: ORG_URL,
    name: ORG_NAME,
    publisher: { "@id": ORG_ID },
    // No SearchAction: the site has no /?q= search endpoint, so advertising one
    // only made Googlebot crawl the literal "/?q={search_term_string}" template
    // (it showed up in Search Console as a non-canonical alternate of "/").
  };
}

/**
 * Service node. `url` is the canonical URL of the page that carries the node:
 * the node's url is that address and its @id is `${url}#service`, so the
 * entity always resolves to a page that exists. There is no slug-derived
 * fallback. The pillar page passes its own /services/<slug> address; the
 * state hubs, city pages, service x state and service x city pages, the
 * service x case-type and cost/process/timeline pages, and the case-type x
 * state and credential x state pages each pass the URL they publish as their
 * canonical. A synthetic /services/<alias> address (state-*, city-*, cred-*,
 * or a pillar slug hyphen-joined to a place), which answered 404, cannot be
 * built here any more.
 */
export function serviceSchema(args: {
  url: string;
  name: string;
  description: string;
  areaServed?: JsonLd | string;
  offers?: JsonLd;
  dateModified?: string;
}): JsonLd {
  return {
    "@type": "Service",
    "@id": `${args.url}#service`,
    name: stripLinkMarkers(args.name),
    description: stripLinkMarkers(args.description),
    provider: { "@id": ORG_ID },
    areaServed: args.areaServed ?? { "@type": "Country", name: "United States" },
    url: args.url,
    ...(args.offers ? { offers: args.offers } : {}),
    // dateModified describes the page (a CreativeWork), not the Service.
    ...(args.dateModified
      ? {
          mainEntityOfPage: {
            "@type": "WebPage",
            "@id": `${args.url}#webpage`,
            url: args.url,
            dateModified: args.dateModified,
          },
        }
      : {}),
  };
}

/**
 * One LocalBusiness node per physical office (every OFFICES record in brand.ts).
 * Use this on Home, Contact, About, and any page describing the firm.
 *
 * Do NOT use this on state/city pages where the firm has no physical presence.
 * For those, use {@link serviceSchema} with `areaServed` instead.
 *
 * Optional NAP fields (streetAddress, hasMap) are omitted from the node when
 * the office record does not carry them, never emitted as a placeholder.
 */
export function officeSchemas(): JsonLd[] {
  return OFFICES.map((o) =>
    compact({
      "@type": "ProfessionalService",
      "@id": o.id,
      name: o.name,
      parentOrganization: { "@id": ORG_ID },
      url: ORG_URL,
      telephone: o.telephone,
      address: compact({
        "@type": "PostalAddress",
        streetAddress: o.streetAddress,
        addressLocality: o.addressLocality,
        addressRegion: o.addressRegion,
        postalCode: o.postalCode,
        addressCountry: o.addressCountry,
      }),
      geo: {
        "@type": "GeoCoordinates",
        latitude: o.latitude,
        longitude: o.longitude,
      },
      hasMap: o.hasMap,
      openingHoursSpecification: DEFAULT_OPENING_HOURS,
      priceRange: "$$$",
      image: ORG_LOGO,
      areaServed: { "@type": "Country", name: "United States" },
    }),
  );
}

/**
 * Single-office LocalBusiness emitter. Defaults to the NJ HQ. Pass the office
 * id (e.g. `${ORG_URL}/#office-va`) to emit the Richmond office instead.
 *
 * Prefer {@link officeSchemas} when emitting every office on a page.
 */
export function localBusinessSchema(officeId?: string): JsonLd {
  const office =
    OFFICES.find((o) => o.id === officeId) ?? OFFICES[0];
  return officeSchemas().find((s) => s["@id"] === office.id) as JsonLd;
}

export function breadcrumbSchema(items: { name: string; url: string }[]): JsonLd {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function faqPageSchema(faqs: { question: string; answer: string }[], pageUrl: string): JsonLd {
  return {
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: stripLinkMarkers(f.question),
      acceptedAnswer: { "@type": "Answer", text: stripLinkMarkers(f.answer) },
    })),
  };
}

/**
 * Inline author node for Article/BlogPosting. A named reviewer becomes a
 * Person carrying the same @id as the /team/:slug profile node (so the two
 * resolve to one entity) plus the name, job title, and profile URL a rich
 * results validator needs on the page itself. No hasCredential here: the
 * credential list belongs to the profile page's Person node only. Unnamed
 * copy is authored by the organization.
 */
export function authorNode(authorSlug?: string): JsonLd {
  const member = authorSlug ? team.find((m) => m.slug === authorSlug) : undefined;
  if (!member) return { "@id": ORG_ID };
  return {
    "@type": "Person",
    "@id": `${ORG_URL}/team/${member.slug}#person`,
    name: member.name,
    jobTitle: member.title,
    url: `${ORG_URL}/team/${member.slug}`,
  };
}

/** Inline publisher node: the organization by @id with the name and logo the Article rich result requires. */
export function publisherNode(): JsonLd {
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: ORG_NAME,
    url: ORG_URL,
    logo: { "@type": "ImageObject", url: ORG_LOGO },
  };
}

export function articleSchema(args: {
  title: string;
  description: string;
  url: string;
  datePublished?: string;
  dateModified?: string;
  authorSlug?: string;
  image?: string;
}): JsonLd {
  return {
    "@type": "Article",
    "@id": `${args.url}#article`,
    headline: stripLinkMarkers(args.title),
    description: stripLinkMarkers(args.description),
    url: args.url,
    mainEntityOfPage: args.url,
    // A representative image (the site share image by default), never the
    // wordmark: the logo stays on publisher.logo.
    image: args.image ?? DEFAULT_OG_IMAGE,
    ...(args.datePublished ? { datePublished: args.datePublished } : {}),
    ...(args.dateModified ? { dateModified: args.dateModified } : {}),
    author: authorNode(args.authorSlug),
    publisher: publisherNode(),
  };
}

export function blogPostingSchema(args: {
  title: string;
  description: string;
  url: string;
  datePublished?: string;
  dateModified?: string;
  authorSlug?: string;
  image?: string;
  wordCount?: number;
}): JsonLd {
  return {
    ...articleSchema(args),
    "@type": "BlogPosting",
    ...(args.wordCount ? { wordCount: args.wordCount } : {}),
  };
}

export function personSchema(args: {
  slug: string;
  name: string;
  jobTitle: string;
  credentials: string[];
  specialties: string[];
  imageUrl?: string;
  bio: string;
  sameAs?: string[];
}): JsonLd {
  return {
    "@type": "Person",
    "@id": `${ORG_URL}/team/${args.slug}#person`,
    name: args.name,
    jobTitle: args.jobTitle,
    description: args.bio,
    url: `${ORG_URL}/team/${args.slug}`,
    worksFor: { "@id": ORG_ID },
    hasCredential: args.credentials.map((c) => ({
      "@type": "EducationalOccupationalCredential",
      name: c,
    })),
    knowsAbout: args.specialties,
    ...(args.imageUrl
      ? { image: args.imageUrl.startsWith("http") ? args.imageUrl : `${ORG_URL}${args.imageUrl}` }
      : {}),
    ...(args.sameAs && args.sameAs.length ? { sameAs: args.sameAs } : {}),
  };
}

export function credentialSchema(args: {
  slug: string;
  name: string;
  abbreviation: string;
  /**
   * Schema.org credentialCategory. Required, with no default: the site's
   * credentials are a professional qualification, association memberships,
   * and academic degrees, none of which is a certification, so callers pass
   * the category recorded on the credential entry (Credential.category).
   */
  category: string;
  issuer?: string;
  issuerUrl?: string;
  scope: string;
}): JsonLd {
  return {
    "@type": "EducationalOccupationalCredential",
    "@id": `${ORG_URL}/credentials/${args.slug}#credential`,
    name: args.name,
    alternateName: args.abbreviation,
    description: stripLinkMarkers(args.scope),
    credentialCategory: args.category,
    ...(args.issuer
      ? {
          recognizedBy: {
            "@type": "Organization",
            name: args.issuer,
            ...(args.issuerUrl ? { url: args.issuerUrl } : {}),
          },
        }
      : {}),
  };
}

export function howToSchema(args: {
  name: string;
  description: string;
  steps: string[];
}): JsonLd {
  return {
    "@type": "HowTo",
    name: stripLinkMarkers(args.name),
    description: stripLinkMarkers(args.description),
    step: args.steps.map((text, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      text: stripLinkMarkers(text),
    })),
  };
}

/** ItemList of child pages for an index page (`${url}#list`). */
export function itemListSchema(url: string, items: { name: string; url: string }[]): JsonLd {
  return {
    "@type": "ItemList",
    "@id": `${url}#list`,
    numberOfItems: items.length,
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      url: item.url,
    })),
  };
}

/**
 * CollectionPage node for a hub: its own @id (`${url}#webpage`), the site and
 * publisher it belongs to, and the ItemList of the pages it indexes as its
 * main entity. The same shape the hub pages build inline, so the static shell
 * and the hydrated page describe one entity.
 */
export function collectionPageSchema(args: {
  url: string;
  name: string;
  description: string;
  items: { name: string; url: string }[];
}): JsonLd {
  return {
    "@type": "CollectionPage",
    "@id": `${args.url}#webpage`,
    url: args.url,
    name: args.name,
    description: stripLinkMarkers(args.description),
    isPartOf: { "@id": WEBSITE_ID },
    publisher: { "@id": ORG_ID },
    mainEntity: itemListSchema(args.url, args.items),
  };
}

/** True when the node, or anything nested in it, points at the organization by @id. */
function referencesOrg(node: JsonLd): boolean {
  return JSON.stringify(node).includes(`"@id":"${ORG_ID}"`);
}

/**
 * Wrap a page's nodes in one @graph. Every graph is self-contained: when a node
 * refers to the organization by @id (author, publisher, provider, worksFor,
 * about) and no node in the list carries that @id, the Organization node is
 * prepended so the reference resolves on the page itself instead of dangling.
 */
export function graphSchema(entities: JsonLd[]): JsonLd {
  const carriesOrg = entities.some((e) => e["@id"] === ORG_ID);
  const needsOrg = !carriesOrg && entities.some(referencesOrg);
  return {
    "@context": "https://schema.org",
    "@graph": needsOrg ? [organizationSchema(), ...entities] : entities,
  };
}
