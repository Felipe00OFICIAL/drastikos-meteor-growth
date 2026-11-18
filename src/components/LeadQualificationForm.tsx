import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, Check, LockKeyhole, LoaderCircle, ShieldCheck } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import diagnosticImage from "@/assets/diagnostico-meteorito.png.asset.json";
import { countries, emptyAnswers, steps, validateStep, type Answers } from "@/lib/qualification";
import { getLastCta } from "@/lib/lead-form-modal";
import { trackFormError, trackFormStart, trackFormSubmit } from "@/lib/tracking";

const LAST = steps.length - 1;
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;

const LeadQualificationForm = () => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>(emptyAnswers);
  const [selected, setSelected] = useState<number[]>([]);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [whatsConsent, setWhatsConsent] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const busy = useRef(false);
  const started = useRef(false);
  const website = useRef<HTMLInputElement>(null);
  const submissionId = useRef<string>("");
  const firstRender = useRef(true);
  const entry = steps[step];

  useEffect(() => {
    if (firstRender.current) { firstRender.current = false; return; }
    heading.current?.focus({ preventScroll: true });
  }, [step]);

  function update<K extends keyof Answers>(key: K, value: Answers[K]) {
    if (!started.current) { started.current = true; trackFormStart(); }
    setAnswers((prev) => ({ ...prev, [key]: value }));
    setError("");
  }
  function advance() {
    if (busy.current) return;
    const message = validateStep(step, answers, selected.includes(step));
    if (message) { setError(message); trackFormError("validacao"); return; }
    setError("");
    setStep((p) => Math.min(p + 1, LAST));
  }
  function choose(value: string) {
    if (!entry || busy.current) return;
    update(entry.key, value as never);
    setSelected((prev) => [...new Set([...prev, step])]);
    if (value === "Outro" || value === "Outro objetivo") return;
    busy.current = true;
    window.setTimeout(() => { setStep((p) => Math.min(p + 1, LAST)); busy.current = false; }, 180);
  }
  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (step !== LAST) { advance(); return; }
    if (busy.current) return;
    for (let i = 0; i <= LAST; i++) {
      const message = validateStep(i, answers, selected.includes(i));
      if (message) { setStep(i); setError(message); trackFormError("validacao"); return; }
    }
    if (website.current?.value) { setSuccess(true); return; }
    busy.current = true; setSending(true); setError("");
    const params = new URLSearchParams(window.location.search);
    const utm: Record<string, string> = {};
    UTM_KEYS.forEach((k) => { const v = params.get(k); if (v) utm[k] = v.slice(0, 200); });
    if (!submissionId.current) submissionId.current = crypto.randomUUID();
    const { data, error: fnError } = await supabase.functions.invoke("submit-lead", {
      body: { submission_id: submissionId.current, origem_cta: getLastCta(), source_page: window.location.pathname, utm, consentimento_whatsapp: whatsConsent === true, answers },
    });
    setSending(false); busy.current = false;
    if (fnError || !data?.ok) {
      let code = "";
      try { code = fnError && "context" in fnError ? (await (fnError as { context: Response }).context.json())?.error ?? "" : ""; } catch { /* ignore */ }
      const cooldown = code === "cooldown";
      setError(cooldown ? "Já recebemos suas informações há pouco tempo. Se preferir, fale com a gente pelo WhatsApp." : "Não foi possível enviar. Tente novamente.");
      trackFormError(cooldown ? "cooldown" : "banco");
      return;
    }
    setSuccess(true); trackFormSubmit();
  }
  function back() { if (busy.current) return; setError(""); setStep((p) => Math.max(0, p - 1)); }
  function phoneDisplay() {
    const n = answers.phone.number;
    if (answers.phone.countryCode !== "+55" || n.length <= 2) return n;
    const split = n.length > 10 ? 7 : 6;
    return `(${n.slice(0, 2)}) ${n.slice(2, split)}${n.length > split ? "-" + n.slice(split) : ""}`;
  }
  const extra = entry?.key === "role" && answers.role === "Outro" ? "roleOther" : entry?.key === "objective" && answers.objective === "Outro objetivo" ? "objectiveOther" : undefined;
  const showNext = entry && (!entry.options || extra);
  const total = steps.length;
  const err = { "aria-invalid": !!error, "aria-describedby": error ? "dqf-error" : undefined };

  return (
    <section className="dqf">
      <div className="dqf-experience">
        <aside className="dqf-editorial">
          <img src={diagnosticImage.url} width={1343} height={1171} loading="lazy" alt="Meteorito escuro com fragmentos e detalhes luminosos" className="dqf-photo" />
          <div className="dqf-editorial-content">
            <div className="dqf-eyebrow">Diagnóstico estratégico</div>
            <h2 className="dqf-title">O próximo capítulo<br />do seu escritório<em>começa aqui.</em></h2>
            <p className="dqf-description">Conte-nos sobre o seu momento.<br />Vamos entender o seu negócio e os caminhos para o seu crescimento.</p>
            <div className="dqf-seal"><ShieldCheck size={16} /><span>Estratégia. Posicionamento. Resultado.</span></div>
          </div>
        </aside>
        <div className="dqf-region" aria-label="Solicitar diagnóstico estratégico">
          <div>
            <div className="dqf-progress-top"><span>{success ? "Diagnóstico estratégico" : <>Passo <strong>{step + 1}</strong> de {total}</>}</span><span>{success ? "Concluído" : `${Math.round(((step + 1) / total) * 100)}% concluído`}</span></div>
            <div className="dqf-track" role="progressbar" aria-label="Progresso do formulário" aria-valuemin={0} aria-valuemax={total} aria-valuenow={success ? total : step + 1}>{steps.map((_, i) => <span key={i} className={`dqf-seg ${success || i <= step ? "done" : ""}`} />)}</div>
          </div>
          {success ? (
            <div className="dqf-body dqf-enter" role="status">
              <div className="dqf-success-icon"><Check /></div>
              <h3 className="dqf-question">Informações recebidas com sucesso!</h3>
              <p className="dqf-hint">Nossa equipe já está analisando o seu perfil para entender melhor as suas necessidades... Em breve, entraremos em contato!</p>
            </div>
          ) : entry && (
            <form className="dqf-body" onSubmit={onSubmit} noValidate>
              <div key={step} className="dqf-enter">
                <p className="dqf-step-label">{entry.label}</p>
                <h3 id="dqf-question" className="dqf-question" ref={heading} tabIndex={-1}>{entry.title}</h3>
                {entry.hint && <p className="dqf-hint">{entry.hint}</p>}
                {entry.options ? (
                  <div className="dqf-choices" role="group" aria-labelledby="dqf-question">
                    {entry.options.map((option, i) => {
                      const on = selected.includes(step) && answers[entry.key] === option;
                      return <button key={option} type="button" className="dqf-choice" aria-pressed={on} onClick={() => choose(option)}><span className="dqf-letter" aria-hidden="true">{String.fromCharCode(65 + i)}</span><span>{option}</span>{on && <Check className="dqf-check" />}</button>;
                    })}
                  </div>
                ) : (
                  <div className="dqf-field-wrap">
                    {entry.key === "phone" ? (
                      <div className="dqf-phone">
                        <select aria-label="Código internacional" className="dqf-field" value={answers.phone.countryCode} onChange={(e) => update("phone", { ...answers.phone, countryCode: e.target.value as Answers["phone"]["countryCode"] })}>{countries.map(([flag, code]) => <option key={code} value={code}>{flag} {code}</option>)}</select>
                        <input className="dqf-field" aria-labelledby="dqf-question" {...err} inputMode="tel" autoComplete="tel-national" placeholder={entry.placeholder} value={phoneDisplay()} maxLength={22} onChange={(e) => update("phone", { ...answers.phone, number: e.target.value.replace(/\D/g, "").slice(0, 15) })} />
                      </div>
                    ) : entry.key === "cnpj" ? (
                      <div className="dqf-phone">
                        <input className="dqf-field" aria-label="CNPJ do escritório" {...err} inputMode="numeric" placeholder="CNPJ (apenas números)" maxLength={18} value={answers.cnpj} onChange={(e) => update("cnpj", e.target.value.replace(/\D/g, "").slice(0, 14))} />
                        <input className="dqf-field" aria-label="Número de OAB com UF" {...err} placeholder="OAB (ex.: 123.456/SP)" maxLength={30} value={answers.oab} onChange={(e) => update("oab", e.target.value)} />
                      </div>
                    ) : entry.key === "description" ? (
                      <textarea className="dqf-field" aria-labelledby="dqf-question" {...err} rows={5} maxLength={5000} placeholder={entry.placeholder} value={answers.description} onChange={(e) => update("description", e.target.value)} />
                    ) : (
                      <input className="dqf-field" aria-labelledby="dqf-question" {...err} type={entry.key === "email" ? "email" : "text"} autoComplete={entry.key === "name" ? "name" : entry.key === "email" ? "email" : "off"} placeholder={entry.placeholder} maxLength={entry.key === "email" ? 255 : 200} value={answers[entry.key] as string} onChange={(e) => update(entry.key, e.target.value as never)} />
                    )}
                  </div>
                )}
                {extra && <div><label className="dqf-extra-label" htmlFor="dqf-extra">{extra === "roleOther" ? "Especifique sua função:" : "Descreva seu objetivo:"}</label><input id="dqf-extra" className="dqf-field" value={answers[extra]} onChange={(e) => update(extra, e.target.value)} maxLength={extra === "roleOther" ? 200 : 500} {...err} /></div>}
                {error && <p id="dqf-error" className="dqf-error" role="alert">{error}</p>}
                {step === LAST && (<div className="dqf-consent"><label className="dqf-consent-label"><input type="checkbox" className="dqf-consent-box" checked={whatsConsent} onChange={(e) => setWhatsConsent(e.target.checked)} /><span>Autorizo a Drastikos a entrar em contato comigo pelo WhatsApp para dar continuidade ao meu Diagnóstico Estratégico, esclarecer dúvidas e tratar sobre os serviços solicitados. Estou ciente de que o atendimento poderá ser realizado inicialmente por um assistente virtual.</span></label>{!whatsConsent && <p className="dqf-consent-note">Sem essa autorização, seu diagnóstico será recebido normalmente, mas não haverá contato automático pelo WhatsApp.</p>}</div>)}
                {step === LAST && <p className="dqf-privacy">Seus dados serão utilizados pela Drastikos para analisar sua solicitação e entrar em contato. Consulte nossa <a href="/privacidade" target="_blank" rel="noreferrer">Política de Privacidade.</a></p>}
                <div className="dqf-actions">
                  {step > 0 && <button type="button" className="dqf-back" onClick={back} disabled={sending}><ArrowLeft size={16} />Voltar</button>}
                  {showNext && <button type="submit" className="dqf-next" disabled={sending}>{sending ? <><LoaderCircle size={16} className="animate-spin" />Enviando...</> : <>{step === LAST ? "Enviar" : "Próximo"}<ArrowRight size={16} /></>}</button>}
                </div>
              </div>
              <div className="dqf-honeypot" aria-hidden="true"><label>Website<input ref={website} name="website" tabIndex={-1} autoComplete="off" /></label></div>
            </form>
          )}
          <div className="dqf-bottom"><LockKeyhole size={12} /><span>Seus dados estão seguros e serão tratados com confidencialidade.</span></div>
        </div>
      </div>
    </section>
  );
};

export default LeadQualificationForm;
