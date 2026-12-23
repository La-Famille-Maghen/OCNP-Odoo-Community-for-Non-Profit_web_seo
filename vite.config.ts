import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { canonicalPath, pagePaths } from "./src/lib/content";

export default defineConfig({
  resolve: { tsconfigPaths: true, dedupe: ["react", "react-dom"] },
  css: { transformer: "lightningcss" },
  plugins: [
    tailwindcss(),
    tanstackStart({
      // Point d’entrée du prérendu : src/server.ts affiche une page d’erreur lisible.
      server: { entry: "server" },
      pages: [...pagePaths.map(canonicalPath), "/404.html", "/sitemap.xml"].map((path) => ({
        path,
      })),
      prerender: {
        enabled: true,
        autoStaticPathsDiscovery: false,
        crawlLinks: false,
        concurrency: 2,
      },
    }),
    viteReact(),
  ],
});
