// "Blueprint" guides (2026-12-02): the problems trade owners search for (missed calls in their busy spell, after-hours
// calls, shared leads, Local Services Ads, marketing budget, estimate follow-up, old estimates, slow season, marketing
// ideas, Google profile suspensions, AI assistants). Built for roofing first, then copied to every trade in that
// trade's own words. One file per writer: <trade>-<letter>.mjs exporting `guides`. Generated list; registered in
// ../index.ts. Topics come from the slug's family; `trade` lists the guide on /marketing/<trade>.
import { refineGuide } from "./refine.mjs";
import { guides as g_cleaning_services_a } from "./cleaning-services-a.mjs";
import { guides as g_cleaning_services_b } from "./cleaning-services-b.mjs";
import { guides as g_cleaning_services_c } from "./cleaning-services-c.mjs";
import { guides as g_concrete_contractors_a } from "./concrete-contractors-a.mjs";
import { guides as g_concrete_contractors_b } from "./concrete-contractors-b.mjs";
import { guides as g_concrete_contractors_c } from "./concrete-contractors-c.mjs";
import { guides as g_deck_builders_a } from "./deck-builders-a.mjs";
import { guides as g_deck_builders_b } from "./deck-builders-b.mjs";
import { guides as g_deck_builders_c } from "./deck-builders-c.mjs";
import { guides as g_electricians_a } from "./electricians-a.mjs";
import { guides as g_electricians_b } from "./electricians-b.mjs";
import { guides as g_electricians_c } from "./electricians-c.mjs";
import { guides as g_fence_companies_a } from "./fence-companies-a.mjs";
import { guides as g_fence_companies_b } from "./fence-companies-b.mjs";
import { guides as g_fence_companies_c } from "./fence-companies-c.mjs";
import { guides as g_garage_door_repair_a } from "./garage-door-repair-a.mjs";
import { guides as g_garage_door_repair_b } from "./garage-door-repair-b.mjs";
import { guides as g_garage_door_repair_c } from "./garage-door-repair-c.mjs";
import { guides as g_handyman_a } from "./handyman-a.mjs";
import { guides as g_handyman_b } from "./handyman-b.mjs";
import { guides as g_handyman_c } from "./handyman-c.mjs";
import { guides as g_holiday_lighting_a } from "./holiday-lighting-a.mjs";
import { guides as g_holiday_lighting_b } from "./holiday-lighting-b.mjs";
import { guides as g_holiday_lighting_c } from "./holiday-lighting-c.mjs";
import { guides as g_hvac_a } from "./hvac-a.mjs";
import { guides as g_hvac_b } from "./hvac-b.mjs";
import { guides as g_hvac_c } from "./hvac-c.mjs";
import { guides as g_landscaping_a } from "./landscaping-a.mjs";
import { guides as g_landscaping_b } from "./landscaping-b.mjs";
import { guides as g_landscaping_c } from "./landscaping-c.mjs";
import { guides as g_painting_a } from "./painting-a.mjs";
import { guides as g_painting_b } from "./painting-b.mjs";
import { guides as g_painting_c } from "./painting-c.mjs";
import { guides as g_pest_control_a } from "./pest-control-a.mjs";
import { guides as g_pest_control_b } from "./pest-control-b.mjs";
import { guides as g_pest_control_c } from "./pest-control-c.mjs";
import { guides as g_plumbing_a } from "./plumbing-a.mjs";
import { guides as g_plumbing_b } from "./plumbing-b.mjs";
import { guides as g_plumbing_c } from "./plumbing-c.mjs";
import { guides as g_pressure_washing_a } from "./pressure-washing-a.mjs";
import { guides as g_pressure_washing_b } from "./pressure-washing-b.mjs";
import { guides as g_pressure_washing_c } from "./pressure-washing-c.mjs";
import { guides as g_remodeling_a } from "./remodeling-a.mjs";
import { guides as g_remodeling_b } from "./remodeling-b.mjs";
import { guides as g_remodeling_c } from "./remodeling-c.mjs";
import { guides as g_roofing_a } from "./roofing-a.mjs";
import { guides as g_roofing_b } from "./roofing-b.mjs";
import { guides as g_roofing_c } from "./roofing-c.mjs";
import { guides as g_roofing_d } from "./roofing-d.mjs";
import { guides as g_tree_service_a } from "./tree-service-a.mjs";
import { guides as g_tree_service_b } from "./tree-service-b.mjs";
import { guides as g_tree_service_c } from "./tree-service-c.mjs";

const FILES = [
  ["cleaning-services", g_cleaning_services_a],
  ["cleaning-services", g_cleaning_services_b],
  ["cleaning-services", g_cleaning_services_c],
  ["concrete-contractors", g_concrete_contractors_a],
  ["concrete-contractors", g_concrete_contractors_b],
  ["concrete-contractors", g_concrete_contractors_c],
  ["deck-builders", g_deck_builders_a],
  ["deck-builders", g_deck_builders_b],
  ["deck-builders", g_deck_builders_c],
  ["electricians", g_electricians_a],
  ["electricians", g_electricians_b],
  ["electricians", g_electricians_c],
  ["fence-companies", g_fence_companies_a],
  ["fence-companies", g_fence_companies_b],
  ["fence-companies", g_fence_companies_c],
  ["garage-door-repair", g_garage_door_repair_a],
  ["garage-door-repair", g_garage_door_repair_b],
  ["garage-door-repair", g_garage_door_repair_c],
  ["handyman", g_handyman_a],
  ["handyman", g_handyman_b],
  ["handyman", g_handyman_c],
  ["holiday-lighting", g_holiday_lighting_a],
  ["holiday-lighting", g_holiday_lighting_b],
  ["holiday-lighting", g_holiday_lighting_c],
  ["hvac", g_hvac_a],
  ["hvac", g_hvac_b],
  ["hvac", g_hvac_c],
  ["landscaping", g_landscaping_a],
  ["landscaping", g_landscaping_b],
  ["landscaping", g_landscaping_c],
  ["painting", g_painting_a],
  ["painting", g_painting_b],
  ["painting", g_painting_c],
  ["pest-control", g_pest_control_a],
  ["pest-control", g_pest_control_b],
  ["pest-control", g_pest_control_c],
  ["plumbing", g_plumbing_a],
  ["plumbing", g_plumbing_b],
  ["plumbing", g_plumbing_c],
  ["pressure-washing", g_pressure_washing_a],
  ["pressure-washing", g_pressure_washing_b],
  ["pressure-washing", g_pressure_washing_c],
  ["remodeling", g_remodeling_a],
  ["remodeling", g_remodeling_b],
  ["remodeling", g_remodeling_c],
  ["roofing", g_roofing_a],
  ["roofing", g_roofing_b],
  ["roofing", g_roofing_c],
  ["roofing", g_roofing_d],
  ["tree-service", g_tree_service_a],
  ["tree-service", g_tree_service_b],
  ["tree-service", g_tree_service_c],
];

// slug family -> topics (first is the primary hub)
const FAMILIES = [
  [/missed-call|after-hours|playbook|rush|storm|heat-wave|freeze/, ["calls", "trades"]],
  [/local-services-ads/, ["seo", "trades"]],
  [/estimate-follow-up|quote-follow-up/, ["crm", "trades"]],
  [/revive|old-.*(estimates|quotes)/, ["repeat", "crm"]],
  [/slow-season|off-season|winter/, ["repeat", "trades"]],
  [/suspended/, ["maps", "trades"]],
  [/chatgpt/, ["seo", "maps"]],
  [/leads|budget|marketing-ideas/, ["trades", "seo"]],
];
const topicsFor = (slug) => FAMILIES.find(([re]) => re.test(slug))?.[1] ?? ["trades"];

// Trade-specific pass (see ./refine.mjs): swaps sections the trades shared word for word for trade facts.
export const blueprintGuides = FILES.flatMap(([t, g]) => g.map((x) => refineGuide(x, t)));
/** slug -> { topics, trade } */
export const blueprintMeta = Object.fromEntries(FILES.flatMap(([t, g]) => g.map((x) => [x.slug, { topics: topicsFor(x.slug), trade: t }])));
