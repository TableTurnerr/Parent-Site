import type { MetadataRoute } from "next";
import { INDUSTRY_SLUGS } from "./lib/industries";
import { FEATURE_SLUGS } from "./lib/features";
import { INTEGRATION_SLUGS } from "./lib/integrations";
import { ALTERNATIVE_SLUGS } from "./lib/alternatives";
import { REVIEW_CITY_SLUGS } from "./lib/review-cities";
import { getPublishedPostSlugs } from "./lib/blog";
import { combos, guides, results, services, trades } from "./lib/growth";
import { tools } from "./lib/growth/tools";

const baseUrl = "https://www.tableturnerr.com";

// lastmod must be true. Google and Bing only trust it when it matches real edits, and a date
// that changes every day on pages that didn't change teaches them to ignore it site-wide.
// So only pages with a real edit date (guides, blog posts, the guides hub) send one.
const guideDate = (g: (typeof guides)[number]) => new Date(`${g.article.updated ?? g.article.date}T12:00:00Z`);

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entry = (
    path: string,
    priority: number,
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] = "monthly",
    lastModified?: Date
  ): MetadataRoute.Sitemap[number] => ({
    url: `${baseUrl}${path}`,
    changeFrequency,
    priority,
    ...(lastModified ? { lastModified } : {}),
  });

  const posts = await getPublishedPostSlugs();
  const newestGuide = guides.reduce<Date | undefined>((latest, g) => {
    const d = guideDate(g);
    return !latest || d > latest ? d : latest;
  }, undefined);

  return [
    entry("", 1.0, "weekly"),
    // Core marketing pages
    entry("/about", 0.7),
    entry("/pricing", 0.8),
    entry("/seo", 0.9),
    entry("/contact", 0.7),
    entry("/privacy", 0.3, "yearly"),
    entry("/terms", 0.3, "yearly"),
    // Industry and feature hubs
    entry("/industries", 0.8),
    ...INDUSTRY_SLUGS.map((slug) => entry(`/industries/${slug}`, 0.9)),
    entry("/features", 0.8),
    ...FEATURE_SLUGS.map((slug) => entry(`/features/${slug}`, 0.8)),
    // Integrations
    entry("/integrations", 0.8),
    ...INTEGRATION_SLUGS.map((slug) => entry(`/integrations/${slug}`, 0.8)),
    // Competitor alternatives (high-intent comparison pages)
    entry("/alternatives", 0.8),
    ...ALTERNATIVE_SLUGS.map((slug) => entry(`/alternatives/${slug}`, 0.8)),
    // Texas locations
    entry("/locations", 0.8),
    ...REVIEW_CITY_SLUGS.map((slug) => entry(`/locations/${slug}`, 0.7)),
    // Done-for-you marketing by trade, services, guides, results and the free audit
    entry("/free-google-maps-audit", 0.9),
    entry("/marketing", 0.8),
    ...trades.map((t) => entry(t.path, 0.9)),
    entry("/services", 0.8),
    ...services.map((s) => entry(s.path, 0.8)),
    entry("/services/everything-we-set-up", 0.8),
    ...combos.map((c) => entry(c.path, 0.7)),
    entry("/guides", 0.8, "weekly", newestGuide),
    ...guides.map((g) => entry(g.path, 0.7, "monthly", guideDate(g))),
    entry("/tools", 0.8),
    ...tools.map((t) => entry(t.path, 0.8)),
    entry("/glossary", 0.7),
    entry("/results", 0.7),
    entry("/restaurants", 0.5),
    ...results.map((r) => entry(r.path, 0.7)),
    entry("/results/cooling-comfort", 0.7),
    entry("/results/cooling-comfort-google-reviews", 0.7),
    entry("/results/seasons-taiwanese-eatery", 0.6),
    // Blog
    entry("/blog", 0.7, "weekly"),
    ...posts.map((p) =>
      entry(`/blog/${p.slug}`, 0.6, "monthly", p.updated_at ? new Date(p.updated_at) : undefined)
    ),
  ];
}
