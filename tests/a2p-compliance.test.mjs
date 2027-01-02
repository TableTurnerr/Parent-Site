import assert from "node:assert/strict";
import test from "node:test";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const read = (path) => readFileSync(resolve(root, path), "utf8");

const form = read("app/components/growth/GhlForm.tsx");
const privacy = read("app/(marketing)/privacy/page.tsx");
const terms = read("app/(marketing)/terms/page.tsx");
const footer = read("app/components/site/SiteFooter.tsx");
const clientGuidance = read("docs/a2p-client-compliance.md");
const pricing = read("app/lib/pricing.ts");

// The forms live in GoHighLevel, which shows the consent boxes and stores the answers. The site must never collect
// phone numbers on its own, because then the consent would not be stored anywhere.
test("the site only takes leads through GoHighLevel forms", () => {
  assert.match(form, /portalapi\.tableturnerr\.com/);
  assert.equal(existsSync(resolve(root, "app/api")), false);
  for (const file of readdirSync(resolve(root, "app"), { recursive: true })) {
    if (!/\.tsx?$/.test(file)) continue;
    assert.doesNotMatch(read(`app/${file}`), /^\s*["']use server["']/m, file);
  }
});

test("public legal pages expose the required SMS sections", () => {
  assert.match(privacy, /id="sms-privacy"/);
  assert.match(privacy, /SMS and Mobile Information/);
  assert.match(terms, /id="sms-terms"/);
  assert.match(terms, /SMS Terms/);
  assert.match(terms, /August 28, 2026/);
  assert.match(footer, /Privacy Policy/);
  assert.match(footer, /Terms of Service/);
  assert.match(footer, /© 2026 TableTurnerr LLC\. All rights reserved\./);
});

test("website consent is not presented as client-brand consent", () => {
  assert.match(privacy, /does not authorize an[\s\S]*independent client/);
  assert.match(terms, /must not rely on TableTurnerr[\s\S]*website consent/);
  assert.match(clientGuidance, /must never be used as consent for an independent[\s\S]*client business/);
  assert.match(clientGuidance, /own A2P Brand registration and Campaign registration/);
});

test("this change adds no TableTurnerr review route or review URL configuration", () => {
  assert.equal(existsSync(resolve(root, "app/(marketing)/review")), false);
  assert.equal(existsSync(resolve(root, "app/review")), false);
  assert.doesNotMatch(form, /GOOGLE_REVIEW_URL|review redirect/i);
});

test("review copy retains the no-gating standard", () => {
  assert.match(clientGuidance, /honest feedback from every eligible customer/);
  assert.match(pricing, /honest reviews from every eligible customer/);
  assert.doesNotMatch(pricing, /happy customers.*reviews/i);
});
