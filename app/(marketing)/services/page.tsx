import { ClientLogoStrip } from "@/app/components/growth/Proof";
import { BookCallBand, CallNowBand } from "@/app/components/growth/ContactCtas";
import type { Metadata } from "next";
import { pageTitle } from "@/app/lib/metadata";
import Link from "next/link";
import {
  ArrowRight, BarChart3, Bot, CalendarCheck, Globe, Inbox, ListChecks, Mail, MapPin, MessageSquareText, Receipt,
  Search, Share2, ShieldCheck, Sparkles, Star, TrendingUp, UserPlus, Workflow, type LucideIcon,
} from "lucide-react";
import JsonLd from "@/app/components/site/JsonLd";
import HowItWorksFlow, { type FlowStep } from "@/app/components/growth/HowItWorksFlow";
import {
  OfferBand, FaqSection, Glance, GrowthHero, GuideCards, NextSteps, SectionHead, VideoSection, faqSchemaItems,
} from "@/app/components/growth/Growth";
import { TRIAL_PATH } from "@/app/lib/lead-offers";
import { generateBreadcrumbSchema, generateFAQSchema } from "@/app/lib/schema";
import { FSM, clientStatesText, getGuide, services, type Guide, type Pair } from "@/app/lib/growth";

const base = "https://www.tableturnerr.com";
const description =
  "Done-for-you marketing and CRM for home-service businesses: Google, reviews, SEO, websites, call answering, online booking, payments and follow-up.";

export const metadata: Metadata = {
  title: pageTitle("Done-For-You Marketing Services for Contractors"),
  description,
  alternates: { canonical: `${base}/services` },
  openGraph: { title: "Done-for-you marketing services for home-service businesses", description, url: `${base}/services` },
};

const STEPS: [FlowStep, FlowStep, FlowStep] = [
  { t: "Try it free for 7 days", b: "Pick a service to try: AI call answering, review requests, missed-call text-back or the CRM. We set it up for you. No credit card." },
  { t: "We fix and set up", b: "Google profile fixed, review requests connected to your job software, call capture switched on. Usually within the first week or two." },
  { t: "We run it every month", b: "Ongoing posts, photos, review replies, pages and follow-up, with a plain-English monthly report on reviews, rankings and calls." },
];

const faq: Pair[] = [
  ["Can I pick just one service?", "Yes. Many owners start with their Google Business Profile and review generation, then add a website or call capture later."],
  ["Do I have to learn any software?", "No. We run everything on our own software."],
  ["Does it work with my job software?", `Yes. Review requests connect to ${FSM}, or we can work from a customer list if you don't use one.`],
  ["Do you require a contract?", "No. Month to month."],
  ["How much does it cost?", "Five packages, each with everything in the one before it: Reviews $97, Starter $297, Growth $597, Complete $797 and Partner $1,797 a month, no contracts. Need something different? Call us for custom pricing. Some add-ons, such as payments or hiring pages, depend on your setup, so we confirm what's included in writing before you start."],
];

// One icon per service card (lucide). Unknown slugs fall back to a generic check-list icon.
const SERVICE_ICONS: Record<string, LucideIcon> = {
  "local-seo": Search,
  "ai-search-optimization": Sparkles,
  "google-business-profile": MapPin,
  "review-generation": Star,
  "contractor-websites": Globe,
  "missed-call-text-back": MessageSquareText,
  "crm-automation": Workflow,
  "online-booking": CalendarCheck,
  "estimates-invoices-payments": Receipt,
  "maintenance-plans": ShieldCheck,
  "email-sms-campaigns": Mail,
  "unified-inbox": Inbox,
  "call-tracking": BarChart3,
  "social-media-posting": Share2,
  "hiring-pages": UserPlus,
  "ai-answering-service": Bot,
};

function CardIcon({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-primary-soft text-primary transition-colors group-hover:bg-primary group-hover:text-primary-ink" aria-hidden>
      <Icon className="h-5 w-5" />
    </span>
  );
}

const PILLAR_GUIDES = ["how-to-rank-higher-on-google-maps", "best-review-software-for-contractors", "contractor-seo-cost"];

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "TableTurnerr done-for-you marketing services",
            itemListElement: services.map((s, i) => ({
              "@type": "ListItem",
              position: i + 1,
              item: { "@type": "Service", name: s.short, description: s.description, url: `${base}${s.path}`, provider: { "@type": "Organization", name: "TableTurnerr", url: base } },
            })),
          },
          generateFAQSchema(faqSchemaItems(faq)),
          generateBreadcrumbSchema([{ name: "Home", url: base }, { name: "Services", url: `${base}/services` }]),
        ]}
      />
      <GrowthHero
        crumbs={[["/", "Home"], ["/services", "Services"]]}
        eyebrow="Done-for-you services"
        h1="Everything it takes to win the call on Google, done for you"
        lede="We're an online marketing agency for home-service businesses, with our own software behind the work. Your Google profile, your reviews, your website, local SEO and the calls you'd otherwise miss: start with one piece or have us run all of it. Month to month, and you talk to an owner."
      />

      <Glance
        rows={[
          ["Who it's for", "Owners of US home-service businesses who want more calls from Google without paying for shared leads or learning another tool."],
          ["What's included", <span key="s">{services.map((s, i) => <span key={s.slug}>{i > 0 && ", "}<Link href={s.path} className="font-semibold text-primary">{s.short}</Link></span>)}.</span>],
          ["Works with", `${FSM}, or no software at all.`],
          ["Where", `Anywhere in the US. Current clients in ${clientStatesText}.`],
          ["Terms", "Done for you, month to month. No long contracts."],
          ["First step", <span key="a">A <Link href={TRIAL_PATH} className="font-semibold text-primary">7-day free trial</Link>. No credit card, no contract.</span>],
        ]}
      />
      <ClientLogoStrip />

      <section className="section">
        <div className="container-tt">
          <SectionHead title="Our services" intro="Each one stands on its own. Together they cover everything a homeowner checks before calling." />
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <Link key={s.slug} href={s.path} className="card card-hover group flex h-full flex-col p-6">
                <CardIcon icon={SERVICE_ICONS[s.slug] ?? ListChecks} />
                <span className="text-lg font-bold text-ink">{s.short}</span>
                <span className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">{s.description}</span>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary">Learn more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
              </Link>
            ))}
            <Link href="/services/everything-we-set-up" className="card card-hover group flex h-full flex-col border-primary/40 p-6">
              <CardIcon icon={ListChecks} />
              <span className="text-lg font-bold text-ink">The full list</span>
              <span className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">Everything we can set up for your business, with an example and the catch for each.</span>
              <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary">See everything <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
            </Link>
            <Link href="/seo" className="card card-hover group flex h-full flex-col p-6">
              <CardIcon icon={TrendingUp} />
              <span className="text-lg font-bold text-ink">SEO & AEO</span>
              <span className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">Get found on Google and recommended by ChatGPT and other AI assistants, as one program.</span>
              <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary">Learn more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
            </Link>
          </div>
        </div>
      </section>

      <VideoSection surface />

      <section className="section">
        <div className="container-tt">
          <SectionHead eyebrow="How it works" title="From free trial to a phone that rings" />
          <HowItWorksFlow steps={STEPS} className="mt-10" />
          <p className="mt-8 text-sm text-ink-soft">
            Proof, not promises: <Link href="/results/presidential-roofing" className="font-semibold text-primary">Presidential Roofing went from 27 to 43 Google reviews in 20 days</Link>.
          </p>
        </div>
      </section>

      <BookCallBand />
      <OfferBand />
      <FaqSection faq={faq} />
      <CallNowBand />

      <section className="section">
        <div className="container-tt">
          <SectionHead title="Guides behind the services" intro="How we think about Maps rankings, reviews and SEO costs, written for owners." />
          <GuideCards list={PILLAR_GUIDES.map(getGuide).filter((g): g is Guide => Boolean(g))} />
        </div>
      </section>

      <NextSteps
        items={[
          ["/marketing", "Marketing plans by trade", "How homeowners search for your trade, and what we'd do first."],
          ["/pricing", "Pricing", "Five packages: Reviews $97, Starter $297, Growth $597, Complete $797 and Partner $1,797 a month, no contracts. Custom pricing on a call."],
          ["/about", "How we work", "A small, owner-run team with clear rules: no fake reviews, no review gating."],
        ]}
      />
    </>
  );
}
