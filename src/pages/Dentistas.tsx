import ComparisonSection from "@/components/ComparisonSection";
import { useEffect, useRef } from "react";
import { ArrowRight, Check, Smile, MessageCircle, ChevronDown } from "lucide-react";
import SEO from "@/components/SEO";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import OptimizedImage from "@/components/OptimizedImage";
import PromoPopup from "@/components/PromoPopup";
import logoWhite from "@/assets/logo-white.png";
import imgClinica from "@/assets/dentistas/clinica.webp";
import imgConsulta from "@/assets/dentistas/sorriso-perfeito.png";
import imgTecnologia from "@/assets/dentistas/alinhador-invisivel.png";
import imgAutoridade from "@/assets/dentistas/sorriso-escala.png";

const WHATSAPP_BASE = "https://wa.me/5511965439284";
const waLink = (msg: string) => `${WHATSAPP_BASE}?text=${encodeURIComponent(msg)}`;

const dores = [
  { icon: "📋", title: "Escravo dos convênios", text: "15 minutos por paciente, material limitado e margem de centavos. Trabalha muito para lucrar pouco." },
  { icon: "📉", title: "Agenda oscilante", text: "Semanas com cadeira vazia e semanas sobrecarregadas. Sem previsibilidade, impossível crescer." },
  { icon: "💸", title: "Orçamentos perdidos", text: "O paciente pede o preço do protocolo, leva o orçamento para casa e some. Sem follow-up estratégico." },
  { icon: "🔇", title: "Invisível no Google", text: "A clínica do lado investe em tráfego e aparece no topo quando o paciente pesquisa 'implante perto de mim'." },
  { icon: "📱", title: "Redes sociais paradas", text: "Instagram criado, mas sem consistência. Postar 'feliz dia do dentista' não atrai paciente de alto ticket." },
  { icon: "🎯", title: "Paciente errado na cadeira", text: "Sem segmentação, chegam pacientes buscando o mais barato — não os que querem lente, protocolo ou estética." },
];

const solucoes = [
  { n: "01", title: "Google Ads de Fundo de Funil", text: "Anúncios para quem já busca \"implante dentário SP\" ou \"lentes de contato dental\". O paciente certo, na hora da decisão." },
  { n: "02", title: "Instagram de Autoridade Clínica", text: "Conteúdo que mostra resultado, tecnologia e cuidado — posicionando você como referência antes da consulta." },
  { n: "03", title: "Google Meu Negócio Otimizado", text: "Apareça no Maps para quem busca dentista perto de você. Avaliações, fotos e perfil que converte visita em agendamento." },
  { n: "04", title: "Landing Page de Alta Conversão", text: "Página focada em implante e estética que qualifica o lead — chegando na cadeira já decidido a fechar." },
  { n: "05", title: "Script de Clientes para Secretária", text: "Sua recepção aprende a responder o WhatsApp, contornar objeções de preço e agendar pacientes de alto valor." },
];

const checklist = [
  "Orientação de Google ADS (Tráfego Pago)",
  "Social Media (posts + stories)",
  "Criação e Otimização de Sites",
  "Otimização de Google Meu Negócio",
  "Relatório mensal de resultados",
  "Estratégia 100% dentro do CFO",
];

const depoimentos = [
  { quote: "Em 60 dias com a Drastikos, fechei 3 protocolos de implante — algo que antes levava 6 meses. O Google Ads trouxe pacientes que já chegaram sabendo o que queriam.", name: "Dra. Marina F.", area: "Implantodontia · São Paulo", initial: "M" },
  { quote: "Saí do convênio com medo de ficar sem pacientes. A Drastikos montou minha estratégia particular e em 3 meses faturei mais do que no semestre inteiro de convênio.", name: "Dr. Rafael S.", area: "Estética Dental · Campinas", initial: "R" },
  { quote: "Minha secretária usou o script da Drastikos e a taxa de fechamento subiu de 30% para 70%. Os pacientes chegam pelo Instagram já querendo fazer faceta.", name: "Dra. Patricia L.", area: "Odontologia Estética · SP", initial: "P" },
];

const comparativo = [
  ["Origem dos pacientes", "Convênio e sorte", "Google, Instagram e Maps"],
  ["Ticket médio", "R$50–R$200", "R$2.000–R$30.000"],
  ["Taxa de fechamento", "Paciente pega orçamento e some", "Lead qualificado + script de vendas"],
  ["Previsibilidade", "Agenda oscila todo mês", "Fluxo constante de novos leads"],
  ["Posicionamento", "\"Mais uma clínica na cidade\"", "\"A referência em estética da região\""],
  ["Investimento", "Zero — e fica para trás", "Time completo por R$199/mês"],
];

const WaveDivider = ({ flip = false, color = "hsl(var(--background))" }: { flip?: boolean; color?: string }) => (
  <div className="w-full overflow-hidden leading-[0]" aria-hidden>
    <svg
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      className={`w-full h-12 sm:h-16 ${flip ? "rotate-180" : ""}`}
    >
      <path
        d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,80 L0,80 Z"
        fill={color}
      />
    </svg>
  </div>
);

const EditorialSection = ({
  image,
  alt,
  eyebrow,
  title,
  text,
  bullets,
  reverse = false,
}: {
  image: string;
  alt: string;
  eyebrow: string;
  title: string;
  text: string;
  bullets: string[];
  reverse?: boolean;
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
    <section className="py-6 sm:py-10 lg:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-8 max-w-6xl">
        <div
          ref={ref}
          className={`grid lg:grid-cols-2 gap-5 sm:gap-8 lg:gap-16 items-center opacity-0 translate-y-6 transition-all duration-700 ${reverse ? "lg:[&>*:first-child]:order-2" : ""}`}
        >
          <div className="relative rounded-xl lg:rounded-2xl overflow-hidden shadow-card">
            <div className="aspect-[16/10] sm:aspect-[16/9] lg:aspect-[4/3] relative">
              <OptimizedImage
                src={image}
                alt={alt}
                placeholderColor="hsl(0 0% 90%)"
                className="w-full h-full object-cover"
                containerClassName="w-full h-full"
              />
            </div>
          </div>
          <div>
            <span className="inline-block text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-accent mb-2 sm:mb-3">
              {eyebrow}
            </span>
            <h3 className="text-[22px] leading-snug sm:text-3xl lg:text-4xl font-bold text-foreground mb-3 sm:mb-4 lg:leading-tight">{title}</h3>
            <p className="text-[15px] sm:text-base lg:text-lg text-muted-foreground mb-4 sm:mb-6 leading-relaxed">{text}</p>
            <ul className="space-y-2 sm:space-y-3">
              {bullets.map((b) => (
                <li key={b} className="flex items-start gap-2.5 sm:gap-3">
                  <Check className="w-4 h-4 sm:w-5 sm:h-5 text-accent mt-0.5 shrink-0" />
                  <span className="text-[15px] sm:text-base text-foreground/80">{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

const Dentistas = () => {
  const handleHeroCTA = () => {
    window.open(waLink("Olá! Quero lotar minha agenda com a Drastikos."), "_blank");
  };
  const handlePlanCTA = () => {
    window.open(waLink("Olá! Tenho interesse no plano de R$199 para dentistas."), "_blank");
  };
  const handleFinalCTA = () => {
    window.open(waLink("Olá! Quero um diagnóstico gratuito para minha clínica."), "_blank");
  };

  const scrollToSolution = () => {
    document.getElementById("solucao")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="min-h-screen bg-background">
      <SEO
        title="Marketing Digital para Dentistas | Drastikos"
        description="Lote a agenda do seu consultório odontológico com tráfego pago, branding e estratégias para vender protocolos, facetas e implantes — 100% ético CFO."
        path="/dentistas"
      />

      <Header />

      {/* ===== HERO — Diagonal Split (desktop) / Stack compacto (mobile) ===== */}
      <section className="relative pt-20 lg:pt-28 min-h-[62vh] sm:min-h-[78vh] lg:min-h-[90vh] flex items-center overflow-hidden bg-foreground">
        <div
          className="absolute inset-0 hidden lg:block"
          style={{ clipPath: "polygon(55% 0, 100% 0, 100% 100%, 45% 100%)" }}
        >
          <OptimizedImage
            src={imgClinica}
            alt="Clínica odontológica moderna"
            priority
            placeholderColor="hsl(0 0% 5%)"
            className="w-full h-full object-cover grayscale"
            containerClassName="w-full h-full"
          />
          <div
            className="absolute inset-0 mix-blend-multiply opacity-85"
            style={{ background: "hsl(174 72% 40%)" }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/60 via-transparent to-transparent" />
        </div>

        <div className="absolute inset-0 lg:hidden">
          <OptimizedImage
            src={imgClinica}
            alt=""
            priority
            placeholderColor="hsl(0 0% 5%)"
            className="w-full h-full object-cover"
            containerClassName="w-full h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-foreground/90 via-foreground/75 to-foreground/95" />
        </div>

        <div className="container mx-auto px-5 sm:px-8 relative z-10 py-5 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-6 lg:gap-10 items-center">
            <div className="text-background">
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 lg:px-4 lg:py-2 rounded-full glass-dark text-white/80 text-[10px] lg:text-xs font-medium mb-4 lg:mb-6 uppercase tracking-widest">
                <Smile className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-accent" />
                <span className="hidden sm:inline">Marketing Odontológico · CFO + CFM Validado</span>
                <span className="sm:hidden">Ético · CFO Validado</span>
              </div>
              <h1 className="text-[30px] leading-[1.1] sm:text-5xl lg:text-6xl font-bold mb-3 lg:mb-5 text-white">
                Agenda cheia de pacientes que pagam para <span className="text-accent">sorrir</span>.
              </h1>
              <p className="text-[14px] sm:text-base lg:text-lg text-white/75 max-w-xl mb-5 lg:mb-8 leading-relaxed">
                Atraímos pacientes de implantes, lentes e estética todos os dias — sem depender de convênio ou indicação.
              </p>

              <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-4">
                <Button
                  size="lg"
                  onClick={handleHeroCTA}
                  className="gradient-cta text-white border-0 shadow-ignition px-6 py-4 lg:px-8 lg:py-6 text-[15px] lg:text-base font-semibold rounded-full"
                >
                  <MessageCircle className="w-4 h-4 lg:w-5 lg:h-5 mr-1" />
                  Quero meu time agora.
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={scrollToSolution}
                  className="bg-transparent border-white/30 text-white hover:bg-white/10 hover:text-white px-6 py-4 lg:px-8 lg:py-6 text-[15px] lg:text-base font-semibold rounded-full"
                >
                  Como funciona
                  <ChevronDown className="w-4 h-4 lg:w-5 lg:h-5 ml-1" />
                </Button>
              </div>

              <div className="flex flex-wrap gap-x-4 gap-y-1.5 mt-4 lg:mt-8 text-[11px] lg:text-sm text-white/75">
                <span className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-accent" /> Sem permanência</span>
                <span className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-accent" /> Resultado em 30d</span>
                <span className="flex items-center gap-1.5 hidden sm:flex"><Check className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-accent" /> 100% ético CFO</span>
              </div>

              {/* Stats compactas — apenas mobile */}
              <div className="lg:hidden mt-5 grid grid-cols-3 gap-2 pt-4 border-t border-white/10">
                {[
                  { stat: "4×", label: "+ consultas" },
                  { stat: "R$199", label: "/mês" },
                  { stat: "30d", label: "p/ resultado" },
                ].map((s) => (
                  <div key={s.stat} className="text-center">
                    <div className="text-base font-bold gradient-text leading-none">{s.stat}</div>
                    <div className="text-[10px] text-white/55 mt-1 leading-tight">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Card de stats — apenas desktop */}
            <div className="hidden lg:block lg:justify-self-end w-full max-w-md">
              <div className="glass-dark rounded-2xl p-6 sm:p-8 border border-white/10 shadow-glow">
                <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-6">
                  Resultados que entregamos
                </p>
                <div className="space-y-6">
                  {[
                    { stat: "4×", label: "aumento médio em consultas de alto valor" },
                    { stat: "R$199", label: "time completo de marketing/mês" },
                    { stat: "30d", label: "para os primeiros pacientes chegarem" },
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

      {/* ===== DORES ===== */}
      <section className="py-8 sm:py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-8 max-w-6xl">
          <div className="text-center mb-6 sm:mb-12 lg:mb-16">
            <span className="inline-block text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-accent mb-2 sm:mb-3">
              Você se identifica?
            </span>
            <h2 className="text-[22px] leading-snug sm:text-3xl lg:text-5xl font-bold text-foreground lg:leading-tight max-w-3xl mx-auto">
              A clínica que não aparece no Google perde para quem aparece.
            </h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5 lg:gap-6">
            {dores.map((d) => (
              <div
                key={d.title}
                className="group relative bg-card border border-border rounded-xl lg:rounded-2xl p-4 sm:p-6 lg:p-7 hover:border-accent/50 hover:shadow-card transition-all duration-300 overflow-hidden"
              >
                <div className="text-xl sm:text-2xl lg:text-3xl mb-2 sm:mb-4">{d.icon}</div>
                <h3 className="text-[13px] leading-tight sm:text-base lg:text-lg font-bold text-foreground mb-1 sm:mb-2">{d.title}</h3>
                <p className="text-[12px] leading-snug sm:text-sm text-muted-foreground sm:leading-relaxed">{d.text}</p>
                <div className="absolute bottom-0 left-0 h-1 w-0 bg-accent group-hover:w-full transition-all duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial alternating sections */}
      <EditorialSection
        image={imgConsulta}
        alt="Consulta odontológica"
        eyebrow="Autoridade clínica"
        title="O paciente já chega te reconhecendo como referência."
        text="Conteúdo profissional que mostra tecnologia, resultado e cuidado — posicionando sua clínica antes da primeira consulta. Estratégia 100% dentro do CFO."
        bullets={[
          "Linha editorial alinhada à sua especialidade",
          "Conteúdo revisado dentro do CFO",
          "Branding clínico premium, sem sensacionalismo",
        ]}
      />

      <EditorialSection
        image={imgTecnologia}
        alt="Tecnologia odontológica"
        eyebrow="Pacientes previsíveis"
        title="Pare de depender do convênio. Tenha pacientes particulares todos os dias."
        text="Combinamos Google Ads de fundo de funil, SEO local e Google Meu Negócio para colocar sua clínica na frente de quem busca implante, faceta ou estética dental — no momento da decisão."
        bullets={[
          "Anúncios segmentados por procedimento e bairro",
          "Otimização contínua do Google Meu Negócio",
          "Funil de WhatsApp + script para a recepção fechar",
        ]}
        reverse
      />

      <WaveDivider flip color="hsl(var(--muted))" />

      <ComparisonSection />

      {/* ===== SOLUÇÃO + PREÇO ===== */}
      <section id="solucao" className="py-8 sm:py-24 bg-muted scroll-mt-24">
        <div className="container mx-auto px-6 sm:px-8 max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
            <div>
              <span className="inline-block text-xs font-semibold uppercase tracking-widest text-accent mb-3">
                A solução Drastikos
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-4">
                Um time de marketing trabalhando pela sua clínica todo dia.
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground mb-10 leading-relaxed">
                Você cuida do sorriso dos pacientes. A gente cuida de trazer os pacientes certos — com alto valor e intenção real de fechar.
              </p>
              <div className="space-y-6">
                {solucoes.map((s) => (
                  <div key={s.n} className="flex gap-5">
                    <span className="text-2xl font-bold gradient-text shrink-0 w-12">{s.n}</span>
                    <div>
                      <h4 className="text-lg font-bold text-foreground mb-1">{s.title}</h4>
                      <p className="text-sm text-muted-foreground leading-relaxed">{s.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div id="precos" className="lg:sticky lg:top-28 lg:self-start scroll-mt-28">
              <div className="relative bg-card rounded-2xl p-8 sm:p-10 border-2 border-accent shadow-glow">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-accent text-white text-xs font-bold uppercase tracking-wider">
                  Mais Popular
                </div>
                <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-3">
                  Investimento mensal
                </p>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-5xl sm:text-6xl font-bold text-foreground">R$199</span>
                  <span className="text-lg text-muted-foreground">/mês</span>
                </div>
                <p className="text-muted-foreground mb-8">Time completo de marketing odontológico</p>

                <ul className="space-y-3 mb-8">
                  {checklist.map((c) => (
                    <li key={c} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                      <span className="text-foreground/85 text-sm sm:text-base">{c}</span>
                    </li>
                  ))}
                </ul>

                <p className="text-[8px] sm:text-[10px] leading-snug text-red-600 mb-5 sm:mb-6">
                  Obs: Projeto com execução progressiva em até 12 meses. Entrega integral antecipada mediante quitação total.
                </p>

                <Button
                  size="lg"
                  onClick={handlePlanCTA}
                  className="w-full gradient-cta text-white border-0 shadow-ignition py-6 text-base font-semibold rounded-full"
                >
                  <MessageCircle className="w-5 h-5 mr-1" />
                  Quero começar agora
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <WaveDivider color="hsl(var(--background))" />

      {/* ===== PROVA SOCIAL ===== */}
      <section className="py-8 sm:py-24 bg-background">
        <div className="container mx-auto px-6 sm:px-8 max-w-6xl">
          <div className="text-center mb-12 sm:mb-16">
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-accent mb-3">
              Quem já transformou
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight max-w-3xl mx-auto">
              Dentistas que pararam de depender de convênio.
            </h2>
          </div>
          {/* Mobile: carrossel horizontal */}
          <div className="md:hidden -mx-4 px-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide">
            <div className="flex gap-3 pb-2">
              {depoimentos.map((d) => (
                <div
                  key={d.name}
                  className="snap-center shrink-0 w-[82vw] bg-card border border-border rounded-xl p-5 flex flex-col"
                >
                  <div className="flex gap-0.5 mb-2 text-yellow-500 text-sm" aria-hidden>
                    {"★★★★★".split("").map((s, i) => <span key={i}>{s}</span>)}
                  </div>
                  <p className="italic text-foreground/85 text-[14px] leading-relaxed mb-4 flex-1">"{d.quote}"</p>
                  <div className="flex items-center gap-3 pt-3 border-t border-border">
                    <div className="w-9 h-9 rounded-full gradient-cta text-white text-sm font-bold flex items-center justify-center">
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
          </div>

          {/* Desktop/tablet: grid */}
          <div className="hidden md:grid md:grid-cols-3 gap-6 sm:gap-8">
            {depoimentos.map((d) => (
              <div
                key={d.name}
                className="bg-card border border-border rounded-2xl p-7 sm:p-8 hover:shadow-card transition-all duration-300 flex flex-col"
              >
                <div className="flex gap-1 mb-3 text-yellow-500" aria-hidden>
                  {"★★★★★".split("").map((s, i) => <span key={i}>{s}</span>)}
                </div>
                <p className="italic text-foreground/85 leading-relaxed mb-6 flex-1">"{d.quote}"</p>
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

      {/* ===== TABELA COMPARATIVA ===== */}
      <section className="py-8 sm:py-24 bg-muted">
        <div className="container mx-auto px-6 sm:px-8 max-w-5xl">
          <div className="text-center mb-12 sm:mb-16">
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-accent mb-3">
              Por que a Drastikos?
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-4">
              Clínica comum vs. clínica de referência.
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
              A diferença entre lotar a agenda com qualquer paciente e atrair quem realmente valoriza o seu trabalho.
            </p>
          </div>

          {/* Mobile: lista de cards */}
          <div className="md:hidden space-y-2.5">
            {comparativo.map(([crit, sem, com]) => (
              <div key={crit} className="bg-card rounded-xl border border-border p-4">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground mb-2">{crit}</p>
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-destructive/5 rounded-lg p-2.5">
                    <p className="text-[10px] font-semibold uppercase text-destructive mb-1">Sem</p>
                    <p className="text-[12px] text-destructive/90 leading-snug">{sem}</p>
                  </div>
                  <div className="bg-accent/5 rounded-lg p-2.5">
                    <p className="text-[10px] font-semibold uppercase text-accent mb-1">Drastikos</p>
                    <p className="text-[12px] text-accent leading-snug font-medium">{com}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop/tablet: tabela */}
          <div className="hidden md:block bg-card rounded-2xl border border-border overflow-hidden shadow-card">
            <div className="overflow-x-auto">
              <table className="w-full text-sm sm:text-base">
                <thead>
                  <tr className="border-b border-border bg-background">
                    <th className="text-left p-4 sm:p-5 font-bold text-foreground">Critério</th>
                    <th className="text-left p-4 sm:p-5 font-bold text-destructive">Sem estratégia</th>
                    <th className="text-left p-4 sm:p-5 font-bold text-accent">Com Drastikos</th>
                  </tr>
                </thead>
                <tbody>
                  {comparativo.map(([crit, sem, com], i) => (
                    <tr key={crit} className={i % 2 === 0 ? "bg-card" : "bg-background/50"}>
                      <td className="p-4 sm:p-5 font-semibold text-foreground border-b border-border">{crit}</td>
                      <td className="p-4 sm:p-5 text-destructive/90 bg-destructive/5 border-b border-border">{sem}</td>
                      <td className="p-4 sm:p-5 text-accent bg-accent/5 border-b border-border font-medium">{com}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA FINAL — bg image ===== */}
      <section className="relative py-10 sm:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <OptimizedImage
            src={imgAutoridade}
            alt=""
            placeholderColor="hsl(0 0% 5%)"
            className="w-full h-full object-cover"
            containerClassName="w-full h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-foreground/95 via-foreground/85 to-accent/70" />
        </div>

        <div className="container mx-auto px-6 sm:px-8 relative z-10 text-center max-w-3xl">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-5">
            Pronto para encher a agenda de <span className="text-accent">pacientes que investem no sorriso?</span>
          </h2>
          <p className="text-base sm:text-lg text-white/80 mb-10 max-w-2xl mx-auto">
            Fale agora com um especialista Drastikos e receba um diagnóstico gratuito da sua clínica.
          </p>
          <Button
            size="lg"
            onClick={handleFinalCTA}
            className="bg-[#25D366] hover:bg-[#1fbb59] text-white border-0 shadow-ignition px-8 sm:px-10 py-6 sm:py-7 text-base sm:text-lg font-semibold rounded-full group"
          >
            <MessageCircle className="w-6 h-6 mr-2" />
            Falar com especialista agora
            <ArrowRight className="w-5 h-5 ml-1 group-hover:translate-x-1 transition-transform" />
          </Button>
          <p className="text-sm text-white/75 mt-6">
            Sem compromisso · Diagnóstico 100% gratuito · Resposta em minutos
          </p>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="bg-foreground text-white py-6 sm:py-16">
        <div className="container mx-auto px-6 sm:px-8 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <img src={logoWhite} alt="Drastikos" className="h-10 mb-4" />
              <p className="text-sm text-white/75 leading-relaxed">
                Av. Brig. Luís Antônio, 2367 Sala 911 · Jardim Paulista · SP
                <br />
                CNPJ: 62.322.124/0001-40
              </p>
            </div>
            <div className="md:text-right">
              <p className="text-accent font-semibold text-sm sm:text-base">
                Marketing odontológico ético · CFO validado
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Sticky CTA — apenas mobile */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 px-4 pb-4 pt-3 bg-gradient-to-t from-background via-background/95 to-transparent pointer-events-none">
        <Button
          onClick={handleFinalCTA}
          className="w-full pointer-events-auto gradient-cta text-white border-0 shadow-ignition py-5 text-[15px] font-semibold rounded-full"
        >
          <MessageCircle className="w-4 h-4 mr-2" />
          Falar com Especialista
        </Button>
      </div>

      <PromoPopup />
    </main>
  );
};

export default Dentistas;
