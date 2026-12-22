import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// No data-layer cache: the site is a static shell plus a client-side
// converter, so there is nothing for incrementalCache/queue/tagCache to do.
export default defineCloudflareConfig({});
