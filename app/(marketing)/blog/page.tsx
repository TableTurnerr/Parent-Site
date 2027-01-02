import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/app/lib/constants";
import { createPageMetadata } from "@/app/lib/metadata";
import { generateBreadcrumbSchema } from "@/app/lib/schema";
import { AuditBand, GrowthHero, GuideCards, SectionHead } from "@/app/components/growth/Growth";
import { guides } from "@/app/lib/growth";

export const metadata: Metadata = createPageMetadata({
  title: "Contractor Marketing Blog: Reviews & CRM",
  description:
    "Articles for home-service owners: get more Google reviews, choose a CRM or invoicing software, follow up on estimates and show up on Google Maps.",
  path: "/blog",
  keywords: ["contractor marketing blog", "get more google reviews", "crm for contractors", "local SEO tips"],
});

export default function BlogPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: SITE_CONFIG.url },
    { name: "Blog", url: `${SITE_CONFIG.url}/blog` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <GrowthHero
        crumbs={[["/", "Home"], ["/blog", "Blog"]]}
        eyebrow="The TableTurnerr blog"
        h1="More reviews, more calls, fewer lost jobs"
        lede="Practical articles for home-service owners on Google reviews, CRM and invoicing software, follow-up and showing up on Google Maps."
        trust={false}
      />

      <section className="section bg-surface">
        <div className="container-tt">
          <SectionHead title="Latest articles" intro="Step by step, with messages you can copy." />
          <GuideCards list={guides.slice(0, 12)} />
          <p className="mt-8"><Link href="/guides" className="font-semibold text-primary">See all {guides.length} guides</Link></p>
        </div>
      </section>
      <AuditBand />
    </>
  );
}
