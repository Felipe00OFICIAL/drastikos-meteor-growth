# Etapa 3 — Tokens de design premium (fonte única de verdade)

Criados em `tailwind.config.ts` (fontSize/maxWidth) e `src/index.css` (@layer components).
Use estes tokens; não invente tamanhos avulsos.

## Escala tipográfica (Tailwind)

| Classe | Mobile → Desktop | Uso |
|---|---|---|
| `text-h1` | 40 → 84px (lh 1.03) | H1 do hero |
| `text-h2` | 32 → 60px (lh 1.06) | Título de seção |
| `text-h3` | 25 → 36px (lh 1.12) | Subtítulo / título de bloco |
| `text-card` | 22 → 30px (lh 1.18) | Título de card |
| `text-lead` | 17 → 22px | Parágrafo de abertura da seção |
| `text-body` | 16 → 19px | Parágrafos, listas, descrições |
| `text-stat` | 44 → 80px (lh .95) | Números, %, valores monetários |
| `text-btn` | 16 → 18px | Botões |
| `text-aux` | 14 → 16px | Legendas e rótulos secundários |
| `text-eyebrow` | 12 → 14px | Rótulo dourado (com uppercase/tracking) |

## Utilitários (src/index.css)

- `.container-premium` — largura 100%, máx 1440px, centralizado, padding lateral fluido.
- `.section-pad` — respiro vertical das seções, 72 → 112px.
- `.card-pad` — padding interno dos cards, 24 → 44px.
- `.card-premium` — borda discreta + `bg-card` + cantos 1.25rem.
- `.eyebrow-premium` — rótulo dourado: uppercase, tracking .28em, 12→14px.
- `.btn-premium` — CTA dourado pill, altura 52 → 62px, texto 16→18px, bold.
- `.btn-outline-premium` — CTA secundário, mesma altura, borda discreta.

## Mapeamento obrigatório

- `container mx-auto px-4 sm:px-6 ...` → `container-premium`
- `max-w-6xl` / `max-w-[1280px]` → `max-w-container` (ou `max-w-container-narrow` quando o bloco é estreito por natureza)
- `py-16 sm:py-24` (seção) → `section-pad`
- `p-6 sm:p-8` (card) → `card-pad`
- `text-2xl sm:text-4xl lg:text-5xl` (h2) → `text-h2`
- `text-base sm:text-lg` / `text-lg sm:text-xl` (título de card) → `text-card`
- `text-sm` / `text-base` / `text-lg` (parágrafo) → `text-body`; parágrafo de abertura → `text-lead`
- números e percentuais → `text-stat` (em card estreito, `text-3xl sm:text-4xl` + card maior)
- rótulo dourado de abertura → `eyebrow-premium text-accent`
- `text-[8px]` … `text-xs` (legendas) → `text-aux` — nada abaixo de 14px
- botões → `.btn-premium` / `.btn-outline-premium`, ou `<Button size="lg">` (já atualizado: 60–64px)

## Regras invioláveis

1. Não alterar textos, palavras, números, percentuais, links, URLs, imagens, logos, ordem das seções.
2. Não alterar cores nem adicionar gradientes/efeitos: nada de shimmer, glow, partículas, neon.
3. Não usar `transform: scale()` nem zoom global.
4. Não mexer em handlers, `onClick`, `openWhatsApp`, tracking, `href`, props de dados.
5. Manter as classes de tema (`text-foreground`, `text-muted-foreground`, `text-gold-stripe`, `bg-card`, `border-border`, `bg-background`, `bg-muted`).
6. Não editar `src/index.css`, `tailwind.config.ts`, `ui/button.tsx`, `SectionCTA.tsx`, `NicheHero.tsx` — já tratados.
7. Não rodar build nem typecheck (o harness roda). Não publicar.
8. Line-height compacto em títulos, confortável em parágrafos; títulos `font-extrabold`/`font-bold`.
9. Instrument Serif Italic (`font-editorial`) só em trechos curtos de destaque.
10. Verificar visualmente: sem overflow horizontal, sem texto cortado, em 1440px e 375px.
