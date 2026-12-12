import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://TUO-USERNAME.github.io",
  base: "/NOME-REPOSITORY",
  integrations: [sitemap()]
});
