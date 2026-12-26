// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { site } from "./src/config.ts";

// https://astro.build/config
export default defineConfig({
  site: site.url,
  trailingSlash: "always",
  // Old Nuxt routes still linked from the stores, and /tarifs, the API's
  // upgradeUrl. No pricing section while pricing is off: both go home.
  redirects: {
    "/privacy": "/confidentialite/",
    "/terms": "/conditions/",
    "/download": "/telecharger/",
    "/pricing": "/",
    "/tarifs": "/",
  },
  integrations: [
    // Store hand-offs, invite pages and the English 404 stay out. Both
    // languages are linked by hreflang in each page's head.
    sitemap({
      filter: (page) => !["/telecharger/", "/download/", "/join/", "/404/"].some((part) => page.includes(part)),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
