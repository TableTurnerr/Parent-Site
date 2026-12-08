import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AlternativePage from "@/app/components/site/AlternativePage";
import { getAlternative, ALTERNATIVE_SLUGS } from "@/app/lib/alternatives";
import { ALT_META } from "@/app/lib/alternatives-others";

// Only the slugs built at deploy time exist; anything else is a real 404, not a soft 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return ALTERNATIVE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const alt = getAlternative(slug);
  if (!alt) return {};
  return {
    // metaTitle already includes "| TableTurnerr"; absolute stops the root
    // template from appending the brand a second time.
    // List-style titles ("13 GatherUp Alternatives...") match what searchers want; the site template adds the brand.
    title: ALT_META[alt.slug]?.metaTitle ?? { absolute: alt.metaTitle },
    description: ALT_META[alt.slug]?.metaDescription ?? alt.metaDescription,
    alternates: { canonical: `https://www.tableturnerr.com/alternatives/${alt.slug}` },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const alt = getAlternative(slug);
  if (!alt) notFound();
  return <AlternativePage alt={alt} />;
}
