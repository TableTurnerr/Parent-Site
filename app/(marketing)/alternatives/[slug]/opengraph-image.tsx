import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE, OG_ALT } from "@/app/lib/og-image";
import { getAlternative } from "@/app/lib/alternatives";

export const alt = OG_ALT;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = getAlternative(slug);
  return renderOgImage({
    eyebrow: `${a?.competitor ?? "Compare"} alternative`,
    title: a?.tagline ?? "Review automation built for home services",
    subtitle: "Reviews run for you, AI replies, month-to-month plans.",
  });
}

// Draw every image at build time. The Cloudflare Worker can't draw them on demand (they returned 500),
// so list the same slugs as the page and 404 anything else.
export { generateStaticParams } from "./page";
export const dynamicParams = false;
