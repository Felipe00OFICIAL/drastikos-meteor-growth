## Reconstrução Completa — Drastikos

Não um redesign: uma nova experiência. Uma única narrativa contínua, sem "seções" perceptíveis. Fragmentos de meteorito conduzem o scroll do início ao CTA final.

---

### 1. Escopo desta reconstrução

- **Foco**: rota `/` (home). As páginas de nicho (`/medicos`, `/advogados`, etc.) permanecem inalteradas nesta etapa.
- **Header/Footer/WhatsAppButton**: mantidos, mas com refinamento visual (Header mais fino, translúcido, alinhado à nova paleta).
- **Componentes atuais da home serão substituídos** por uma nova arquitetura (arquivos antigos removidos ou desativados na `Index.tsx`).

### 2. Direção visual

- **Paleta**: fundo `#FCFCFC`, texto `#111111`, cinza secundário, verde-petróleo `#1F3B36` usado com parcimônia (detalhes, hover, fio condutor). Sem gradientes teal/purple atuais na home.
- **Tipografia**: serif editorial para headlines (Instrument Serif ou Fraunces), sans para corpo (Inter). Contraste forte, tamanhos amplos, leading generoso.
- **Layout**: grid 12 col, muito respiro, alinhamento editorial, nada de cards clichê.
- **Nota de memória**: a home passa a usar serif nas headlines — divergência intencional do padrão atual "Montserrat headlines". As páginas de nicho permanecem no padrão antigo. Registrarei essa exceção em memory.

### 3. Fio condutor — Fragmentos de Meteorito

Um `<canvas>` fixo em `position: fixed`, full-viewport, atrás do conteúdo. Renderiza um sistema de partículas/fragmentos (Three.js ou canvas 2D leve) que:

- Começa como um meteorito íntegro no Hero.
- Fragmenta-se progressivamente conforme `scrollProgress` global.
- Cada capítulo reposiciona/escala/reorienta fragmentos (parallax + transform baseado em scroll).
- No CTA final, os fragmentos se recompõem em uma forma sólida.

Implementação: hook `useScrollProgress` global + componente `<MeteorTrail />` montado em `Index.tsx`, comunicando via CSS variables ou context. Preferência: canvas 2D com ~40 fragmentos para performance mobile.

### 4. Arquitetura narrativa (capítulos)

Cada capítulo é uma tela cheia (`min-h-screen`) com transições por opacity/mask, sem divisores visuais.

1. **Hero** — "Nós não fazemos marketing. Nós construímos empresas que não podem ser ignoradas."
2. **Problema invisível** — por que empresas estagnam
3. **A diferença** — crescer vs. parecer crescer
4. **Metodologia** — os pilares Drastikos
5. **Capítulos de serviço** (um por serviço, formato editorial: Problema → Impacto → Solução → Resultado → CTA):
   - Estratégia
   - Branding
   - Website
   - SEO
   - Google/Meta Ads
   - Social Media
   - Automação
   - Analytics
   - Consultoria
6. **Resultados** — números com storytelling, não dashboard
7. **Comparativo** — editorial (Drastikos vs. agência comum), não tabela
8. **Cases** — narrativas antes/depois curtas
9. **Processo** — timeline vertical minimalista
10. **FAQ** — accordion tipográfico
11. **CTA final** — fragmentos se unem, "Seu próximo crescimento começa muito antes do primeiro anúncio."
12. **Footer** — refinado

### 5. Motion

- **Biblioteca**: `framer-motion` (já compatível). Se necessário para o fio condutor mais complexo, adicionar `lenis` para scroll suave.
- Reveal por `IntersectionObserver` + `motion.div` (fade + translateY + blur→0).
- Parallax leve nos fragmentos e em algumas headlines.
- Respeitar `prefers-reduced-motion`.

### 6. Copywriting

Reescrita completa em português seguindo a lógica "vender consequências, não serviços". Todas as copies dos capítulos serão escritas do zero conforme o prompt (problema → solução).

### 7. Mobile

Redesenho, não adaptação: layout vertical fluido, headlines menores mas ainda editoriais, fragmentos com densidade reduzida para performance, CTA sempre acessível.

### 8. Performance & SEO

- Canvas do fio condutor pausa fora do viewport.
- Imagens (se houver alguma composição) via `OptimizedImage` + lazy.
- HTML semântico (`<article>` por capítulo, `<h2>` por capítulo, único `<h1>` no hero).
- SEO tags já existentes preservadas/ajustadas.

### 9. Arquivos

**Novos:**
- `src/components/home/MeteorTrail.tsx` (canvas fio condutor)
- `src/components/home/Chapter.tsx` (wrapper narrativo reutilizável)
- `src/components/home/ChapterHero.tsx`
- `src/components/home/ChapterProblem.tsx`
- `src/components/home/ChapterDifference.tsx`
- `src/components/home/ChapterMethodology.tsx`
- `src/components/home/ChapterService.tsx` (recebe props por serviço)
- `src/components/home/ChapterResults.tsx`
- `src/components/home/ChapterComparison.tsx`
- `src/components/home/ChapterCases.tsx`
- `src/components/home/ChapterProcess.tsx`
- `src/components/home/ChapterFaq.tsx`
- `src/components/home/ChapterCta.tsx`
- `src/hooks/use-scroll-progress.ts`
- `src/data/home-chapters.ts` (copy centralizada)

**Modificados:**
- `src/pages/Index.tsx` — substituir composição atual
- `src/index.css` — adicionar tokens verde-petróleo, fontes serif, remover dependência do gradiente teal na home
- `tailwind.config.ts` — família serif
- `index.html` — preload das fontes serif via Google Fonts

**Não removidos** (podem seguir usados em outras páginas): `HeroSection.tsx`, `SocialProofSection.tsx`, `WhatYouLookingFor.tsx`, `TestimonialsCarousel.tsx`, `ComparisonSection.tsx`, `CTASection.tsx` — deixarei intactos para não quebrar rotas de nicho.

### 10. Fora de escopo (confirmar se quer incluir)

- Reconstrução das páginas de nicho (`/medicos`, `/advogados`, etc.)
- Substituição do Header/Footer globais além de refinamento leve
- Nova identidade visual em `AuroraBackground` (será removida da home)
- Vídeo hero atual (`/videos/hero.mp4`) — sai da home; permanece no repo caso outras páginas usem

### 11. Riscos & tempo

- É uma reconstrução grande — vou entregar em uma única passagem, mas com muitos arquivos novos. Build pode exigir 2–3 ciclos de ajuste.
- O fio condutor em canvas exige tuning de performance mobile; começarei com versão 2D simples e evoluo se necessário.

---

**Pergunta antes de começar:**

1. Confirma que a reconstrução é **apenas da home `/`**, mantendo as páginas de nicho intactas?
2. Posso adicionar `framer-motion` e (opcional) `lenis` como dependências?
3. Quer que eu use fontes **Instrument Serif + Inter** via Google Fonts, ou tem outra serif de preferência?
4. Aprova remover o vídeo atual do hero e substituir por composição artística de fragmentos (canvas)?

Assim que confirmar, executo a reconstrução completa.