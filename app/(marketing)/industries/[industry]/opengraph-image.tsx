import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from "@/app/lib/og-image";
import { getIndustry } from "@/app/lib/industries";

export const alt = "TableTurnerr industry review management software";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

// Pre-render one image per page at build time, using the same list as the page.
// Without this the image is rendered on demand inside the Cloudflare Worker, which fails (500).
export { generateStaticParams } from "./page";
export const dynamicParams = false;

export default async function Image({ params }: { params: Promise<{ industry: string }> }) {
  const { industry } = await params;
  const item = getIndustry(industry);
  return renderOgImage({ eyebrow: `${item?.name ?? "Home services"} · Review management`, title: item?.heroTitle ?? "Turn finished jobs into customer proof" });
}
