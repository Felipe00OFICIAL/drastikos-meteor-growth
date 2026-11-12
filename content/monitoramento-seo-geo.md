# Monitoramento de SEO e GEO (Etapa 5, seção 18)

Indicadores preparados para acompanhamento. Nenhum número é inventado: cada
linha diz onde o dado nasce e o que ele ainda não consegue provar.

## SEO — o que acompanhar

| Indicador | Onde nasce | Situação hoje |
|-----------|------------|---------------|
| Cliques orgânicos | Google Search Console | precisa conectar o Search Console |
| Impressões | Search Console | idem |
| CTR | Search Console | idem |
| Consultas que levam ao site | Search Console | idem |
| Páginas de entrada | Search Console e GA4 | GA4 já registra as páginas |
| Conversões vindas de busca | GA4 (`generate_lead`, envio do formulário) | eventos já instalados |

Como ler: comparar período a período, por página, e nunca afirmar que o Google
indexou uma página sem confirmação no Search Console.

## GEO — o que acompanhar

| Indicador | Como medir | Limite honesto |
|-----------|------------|----------------|
| Presença observada em respostas de IA | Consulta manual e registrada, com data, ferramenta e pergunta | não existe indicador universal de "ranking em IA" |
| Menções verificadas à marca | Busca por menção e conferência da fonte | menção não é recomendação |
| Tráfego de referência identificável | GA4, por origem de referência | parte das origens chega sem identificação |
| Consultas e fontes de descoberta | Registro manual quando a origem for reconhecível | depende de quem visita relatar a origem |

Regras: não tratar menção em IA como garantia de recomendação; não inventar um
indicador universal de ranking em IA; priorizar medição reproduzível.

## O que já está medindo hoje

- GA4 (`G-VW0TD1TTTK`), Google Ads (`AW-17536725681`) e Meta Pixel
  (`3852447758379359`) instalados uma única vez, sem GTM.
- Eventos próprios do funil: clique em CTA, início do formulário, erro de
  envio, envio concluído e pedido de continuidade no WhatsApp. Nenhum dado
  pessoal vai nos parâmetros.
- `lead_submissions` guarda a origem (página e UTMs) de cada contato, o que
  permite ligar um lead a uma campanha ou página.

## Pendências que dependem de fora

1. **Conectar o Google Search Console** — sem isso, cliques, impressões, CTR,
   consultas e páginas indexadas não têm fonte.
2. **Verificar o domínio `lp.drastikos.com.br`** no Search Console e enviar o
   `sitemap.xml`.
3. **Confirmar o Perfil da Empresa no Google** com nome, endereço e telefone
   idênticos aos publicados no rodapé.
4. **Definir a periodicidade de leitura** — a sugestão é mensal, com o mesmo
   recorte de datas a cada vez.
