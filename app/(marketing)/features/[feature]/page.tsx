import type { Metadata } from "next";
import { pageTitle } from "@/app/lib/metadata";
import { notFound } from "next/navigation";
import FeaturePage from "@/app/components/site/FeaturePage";
import { FEATURE_SLUGS, getFeature } from "@/app/lib/features";

// Only the slugs built at deploy time exist; anything else is a real 404, not a soft 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return FEATURE_SLUGS.map((feature) => ({ feature }));
}

export async function generateMetadata({ params }: { params: Promise<{ feature: string }> }): Promise<Metadata> {
  const { feature } = await params;
  const item = getFeature(feature);
  if (!item) return {};
  return {
    title: pageTitle(item.seoTitle),
    description: item.metaDescription,
    alternates: { canonical: `https://www.tableturnerr.com/features/${item.slug}` },
  };
}

export default async function Page({ params }: { params: Promise<{ feature: string }> }) {
  const { feature } = await params;
  const item = getFeature(feature);
  if (!item) notFound();
  return <FeaturePage feature={item} />;
}
