import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";

import cloudflare from "@astrojs/cloudflare";

export default defineConfig({
  integrations: [mdx()],

  markdown: {
      shikiConfig: { theme: "github-dark", wrap: true },
  },

  adapter: cloudflare(),
});