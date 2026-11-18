import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { createClient } from "npm:@supabase/supabase-js@2";
import { z } from "npm:zod@3";

const ORG = ["Autônomo ou 1–10 funcionários", "11–50 funcionários", "51–200 funcionários", "201+ funcionários"];
const ROLE = ["Fundador(a) / Sócio(a)", "Diretor(a) / Gerente", "Coordenador(a) / Supervisor(a)", "Outro"];
const OBJ = ["Otimizar processos internos", "Melhorar engajamento com clientes", "Gerar mais leads ou vendas", "Outro objetivo"];
const BUDGET = ["3 a 5 Mil", "5 a 8 Mil", "8 a 11 Mil", "Acima de 11 Mil"];
const TIME = ["Em até 24 horas", "Em até 3 dias", "Em até 7 dias", "Mais de 7 dias"];
const s = (max: number) => z.string().trim().max(max);
const opt = (list: string[]) => z.string().refine((v) => list.includes(v), "opção inválida");

const Body = z.object({
  submission_id: z.string().uuid(),
  origem_cta: s(200).optional().default(""),
  source_page: s(500).optional().default(""),
  utm: z.record(s(200)).optional().default({}),
  consentimento_whatsapp: z.boolean().optional().default(false),
  answers: z.object({
    name: s(200).min(2),
    email: z.string().trim().toLowerCase().email().max(254),
    phone: z.object({ countryCode: z.string().regex(/^\+\d{1,3}$/), number: z.string().regex(/^\d{8,15}$/) }),
    organizationSize: opt(ORG),
    role: opt(ROLE),
    roleOther: s(200).default(""),
    sector: s(200).min(2),
    cnpj: z.string().trim().regex(/^\d{14}$/),
    oab: s(30).min(3),
    objective: opt(OBJ),
    objectiveOther: s(500).default(""),
    description: s(2000).min(20),
    budget: opt(BUDGET),
    timeline: opt(TIME),
    instagram: s(200).default(""),
  }),
});
const UTM = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"];
const json = (b: unknown, status = 200) => new Response(JSON.stringify(b), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "method" }, 405);
  const webhook = Deno.env.get("N8N_FORM_WEBHOOK_URL");
  if (!webhook) return json({ error: "config" }, 500);
  let raw: unknown;
  try { raw = await req.json(); } catch { return json({ error: "invalid_json" }, 400); }
  const parsed = Body.safeParse(raw);
  if (!parsed.success) return json({ error: "validation", details: parsed.error.flatten().fieldErrors }, 400);
  const { submission_id, origem_cta, source_page, consentimento_whatsapp, answers: a } = parsed.data;
  const utm: Record<string, string> = {};
  for (const k of UTM) if (parsed.data.utm[k]) utm[k] = parsed.data.utm[k];

  const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const { data: existing } = await db.from("lead_submissions").select("id, n8n_status").eq("submission_id", submission_id).maybeSingle();
  if (existing?.n8n_status === "accepted") return json({ ok: true, duplicate: true });

  const funcao = a.role === "Outro" ? `Outro: ${a.roleOther}` : a.role;
  const objetivo = a.objective === "Outro objetivo" ? `Outro: ${a.objectiveOther}` : a.objective;
  if (!existing) {
    const { error } = await db.from("lead_submissions").insert({
      submission_id, nome: a.name, email: a.email, whatsapp: `${a.phone.countryCode.replace("+", "")}${a.phone.number}`,
      area_juridica: a.sector, estrutura: a.organizationSize, funcao, objetivo, situacao_atual: a.description,
      cnpj: a.cnpj, oab: a.oab,
      orcamento_atual: a.budget, prazo: a.timeline, instagram: a.instagram || null,
      source_page: source_page || null, origem_cta: origem_cta || null, n8n_status: "pending", ...utm,
    });
    if (error) {
      if (error.message?.toLowerCase().includes("lead_cooldown")) return json({ error: "cooldown" }, 429);
      console.error("insert failed", error.message);
      return json({ error: "db" }, 500);
    }
  }

  const code = (list: string[], v: string) => list.indexOf(v) + 1;
  const payload: Record<string, unknown> = {
    form_id: "diagnostico-estrategico", submission_id, enviado_em: new Date().toISOString(),
    origem_cta: origem_cta || null, source_page: source_page || null, ...utm,
    name: a.name, email: a.email,
    phone: { countryCode: a.phone.countryCode, number: a.phone.number }, whatsapp: `${a.phone.countryCode}${a.phone.number}`,
    organizationSize: a.organizationSize, organizationSize_codigo: code(ORG, a.organizationSize),
    role: a.role, role_codigo: code(ROLE, a.role),
    sector: a.sector,
    cnpj: a.cnpj, oab: a.oab,
    objective: a.objective, objective_codigo: code(OBJ, a.objective),
    description: a.description,
    budget: a.budget, budget_codigo: code(BUDGET, a.budget),
    timeline: a.timeline, timeline_codigo: code(TIME, a.timeline),
    aviso_privacidade_exibido: true,
    consentimento_whatsapp: consentimento_whatsapp === true,
  };
  if (a.role === "Outro" && a.roleOther) payload.roleOther = a.roleOther;
  if (a.objective === "Outro objetivo" && a.objectiveOther) payload.objectiveOther = a.objectiveOther;
  if (a.instagram) payload.instagram = a.instagram;

  let status = "failed";
  try {
    const res = await fetch(webhook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload), signal: AbortSignal.timeout(15000) });
    if (res.ok) status = "accepted";
    else console.error(`n8n ${res.status}: ${(await res.text()).slice(0, 500)}`);
  } catch (e) { console.error("n8n fetch failed", String(e)); }
  await db.from("lead_submissions").update({ n8n_status: status }).eq("submission_id", submission_id);
  if (status !== "accepted") return json({ error: "webhook" }, 502);
  return json({ ok: true });
});
