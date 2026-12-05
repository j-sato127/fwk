import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import { getHomePage } from "./src/application/home/get-home-page.js";
import { createTokyoClock } from "./src/infrastructure/clock/tokyo-clock.js";
import { staticSiteRepository } from "./src/infrastructure/repository/static-site-repository.js";
import { musicGroupJsonLd } from "./src/presentation/home/json-ld.js";
import { renderHomePage } from "./src/presentation/home/render-home-page.js";

function homePagePlugin() {
  const page = getHomePage({ repository: staticSiteRepository, clock: createTokyoClock() });
  const json = JSON.stringify(musicGroupJsonLd(page.profile)).replaceAll("<", "\\u003c");

  return {
    name: "fwk-home-page",
    transformIndexHtml: {
      order: "pre",
      handler(html) {
        return html
          .replace("<!--jsonld-->", `<script type="application/ld+json">${json}</script>`)
          .replace("<!--home-->", renderHomePage(page));
      },
    },
  };
}

export default defineConfig({
  plugins: [tailwindcss(), homePagePlugin()],
});
