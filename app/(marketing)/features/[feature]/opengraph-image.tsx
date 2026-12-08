import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from "@/app/lib/og-image";
import { getFeature } from "@/app/lib/features";

export const alt = "TableTurnerr feature for home-service businesses";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

// Pre-render one image per page at build time, using the same list as the page.
// Without this the image is rendered on demand inside the Cloudflare Worker, which fails (500).
export { generateStaticParams } from "./page";
export const dynamicParams = false;

export default async function Image({ params }: { params: Promise<{ feature: string }> }) {
  const { feature } = await params;
  const item = getFeature(feature);
  return renderOgImage({ eyebrow: item?.fieldTask ? "FieldTask capability" : "TableTurnerr feature", title: item?.title ?? "Review automation for home services" });
}
