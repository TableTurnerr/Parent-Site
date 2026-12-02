// Shared icon choices for the reusable visuals: one icon per guide topic (app/lib/growth/architecture.mjs topics),
// plus a keyword picker so card grids built from content files get a fitting icon without hand-picking each one.
import {
  AlertTriangle, BarChart3, BellRing, CalendarCheck, Camera, CheckCircle2, CircleDollarSign, Clock, CloudSun, Globe, Hammer,
  Mail, MapPin, MessageSquareText, PhoneCall, PhoneMissed, Receipt, Repeat, Search, Share2, ShieldCheck, Sparkles, Star,
  Swords, Users, Workflow, Wrench, type LucideIcon,
} from "lucide-react";

export type TopicKey = "maps" | "reviews" | "crm" | "calls" | "booking" | "repeat" | "seo" | "trades";

export const TOPIC_ICONS: Record<TopicKey, LucideIcon> = {
  maps: MapPin,
  reviews: Star,
  crm: Workflow,
  calls: PhoneCall,
  booking: CalendarCheck,
  repeat: Repeat,
  seo: Search,
  trades: Wrench,
};

export const topicIcon = (topic: string | undefined): LucideIcon => TOPIC_ICONS[(topic ?? "trades") as TopicKey] ?? Wrench;

// Order matters: the first rule that matches the heading wins.
const RULES: [RegExp, LucideIcon][] = [
  [/\bmissed|voicemail|go(es)? to voicemail/i, PhoneMissed],
  [/\breview|stars?\b|rating/i, Star],
  [/\bai\b|chatgpt|answer engine|assistant/i, Sparkles],
  [/google (maps|business|profile)|map pack|\bgbp\b|\bmaps?\b|near me|towns?|service area|city|cities/i, MapPin],
  [/\bcalls?\b|phone|answer/i, PhoneCall],
  [/\btext|sms|message|inbox|chat/i, MessageSquareText],
  [/\bseo\b|search|rank|keyword/i, Search],
  [/website|web site|\bsite\b|pages?\b|landing/i, Globe],
  [/book|schedul|calendar|appointment/i, CalendarCheck],
  [/invoice|pay|estimate|quote|deposit/i, Receipt],
  [/price|cost|budget|money|spend|cheap|margin|ticket/i, CircleDollarSign],
  [/email|newsletter/i, Mail],
  [/follow|repeat|remind|maintenance|membership|referr|past customer/i, Repeat],
  [/report|track|measur|data|attribution|roi/i, BarChart3],
  [/photo|video|camera/i, Camera],
  [/social|post|facebook|instagram|nextdoor/i, Share2],
  [/season|weather|storm|winter|summer|spring|fall|holiday/i, CloudSun],
  [/compet|other compan|bigger compan|franchise/i, Swords],
  [/crew|tech|hire|hiring|staff|team/i, Users],
  [/trust|license|insur|warrant|safe|legit|honest/i, ShieldCheck],
  [/time|fast|speed|hours|same.day|emergenc|urgent/i, Clock],
  [/lead|crm|pipeline|automat|workflow/i, Workflow],
  [/alert|notif/i, BellRing],
  [/job|project|install|repair|build/i, Hammer],
];

/** A fitting icon for a card heading (plain text or light HTML). Falls back to a check, or a warning for problem cards. */
export function pickIcon(text: string, tone: "default" | "problem" = "default"): LucideIcon {
  const t = text.replace(/<[^>]+>/g, " ");
  for (const [re, icon] of RULES) if (re.test(t)) return icon;
  return tone === "problem" ? AlertTriangle : CheckCircle2;
}
