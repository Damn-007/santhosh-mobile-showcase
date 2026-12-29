
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export const BASE = process.env.GITHUB_ACTIONS
  ? "/santhosh-mobile-showcase/"
  : "/";

export default defineConfig({
  nitro: false,

  tanstackStart: {
    spa: {
      enabled: true,
      prerender: {
        outputPath: "/index.html",
        crawlLinks: false,
      },
    },
  },

  vite: {
    base: BASE,
  },
});
