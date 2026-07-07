# Auditoria Técnica — Drastikos (revisão jul/2026)

Fiz uma varredura atualizada. Abaixo os achados reais no código de hoje e um plano em fases para você aprovar antes de eu mexer em qualquer arquivo.

## 1. Achados críticos

**Viewport mobile forçado a desktop**
- `index.html`: `<meta name="viewport" content="width=1280, user-scalable=yes" />`
- Isso força o celular a renderizar 1280px encolhidos. Quebra WCAG 1.4.10 (reflow), Core Web Vitals (LCP/CLS no mobile) e acessibilidade real. Foi um pedido seu anterior, mas o correto é `width=device-width` + responsivo por CSS.
- Ação: só mexo se você autorizar (Fase E).

**5 componentes `EspecialidadesX.tsx` que só reexportam `EspecialidadesShowcase`**
- `EspecialidadesAdvocacia / Estetica / Medicina / Nutricao / Odontologia` são wrappers finos sobre `EspecialidadesShowcase`. Podem ser consolidados: importar `EspecialidadesShowcase` direto nas pages com o dataset correspondente. Remove 5 arquivos.

**Vídeo hero — listeners duplicados**
- `HeroSection.tsx`: `canplay` registrado com `{ once: true }` mas o cleanup faz `removeEventListener` — inofensivo. `visibilitychange` no `document` é ok, mas o `tryPlay` roda em toda troca de aba mesmo já tocando. Simplificar.

## 2. Código morto / órfão

- `src/hooks/use-parallax.ts` — **0 usos**. Deletar.
- `src/hooks/use-mobile.tsx` — **0 usos**. Deletar.
- Grants em `.lovable/plan.md` mencionam `aurora-background.tsx`, `screenshot.cjs`, `screenshot.js`, `hero-video.mp4.asset.json`, `dentistas/primeiros-pacientes.jpg` — já não existem (limpeza anterior aplicada). Ok.
- `public/videos/hero-poster.jpg` — não existe mais; conferir se algum `poster=` ou `<link rel="preload">` ainda referencia. Se sim, remover.
- Verificar `lovable-uploads/*.png` órfãos (7 arquivos) — checar quais são referenciados de fato.

## 3. SEO / Head

- `robots.txt` OK (sitemap aponta para `www.drastikos.com.br`).
- `sitemap.xml` tem 2 linhas em branco entre `<url>` — cosmético, sem impacto.
- `SEO.tsx` está correto (canonical + og). Verificar se todas as pages usam `<SEO>` (Privacidade, NotFound provavelmente não).
- `og:image` aponta para `/images/og-image.png` — confirmar existência ou remover a chave `image` default.
- Fontes carregadas 2x: Google Fonts via `<link>` no `index.html` + provavelmente `@fontsource/*` em `package.json`. Escolher **uma** fonte de origem para economizar ~50KB e evitar FOIT.

## 4. Performance

- Bundle já tem `manualChunks` em `vite.config.ts` — bom.
- `SocialProofSection` **não é lazy** (fica acima da dobra? checar). Se estiver abaixo do hero visual, virar `lazy`.
- Imagens grandes (`websites.png`, etc.) — adicionar `vite-imagetools` ou converter manualmente para WebP/AVIF.
- `PromoPopup` é importado eagerly em 7 pages — poderia ser `lazy` já que só aparece após delay.
- Verificar bundle: `framer-motion` **não está em uso** (ripgrep 0 resultados). Se estiver em `package.json`, remover dependência.

## 5. Acessibilidade

- Botões-ícone sem `aria-label` em `Header` (menu mobile tem `<Menu>` sem label — vou conferir).
- Contraste `text-muted-foreground` sobre `bg-[#F9FAF8]` no hero — validar AA.
- `<video>` do hero sem `aria-hidden="true"` (é decorativo) nem `<track>`. Adicionar `aria-hidden`.
- `#seo-fallback` (se ainda existir no index.html) pode causar FOUC para leitores de tela — adicionar `aria-hidden="true"`.

## 6. Estrutura / manutenibilidade

- 5 wrappers de Especialidades (ver #1) — consolidar.
- `use-parallax`, `use-mobile` — remover.
- Sem barrel exports, ok para o tamanho.
- Sem testes — fora de escopo.

## 7. Plano de execução em fases

Cada fase é independente e valida build antes da próxima.

**Fase A — Limpeza zero-risco**
1. Deletar `src/hooks/use-parallax.ts` e `src/hooks/use-mobile.tsx`.
2. Remover dependências não usadas de `package.json` (verifico `framer-motion` e outras).
3. Remover preload/poster órfão em `index.html` se existir.
4. Simplificar `useEffect` do vídeo em `HeroSection`.

**Fase B — Refatoração Especialidades**
5. Deletar os 5 wrappers `EspecialidadesX.tsx` e importar `EspecialidadesShowcase` direto nas pages, passando o dataset. Reduz ~1.500 linhas equivalentes de superfície.

**Fase C — SEO / Head**
6. Auditar `og:image` real. Padronizar fontes (Google Fonts OU `@fontsource`, não os dois).
7. Adicionar `<SEO>` nas pages que não têm (Privacidade, NotFound).

**Fase D — Performance**
8. Lazy-load `PromoPopup` e `SocialProofSection` (se cabível).
9. Converter imagens pesadas para WebP.

**Fase E — Acessibilidade + Viewport mobile** ⚠️ altera visual mobile
10. `aria-label` em botões-ícone, `aria-hidden` no vídeo hero.
11. Reverter viewport para `width=device-width, initial-scale=1` e ajustar CSS mobile responsivo real (não zoom).

## Como quer prosseguir?

- **1)** Só Fase A (limpeza segura).
- **2)** Fases A + B (limpeza + consolidação Especialidades).
- **3)** Fases A + B + C + D (tudo menos viewport mobile).
- **4)** Tudo (A–E) — inclui reverter o viewport mobile.
- **5)** Só o relatório, não altere nada agora.

Me diga o número (ou combine fases) e eu executo.
