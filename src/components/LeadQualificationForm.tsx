import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import {
  getWhatsAppUrl,
  trackFormError,
  trackFormStart,
  trackFormSubmit,
  trackScheduleRequest,
} from "@/lib/tracking";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { cn } from "@/lib/utils";
import { BUDGET_OPTIONS, isValidBudget } from "@/lib/qualification-budget";

/* ------------------------------------------------------------------ *
 * Formulário de qualificação em 6 etapas.
 * Cada resposta é gravada em public.lead_submissions; a confirmação só
 * aparece depois de uma gravação bem-sucedida.
 * ------------------------------------------------------------------ */

const DRAFT_KEY = "drastikos_lead_draft";

const AREAS = [
  "Trabalhista",
  "Cível",
  "Tributário",
  "Empresarial",
  "Previdenciário",
  "Família e Sucessões",
  "Imobiliário",
  "Criminal",
  "Outras áreas",
];

const ESTRUTURAS = [
  "Advogado autônomo",
  "Escritório com 2 a 5 profissionais",
  "Escritório com 6 a 15 profissionais",
  "Escritório com mais de 15 profissionais",
];

const OBJETIVOS = [
  "Fortalecer minha autoridade e posicionamento",
  "Melhorar minha presença no Google",
  "Atrair contatos mais alinhados ao meu perfil",
  "Estruturar o marketing do escritório",
  "Melhorar atendimento e automação",
  "Expandir uma operação já estruturada",
];

const SITUACOES = [
  "Ainda não temos uma estratégia definida",
  "Já realizamos algumas ações",
  "Investimos em marketing, mas queremos melhorar",
  "Temos uma estratégia consolidada e buscamos expansão",
];

type Answers = {
  area_juridica: string;
  estrutura: string;
  objetivo: string;
  situacao_atual: string;
  orcamento_atual: string;
  nome: string;
  escritorio: string;
  whatsapp: string;
  email: string;
};

const EMPTY: Answers = {
  area_juridica: "",
  estrutura: "",
  objetivo: "",
  situacao_atual: "",
  orcamento_atual: "",
  nome: "",
  escritorio: "",
  whatsapp: "",
  email: "",
};

const STEPS = [
  {
    key: "perfil",
    label: "Perfil",
    question: "Qual é a principal área de atuação do seu escritório?",
    options: AREAS,
    field: "area_juridica" as const,
  },
  {
    key: "estrutura",
    label: "Estrutura",
    question: "Como é a estrutura atual do seu escritório?",
    options: ESTRUTURAS,
    field: "estrutura" as const,
  },
  {
    key: "objetivo",
    label: "Objetivo",
    question: "Qual é o principal objetivo do seu escritório?",
    options: OBJETIVOS,
    field: "objetivo" as const,
  },
  {
    key: "situacao",
    label: "Situação atual",
    question: "Como está o marketing do seu escritório?",
    options: SITUACOES,
    field: "situacao_atual" as const,
  },
  {
    key: "orcamento",
    label: "Orçamento",
    question: "Qual seu orçamento atual?",
    options: BUDGET_OPTIONS,
    field: "orcamento_atual" as const,
  },
];

const TOTAL_STEPS = STEPS.length + 1;

const WHATSAPP_CONTINUE =
  "Olá! Conheci a Drastikos pelo site e gostaria de conversar sobre estratégias de marketing para meu escritório de advocacia.";

const onlyDigits = (value: string) => value.replace(/\D/g, "");

const maskWhatsApp = (value: string) => {
  const d = onlyDigits(value).slice(0, 11);
  if (d.length <= 2) return d;
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
};

const validEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());

const readUTMs = () => {
  if (typeof window === "undefined") return {};
  const params = new URLSearchParams(window.location.search);
  const pick = (key: string) => params.get(key)?.trim() || null;
  return {
    utm_source: pick("utm_source"),
    utm_medium: pick("utm_medium"),
    utm_campaign: pick("utm_campaign"),
    utm_content: pick("utm_content"),
    utm_term: pick("utm_term"),
  };
};

const LeadQualificationForm = () => {
  const heading = useScrollAnimation(0.15);
  const [step, setStep] = useState(0); // 0..4 perguntas, 5 = contato
  const [answers, setAnswers] = useState<Answers>(EMPTY);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const startedRef = useRef(false);
  const lockedRef = useRef(false);
  const legendRef = useRef<HTMLLegendElement | HTMLHeadingElement | null>(null);

  // Recupera as respostas já dadas (avançar/voltar ou recarregar a página).
  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem(DRAFT_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw) as { step?: number; answers?: Partial<Answers> };
      if (saved.answers) setAnswers({ ...EMPTY, ...saved.answers });
      if (typeof saved.step === "number" && saved.step >= 0 && saved.step < TOTAL_STEPS) {
        // Rascunhos anteriores não tinham orçamento; a antiga etapa de
        // contato agora abre a pergunta nova sem perder os dados salvos.
        setStep(saved.step === 5 && !isValidBudget(saved.answers?.orcamento_atual ?? "") ? 4 : saved.step);
      }
    } catch {
      /* rascunho corrompido é apenas ignorado */
    }
  }, []);

  useEffect(() => {
    try {
      window.sessionStorage.setItem(DRAFT_KEY, JSON.stringify({ step, answers }));
    } catch {
      /* armazenamento indisponível não bloqueia o formulário */
    }
  }, [step, answers]);

  // Foco no título da etapa a cada troca — essencial para teclado/leitores de tela.
  useEffect(() => {
    legendRef.current?.focus();
  }, [step]);

  const markStart = () => {
    if (startedRef.current) return;
    startedRef.current = true;
    trackFormStart();
  };

  const setField = (field: keyof Answers, value: string) => {
    markStart();
    setAnswers((prev) => ({ ...prev, [field]: value }));
    setError(null);
  };

  const goBack = () => {
    if (step === 0) return;
    setError(null);
    setStep((s) => s - 1);
  };

  const goNext = () => {
    const current = STEPS[step];
    if (current && !answers[current.field]) {
      setError("Selecione uma opção para continuar.");
      return;
    }
    markStart();
    setError(null);
    setStep((s) => Math.min(s + 1, TOTAL_STEPS - 1));
  };

  const validateContact = () => {
    if (answers.nome.trim().length < 2) return "Informe seu nome para continuarmos a conversa.";
    const digits = onlyDigits(answers.whatsapp);
    if (digits.length < 10) return "Informe um WhatsApp válido com DDD.";
    if (!validEmail(answers.email)) return "Informe um e-mail válido.";
    return null;
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (submitting || lockedRef.current) return;

    // Armadilha anti-spam: humanos não preenchem este campo oculto.
    if (honeypot.trim() !== "") {
      lockedRef.current = true;
      setSubmitted(true);
      return;
    }

    const invalid = validateContact();
    if (invalid) {
      setError(invalid);
      trackFormError("validacao");
      return;
    }

    if (!isValidBudget(answers.orcamento_atual)) {
      setStep(4);
      setError("Selecione seu orçamento para continuar.");
      return;
    }

    const digits = onlyDigits(answers.whatsapp);
    const whatsapp = digits.startsWith("55") ? digits : `55${digits}`;

    setSubmitting(true);
    setError(null);

    const { error: dbError } = await supabase.from("lead_submissions").insert({
      nome: answers.nome.trim(),
      escritorio: answers.escritorio.trim() || null,
      email: answers.email.trim().toLowerCase(),
      whatsapp,
      area_juridica: answers.area_juridica,
      estrutura: answers.estrutura,
      objetivo: answers.objetivo,
      situacao_atual: answers.situacao_atual,
      orcamento_atual: answers.orcamento_atual,
      source_page: typeof window !== "undefined" ? window.location.pathname : null,
      ...readUTMs(),
    });

    setSubmitting(false);

    if (dbError) {
      const isCooldown = dbError.message?.toLowerCase().includes("lead_cooldown");
      setError(
        isCooldown
          ? "Já recebemos suas informações há pouco tempo. Se preferir, fale com a gente pelo WhatsApp."
          : "Não foi possível enviar suas informações agora. Tente novamente ou fale com a gente pelo WhatsApp."
      );
      trackFormError(isCooldown ? "cooldown" : "banco");
      return;
    }

    lockedRef.current = true;
    setSubmitted(true);
    trackFormSubmit();
    try {
      window.sessionStorage.removeItem(DRAFT_KEY);
    } catch {
      /* apenas limpeza */
    }
  };

  const openContinueWhatsApp = () => {
    trackScheduleRequest();
    const url = getWhatsAppUrl(WHATSAPP_CONTINUE);
    if (url.startsWith("whatsapp://")) {
      window.location.href = url;
    } else {
      window.open(url, "_blank");
    }
  };

  const progress = ((step + 1) / TOTAL_STEPS) * 100;

  return (
    <section id="formulario" className="relative bg-background section-pad scroll-mt-24">
      <div className="container-premium max-w-container-narrow">
        <div
          ref={heading.ref}
          className={cn(
            "transition-all duration-700 ease-out",
            heading.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}
        >
          <p className="eyebrow-premium text-accent mb-4">Diagnóstico estratégico</p>
          <h2 className="text-h2 font-bold text-foreground">
            Vamos entender o momento do seu{" "}
            <span className="text-gold-stripe">escritório?</span>
          </h2>
          <p className="mt-5 text-lead text-muted-foreground">
            Responda algumas perguntas para direcionarmos melhor nossa conversa.
          </p>
        </div>

        <div className="mt-10 sm:mt-14 rounded-3xl border border-border bg-card card-pad">
          {submitted ? (
            <div className="text-center" role="status" aria-live="polite">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent/10 ring-1 ring-accent/30">
                <Check className="h-7 w-7 text-accent" strokeWidth={2.5} aria-hidden />
              </div>
              <h3 className="mt-6 text-card-title font-bold text-foreground">
                Recebemos suas informações.
              </h3>
              <p className="mt-3 mx-auto max-w-md text-body text-muted-foreground">
                Nossa equipe analisará seu contato para dar continuidade à conversa.
              </p>
              <button
                type="button"
                onClick={openContinueWhatsApp}
                className="btn-premium mt-8"
              >
                <span className="whitespace-nowrap">Continuar no WhatsApp</span>
                <ArrowRight
                  size={18}
                  strokeWidth={2.5}
                  aria-hidden
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </button>
              <p className="mt-4 text-aux text-muted-foreground">
                Você não precisa repetir nada: já sabemos do que se trata.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              {/* Indicador de progresso */}
              <div className="mb-8">
                <div className="flex items-center justify-between gap-4 text-aux text-muted-foreground">
                  <span>
                    Etapa {step + 1} de {TOTAL_STEPS}
                  </span>
                  <span className="font-semibold text-foreground">
                    {step < STEPS.length ? STEPS[step].label : "Contato"}
                  </span>
                </div>
                <div
                  className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-muted"
                  role="progressbar"
                  aria-valuemin={1}
                  aria-valuemax={TOTAL_STEPS}
                  aria-valuenow={step + 1}
                  aria-label={`Etapa ${step + 1} de ${TOTAL_STEPS}`}
                >
                  <div
                    className="h-full rounded-full bg-accent transition-all duration-500 ease-out"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              {step < STEPS.length ? (
                <fieldset>
                  <legend
                    ref={legendRef as React.RefObject<HTMLLegendElement>}
                    tabIndex={-1}
                    className="text-h3 font-bold text-foreground outline-none"
                  >
                    {STEPS[step].question}
                  </legend>
                  <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {STEPS[step].options.map((option) => {
                      const selected = answers[STEPS[step].field] === option;
                      return (
                        <label
                          key={option}
                          className={cn(
                            "flex cursor-pointer items-start gap-3 rounded-2xl border p-4 text-body transition-colors duration-200",
                            "focus-within:ring-2 focus-within:ring-accent/60 focus-within:ring-offset-2 focus-within:ring-offset-card",
                            selected
                              ? "border-accent bg-accent/5 text-foreground"
                              : "border-border bg-background text-muted-foreground hover:border-accent/40"
                          )}
                        >
                          <input
                            type="radio"
                            name={STEPS[step].field}
                            value={option}
                            checked={selected}
                            onChange={() => setField(STEPS[step].field, option)}
                            className="sr-only"
                          />
                          <span
                            aria-hidden
                            className={cn(
                              "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors",
                              selected ? "border-accent bg-accent" : "border-border"
                            )}
                          >
                            {selected && <Check className="h-3.5 w-3.5 text-white" strokeWidth={3} />}
                          </span>
                          <span>{option}</span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
              ) : (
                <div>
                  <h3
                    ref={legendRef as React.RefObject<HTMLHeadingElement>}
                    tabIndex={-1}
                    className="text-h3 font-bold text-foreground outline-none"
                  >
                    Como encontramos você?
                  </h3>
                  <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label htmlFor="lead-nome" className="block text-aux font-semibold text-foreground">
                        Nome
                      </label>
                      <input
                        id="lead-nome"
                        name="nome"
                        type="text"
                        autoComplete="name"
                        value={answers.nome}
                        onChange={(e) => setField("nome", e.target.value)}
                        aria-invalid={Boolean(error)}
                        className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-body text-foreground outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-accent/40"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="lead-escritorio" className="block text-aux font-semibold text-foreground">
                        Nome do escritório <span className="text-muted-foreground">(opcional)</span>
                      </label>
                      <input
                        id="lead-escritorio"
                        name="escritorio"
                        type="text"
                        autoComplete="organization"
                        value={answers.escritorio}
                        onChange={(e) => setField("escritorio", e.target.value)}
                        className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-body text-foreground outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-accent/40"
                      />
                    </div>

                    <div>
                      <label htmlFor="lead-whatsapp" className="block text-aux font-semibold text-foreground">
                        WhatsApp
                      </label>
                      <input
                        id="lead-whatsapp"
                        name="whatsapp"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        placeholder="(11) 96543-9284"
                        value={answers.whatsapp}
                        onChange={(e) => setField("whatsapp", maskWhatsApp(e.target.value))}
                        aria-invalid={Boolean(error)}
                        className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-body text-foreground outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-accent/40"
                      />
                    </div>

                    <div>
                      <label htmlFor="lead-email" className="block text-aux font-semibold text-foreground">
                        E-mail
                      </label>
                      <input
                        id="lead-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="voce@seuescritorio.com.br"
                        value={answers.email}
                        onChange={(e) => setField("email", e.target.value)}
                        aria-invalid={Boolean(error)}
                        className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-body text-foreground outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-accent/40"
                      />
                    </div>
                  </div>

                  {/* Armadilha anti-spam — invisível para pessoas. */}
                  <div className="absolute h-0 w-0 overflow-hidden" aria-hidden="true">
                    <label htmlFor="lead-website">Não preencha este campo</label>
                    <input
                      id="lead-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                  <p className="mt-6 text-aux leading-relaxed text-muted-foreground">
                    Suas informações serão usadas apenas para o retorno comercial deste contato.
                    Consulte como tratamos seus dados na{" "}
                    <Link to="/privacidade" className="text-accent underline-offset-4 hover:underline">
                      Política de Privacidade
                    </Link>
                    .
                  </p>
                </div>
              )}

              {error && (
                <p role="alert" className="mt-6 text-body font-medium text-destructive">
                  {error}
                </p>
              )}

              <div className="mt-8 flex flex-col-reverse items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
                {step > 0 ? (
                  <button
                    type="button"
                    onClick={goBack}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-6 py-3 text-body font-semibold text-muted-foreground transition-colors hover:border-accent/50 hover:text-foreground focus:outline-none focus:ring-2 focus:ring-accent/60"
                  >
                    <ArrowLeft size={16} strokeWidth={2.5} aria-hidden />
                    Voltar
                  </button>
                ) : (
                  <span />
                )}

                {step < STEPS.length ? (
                  <button type="button" onClick={goNext} className="btn-premium">
                    <span className="whitespace-nowrap">Continuar</span>
                    <ArrowRight
                      size={18}
                      strokeWidth={2.5}
                      aria-hidden
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-premium disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {submitting ? (
                      <>
                        <Loader2 size={18} className="animate-spin" aria-hidden />
                        <span className="whitespace-nowrap">Enviando...</span>
                      </>
                    ) : (
                      <>
                        <span className="whitespace-nowrap">Enviar respostas</span>
                        <ArrowRight
                          size={18}
                          strokeWidth={2.5}
                          aria-hidden
                          className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                      </>
                    )}
                  </button>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default LeadQualificationForm;
