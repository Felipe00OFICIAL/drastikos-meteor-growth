# Jornada “Por que GARANTIMOS Resultados?”

## O que será criado

- Criar um único componente `JourneyTimeline.tsx` com as quatro etapas e os textos fornecidos.
- Usar uma timeline vertical sem cards, com linha-base discreta e linha dourada crescendo durante a rolagem natural.
- Revelar cada etapa ao entrar na tela, ativar o ponto correspondente e aplicar parallax leve ao número gigante.
- Alternar as etapas à direita e à esquerda no computador; manter todas à direita da linha no celular.
- Finalizar com “Pronto para começar?” e o botão “Agendar conversa”, direcionado ao WhatsApp oficial com rastreamento existente.

## Onde será inserida

- Adicionar a seção em todas as páginas âncoras atuais: Advogados, Médicos, Dentistas, Nutricionistas e Estética.
- Posicionar imediatamente abaixo de “Cases Reais / Marcas Impactadas” e acima de “Serviços”.
- Não alterar a página inicial nem a ordem das demais seções.

## Detalhes técnicos

- Adicionar `framer-motion`, exigido pela especificação, sem outras bibliotecas.
- Usar `useScroll` com `offset: ["start center", "end center"]` e `useTransform` para o `scaleY` da linha.
- Usar `whileInView` com execução única para texto e ponto, sem `sticky`, sem `100vh` e sem interceptar a rolagem.
- Respeitar os tokens dourados, a tipografia Montserrat e os componentes de botão já existentes no site.
- Validar a seção nas versões computador e celular, além de conferir a compilação final.
