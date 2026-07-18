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

async function safePrerenderPlugin() {
  try {
    const prerenderMod: any = await import("@prerenderer/rollup-plugin");
    const puppeteerRendererMod: any = await import(
      "@prerenderer/renderer-puppeteer"
    );
    const prerender = prerenderMod.default ?? prerenderMod;
    const PuppeteerRenderer =
      puppeteerRendererMod.default ?? puppeteerRendererMod;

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

    return prerender({
      routes: PRERENDER_ROUTES,
      renderer: new PuppeteerRenderer({
        renderAfterTime: 4000,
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

export default defineConfig(async ({ mode }) => {
  const prerenderPlugin =
    mode !== "development" ? await safePrerenderPlugin() : null;

  return {
    server: {
      host: "::",
      port: 8080,
    },
    plugins: [
      react(),
      mode === "development" && componentTagger(),
      prerenderPlugin,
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
  };
});
