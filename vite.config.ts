import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import fs from "fs";
import { componentTagger } from "lovable-tagger";

const PRERENDER_ROUTES = [
  "/",
  "/advogados",
  "/medicos",
  "/dentistas",
  "/nutricionistas",
  "/estetica",
  "/arquitetos",
  "/mei",
];

// Load the prerender plugin lazily. If puppeteer/chromium is not available
// in the build environment (e.g. some hosting builders), we skip prerender
// instead of failing the whole build.
function safePrerenderPlugin() {
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const prerender = require("@prerenderer/rollup-plugin");
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const PuppeteerRenderer = require("@prerenderer/renderer-puppeteer");

    // Prefer a locally available Chromium binary when the puppeteer download
    // was skipped (sandbox / restricted CI).
    const candidatePaths = [
      process.env.PUPPETEER_EXECUTABLE_PATH,
      "/chromium-1194/chrome-linux/chrome",
      "/usr/bin/chromium",
      "/usr/bin/chromium-browser",
      "/usr/bin/google-chrome",
    ].filter(Boolean) as string[];

    const executablePath = candidatePaths.find((p) => {
      try {
        return fs.existsSync(p);
      } catch {
        return false;
      }
    });

    return (prerender.default || prerender)({
      routes: PRERENDER_ROUTES,
      renderer: new (PuppeteerRenderer.default || PuppeteerRenderer)({
        renderAfterTime: 1200,
        headless: true,
        ...(executablePath ? { executablePath } : {}),
        args: ["--no-sandbox", "--disable-setuid-sandbox"],
      }),
    });
  } catch (err) {
    // eslint-disable-next-line no-console
    console.warn(
      "[prerender] plugin unavailable, skipping static prerender:",
      (err as Error).message,
    );
    return null;
  }
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(),
    mode === "development" && componentTagger(),
    mode !== "development" && safePrerenderPlugin(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          "react-vendor": ["react", "react-dom", "react-router-dom"],
          "ui-vendor": [
            "@radix-ui/react-dialog",
            "@radix-ui/react-tooltip",
            "@radix-ui/react-toast",
            "@radix-ui/react-accordion",
          ],
          "icons-vendor": ["lucide-react"],
          "query-vendor": ["@tanstack/react-query"],
        },
      },
    },
  },
}));
