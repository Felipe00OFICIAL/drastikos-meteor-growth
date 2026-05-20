import { useEffect, useRef } from "react";
import { ArrowRight, Check, ShieldCheck, MessageCircle, ChevronDown, X } from "lucide-react";
import SEO from "@/components/SEO";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import OptimizedImage from "@/components/OptimizedImage";
import PromoPopup from "@/components/PromoPopup";
import WhatsAppButton from "@/components/WhatsAppButton";
import logoWhite from "@/assets/logo-white.png";
import imgConsultorio from "@/assets/medicos/consultorio.webp";
import imgJaleco from "@/assets/medicos/jaleco.webp";
import imgPacientes from "@/assets/medicos/pacientes-particulares.jpg";
import imgBurnout from "@/assets/medicos/burnout-medico.jpg";

const WHATSAPP_BASE = "https://wa.me/5511965439284";
const waLink = (msg: string) => `${WHATSAPP_BASE}?text=${encodeURIComponent(msg)}`;

const dores = [
  { icon: "📋", title: "Escravo dos convênios", text: "10 a 15 min por consulta, glosas constantes, pagamento atrasado e zero controle sobre a agenda." },
  { icon: "🔇", title: "Invisível no Google", text: "O paciente pesquisa seu especialista e encontra o concorrente que investe em marketing." },
  { icon: "💸", title: "Ticket médio baixo", text: "Sem autoridade digital, o paciente te vê como commodity e migra para quem aparece primeiro." },
  { icon: "📱", title: "Instagram sem estratégia", text: "Perfil criado, alguns posts e nada acontece. Conteúdo sem funil não converte." },
  { icon: "⏳", title: "Burnout iminente", text: "60h semanais de plantão para pagar as contas. Sem presença digital, não existe saída desse ciclo." },
  { icon: "😰", title: "Medo de infringir o CFM", text: "Sem saber o que o CODAME permite, o médico não faz marketing e fica para trás." },
];

const solucoes = [
  { n: "01", title: "Google Ads para Médicos", text: "Anúncios para quem busca ativamente seu especialista na sua cidade — paciente certo, na hora certa." },
  { n: "02", title: "Instagram de Autoridade", text: "Conteúdo clínico estratégico que posiciona você como referência — 100% dentro do CODAME/CFM." },
  { n: "03", title: "Google Meu Negócio", text: "Seu consultório no mapa de quem busca médico perto. Mais ligações e mais agendamentos." },
  { n: "04", title: "Site + Landing Page", text: "Presença digital que transmite credibilidade clínica e converte visitantes em consultas particulares." },
  { n: "05", title: "100% dentro do CODAME/CFM", text: "Estratégia revisada para você fazer marketing sem medo de infringir o código de ética médica." },
];

const liberdade = [
  "De 15 min para 60 min por consulta",
  "Ticket 5× a 20× maior que convênio",
  "Você decide quem atende — perfil ideal",
  "Saída do burnout com estratégia, não esforço",
];

const checklist = [
  "Orientação de Google ADS (Tráfego Pago)",
  "Social Media (posts + stories)",
  "Criação e Otimização de Sites",
  "Otimização de Google Meu Negócio",
  "Relatório mensal de resultados",
  "Estratégia 100% dentro do CODAME/CFM",
];

const depoimentos = [
  { quote: "Em 45 dias, meu Google Meu Negócio passou a gerar 4 a 5 consultas novas por semana de pacientes que nunca me conheciam.", name: "Dr. Felipe A.", area: "Endocrinologia · SP", initial: "F" },
  { quote: "Sempre tive medo do CFM. A Drastikos cuidou de tudo dentro do CODAME. Hoje meu Instagram atrai pacientes toda semana.", name: "Dra. Camila R.", area: "Dermatologia · RJ", initial: "C" },
  { quote: "Reduzi plantões de 5 para 2 por mês sem perder renda. Melhor decisão da minha carreira.", name: "Dr. Marcos V.", area: "Cardiologia · Campinas", initial: "M" },
];

const comparativo = [
  ["Origem dos pacientes", "Convênio e indicações", "Google, Instagram e Maps"],
  ["Ticket por consulta", "R$30–R$80 (convênio)", "R$300–R$800 (particular)"],
  ["Tempo por paciente", "10–15 min com pressão", "45–90 min com qualidade"],
  ["Previsibilidade", "Agenda oscila todo mês", "Fluxo constante de leads"],
  ["Posicionamento", "\"Mais um médico na região\"", "\"O especialista em [área]\""],
  ["Custo de marketing", "Zero — fica para trás", "Time completo por R$199/mês"],
];

const WaveDivider = ({ flip = false, color = "hsl(var(--background))" }: { flip?: boolean; color?: string }) => (
  <div className="w-full overflow-hidden leading-[0] hidden md:block" aria-hidden>
    <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className={`w-full h-12 sm:h-16 ${flip ? "rotate-180" : ""}`}>
      <path d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,80 L0,80 Z" fill={color} />
    </svg>
  </div>
);

const EditorialSection = ({
  image, alt, eyebrow, title, text, bullets, reverse = false, tag,
}: {
  image: string; alt: string; eyebrow: string; title: string; text: string;
  bullets: string[]; reverse?: boolean; tag?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && el.classList.add("opacity-100", "translate-y-0")),
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <section className="py-10 md:py-24 bg-background">
      <div className="container mx-auto px-5 sm:px-8 max-w-6xl">
        <div
          ref={ref}
          className={`grid lg:grid-cols-2 gap-6 lg:gap-16 items-center opacity-0 translate-y-6 transition-all duration-700 ${reverse ? "lg:[&>*:first-child]:order-2" : ""}`}
        >
          <div className="group relative rounded-2xl overflow-hidden shadow-card">
            <div className="aspect-[16/10] md:aspect-[4/3] relative">
              <OptimizedImage
                src={image}
                alt={alt}
                placeholderColor="hsl(0 0% 90%)"
                className="w-full h-full object-cover md:grayscale md:group-hover:grayscale-0 md:transition-all md:duration-700"
                containerClassName="w-full h-full"
              />
              <div
                className="hidden md:block absolute inset-0 mix-blend-multiply opacity-80 group-hover:opacity-0 transition-opacity duration-700"
                style={{ background: "hsl(174 72% 40%)" }}
              />
              {tag && (
                <span className="absolute bottom-3 left-3 md:bottom-4 md:left-4 px-3 py-1.5 rounded-full bg-background/95 text-foreground text-[11px] md:text-xs font-semibold shadow-card">
                  {tag}
                </span>
              )}
            </div>
          </div>
          <div>
            <span className="inline-block text-[11px] md:text-xs font-semibold uppercase tracking-widest text-accent mb-2 md:mb-3">{eyebrow}</span>
            <h3 className="text-[26px] md:text-4xl font-bold text-foreground mb-3 md:mb-4 leading-tight">{title}</h3>
            <p className="text-[15px] md:text-lg text-muted-foreground mb-5 md:mb-6 leading-relaxed">{text}</p>
            <ul className="space-y-2.5 md:space-y-3">
              {bullets.map((b, i) => (
                <li key={b} className="flex items-start gap-3">
                  <span className="text-accent font-bold text-xs md:text-sm w-6 shrink-0">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-foreground/85 text-[15px] md:text-base">{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

const Medicos = () => {
  const handleHeroCTA = () => window.open(waLink("Olá! Sou médico(a) e quero solicitar um diagnóstico gratuito da Drastikos."), "_blank");
  const handlePlanCTA = () => window.open(waLink("Olá! Tenho interesse no plano de R$199 para médicos."), "_blank");
  const handleFinalCTA = () => window.open(waLink("Olá! Quero falar com um estrategista Drastikos para meu consultório."), "_blank");
  const scrollToSolution = () => document.getElementById("solucao")?.scrollIntoView({ behavior: "smooth" });

  return (
    <main className="min-h-screen bg-background pb-20 md:pb-0">
      <SEO
        title="Marketing Digital para Médicos | Drastikos"
        description="Atraia pacientes particulares e construa autoridade médica com estratégias 100% dentro do CODAME/CFM. Time completo por R$199/mês."
        path="/medicos"
      />

      <Header />

      {/* ===== HERO ===== */}
      <section className="relative pt-20 md:pt-28 min-h-[62vh] md:min-h-[90vh] flex items-center overflow-hidden" style={{ background: "#0a0f1e" }}>
        {/* Desktop diagonal split */}
        <div
          className="absolute inset-0 hidden lg:block"
          style={{ clipPath: "polygon(55% 0, 100% 0, 100% 100%, 45% 100%)" }}
        >
          <OptimizedImage
            src={imgConsultorio}
            alt="Médico em consultório moderno"
            priority
            placeholderColor="hsl(0 0% 5%)"
            className="w-full h-full object-cover grayscale"
            containerClassName="w-full h-full"
          />
          <div className="absolute inset-0 mix-blend-multiply opacity-85" style={{ background: "hsl(174 72% 40%)" }} />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0f1e]/60 via-transparent to-transparent" />
        </div>

        {/* Mobile background */}
        <div className="absolute inset-0 lg:hidden">
          <OptimizedImage
            src={imgConsultorio}
            alt=""
            priority
            placeholderColor="hsl(0 0% 5%)"
            className="w-full h-full object-cover"
            containerClassName="w-full h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0f1e]/95 via-[#0a0f1e]/85 to-[#0a0f1e]/95" />
        </div>

        <div className="container mx-auto px-5 sm:px-8 relative z-10 py-6 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-6 lg:gap-10 items-center">
            <div className="text-white">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full glass-dark text-white/80 text-[10px] md:text-xs font-medium mb-4 md:mb-6 uppercase tracking-widest">
                <ShieldCheck className="w-3.5 h-3.5 md:w-4 md:h-4 text-accent" />
                100% CFM ético
              </div>
              <h1 className="text-[30px] md:text-5xl lg:text-6xl font-bold leading-[1.1] mb-3 md:mb-5 text-white">
                Sua autoridade médica convertida em <span className="text-accent">pacientes particulares.</span>
              </h1>
              <p className="text-[15px] md:text-lg text-white/70 max-w-xl mb-5 md:mb-8 leading-relaxed">
                A Drastikos constrói sua presença digital para que os pacientes certos cheguem até você — todos os dias.
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  size="lg"
                  onClick={handleHeroCTA}
                  className="gradient-cta text-white border-0 shadow-ignition px-6 md:px-8 py-5 md:py-6 text-sm md:text-base font-semibold rounded-full"
                >
                  <MessageCircle className="w-4 h-4 md:w-5 md:h-5 mr-1" />
                  Quero meu time agora.
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={scrollToSolution}
                  className="bg-transparent border-white/30 text-white hover:bg-white/10 hover:text-white px-6 md:px-8 py-5 md:py-6 text-sm md:text-base font-semibold rounded-full"
                >
                  Como funciona
                  <ChevronDown className="w-4 h-4 md:w-5 md:h-5 ml-1" />
                </Button>
              </div>

              {/* Inline stats — mobile only, above the fold */}
              <div className="grid grid-cols-3 gap-2 mt-6 lg:hidden">
                {[
                  { stat: "4×", label: "consultas" },
                  { stat: "R$199", label: "por mês" },
                  { stat: "30d", label: "resultados" },
                ].map((s) => (
                  <div key={s.stat} className="rounded-xl bg-white/5 border border-white/10 px-2 py-3 text-center">
                    <div className="text-lg font-bold gradient-text leading-none">{s.stat}</div>
                    <div className="text-[10px] text-white/75 mt-1 uppercase tracking-wide">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Desktop stat card */}
            <div className="hidden lg:block lg:justify-self-end w-full max-w-md">
              <div className="glass-dark rounded-2xl p-6 sm:p-8 border border-white/10 shadow-glow">
                <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-6">
                  Resultados que entregamos
                </p>
                <div className="space-y-6">
                  {[
                    { stat: "4×", label: "mais consultas particulares" },
                    { stat: "R$199", label: "time completo de marketing/mês" },
                    { stat: "30d", label: "para os primeiros resultados aparecerem" },
                  ].map((s) => (
                    <div key={s.stat} className="flex items-baseline gap-4 pb-4 border-b border-white/10 last:border-0 last:pb-0">
                      <span className="text-3xl sm:text-4xl font-bold gradient-text shrink-0">{s.stat}</span>
                      <span className="text-sm text-white/70">{s.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <WaveDivider />

      {/* ===== DORES — 2-col compact on mobile ===== */}
      <section className="py-10 md:py-24 bg-background">
        <div className="container mx-auto px-5 sm:px-8 max-w-6xl">
          <div className="text-center mb-7 md:mb-16">
            <span className="inline-block text-[11px] md:text-xs font-semibold uppercase tracking-widest text-accent mb-2 md:mb-3">
              Você se identifica?
            </span>
            <h2 className="text-[24px] md:text-4xl lg:text-5xl font-bold text-foreground leading-tight max-w-3xl mx-auto">
              O médico que não aparece no Google, perde o paciente particular.
            </h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6">
            {dores.map((d) => (
              <div
                key={d.title}
                className="group relative bg-card border border-border rounded-2xl p-4 md:p-7 hover:border-accent/50 hover:shadow-card transition-all duration-300 overflow-hidden"
              >
                <div className="text-2xl md:text-3xl mb-2 md:mb-4">{d.icon}</div>
                <h3 className="text-[13px] md:text-lg font-bold text-foreground mb-1.5 md:mb-2 leading-tight">{d.title}</h3>
                <p className="text-[12px] md:text-sm text-muted-foreground leading-relaxed line-clamp-3 md:line-clamp-none">{d.text}</p>
                <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-accent group-hover:w-full transition-all duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <WaveDivider flip color="hsl(var(--muted))" />

      {/* ===== SOLUÇÃO ===== */}
      <section id="solucao" className="bg-muted scroll-mt-24">
        <div className="grid lg:grid-cols-2">
          <div className="group relative h-[200px] md:min-h-[400px] lg:min-h-[600px] overflow-hidden">
            <OptimizedImage
              src={imgJaleco}
              alt="Médico em jaleco"
              placeholderColor="hsl(0 0% 90%)"
              className="absolute inset-0 w-full h-full object-cover md:grayscale md:group-hover:grayscale-0 md:transition-all md:duration-700"
              containerClassName="absolute inset-0 w-full h-full"
            />
            <div
              className="hidden md:block absolute inset-0 mix-blend-multiply opacity-75 group-hover:opacity-30 transition-opacity duration-700"
              style={{ background: "hsl(174 72% 40%)" }}
            />
            <span className="absolute bottom-3 left-3 md:bottom-6 md:left-6 px-3 py-1.5 md:px-4 md:py-2 rounded-full bg-background/95 text-foreground text-[11px] md:text-xs font-semibold shadow-card">
              Estratégia · Ads · Social
            </span>
          </div>
          <div className="py-10 md:py-24 px-5 sm:px-12 lg:px-16" style={{ background: "#0a0f1e" }}>
            <span className="inline-block text-[11px] md:text-xs font-semibold uppercase tracking-widest text-accent mb-2 md:mb-3">
              A solução Drastikos
            </span>
            <h2 className="text-[26px] md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6 md:mb-8">
              Um time completo para o seu consultório.
            </h2>
            <div className="space-y-4 md:space-y-6">
              {solucoes.map((s) => (
                <div key={s.n} className="flex gap-4 md:gap-5 pb-4 md:pb-5 border-b border-white/10 last:border-0">
                  <span className="text-xl md:text-2xl font-bold gradient-text shrink-0 w-10 md:w-12">{s.n}</span>
                  <div>
                    <h4 className="text-[15px] md:text-lg font-bold text-white mb-1">{s.title}</h4>
                    <p className="text-[13px] md:text-sm text-white/75 leading-relaxed">{s.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <EditorialSection
        image={imgPacientes}
        alt="Consulta particular humanizada"
        eyebrow="Liberdade clínica"
        title="Convênio te prende. Particular te liberta."
        text="Pare de ser refém de tabelas defasadas e glosas. Construa uma carteira de pacientes particulares que valorizam seu tempo, sua expertise e seu cuidado."
        bullets={liberdade}
        reverse
        tag="Particular · Alto Valor"
      />

      <WaveDivider color="#111827" />

      {/* ===== FAIXA PREÇO ===== */}
      <section id="precos" className="py-10 md:py-24 scroll-mt-28" style={{ background: "#111827" }}>
        <div className="container mx-auto px-5 sm:px-8 max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-7 lg:gap-16 items-center">
            <div>
              <span className="inline-block text-[11px] md:text-xs font-semibold uppercase tracking-widest text-accent mb-2 md:mb-3">
                Investimento mensal
              </span>
              <h2 className="text-[26px] md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-3 md:mb-5">
                Menos que uma consulta particular por mês.
              </h2>
              <p className="text-[15px] md:text-lg text-white/70 mb-6 md:mb-8 leading-relaxed">
                Por R$199 você terá um time completo de marketing médico cuidando da sua presença digital, do tráfego pago e do seu posicionamento como autoridade clínica.
              </p>
              <Button
                size="lg"
                onClick={handlePlanCTA}
                className="hidden md:inline-flex gradient-cta text-white border-0 shadow-ignition px-8 py-6 text-base font-semibold rounded-full"
              >
                <MessageCircle className="w-5 h-5 mr-1" />
                Quero começar
              </Button>
            </div>

            <div className="relative bg-card rounded-2xl p-6 md:p-10 shadow-glow overflow-hidden">
              <div
                className="absolute top-0 left-0 right-0 h-1"
                style={{ background: "linear-gradient(90deg, hsl(174 72% 40%), hsl(160 60% 38%), hsl(270 50% 45%))" }}
              />
              <p className="text-[11px] md:text-xs font-semibold uppercase tracking-widest text-accent mb-2 md:mb-3">
                Plano médico mensal
              </p>
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-4xl md:text-6xl font-bold text-foreground">R$199</span>
                <span className="text-base md:text-lg text-muted-foreground">/mês</span>
              </div>
              <p className="text-muted-foreground text-sm md:text-base mb-5 md:mb-8">Time completo de marketing médico</p>
              <ul className="space-y-2.5 md:space-y-3 mb-6 md:mb-8">
                {checklist.map((c) => (
                  <li key={c} className="flex items-start gap-3">
                    <Check className="w-4 h-4 md:w-5 md:h-5 text-accent mt-0.5 shrink-0" />
                    <span className="text-foreground/85 text-[14px] md:text-base">{c}</span>
                  </li>
                ))}
              </ul>
              <p className="text-[8px] md:text-[10px] leading-snug text-red-600 mb-4 md:mb-6">
                Obs: Projeto com execução progressiva em até 12 meses. Entrega integral antecipada mediante quitação total.
              </p>
              <Button
                size="lg"
                onClick={handlePlanCTA}
                className="w-full gradient-cta text-white border-0 shadow-ignition py-5 md:py-6 text-sm md:text-base font-semibold rounded-full"
              >
                <MessageCircle className="w-4 h-4 md:w-5 md:h-5 mr-1" />
                Quero começar
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PROVA SOCIAL — carrossel mobile ===== */}
      <section
        className="py-10 md:py-24"
        style={{ background: "linear-gradient(135deg, hsl(220 60% 97%) 0%, hsl(260 50% 96%) 100%)" }}
      >
        <div className="container mx-auto px-5 sm:px-8 max-w-6xl">
          <div className="text-center mb-7 md:mb-16">
            <span className="inline-block text-[11px] md:text-xs font-semibold uppercase tracking-widest text-accent mb-2 md:mb-3">
              Quem já cresceu
            </span>
            <h2 className="text-[24px] md:text-4xl lg:text-5xl font-bold text-foreground leading-tight max-w-3xl mx-auto">
              Médicos que saíram do convênio e nunca mais voltaram.
            </h2>
          </div>

          {/* Mobile carousel */}
          <div className="md:hidden -mx-5 px-5 flex gap-3 overflow-x-auto snap-x snap-mandatory pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {depoimentos.map((d) => (
              <div key={d.name} className="snap-start shrink-0 w-[85%] bg-white border border-border rounded-2xl p-5 shadow-card flex flex-col">
                <div className="flex gap-0.5 mb-2" aria-label="5 estrelas">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-sm">★</span>
                  ))}
                </div>
                <p className="italic text-foreground/85 leading-relaxed mb-4 text-[14px] line-clamp-5">{d.quote}</p>
                <div className="flex items-center gap-3 pt-3 border-t border-border mt-auto">
                  <div className="w-9 h-9 rounded-full gradient-cta text-white font-bold flex items-center justify-center text-sm">
                    {d.initial}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-[13px]">{d.name}</p>
                    <p className="text-[11px] text-muted-foreground">{d.area}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop grid */}
          <div className="hidden md:grid md:grid-cols-3 gap-6 sm:gap-8">
            {depoimentos.map((d) => (
              <div key={d.name} className="bg-white border border-border rounded-2xl p-7 sm:p-8 shadow-card flex flex-col">
                <span className="font-serif text-6xl text-accent leading-none mb-2" aria-hidden>“</span>
                <div className="flex gap-1 mb-3" aria-label="5 estrelas">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-lg">★</span>
                  ))}
                </div>
                <p className="italic text-foreground/85 leading-relaxed mb-6 flex-1">{d.quote}</p>
                <div className="flex items-center gap-3 pt-4 border-t border-border">
                  <div className="w-11 h-11 rounded-full gradient-cta text-white font-bold flex items-center justify-center">
                    {d.initial}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm">{d.name}</p>
                    <p className="text-xs text-muted-foreground">{d.area}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== COMPARATIVO ===== */}
      <section className="py-10 md:py-24" style={{ background: "#0a0f1e" }}>
        <div className="container mx-auto px-5 sm:px-8 max-w-5xl">
          <div className="text-center mb-7 md:mb-16">
            <span className="inline-block text-[11px] md:text-xs font-semibold uppercase tracking-widest text-accent mb-2 md:mb-3">
              Por que a Drastikos?
            </span>
            <h2 className="text-[24px] md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-3 md:mb-4">
              Médico comum vs. médico referência.
            </h2>
          </div>

          {/* Mobile: cards compactos */}
          <div className="md:hidden space-y-3">
            {comparativo.map(([crit, sem, com]) => (
              <div key={crit} className="bg-white/5 backdrop-blur rounded-xl border border-white/10 p-4">
                <p className="text-[11px] uppercase tracking-widest text-white/75 font-semibold mb-3">{crit}</p>
                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-lg bg-red-500/10 border border-red-500/20 p-3">
                    <div className="flex items-center gap-1.5 text-red-300/90 text-[10px] font-semibold uppercase mb-1.5">
                      <X className="w-3 h-3" /> Sem
                    </div>
                    <p className="text-red-200/90 text-[12px] leading-snug">{sem}</p>
                  </div>
                  <div className="rounded-lg bg-accent/10 border border-accent/30 p-3">
                    <div className="flex items-center gap-1.5 text-accent text-[10px] font-semibold uppercase mb-1.5">
                      <Check className="w-3 h-3" /> Com
                    </div>
                    <p className="text-accent text-[12px] leading-snug font-medium">{com}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop tabela */}
          <div className="hidden md:block bg-white/5 backdrop-blur rounded-2xl border border-white/10 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm sm:text-base">
                <thead>
                  <tr className="border-b border-white/10 bg-white/5">
                    <th className="text-left p-4 sm:p-5 font-bold text-white">Critério</th>
                    <th className="text-left p-4 sm:p-5 font-bold text-red-400">Sem estratégia</th>
                    <th className="text-left p-4 sm:p-5 font-bold text-accent">Com Drastikos</th>
                  </tr>
                </thead>
                <tbody>
                  {comparativo.map(([crit, sem, com], i) => (
                    <tr key={crit} className={i % 2 === 0 ? "bg-transparent" : "bg-white/[0.02]"}>
                      <td className="p-4 sm:p-5 font-semibold text-white border-b border-white/10">{crit}</td>
                      <td className="p-4 sm:p-5 text-red-300/90 bg-red-500/5 border-b border-white/10">{sem}</td>
                      <td className="p-4 sm:p-5 text-accent bg-accent/5 border-b border-white/10 font-medium">{com}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA FINAL ===== */}
      <section className="relative py-12 md:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <OptimizedImage
            src={imgBurnout}
            alt=""
            placeholderColor="hsl(0 0% 5%)"
            className="w-full h-full object-cover"
            containerClassName="w-full h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#0a0f1e]/95 via-[#0a0f1e]/85 to-accent/70" />
        </div>

        <div className="container mx-auto px-5 sm:px-8 relative z-10 text-center max-w-3xl">
          <h2 className="text-[26px] md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4 md:mb-5">
            Pronto para ter a agenda cheia de <span className="text-accent">pacientes que escolhem você?</span>
          </h2>
          <p className="text-[15px] md:text-lg text-white/80 mb-7 md:mb-10 max-w-2xl mx-auto">
            Fale agora com um estrategista Drastikos e receba um diagnóstico completo e gratuito da sua presença digital.
          </p>
          <Button
            size="lg"
            onClick={handleFinalCTA}
            className="bg-[#25D366] hover:bg-[#1fbb59] text-white border-0 shadow-ignition px-7 md:px-10 py-6 md:py-7 text-sm md:text-lg font-semibold rounded-full group"
          >
            <MessageCircle className="w-5 h-5 md:w-6 md:h-6 mr-2" />
            Falar com estrategista agora
            <ArrowRight className="w-4 h-4 md:w-5 md:h-5 ml-1 group-hover:translate-x-1 transition-transform" />
          </Button>
          <p className="text-xs md:text-sm text-white/75 mt-5 md:mt-6">
            Sem compromisso · Diagnóstico gratuito · Resposta em minutos
          </p>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="bg-foreground text-white py-8 md:py-16">
        <div className="container mx-auto px-5 sm:px-8 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-6 md:gap-8 items-center">
            <div>
              <img src={logoWhite} alt="Drastikos" className="h-9 md:h-10 mb-3 md:mb-4" />
              <p className="text-xs md:text-sm text-white/75 leading-relaxed">
                Av. Brig. Luís Antônio, 2367 Sala 911 · Jardim Paulista · SP
                <br />
                CNPJ: 62.322.124/0001-40
              </p>
            </div>
            <div className="md:text-right">
              <p className="text-accent font-semibold text-xs md:text-base">
                Marketing médico ético · CODAME/CFM validado
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Sticky CTA mobile */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 px-4 py-3 bg-background/95 backdrop-blur border-t border-border">
        <Button
          onClick={handleFinalCTA}
          className="w-full gradient-cta text-white border-0 shadow-ignition py-5 text-sm font-semibold rounded-full"
        >
          <MessageCircle className="w-4 h-4 mr-2" />
          Falar com Especialista
        </Button>
      </div>

      <WhatsAppButton />
      <PromoPopup />
    </main>
  );
};

export default Medicos;
