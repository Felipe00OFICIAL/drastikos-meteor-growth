import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import fs from "fs";
import { componentTagger } from "lovable-tagger";

const SITE_URL = "https://lp.drastikos.com.br";

// Per-route head metadata. Kept in sync with each page's <SEO /> component.
// Prerender injects these deterministically so head content never depends on
// react-helmet-async running successfully inside puppeteer.
const ROUTE_META: Record<
  string,
  { title: string; description: string }
> = {
  "/": {
    title: "Agência de Marketing Jurídico para Advogados | Drastikos",
    description:
      "Marketing jurídico para escritórios de advocacia. Estratégias de posicionamento, Google Ads, SEO, sites profissionais e automação para fortalecer sua presença digital.",
  },
  "/sobre": {
    title: "Sobre a Drastikos | Agência Especializada em Marketing Jurídico",
    description:
      "Conheça a Drastikos: agência especializada em marketing jurídico para escritórios de advocacia, com estratégia, dados e execução.",
  },
  "/privacidade": {
    title: "Política de Privacidade | Drastikos",
    description:
      "Política de privacidade da Drastikos: como coletamos, tratamos e protegemos seus dados em conformidade com a LGPD.",
  },
  "/marketing-juridico": {
    title: "Marketing Jurídico: Estratégia para Advocacia | Drastikos",
    description:
      "Marketing jurídico é a estratégia que posiciona escritórios de advocacia no digital. Veja como a Drastikos organiza diagnóstico, canais, conteúdo e atendimento.",
  },
  "/google-ads-para-advogados": {
    title: "Google Ads para Advogados | Gestão de Tráfego Pago | Drastikos",
    description:
      "Campanhas de Google Ads para escritórios de advocacia: segmentação por área e região, investimento acompanhado por indicadores e comunicação dentro das normas da OAB.",
  },
  "/sites-para-advogados": {
    title: "Sites para Advogados: Criação de Sites Profissionais | Drastikos",
    description:
      "Criação de sites para advogados e escritórios de advocacia: estrutura por especialidade, carregamento rápido, preparo para busca e integração com WhatsApp.",
  },
  "/seo-para-advogados": {
    title: "SEO para Advogados: Posicionamento Orgânico no Google | Drastikos",
    description:
      "SEO para escritórios de advocacia: estrutura técnica, conteúdo por especialidade e autoridade construída ao longo do tempo, dentro das normas da OAB.",
  },
  "/branding-juridico": {
    title: "Branding Jurídico: Identidade Visual para Advocacia | Drastikos",
    description:
      "Identidade visual e posicionamento para escritórios de advocacia: marca consistente em site, redes e materiais, alinhada à reputação da banca.",
  },
  "/automacao-juridica": {
    title: "Automação para Escritórios de Advocacia | Drastikos",
    description:
      "Automação de atendimento e processos para escritórios de advocacia: organização de contatos, respostas mais rápidas, CRM e indicadores de operação.",
  },
  "/advogados": {
    title: "Marketing Jurídico para Advogados | Drastikos",
    description:
      "Capte clientes qualificados para o seu escritório com tráfego pago, Google Meu Negócio e estratégias 100% dentro do Provimento 205/21 da OAB.",
  },
  "/advogados/blog": {
    title: "Blog para Advogados | Drastikos",
    description:
      "Conteúdo estratégico para advogados: captação de clientes, posicionamento digital e tecnologia jurídica, sempre em conformidade com a OAB.",
  },
  "/advogados/blog/como-conseguir-primeiros-clientes-advocacia": {
    title: "Como Conseguir os Primeiros Clientes na Advocacia | Drastikos",
    description:
      "Descubra estratégias éticas e eficazes para captar seus primeiros clientes na advocacia, com dicas de marketing jurídico e posicionamento digital.",
  },
  "/advogados/blog/como-atrair-clientes-alto-ticket-advocacia": {
    title: "Como Atrair Clientes de Alto Ticket na Advocacia | Drastikos",
    description:
      "Aprenda a se posicionar como especialista e atrair clientes particulares de alto padrão dispostos a pagar honorários compatíveis com sua expertise.",
  },
  "/advogados/blog/software-juridico-automacao-prazos-intimacoes": {
    title: "Software Jurídico com Automação de Prazos | Drastikos",
    description:
      "Entenda como a automação de prazos e intimações protege seu escritório de erros processuais e libera tempo para o crescimento do seu negócio.",
  },
  "/medicos": {
    title: "Marketing Digital para Médicos | Drastikos",
    description:
      "Atraia pacientes particulares e construa autoridade médica com estratégias 100% dentro do CODAME/CFM.",
  },
  "/medicos/blog": {
    title: "Blog para Médicos | Drastikos",
    description:
      "Conteúdo estratégico para médicos: captação de pacientes particulares, autoridade nas redes sociais e tecnologia clínica, em conformidade com o CFM e o CODAME.",
  },
  "/medicos/blog/como-atrair-pacientes-particulares-consultorio": {
    title: "Como Atrair Pacientes Particulares para o Consultório | Drastikos",
    description:
      "Estratégias éticas e eficazes para médicos atraírem pacientes particulares, reduzindo a dependência de convênios.",
  },
  "/medicos/blog/como-ser-autoridade-instagram-tiktok-medico": {
    title: "Como Ser Autoridade Médica no Instagram e TikTok | Drastikos",
    description:
      "Aprenda a construir presença digital de autoridade nas redes sociais, respeitando as normas do CFM e CODAME.",
  },
  "/medicos/blog/software-gestao-clinica-prontuario-eletronico": {
    title: "Software de Gestão de Clínica com Prontuário Eletrônico | Drastikos",
    description:
      "Conheça os principais critérios e plataformas para escolher o melhor prontuário eletrônico para o seu consultório.",
  },
  "/dentistas": {
    title: "Marketing Digital para Dentistas | Drastikos",
    description:
      "Atraia pacientes particulares de implante, ortodontia, estética e reabilitação oral — 100% ético CFO.",
  },
  "/nutricionistas": {
    title: "Marketing para Nutricionistas | Drastikos",
    description:
      "Posicionamento, tráfego e autoridade para nutricionistas — agenda lotada de pacientes que valorizam acompanhamento, 100% dentro da Resolução 599 do CFN.",
  },
  "/nutricionistas/blog": {
    title: "Blog para Nutricionistas | Drastikos",
    description:
      "Conteúdo estratégico para nutricionistas: captação de pacientes, programas high ticket e tecnologia clínica, em conformidade com o CFN.",
  },
  "/nutricionistas/blog/como-conseguir-primeiros-pacientes-instagram-nutricao": {
    title: "Como Conseguir os Primeiros Pacientes no Instagram | Drastikos",
    description:
      "Estratégias práticas para nutricionistas iniciantes converterem seguidores em pacientes de forma ética e consistente.",
  },
  "/nutricionistas/blog/programa-acompanhamento-high-ticket-nutricao": {
    title: "Como Criar um Programa de Acompanhamento High Ticket | Drastikos",
    description:
      "Aprenda a estruturar programas de acompanhamento nutricional de alto valor, com previsibilidade de faturamento e melhor adesão do paciente.",
  },
  "/nutricionistas/blog/melhor-software-nutricao-dietbox-webdiet": {
    title: "Melhor Software de Nutrição: Dietbox vs WebDiet | Drastikos",
    description:
      "Compare as principais plataformas de gestão para consultórios de nutrição e escolha a que melhor se adapta ao seu estilo de trabalho.",
  },
  "/estetica": {
    title: "Marketing para Clínicas de Estética Premium | Drastikos",
    description:
      "Posicionamento, tráfego e autoridade para clínicas de estética, harmonização facial e protocolos high ticket — sua agenda lotada de pacientes premium.",
  },
  "/estetica/blog": {
    title: "Blog para Clínicas de Estética | Drastikos",
    description:
      "Conteúdo estratégico para clínicas de estética: captação local, protocolos high ticket e automação de WhatsApp para agendas lotadas.",
  },
  "/estetica/blog/como-atrair-clientes-clinica-estetica-bairro-novo": {
    title: "Como Atrair Clientes para Clínica de Estética em Bairro Novo | Drastikos",
    description:
      "Estratégias de SEO local, parcerias e tráfego pago para lotar a agenda da sua clínica de estética recém-inaugurada.",
  },
  "/estetica/blog/protocolos-emagrecimento-alto-valor-high-ticket": {
    title: "Como Vender Protocolos de Emagrecimento High Ticket | Drastikos",
    description:
      "Aprenda a estruturar e vender protocolos de emagrecimento de alto valor, com previsibilidade de faturamento e clientes fiéis.",
  },
  "/estetica/blog/automacao-vendas-whatsapp-clinica-estetica": {
    title: "Automação de Vendas no WhatsApp para Clínicas de Estética | Drastikos",
    description:
      "Descubra como automatizar o atendimento e as vendas no WhatsApp da sua clínica, aumentando conversão e agilidade no agendamento.",
  },
  "/arquitetos": {
    title: "Marketing para Arquitetos e Escritórios Premium | Drastikos",
    description:
      "Posicionamento, tráfego e autoridade para arquitetos, escritórios boutique e design de interiores. Atraia clientes de alto padrão e projetos high ticket.",
  },
  "/mei": {
    title: "Marketing e Automação para MEIs | Drastikos",
    description:
      "Transforme seu MEI em uma marca forte, organizada e lucrativa. Tráfego, Instagram, Google e automação no WhatsApp para microempreendedores que querem crescer.",
  },
};

// Páginas de especialidade desativadas — não são geradas.
const DISABLED_PREFIXES = ["/medico", "/dentistas", "/nutricionistas", "/estetica", "/mei", "/arquitetos", "/advogados"];
const PRERENDER_ROUTES = Object.keys(ROUTE_META).filter(
  (r) => !DISABLED_PREFIXES.some((p) => r === p || r.startsWith(p + "/") || r.startsWith(p + "s"))
);

function esc(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Rewrites <head> so every prerendered route ends up with its own
// title/description/canonical/og:* — no matter what Helmet did (or didn't do)
// inside puppeteer during snapshot.
function rewriteHead(html: string, route: string): string {
  const meta = ROUTE_META[route];
  if (!meta) return html;
  const url = `${SITE_URL}${route === "/" ? "" : route}`;
  const t = esc(meta.title);
  const d = esc(meta.description);

  let out = html;

  // Ensure a single <title> with the correct text.
  out = out.replace(/<title[^>]*>[\s\S]*?<\/title>/gi, "");
  out = out.replace(/<head([^>]*)>/i, `<head$1>\n    <title>${t}</title>`);

  // Drop existing meta description / canonical / og:* / twitter:* tags,
  // then re-inject a clean canonical set.
  const stripPatterns: RegExp[] = [
    /<meta[^>]+name=["']description["'][^>]*>\s*/gi,
    /<link[^>]+rel=["']canonical["'][^>]*>\s*/gi,
    /<meta[^>]+property=["']og:(?:title|description|url|type)["'][^>]*>\s*/gi,
    /<meta[^>]+name=["']twitter:(?:title|description|card)["'][^>]*>\s*/gi,
  ];
  for (const re of stripPatterns) out = out.replace(re, "");

  const injected = [
    `<meta name="description" content="${d}">`,
    `<link rel="canonical" href="${url}">`,
    `<meta property="og:title" content="${t}">`,
    `<meta property="og:description" content="${d}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:type" content="website">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${t}">`,
    `<meta name="twitter:description" content="${d}">`,
  ].join("\n    ");

  out = out.replace(/<\/head>/i, `    ${injected}\n  </head>`);
  return out;
}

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
      postProcess(renderedRoute: { route: string; html: string }) {
        renderedRoute.html = rewriteHead(
          renderedRoute.html,
          renderedRoute.route,
        );
        return renderedRoute;
      },
      renderer: new PuppeteerRenderer({
        renderAfterTime: 3500,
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

// Post-build: for each route, emit dist/<route>/index.html cloned from
// the base index.html but with a rewritten <head>. This lets crawlers
// and social scrapers (which don't run JS) see the correct per-route
// title/description/canonical/og:* — no Chromium, no SSR, no hydration.
function headPerRoutePlugin() {
  return {
    name: "head-per-route",
    apply: "build" as const,
    async closeBundle() {
      const outDir = path.resolve(__dirname, "dist");
      const basePath = path.join(outDir, "index.html");
      if (!fs.existsSync(basePath)) return;
      const base = fs.readFileSync(basePath, "utf8");

      for (const route of PRERENDER_ROUTES) {
        const html = rewriteHead(base, route);
        if (route === "/") {
          fs.writeFileSync(basePath, html);
          continue;
        }
        const slug = route.replace(/^\//, "");
        const dir = path.join(outDir, slug);
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, "index.html"), html);
        // Also emit dist/<slug>.html as a flat file for hosts that map
        // /<slug> → <slug>.html instead of resolving directory indexes.
        fs.writeFileSync(path.join(outDir, `${slug}.html`), html);
      }
    },
  };
}

export default defineConfig(async ({ mode }) => {
  const prerenderPlugin = null;
  void safePrerenderPlugin;


  return {
    server: {
      host: "::",
      port: 8080,
    },
    plugins: [
      react(),
      mode === "development" && componentTagger(),
      prerenderPlugin,
      mode !== "development" && headPerRoutePlugin(),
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
