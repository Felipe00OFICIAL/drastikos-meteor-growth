# Integração dos formulários com o n8n

## Formulários encontrados
O site tem **um único formulário**: o "Diagnóstico estratégico" (11 etapas), aberto em pop-up por todos os CTAs (botões "Solicitar diagnóstico", botão redondo do WhatsApp, link de telefone, links #formulario). Não existe outro formulário no site.

## Campos que ele coleta hoje (identificador original → pergunta)
| Campo | Pergunta | Tipo |
|---|---|---|
| name | Qual é o seu nome? | texto |
| email | Qual é o seu email? | texto |
| phone.countryCode + phone.number | Qual é o seu telefone? (WhatsApp) | DDI + número |
| organizationSize | Porte da empresa | opção (4) |
| role / roleOther | Função na empresa (cargo) | opção (4) + "Outro" livre |
| sector | Setor de atuação (escritório/área) | texto |
| objective / objectiveOther | Objetivo principal | opção (4) + "Outro" livre |
| description | Descrição da necessidade | texto |
| budget | Faixa de orçamento | opção (4) |
| timeline | Prazo para começar | opção (4) |
| instagram | Instagram (opcional) | texto |

Também já capturados: página de origem e UTMs.

## Campos pedidos que NÃO existem no formulário
CPF/CNPJ, OAB, UF da OAB e **consentimento para WhatsApp** não são perguntados hoje. Conforme sua regra de não inventar dados e não mudar perguntas, eles **não serão enviados** (nem como vazio inventado). O formulário só mostra um aviso de privacidade (não é uma caixa de consentimento); enviarei `aviso_privacidade_exibido: true`, que é o que de fato acontece. Se quiser coletar algum desses, é uma mudança separada.

As opções não têm códigos próprios; enviarei o código derivado = posição da opção (ex.: `budget_codigo: 2`) junto com o texto exato.

## Como vai funcionar
1. Guardar a URL do webhook como segredo `N8N_FORM_WEBHOOK_URL` (nunca no site).
2. Nova função de backend `submit-lead`: valida os dados, grava o lead no banco (como hoje) e encaminha ao n8n. Só responde "ok" quando o n8n aceitar (status 2xx).
3. O formulário passa a chamar essa função em vez de gravar direto. Visual, etapas e perguntas ficam iguais. A confirmação aparece só após o "ok".
4. Payload ao n8n: todos os campos acima + `form_id: "diagnostico-estrategico"`, `origem_cta` (qual botão abriu o pop-up — passarei a registrar o rótulo/seção do botão clicado), `enviado_em` (ISO), `source_page`, UTMs e `submission_id`.
5. Anti-duplicidade: botão travado durante o envio + `submission_id` único por envio; a função recusa repetir o mesmo id, e o cooldown de 60s por e-mail continua.
6. Erros: se o n8n falhar, o lead fica salvo e o visitante vê uma mensagem para tentar de novo (sem confirmação falsa).
7. Nada de disparos de WhatsApp.

## Detalhes técnicos
- Edge function com service role para insert; política anônima de insert mantida ou removida (o browser deixa de inserir direto).
- `openLeadForm(origem)` recebe o rótulo do CTA; capture handler usa texto/aria-label do link.
- Coluna nova `submission_id uuid unique` e `n8n_status` em lead_submissions.
