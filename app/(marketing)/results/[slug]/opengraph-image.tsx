import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE, OG_ALT } from "@/app/lib/og-image";
import { getResult } from "@/app/lib/growth";

export const alt = OG_ALT;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const r = getResult((await params).slug);
  return renderOgImage({
    eyebrow: "Client result",
    title: r ? `${r.reviewsBefore} to ${r.reviewsAfter} Google reviews in ${r.days} days` : "Client results",
    subtitle: r ? `${r.client}, ${r.location}` : "Real results from businesses we work with.",
  });
}

// Draw every image at build time. The Cloudflare Worker can't draw them on demand (they returned 500),
// so list the same slugs as the page and 404 anything else.
export { generateStaticParams } from "./page";
export const dynamicParams = false;
