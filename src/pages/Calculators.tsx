import { Link, useParams } from "react-router-dom";
import { ArrowRight, ChartNoAxesCombined, BriefcaseBusiness, House, TrendingDown, Scale, CalendarClock, HeartPulse, Clock, Landmark, Store } from "lucide-react";
import type { Tool as Calculator } from "@/lib/toolkit";
import { allCalculators as calculators } from "@/data/calculators";
import { ORG_NAME } from "@/lib/brand";
import { ORG_ID, ORG_URL, WEBSITE_ID, breadcrumbSchema, collectionPageSchema, graphSchema } from "@/lib/schema";
import { usePageMeta } from "@/hooks/use-page-meta";
import Breadcrumbs from "@/components/Breadcrumbs";
import ScenarioWorkbench from "@/components/ScenarioWorkbench";
import SchemaOrg from "@/components/SchemaOrg";
import NotFound from "@/pages/NotFound";

const name = "Economic Damages Calculators";
const overview = "Compare ten economic damages calculators for care plans, household services, worklife, pensions and income. Test assumptions and print a comparison exhibit.";
const path = "/calculators";
const symbols = { injury: Scale, sensitivity: ChartNoAxesCombined, support: House, employment: BriefcaseBusiness, profits: TrendingDown };

const advancedIcons: Record<string, typeof Scale> = {
  "life-care-plan": HeartPulse, "household-services": Clock, "worklife-expectancy": CalendarClock,
  "retirement-benefits": Landmark, "self-employed-income": Store,
};

function MoreTools({ current }: { current?: Calculator }) {
  return (
    <nav aria-label="Economic calculators" className="grid gap-4 md:grid-cols-2">
      {calculators.filter((c) => c.slug !== current?.slug).map((c) => {
        const Icon = "id" in c ? symbols[c.id] : advancedIcons[c.slug] ?? Scale;
        return (
          <Link key={c.slug} to={path + "/" + c.slug} className="kw-lift group flex gap-3 items-start p-4 sm:p-5 rounded-xl border border-neutral-200 hover:border-neutral-300 hover:shadow-raised">
            <Icon className="mt-1 text-amber-dark shrink-0" size={24} aria-hidden="true" />
            <span className="min-w-0 grow [overflow-wrap:anywhere]">
              <span className="block text-lg text-navy font-semibold mb-1">{c.name}</span>
              <span className="block text-neutral-700">{c.question}</span>
            </span>
            <ArrowRight className="text-navy shrink-0 mt-1" size={18} aria-hidden="true" />
          </Link>
        );
      })}
    </nav>
  );
}

function ContactPanel() {
  return (
    <section className="mt-10 rounded-xl bg-neutral-50 p-6 md:flex md:items-center gap-6">
      <div className="min-w-0 grow [overflow-wrap:anywhere]">
        <h2 className="font-serif text-2xl text-navy mb-2">Which assumptions need support?</h2>
        <p className="text-neutral-700">Discuss the disputed issue and deadline with an economist. Keep names and confidential records out of the initial inquiry.</p>
      </div>
      <div className="mt-4 flex flex-col items-center gap-1 md:mt-0 md:shrink-0">
        <Link className="kw-press inline-flex min-h-11 items-center justify-center px-4 py-3 text-center bg-amber-dark text-white font-semibold rounded-lg hover:bg-amber-darker active:bg-amber-darker" to="/schedule-consultation">Request a consultation</Link>
        <Link className="kw-link inline-flex min-h-11 items-center text-center text-sm font-semibold" to="/contact">Ask a general question</Link>
      </div>
    </section>
  );
}

function Explanation({ tool }: { tool: Calculator }) {
  const extra = "sources" in tool ? tool.sources : tool.source ? [tool.source] : [];
  const citations = new Map([
    ["https://www.nationalacademies.org/read/13163/chapter/10", "Allen, Hall and Lazear (2011), Reference Guide on Estimation of Economic Damages"],
    ["https://www.nasa.gov/wp-content/uploads/2020/11/ceh_appn.pdf#page=14", "NASA Cost Estimating Handbook, Appendix N, p. 14, midyear discounting"],
  ]);
  for (const [label, url] of extra) citations.set(url, label);
  return (
    <div className="mt-10 space-y-8 text-neutral-700">
      <section className="border-l-4 border-amber bg-neutral-50 rounded-r-xl p-5">
        <h2 className="font-serif text-2xl text-navy mb-2">How the original example works</h2>
        <p>{tool.example}</p>
      </section>
      <section className="space-y-3">
        <h2 className="font-serif text-2xl text-navy">Calculation method</h2>
        <p>{tool.formula}</p>
        {"fields" in tool ? (
          <p>The valuation date is the beginning of the first year. Enter 4 for 4%. Calculations retain unrounded values until display. The annual table shows the original projected amounts and their values at the valuation date.</p>
        ) : <>
        <p>The valuation date is the start of year one. For each future year <i>t</i>, the model grows the first-year difference by the annual growth rate, then discounts it from the middle of that year. Enter 4 for 4%. In the equation, this becomes 0.04.</p>
        <p className="bg-neutral-50 rounded-lg p-4 text-navy leading-loose"><strong>Present value for year t</strong> = first-year amount × (1 + growth rate)<sup>t − 1</sup> ÷ (1 + discount rate)<sup>t − 0.5</sup></p>
        <p>Add the discounted amounts to any past difference. The midyear convention approximates flows spread throughout the year. Specific payment dates can produce different results.</p>
        </>}
      </section>
      <section>
        <h2 className="font-serif text-2xl text-navy mb-2">What to verify before relying on a figure</h2>
        <p>{tool.caution}</p>
        <p className="mt-3">These fictional inputs illustrate the arithmetic. The model does not determine entitlement, select a legally required rate, estimate a probability of survival or employment, or add interest on past losses. An individual opinion requires a review of the records.</p>
      </section>
      <section>
        <h2 className="font-serif text-2xl text-navy mb-3">Related testimony and sources</h2>
        <ul className="list-disc pl-5 space-y-2">
          {tool.reading.map(([label, href]) => <li key={href}><Link className="kw-link" to={href}>{label}</Link></li>)}
          {[...citations].map(([href, label]) => <li key={href}><a className="kw-link" href={href} rel="noopener noreferrer">{label}</a></li>)}
        </ul>
      </section>
    </div>
  );
}

export default function Calculators() {
  const { slug } = useParams();
  const tool = calculators.find((c) => c.slug === slug);
  const title = tool?.title ?? name;
  const description = tool?.description ?? overview;
  const location = tool ? path + "/" + tool.slug : path;
  const canonical = ORG_URL + location;
  const crumbs = [{ name: "Home", url: "/" }, { name: "Calculators", url: path }];
  if (tool) crumbs.push({ name: title, url: location });
  usePageMeta(slug && !tool ? null : { title: title + " | " + ORG_NAME, description, canonical });
  if (slug && !tool) return <NotFound />;
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <Breadcrumbs items={crumbs} />
      {tool ? (
        <>
          <p className="kw-eyebrow text-amber-dark">Economic testimony</p>
          <h1 className="font-serif text-3xl md:text-4xl text-navy mb-3">{title}</h1>
          <p className="kw-lead text-lg text-neutral-700 mb-6 max-w-3xl">{tool.answer}</p>
          <ScenarioWorkbench key={tool.slug} tool={tool} />
          <Explanation tool={tool} />
          <ContactPanel />
          <h2 className="font-serif text-2xl text-navy mb-4 mt-10">Other calculators</h2>
          <MoreTools current={tool} />
        </>
      ) : (
        <>
          <div className="bg-navy p-6 md:p-10 rounded-2xl text-white mb-8">
            <p className="kw-eyebrow text-amber-light">Forensic economics</p>
            <h1 className="font-serif text-3xl md:text-4xl mb-4">{name}</h1>
            <p className="kw-lead text-lg text-neutral-200 max-w-3xl">{overview}</p>
          </div>
          <h2 className="font-serif text-2xl text-navy mb-4">Choose the question you need to answer</h2>
          <MoreTools />
          <section className="mt-8">
            <h2 className="font-serif text-2xl text-navy mb-3">Comparing two scenarios</h2>
            <p className="text-neutral-700">Start with a fictional example. Select Hold as baseline, change one assumption, and compare the results side by side. Print the exhibit to retain both sets of inputs and the method. Check which records support the change. Each tool runs in this browser without requiring a name, email address or file upload.</p>
            <p className="mt-3 text-neutral-700">For help identifying the evidence behind an estimate, see <Link to="/knowledge/expert-witness-testimony-guide#testimony-topics" className="kw-link">economic testimony by issue</Link> and the <Link to="/methods" className="kw-link">economics methods library</Link>.</p>
          </section>
          <ContactPanel />
        </>
      )}
      <SchemaOrg data={graphSchema([
        tool ? {
          "@type": "WebApplication", "@id": canonical + "#calculator", name: title, url: canonical, description,
          applicationCategory: "EducationalApplication", operatingSystem: "Any", browserRequirements: "JavaScript is required to edit the example",
          isPartOf: { "@id": WEBSITE_ID }, publisher: { "@id": ORG_ID },
        } : collectionPageSchema({
          url: canonical, name, description,
          items: calculators.map((c) => ({ name: c.title, url: ORG_URL + path + "/" + c.slug })),
        }),
        breadcrumbSchema(crumbs.map((c) => ({ name: c.name, url: ORG_URL + c.url }))),
      ])} />
    </div>
  );
}
