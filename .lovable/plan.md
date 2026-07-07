# Auditoria Técnica — Drastikos

Antes de mexer em qualquer arquivo, aqui está o diagnóstico completo do projeto e o plano de refatoração dividido em fases seguras. Preciso da sua aprovação antes de aplicar, porque uma refatoração global sem escopo pode quebrar layout/rotas em produção.

## 1. Achados críticos (impacto real)

**Meta viewport quebrado para mobile**
- `index.html`: `<meta name="viewport" content="width=1280, initial-scale=1.0" />`
- Isso força o mobile a renderizar como desktop encolhido (zoom out) — quebra acessibilidade (WCAG 1.4.10 reflow), Core Web Vitals e usabilidade real. Foi o que você pediu antes ("igual ao PC"), mas o correto é `width=device-width` + layout responsivo por CSS.
- **Ação sugerida:** voltar para `width=device-width, initial-scale=1` e revisar breakpoints.

**Vídeo hero — event listener duplicado**
- `HeroSection.tsx`: `addEventListener("canplay", playVideo, { once: true })` e depois `removeEventListener("canplay", playVideo)` no cleanup — inofensivo, mas o `visibilitychange` fica sem `{ once }` e é registrado no `document` a cada mount. Sem leak grave, mas pode ser simplificado.

**5 componentes `EspecialidadesX.tsx` quase idênticos** (~1.448 linhas)
- Advocacia / Estetica / Medicina / Nutricao / Odontologia — mesma estrutura, mudam textos e ícones.
- **Ação:** extrair `<EspecialidadesGrid items={...} />` reutilizável. Redução estimada: ~1.000 linhas.

## 2. Código morto / arquivos órfãos

- `src/components/ui/aurora-background.tsx` — **0 usos**. Remover.
- `src/assets/dentistas/primeiros-pacientes.jpg` — arquivo contém literalmente `<html><body>404</body></html>` (download falhou). Remover ou substituir.
- `public/videos/hero-poster.jpg` — referenciado como `poster` mas os vídeos foram removidos; verificar se o poster ainda existe.
- `screenshot.cjs` e `screenshot.js` na raiz — scripts de dev soltos. Remover.
- `src/assets/hero-video.mp4.asset.json` — vídeo antigo, substituído por `hero.mp4.asset.json`. Remover.
- `<link rel="preload" href="/videos/hero-poster.jpg">` em `index.html` — se o arquivo não existe mais, gera 404 e desperdiça banda.

## 3. SEO / Head

- `index.html` tem `<title>` e `<meta description>` fixos + `SEO.tsx` (Helmet) por rota → OK, mas `Index.tsx` passa `title="Drastikos | Marketing Digital em São Paulo"` idêntico ao estático (redundante — ok manter).
- `og:image` aponta para `https://www.drastikos.com.br/images/og-image.png` — confirmar se existe.
- `robots.txt` aponta sitemap para `drastikos-meteor-growth.lovable.app` mas domínio principal é `lp.drastikos.com.br` / `www.drastikos.com.br`. **Inconsistência**.
- `SEO.tsx` usa `SITE_URL = "https://www.drastikos.com.br"` — OK, mas canonical do sitemap diverge.
- Múltiplos H1 possíveis: `#seo-fallback` tem `<h1>` + HeroSection provavelmente também. Como o fallback é substituído pelo React no mount, não é problema real de crawler moderno, mas vale conferir.

## 4. Performance

- **Bundle:** `framer-motion` (~100kb gzip) — verificar se é realmente usado; se sim, tree-shake com imports diretos.
- **Google Fonts + `@fontsource/cormorant-garamond` local:** carregando fontes por 2 caminhos. Escolher um.
- **GTM/GA/Meta Pixel** todos com `defer` — ok, mas 3 scripts de tracking bloqueiam interatividade. Sem ação (requisito de negócio).
- **`SocialProofSection`, `TestimonialsCarousel`, `ComparisonSection`, `BlogContentSection`** não são lazy — poderiam ser `React.lazy` para reduzir bundle inicial.
- **Imagens grandes** (websites.png ~2MB) — converter para WebP/AVIF via `vite-imagetools`.

## 5. Acessibilidade

- Botões ícone sem `aria-label` em vários componentes (Header menu mobile, WhatsAppButton talvez).
- Contraste `text-muted-foreground` sobre `bg-[#F9FAF8]` — verificar AA.
- `<video>` sem `<track>` de legendas — WCAG 1.2.2 (aviso, não bloqueante em vídeo decorativo, mas adicionar `aria-hidden="true"` ou fallback).
- `#seo-fallback` fica visível brevemente antes do React montar (FOUC) — pode confundir leitores de tela. Adicionar `aria-hidden` ou remover no boot.

## 6. Estrutura / manutenibilidade

- `Especialidades*` — duplicação massiva (ver #1).
- `src/hooks/use-theme.ts` — verificar uso (projeto é dark-only?).
- `SEO.tsx` duplica lógica que poderia usar `<Helmet>` diretamente — ok manter pela reutilização.
- Sem barrel exports, mas OK para projeto deste tamanho.
- Sem testes — fora de escopo desta auditoria.

## 7. Plano de execução em fases

Cada fase é isolada, com validação de build entre elas. Você aprova fase a fase ou tudo de uma vez.

**Fase A — Limpeza segura (zero risco visual)**
1. Deletar `aurora-background.tsx`, `screenshot.cjs`, `screenshot.js`, `hero-video.mp4.asset.json`, `dentistas/primeiros-pacientes.jpg` corrompido.
2. Remover preload de `/videos/hero-poster.jpg` se o arquivo não existir.
3. Corrigir sitemap URL no `robots.txt` para `www.drastikos.com.br`.
4. Simplificar `useEffect` do vídeo no `HeroSection`.

**Fase B — SEO / Head**
5. Auditar `og:image` (confirmar existência ou remover).
6. Padronizar canonicals entre `SEO.tsx`, `sitemap.xml`, `robots.txt`.

**Fase C — Refatoração `Especialidades*`** (⚠️ mudança estrutural)
7. Criar `<EspecialidadesGrid />` genérico + 5 arquivos de dados. Reduz ~1000 linhas.

**Fase D — Performance**
8. Lazy load das seções abaixo do hero.
9. Avaliar remoção de framer-motion se usado só em 1-2 lugares.
10. Converter imagens pesadas para WebP.

**Fase E — Mobile viewport** (⚠️ muda comportamento visual explicitamente pedido antes)
11. Voltar viewport para `width=device-width` e ajustar CSS mobile para manter paridade com desktop de forma responsiva (não por zoom).

## Como quer prosseguir?

- **Opção 1:** Aplico só a **Fase A** agora (limpeza segura, zero risco).
- **Opção 2:** Aplico **Fases A + B + C** (limpeza + SEO + refactor Especialidades).
- **Opção 3:** Aplico **tudo (A–E)** de uma vez — mais rápido, mais risco de layout mexer.
- **Opção 4:** Só quero o relatório, não altere nada agora.

Me diga o número (ou combine fases) e eu executo.
