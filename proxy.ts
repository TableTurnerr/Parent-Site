import { NextResponse, type NextRequest } from "next/server";

// This host appears in Search Console and must never compete with the public
// site. Keep the list configurable for any future non-production environment.
const NOINDEX_HOSTS = new Set(
  (process.env.SEO_NOINDEX_HOSTS ?? "staging.tableturnerr.com")
    .split(",")
    .map((value) => value.trim().toLowerCase())
    .filter(Boolean)
);

const SECURITY_HEADERS: Record<string, string> = {
  "X-Frame-Options": "DENY",
  "X-Content-Type-Options": "nosniff",
  "X-XSS-Protection": "1; mode=block",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
};

// HSTS must not be set in development: browsers cache it and force https://localhost,
// breaking the HTTP dev server for the entire browser profile.
if (process.env.NODE_ENV !== "development") {
  SECURITY_HEADERS["Strict-Transport-Security"] = "max-age=63072000; includeSubDomains; preload";
}

export function proxy(request: NextRequest) {
  const response = NextResponse.next({ request });
  for (const [key, value] of Object.entries(SECURITY_HEADERS)) response.headers.set(key, value);

  // robots.txt only controls crawling; it does not reliably remove an already
  // discovered URL from Google. The response header prevents staging pages
  // from being indexed while leaving the environment usable for QA.
  if (NOINDEX_HOSTS.has(request.headers.get("host")?.toLowerCase() ?? "")) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
  }
  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, sitemap.xml, robots.txt
     * - public file extensions (images, fonts)
     */
    "/((?!_next/static|_next/image|favicon\\.ico|sitemap\\.xml|robots\\.txt|.*\\.(?:svg|png|jpg|jpeg|gif|webp|avif|ico|woff2?)$).*)",
  ],
};
