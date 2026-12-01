import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE, OG_ALT } from "@/app/lib/og-image";

export const alt = OG_ALT;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgImage({
    eyebrow: "Client result",
    title: "30 Google reviews in 25 days for an Inglewood HVAC company",
    subtitle: "Cooling Comfort Inc.",
    tag: "HVAC",
  });
}
