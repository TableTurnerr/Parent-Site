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
    seoTitle: "AI Review Requests and Replies for Home Services",
    metaDescription:
      "Create personalized review requests and draft thoughtful customer review replies with AI assistance for your home-service business.",
    description:
      "Personal messages out. Thoughtful owner replies handled.",
    detail:
      "Create a review experience that sounds like your business—without asking office staff to write every request or response from scratch.",
    benefits: [
      "Personalized requests",
      "Text and email delivery",
      "AI-assisted replies",
      "Keep the owner voice",
    ],
    icon: Bot,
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
