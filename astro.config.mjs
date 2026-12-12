import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://matteoderrigo.github.io",
  base: "/phandalin-encyclopedia",
  integrations: [sitemap()]
});
