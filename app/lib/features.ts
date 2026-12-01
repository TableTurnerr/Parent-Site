import {
  Bot,
  CalendarClock,
  CircleHelp,
  ClipboardList,
  LayoutPanelTop,
  ReceiptText,
  Repeat2,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface ProductFeature {
  slug: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  description: string;
  detail: string;
  benefits: string[];
  icon: LucideIcon;
  fieldTask?: boolean;
  /** Optional H1 when it should differ from the short title used in menus and breadcrumbs. */
  h1?: string;
  /** Optional answer-first guide content shown under the hero (plain text, no HTML). */
  guide?: {
    eyebrow: string;
    heading: string;
    answer: string[];
    sections: { h: string; p?: string[]; steps?: string[] }[];
    table?: { caption: string; head: string[]; rows: string[][] };
    links?: { href: string; label: string }[];
  };
  /** Extra FAQs shown before the generic ones (also go into FAQ schema). */
  faqs?: { q: string; a: string }[];
}

export const FEATURES: Record<string, ProductFeature> = {
  "review-reactivation": {
    slug: "review-reactivation",
    title: "Review Reactivation",
    seoTitle: "Review Reactivation Software for Home Services",
    metaDescription:
      "Reconnect with past customers through a measured review reactivation campaign for your home-service business.",
    description:
      "Turn your past-customer list into a fresh wave of review requests.",
    detail:
      "Bring your existing customer history back to work with a polite, measured campaign that feels personal and keeps your team out of the follow-up loop.",
    benefits: [
      "Import past customers",
      "Send by text and email",
      "Control campaign pacing",
      "Watch new reviews arrive",
    ],
    icon: Repeat2,
  },
  "why-reviews-matter": {
    slug: "why-reviews-matter",
    title: "Why reviews matter",
    seoTitle: "Why Reviews Matter for Home-Service Businesses",
    metaDescription:
      "Learn why recent customer reviews help home-service businesses build confidence before a homeowner decides who to call.",
    description:
      "They are the proof homeowners see before deciding who to call.",
    detail:
      "A current, visible record of real customer feedback helps the next homeowner feel more confident choosing you. It turns great work from something one customer experienced into proof the next customer can see.",
    benefits: [
      "Make great work visible",
      "Build confidence before the call",
      "Show customers what to expect",
      "Keep your local presence current",
    ],
    icon: CircleHelp,
  },
  "ai-review-requests-and-replies": {
    slug: "ai-review-requests-and-replies",
    title: "AI requests & replies",
    h1: "AI review replies and review requests for home-service businesses",
    seoTitle: "AI Review Replies & Requests for Contractors (2026)",
    metaDescription:
      "Should AI reply to your Google reviews? When AI replies work, when a person should answer, Google's reply rules, and how AI-written review requests get more reviews.",
    description:
      "Personal messages out. Thoughtful owner replies handled.",
    detail:
      "Create a review experience that sounds like your business, without asking office staff to write every request or response from scratch.",
    benefits: [
      "Personalized requests",
      "Text and email delivery",
      "AI-assisted replies",
      "Keep the owner voice",
    ],
    icon: Bot,
    guide: {
      eyebrow: "AI review replies",
      heading: "Should AI reply to your Google reviews?",
      answer: [
        "Yes for most 4- and 5-star reviews, as long as each reply mentions the job, the town or the tech, and sounds like the owner. No for complaints: a 1- to 3-star review should get a reply a person has read and approved, because that reply is written for every future customer who reads it.",
        "AI review replies are short responses to customer reviews, drafted by AI from the review text and your business's details. AI review requests are the texts and emails that ask a customer for a Google review after the job, written to sound personal instead of like a form letter.",
      ],
      sections: [
        {
          h: "What makes an AI review reply sound human",
          steps: [
            "Use the customer's first name, only if they used it on the review.",
            "Mention one real detail from the review: the job, the tech's name, the town or the day.",
            "Keep it to two or three sentences. Long replies read like ads.",
            "Never paste the same reply twice. Customers and Google both see every reply side by side.",
            "No keyword stuffing ('best plumber in Mesa, Mesa plumbing'). It reads as spam.",
            "Sign off the way the owner would, with a first name or initials.",
            "Never include anything private: no address, no invoice amount, no details the customer didn't share.",
          ],
        },
        {
          h: "When a person should write or approve the reply",
          p: [
            "Any review of 3 stars or lower, any review that names an employee in a bad light, anything about safety, damage, billing or a warranty claim, and any review you think might be fake. Those replies decide whether the next reader calls you. Thank them, take responsibility where it's fair, give a name and number to call, and take the details offline.",
            "Some field service tools can now write and post AI replies automatically as reviews arrive, with no approval step. That saves time on 5-star reviews and can backfire on a complaint. If you turn on full auto-posting, limit it to 4 and 5 stars.",
          ],
        },
        {
          h: "Google's rules for replying to reviews",
          p: [
            "Your Google Business Profile must be verified before you can reply. Google checks each reply against its content policies, usually within about 10 minutes but sometimes up to 30 days, and asks you to edit a reply it won't approve. Replies show under the review as your business, not your personal name. The customer gets a notification when you reply, and can still change their review afterward.",
            "That last part matters: a calm, helpful reply to an unhappy customer sometimes leads them to update their rating. An argumentative one rarely helps.",
          ],
        },
        {
          h: "AI review requests: the half that brings in new reviews",
          p: [
            "Replies protect your rating. Requests grow your review count, and review count and recency are what customers and the map results notice. A good AI-written request is short, uses the customer's name and the job, goes out by text the same day, and links straight to your Google review form. One polite reminder a few days later is plenty.",
            "Ask every customer, not only the happy ones. Filtering who gets asked, often called review gating, breaks Google's rules. Offering a discount or gift for a review breaks them too.",
          ],
        },
        {
          h: "How TableTurnerr handles it",
          p: [
            "We set up personalized review requests by text and email after every job, and every request goes to your Google review page. No gating, no detours. Replies are AI-assisted and written to keep your voice, and we recommend an owner reads any reply to a complaint before it goes out.",
            "We connect to Jobber as an official integration, to Housecall Pro on its plan that allows integrations, and to ServiceTitan, Workiz, QuickBooks and others through Zapier or Make, so a finished job can trigger the request. Real results: Presidential Roofing in Utah went from 27 to 43 Google reviews in 20 days, and Cooling Comfort, an HVAC company in Inglewood, CA, got 30 Google reviews in 25 days from a list of fewer than 100 past customers.",
          ],
        },
      ],
      table: {
        caption: "Three ways to reply to Google reviews",
        head: ["", "Owner writes every reply", "Fully automatic AI", "AI drafts, rules decide, a person checks complaints"],
        rows: [
          ["Time per week", "Grows with every review", "None", "A few minutes, on the bad ones"],
          ["Sounds like you", "Yes, if you have the time", "Depends on the setup; can repeat itself", "Yes, with your details and sign-off"],
          ["Risk on a complaint", "Low if you stay calm", "High: a cheerful reply to an angry review", "Low: a person approves it"],
          ["Reply speed", "Often days, sometimes never", "Minutes", "Minutes for good reviews, same day for complaints"],
          ["Best for", "A few reviews a month", "Not recommended for 1 to 3 stars", "Most home-service businesses"],
        ],
      },
      links: [
        { href: "/guides/how-to-respond-to-negative-google-reviews", label: "How to respond to negative Google reviews" },
        { href: "/tools/review-response-templates", label: "Free review response templates" },
        { href: "/tools/review-request-templates", label: "Free review request templates" },
        { href: "/guides/is-review-gating-allowed", label: "Is review gating allowed?" },
        { href: "/guides/home-services-review-management", label: "Review management for home services" },
      ],
    },
    faqs: [
      {
        q: "Is it OK to use AI to reply to Google reviews?",
        a: "Yes, if the reply is accurate and personal. Google checks every reply against its content policies before it appears, whoever wrote it. Use AI for 4- and 5-star reviews, make each reply mention a real detail, and have a person approve replies to complaints.",
      },
      {
        q: "Should I reply to every Google review?",
        a: "Yes, good and bad. Replies show future customers that someone reads and cares, the reviewer is notified, and an unhappy customer can update their review after reading a fair reply.",
      },
      {
        q: "Can AI reply to negative reviews?",
        a: "It can draft one, but a person should read and approve it before it's posted. Negative-review replies are read by every future customer who sees the review, and a cheerful automated reply to an angry customer makes things worse.",
      },
      {
        q: "Do I need a verified Google Business Profile to reply to reviews?",
        a: "Yes. Google only lets verified businesses reply. If your profile is stuck unverified, sort that out first; it also affects whether you show up in the map results at all.",
      },
    ],
  },
  "review-widgets-and-social-posts": {
    slug: "review-widgets-and-social-posts",
    title: "Widgets & automatic social posts",
    seoTitle: "Review Widgets and Social Posts for Home Services",
    metaDescription:
      "Put recent customer feedback to work with website review widgets and branded, social-ready review posts for your home-service business.",
    description:
      "Put your newest proof to work everywhere customers find you.",
    detail:
      "A new 5-star review can become fresh trust on your website and a ready-to-share social post without a manual design task.",
    benefits: [
      "Website review widgets",
      "Branded social-ready posts",
      "Fresh social proof",
      "Automatic publishing workflow",
    ],
    icon: LayoutPanelTop,
  },
  "crm-contact-import-and-lead-management": {
    slug: "crm-contact-import-and-lead-management",
    title: "CRM setup & contact import",
    seoTitle: "CRM Setup, Contact Import & Leads for Home Services",
    metaDescription:
      "No CRM yet? TableTurnerr can import your contacts into a CRM setup that keeps leads, conversations and follow-up in one place, with mobile access for your team.",
    description:
      "No CRM? We can import your contacts and give every lead a clear place to go.",
    detail:
      "If you do not already have a CRM or a reliable way to keep up with leads, TableTurnerr can import your contacts into a CRM setup for you. Keep leads, conversations, and follow-up together, then use the mobile app to stay connected while you are on the go.",
    benefits: [
      "We import your existing contacts",
      "Keep leads and conversations in one place",
      "Automate text and email follow-up",
      "Use the mobile app while you are on the go",
    ],
    icon: Users,
  },
  "dispatch-scheduling-and-routes": {
    slug: "dispatch-scheduling-and-routes",
    title: "Dispatch, scheduling & routes",
    h1: "Dispatch planning for home services: scheduling and routes",
    seoTitle: "Dispatch Planning for Home Services: Schedules & Routes",
    metaDescription:
      "Dispatch planning for home-service crews: who goes where, in what order, with room for emergency calls. A daily checklist, and how FieldTask runs it in your CRM.",
    description:
      "Coordinate the day from one place with FieldTask, from the next booking to the best route.",
    detail:
      "Dispatch planning means deciding which technician goes to which job, in what order, and with what they need, while keeping room for the emergency call that comes in at 10am. FieldTask keeps dispatching, scheduling and route planning connected inside HighLevel, next to your calls, texts and customer history.",
    benefits: [
      "Dispatch jobs to the crew",
      "Schedule from one board",
      "Plan efficient routes",
      "Keep office and field aligned",
    ],
    icon: CalendarClock,
    fieldTask: true,
    guide: {
      eyebrow: "Dispatch planning",
      heading: "What is dispatch planning for a home-service business?",
      answer: [
        "Dispatch planning is the daily job of matching technicians to jobs: who goes where, in what order, how long each stop takes, and what parts or skills it needs. Good dispatch planning for home services has one more rule: leave room in the day for the urgent calls that pay best, like no heat, no cooling or a burst pipe.",
        "Scheduling is booking the customer into a time window. Dispatching is assigning and sending a tech, usually the evening before and again the morning of, as cancellations, overruns and emergencies change the plan.",
      ],
      sections: [
        {
          h: "A daily dispatch planning checklist",
          steps: [
            "The afternoon before: list tomorrow's jobs and sort them by type (repair, install, maintenance, estimate) and the skill each one needs.",
            "Group jobs by area so each tech works one part of town, and order the stops to cut drive time.",
            "Set honest windows: job length plus drive time. A two-hour window you hit beats a one-hour window you miss.",
            "Hold back time each day for emergency calls and callbacks, so a same-day job doesn't wreck everyone's afternoon.",
            "Check parts and equipment for the first jobs, so nobody starts the day at the supply house.",
            "Send each customer a reminder the day before and an on-the-way text when the tech leaves.",
            "At the end of the day, compare planned and done: jobs finished, jobs pushed, callbacks. Adjust tomorrow's plan.",
          ],
        },
        {
          h: "Where dispatch planning goes wrong",
          p: [
            "Most small shops don't lose money on dispatch because of software. They lose it when the plan lives in one person's head, when emergency calls go to voicemail because everyone is busy, and when the office can't see which tech is running late.",
            "That's why dispatch and the phones belong together. A dispatcher who can see every call, text and job in one place can say yes to the urgent call and move the routine one, instead of letting it ring out.",
          ],
        },
        {
          h: "How FieldTask helps",
          p: [
            "FieldTask is an add-on that runs inside HighLevel, the CRM we set up and run for home-service businesses. It covers dispatch, scheduling and routes, work orders with the customer's history, job photos and signatures, time tracking, and invoices from completed jobs, all synced back to the CRM.",
            "For a crew of one to a few techs, that can replace a separate field service package. Larger crews already running Jobber, Housecall Pro or ServiceTitan should usually keep it. We connect to Jobber as an official integration, to Housecall Pro on its plan that allows integrations, and to others through Zapier or Make.",
          ],
        },
      ],
      table: {
        caption: "Three ways to plan dispatch",
        head: ["", "Whiteboard or spreadsheet", "Field service software", "CRM with FieldTask"],
        rows: [
          ["Best for", "1 to 2 techs, mostly repeat customers", "5+ techs with an office", "1 to a few techs who also want more calls booked"],
          ["Who sees the plan", "Whoever is in the office", "Office and techs on the app", "Office and techs, next to calls and texts"],
          ["Emergency calls", "Depends who picks up", "Booked if someone answers", "Missed calls get a text back right away"],
          ["After the job", "Paper invoice; review asked if someone remembers", "Invoice and payment on the app", "Invoice, then a Google review request"],
        ],
      },
      links: [
        { href: "/guides/home-services-scheduling-and-dispatch", label: "Home services scheduling and dispatch guide" },
        { href: "/guides/field-service-software-for-one-person-business", label: "Field service software for a one-person business" },
        { href: "/guides/fieldtask-vs-jobber", label: "FieldTask vs Jobber" },
        { href: "/guides/fieldpulse-reviews", label: "FieldPulse review" },
      ],
    },
    faqs: [
      {
        q: "What is dispatch planning in home services?",
        a: "Dispatch planning is deciding which technician goes to which job, in what order and with what parts or skills, then adjusting through the day as cancellations, overruns and emergency calls come in. Good plans group jobs by area to cut drive time and keep time free for urgent calls.",
      },
      {
        q: "What's the difference between scheduling and dispatching?",
        a: "Scheduling books the customer into a time window. Dispatching assigns a technician and sends them, usually the evening before and again the morning of the job, as the day changes.",
      },
      {
        q: "Do I need dispatch software with two or three techs?",
        a: "Not always. A shared calendar can work at that size. What usually costs small shops more is calls that go unanswered while everyone is on a job, so start there. A CRM with FieldTask covers both the calls and the dispatch board in one place.",
      },
    ],
  },
  "work-orders-and-job-photos": {
    slug: "work-orders-and-job-photos",
    title: "Work orders & job photos",
    seoTitle: "Mobile Work Orders and Job Photos for Home Services",
    metaDescription:
      "Give field technicians connected work orders, customer history, job photos and signatures with FieldTask for HighLevel.",
    description:
      "Put the job details in the technician’s hand and keep proof of work attached to the job.",
    detail:
      "With FieldTask, technicians can arrive with the customer history, work order, route, and checklist they need, then capture job photos and signatures while the details are still fresh.",
    benefits: [
      "Mobile work orders",
      "Customer and job history",
      "Job photos and signatures",
      "Clear proof of work",
    ],
    icon: ClipboardList,
    fieldTask: true,
  },
  "time-tracking-and-invoicing": {
    slug: "time-tracking-and-invoicing",
    title: "Time tracking & invoicing",
    seoTitle: "Time Tracking and Invoicing for Home Services",
    metaDescription:
      "Track crew time in the field and create invoices from completed home-service jobs with FieldTask for HighLevel.",
    description:
      "Track time in the field, send invoices from completed jobs, and keep the paperwork moving.",
    detail:
      "FieldTask helps teams record time, create an invoice when the work is done, and sync the job details back to HighLevel—without rebuilding the same information in another system.",
    benefits: [
      "Mobile time tracking",
      "Create invoices from jobs",
      "Keep job details connected",
      "Move from work to payment faster",
    ],
    icon: ReceiptText,
    fieldTask: true,
  },
};

export const FEATURE_SLUGS = Object.keys(FEATURES);

export function getFeature(slug: string): ProductFeature | undefined {
  return FEATURES[slug];
}
