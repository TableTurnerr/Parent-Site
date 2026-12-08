import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE, OG_ALT } from "@/app/lib/og-image";
import { getService } from "@/app/lib/growth";

export const alt = OG_ALT;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

// Pre-render one image per page at build time, using the same list as the page.
// Without this the image is rendered on demand inside the Cloudflare Worker, which fails (500).
export { generateStaticParams } from "./page";
export const dynamicParams = false;

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const x = getService(slug);
  return renderOgImage({
    eyebrow: "Done-for-you service",
    title: x?.title?.replace(/\s*\|\s*TableTurnerr$/, "") ?? "Marketing for home services",
    subtitle: "Set up and run for you, month to month.",
  });
}
