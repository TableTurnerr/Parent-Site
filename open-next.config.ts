import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Pre-built pages are served straight from the Worker's static assets (no extra storage to set up).
const config = defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});

// `pnpm run build` runs OpenNext, so OpenNext must run Next itself with this command
// (running the package "build" script again would loop).
config.buildCommand = "next build --webpack";

export default config;
