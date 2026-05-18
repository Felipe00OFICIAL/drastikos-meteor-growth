import { useEffect, useRef } from "react";
import { ArrowRight, Check, Scale, MessageCircle, ChevronDown } from "lucide-react";
import SEO from "@/components/SEO";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import OptimizedImage from "@/components/OptimizedImage";
import PromoPopup from "@/components/PromoPopup";
import logoWhite from "@/assets/logo-white.png";
import imgEscritorio from "@/assets/advogados/escritorio.webp";
import imgBiblioteca from "@/assets/advogados/cubos-juridico.png";
import imgReuniao from "@/assets/advogados/estatua-justica.png";

const WHATSAPP_BASE = "https://wa.me/5511965439284";
const waLink = (msg: string) => `${WHATSAPP_BASE}?text=${encodeURIComponent(msg)}`;

const dores = [
  { icon: "📉", title: "Dependência de indicações", text: "Sua agenda oscila. Bons meses e meses no sufoco, sem previsibilidade de novos clientes." },
  { icon: "💸", title: "Honorários abaixo do valor", text: "Sem autoridade digital, o cliente te vê como commodity e negocia o preço pra baixo." },
  { icon: "🔇", title: "Invisível no Google", text: "Enquanto você estuda o processo, o concorrente está no topo das buscas captando seu cliente." },
  { icon: "😰", title: "Medo de infringir a OAB", text: "Sem saber o que pode ou não, acaba não fazendo marketing algum — e ficando pra trás." },
  { icon: "⏳", title: "Sem tempo para marketing", text: "Entre audiências, prazos e petições, não sobra tempo para cuidar da presença digital." },
  { icon: "🎯", title: "Casos sem perfil ideal", text: "Aceita qualquer caso porque não atrai os clientes certos — e isso drena energia e tempo." },
];

const solucoes = [
  { n: "01", title: "Google Ads Jurídico", text: "Seus anúncios para quem busca ativamente \"advogado + [sua área]\" em SP. O cliente certo, na hora certa." },
  { n: "02", title: "Social Media com Autoridade", text: "Conteúdo ético e estratégico no Instagram que posiciona você como especialista — sem violar o Provimento 205/21." },
  { n: "03", title: "Site Profissional", text: "Presença digital que transmite credibilidade e converte visitantes em consultas agendadas." },
  { n: "04", title: "Google Meu Negócio", text: "Seu escritório no mapa para quem busca advogado perto de você. Mais ligações, mais consultas." },
];

const checklist = [
  "Gestão de Google Ads",
  "Social Media (posts + stories)",
  "Criação e manutenção de site",
  "Otimização de Google Meu Negócio",
  "Relatório mensal de resultados",
  "Estratégia 100% dentro da OAB",
];

const depoimentos = [
  { quote: "Em 45 dias com a Drastikos, começou a gerar em média 3 novos clientes por semana. E só de clientes que nunca me conheciam antes.", name: "Dr. Rafael M.", area: "Direito Trabalhista · SP", initial: "R" },
  { quote: "Tinha medo de fazer marketing e infringir a OAB. A Drastikos cuidou de tudo dentro do Provimento 205/21. Hoje tenho Instagram ativo e clientes chegando.", name: "Dra. Ana L.", area: "Direito de Família · SP", initial: "A" },
  { quote: "Aumentei meus honorários, porque agora o cliente já chega me vendo como especialista. A qualidade dos casos mudou completamente.", name: "Dr. Carlos V.", area: "Direito Tributário · SP", initial: "C" },
];

const comparativo = [
  ["Origem dos clientes", "Só indicações e sorte", "Google, Instagram e Maps"],
  ["Previsibilidade", "Oscila todo mês", "Fluxo constante de leads"],
  ["Percepção de valor", "\"O advogado baratinho\"", "\"O especialista no meu problema\""],
  ["Honorários", "Negociados pra baixo", "Pro-labore + êxito com autoridade"],
  ["Conformidade OAB", "Medo de infringir", "100% dentro do Provimento 205/21"],
  ["Custo de marketing", "Não faz ou gasta errado", "Time completo por R$199/mês"],
];

// Wave divider SVG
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

// Editorial section with photo + text alternating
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
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        <div
          ref={ref}
          className={`grid lg:grid-cols-2 gap-5 sm:gap-8 lg:gap-16 items-center opacity-0 translate-y-6 transition-all duration-700 ${reverse ? "lg:[&>*:first-child]:order-2" : ""}`}
        >
          <div className="group relative rounded-xl lg:rounded-2xl overflow-hidden shadow-card">
            <div className="aspect-[16/10] sm:aspect-[16/9] lg:aspect-[4/3] relative">
              <OptimizedImage
                src={image}
                alt={alt}
                placeholderColor="hsl(0 0% 90%)"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                containerClassName="w-full h-full"
              />
              <div
                className="absolute inset-0 mix-blend-multiply opacity-80 group-hover:opacity-0 transition-opacity duration-700"
                style={{ background: "hsl(174 72% 40%)" }}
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

const Advogados = () => {
  const handleHeroCTA = () => {
    window.open(waLink("Olá! Quero escalar meu escritório com a Drastikos."), "_blank");
  };
  const handlePlanCTA = () => {
    window.open(waLink("Olá! Tenho interesse no plano de R$199 para advogados."), "_blank");
  };
  const handleFinalCTA = () => {
    window.open(waLink("Olá! Quero um diagnóstico gratuito para meu escritório."), "_blank");
  };

  const scrollToSolution = () => {
    document.getElementById("solucao")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="min-h-screen bg-background">
      <SEO
        title="Marketing Digital para Advogados | Drastikos"
        description="Capte clientes qualificados para o seu escritório com tráfego pago, Google Meu Negócio e estratégias 100% dentro do Provimento 205/21 da OAB."
        path="/advogados"
      />

      <Header />

      {/* ===== HERO — Diagonal Split ===== */}
      <section className="relative pt-20 lg:pt-28 min-h-[88vh] sm:min-h-[90vh] lg:min-h-[90vh] flex items-center overflow-hidden bg-foreground">
        {/* Right photo half with duotone teal */}
        <div
          className="absolute inset-0 hidden lg:block"
          style={{ clipPath: "polygon(55% 0, 100% 0, 100% 100%, 45% 100%)" }}
        >
          <OptimizedImage
            src={imgEscritorio}
            alt="Escritório de advocacia moderno"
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

        {/* Mobile background */}
        <div className="absolute inset-0 lg:hidden">
          <OptimizedImage
            src={imgEscritorio}
            alt=""
            priority
            placeholderColor="hsl(0 0% 5%)"
            className="w-full h-full object-cover grayscale"
            containerClassName="w-full h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-foreground/90 via-foreground/85 to-foreground/95" />
        </div>

        <div className="container mx-auto px-5 sm:px-6 lg:px-8 relative z-10 py-5 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-5 lg:gap-10 items-center">
            {/* Left text */}
            <div className="text-background">
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 lg:px-4 lg:py-2 rounded-full glass-dark text-white/80 text-[10px] lg:text-xs font-medium mb-4 lg:mb-6 uppercase tracking-widest">
                <Scale className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-accent" />
                <span className="hidden sm:inline">Marketing Jurídico Ético · OAB 205/21</span>
                <span className="sm:hidden">Ético · OAB 205/21</span>
              </div>
              <h1 className="text-[30px] leading-[1.1] sm:text-5xl lg:text-6xl font-bold mb-3 lg:mb-5 text-white">
                Seu escritório no <span className="text-accent">topo do Google</span>. Todos os dias.
              </h1>
              <p className="text-[15px] sm:text-base lg:text-lg text-white/75 max-w-xl mb-5 lg:mb-8 leading-relaxed">
                Enquanto você está no tribunal, a Drastikos atrai causas de alto valor — 100% dentro do Provimento 205/21 da OAB.
              </p>

              <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-4">
                <Button
                  size="lg"
                  onClick={handleHeroCTA}
                  className="gradient-cta text-white border-0 shadow-ignition px-6 lg:px-8 py-5 lg:py-6 text-[15px] lg:text-base font-semibold rounded-full"
                >
                  <MessageCircle className="w-5 h-5 mr-1" />
                  Quero escalar meu escritório
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={scrollToSolution}
                  className="bg-transparent border-white/30 text-white hover:bg-white/10 hover:text-white px-6 lg:px-8 py-5 lg:py-6 text-[15px] lg:text-base font-semibold rounded-full"
                >
                  Ver como funciona
                  <ChevronDown className="w-5 h-5 ml-1" />
                </Button>
              </div>

              {/* Mobile compact stats inline */}
              <div className="lg:hidden grid grid-cols-3 gap-3 mt-6 pt-5 border-t border-white/10">
                {[
                  { stat: "3×", label: "mais leads" },
                  { stat: "R$199", label: "/mês" },
                  { stat: "30d", label: "p/ resultados" },
                ].map((s) => (
                  <div key={s.stat}>
                    <div className="text-xl font-bold gradient-text leading-none">{s.stat}</div>
                    <div className="text-[11px] text-white/60 mt-1 leading-tight">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right stats card — desktop only */}
            <div className="hidden lg:block lg:justify-self-end w-full max-w-md">
              <div className="glass-dark rounded-2xl p-6 sm:p-8 border border-white/10 shadow-glow">
                <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-6">
                  Resultados que entregamos
                </p>
                <div className="space-y-6">
                  {[
                    { stat: "3×", label: "aumento médio em leads qualificados" },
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

      {/* ===== DORES ===== */}
      <section className="py-8 sm:py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="text-center mb-7 sm:mb-12 lg:mb-16">
            <span className="inline-block text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-accent mb-2 sm:mb-3">
              Você se identifica?
            </span>
            <h2 className="text-[22px] leading-snug sm:text-3xl lg:text-5xl font-bold text-foreground max-w-3xl mx-auto lg:leading-tight">
              O escritório que não aparece no Google, não existe.
            </h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5 lg:gap-6">
            {dores.map((d) => (
              <div
                key={d.title}
                className="bg-card border border-border rounded-xl lg:rounded-2xl p-3.5 sm:p-6 lg:p-7 hover:border-accent/50 hover:shadow-card transition-all duration-300"
              >
                <div className="text-2xl sm:text-3xl mb-2 sm:mb-4">{d.icon}</div>
                <h3 className="text-[14px] sm:text-base lg:text-lg font-bold text-foreground mb-1.5 sm:mb-2 leading-snug">{d.title}</h3>
                <p className="text-[12.5px] sm:text-sm text-muted-foreground leading-relaxed">{d.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial alternating sections with real photos */}
      <EditorialSection
        image={imgBiblioteca}
        alt="Biblioteca jurídica"
        eyebrow="Autoridade que converte"
        title="Posicionamento que faz o cliente escolher você antes de comparar preço."
        text="Cada peça de conteúdo é desenhada para mostrar sua expertise sem violar uma vírgula do Código de Ética. O resultado: clientes que chegam já te reconhecendo como especialista."
        bullets={[
          "Conteúdo revisado dentro do Provimento 205/21",
          "Linha editorial alinhada à sua área de atuação",
          "Tom profissional e humano, sem sensacionalismo",
        ]}
      />

      <EditorialSection
        image={imgReuniao}
        alt="Reunião com cliente"
        eyebrow="Captação previsível"
        title="Pare de depender só de indicação. Tenha um fluxo diário de novos casos."
        text="Combinamos Google Ads, SEO local e Google Meu Negócio para colocar você na frente de quem está procurando exatamente o serviço que você oferece — no momento da decisão."
        bullets={[
          "Anúncios segmentados por área e cidade",
          "Otimização contínua do Google Meu Negócio",
          "Funil de WhatsApp para qualificar antes da consulta",
        ]}
        reverse
      />

      <WaveDivider flip color="hsl(var(--muted))" />

      {/* ===== SOLUÇÃO + PREÇO ===== */}
      <section id="solucao" className="py-8 sm:py-16 lg:py-24 bg-muted scroll-mt-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-7 sm:gap-10 lg:gap-16">
            {/* Left */}
            <div>
              <span className="inline-block text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-accent mb-2 sm:mb-3">
                A solução Drastikos
              </span>
              <h2 className="text-[22px] leading-snug sm:text-3xl lg:text-5xl font-bold text-foreground lg:leading-tight mb-3 sm:mb-4">
                Um time completo de marketing trabalhando pelo seu escritório.
              </h2>
              <p className="text-[15px] sm:text-base lg:text-lg text-muted-foreground mb-6 lg:mb-10 leading-relaxed">
                Você foca no direito. A gente atrai, qualifica e converte os melhores clientes para o seu perfil.
              </p>
              <div className="space-y-4 sm:space-y-6">
                {solucoes.map((s) => (
                  <div key={s.n} className="flex gap-3 sm:gap-5">
                    <span className="text-lg sm:text-2xl font-bold gradient-text shrink-0 w-8 sm:w-12">{s.n}</span>
                    <div>
                      <h4 className="text-[15px] sm:text-base lg:text-lg font-bold text-foreground mb-0.5 sm:mb-1">{s.title}</h4>
                      <p className="text-[13px] sm:text-sm text-muted-foreground leading-relaxed">{s.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right pricing card */}
            <div className="lg:sticky lg:top-28 lg:self-start">
              <div className="bg-card rounded-xl lg:rounded-2xl p-5 sm:p-8 lg:p-10 border-2 border-accent shadow-glow">
                <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-accent mb-2 sm:mb-3">
                  Investimento mensal
                </p>
                <div className="flex items-baseline gap-2 mb-1 sm:mb-2">
                  <span className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground">R$199</span>
                  <span className="text-base sm:text-lg text-muted-foreground">/mês</span>
                </div>
                <p className="text-[13px] sm:text-base text-muted-foreground mb-5 sm:mb-8">Time completo de marketing jurídico</p>

                <ul className="space-y-2 sm:space-y-3 mb-5 sm:mb-8">
                  {checklist.map((c) => (
                    <li key={c} className="flex items-start gap-2.5 sm:gap-3">
                      <Check className="w-4 h-4 sm:w-5 sm:h-5 text-accent mt-0.5 shrink-0" />
                      <span className="text-foreground/85 text-[14px] sm:text-base">{c}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  size="lg"
                  onClick={handlePlanCTA}
                  className="w-full gradient-cta text-white border-0 shadow-ignition py-5 sm:py-6 text-[15px] sm:text-base font-semibold rounded-full"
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
      <section className="py-8 sm:py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="text-center mb-6 sm:mb-12 lg:mb-16 px-2">
            <span className="inline-block text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-accent mb-2 sm:mb-3">
              Quem já escalonou
            </span>
            <h2 className="text-[22px] leading-snug sm:text-3xl lg:text-5xl font-bold text-foreground max-w-3xl mx-auto lg:leading-tight">
              Advogados que saíram da espera para a estratégia.
            </h2>
          </div>
          {/* Mobile: scroll horizontal — Desktop: grid */}
          <div className="flex md:hidden gap-3 overflow-x-auto snap-x snap-mandatory pb-4 -mx-4 px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {depoimentos.map((d) => (
              <div
                key={d.name}
                className="bg-card border border-border rounded-xl p-5 flex flex-col shrink-0 w-[82%] snap-center"
              >
                <span className="font-serif text-4xl text-accent leading-none mb-1" aria-hidden>“</span>
                <p className="italic text-foreground/85 text-[14px] leading-relaxed mb-4 flex-1">{d.quote}</p>
                <div className="flex items-center gap-2.5 pt-3 border-t border-border">
                  <div className="w-9 h-9 rounded-full gradient-cta text-white font-bold flex items-center justify-center text-sm">
                    {d.initial}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-[13px] leading-tight">{d.name}</p>
                    <p className="text-[11px] text-muted-foreground">{d.area}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="hidden md:grid md:grid-cols-3 gap-6 sm:gap-8">
            {depoimentos.map((d) => (
              <div
                key={d.name}
                className="bg-card border border-border rounded-2xl p-7 sm:p-8 hover:shadow-card transition-all duration-300 flex flex-col"
              >
                <span className="font-serif text-6xl text-accent leading-none mb-2" aria-hidden>“</span>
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

      {/* ===== TABELA COMPARATIVA ===== */}
      <section className="py-8 sm:py-16 lg:py-24 bg-muted">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <div className="text-center mb-7 sm:mb-12 lg:mb-16">
            <span className="inline-block text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-accent mb-2 sm:mb-3">
              Por que a Drastikos?
            </span>
            <h2 className="text-[22px] leading-snug sm:text-3xl lg:text-5xl font-bold text-foreground lg:leading-tight mb-3 sm:mb-4">
              Advocacia reativa vs. escritório estratégico.
            </h2>
            <p className="text-[14px] sm:text-base lg:text-lg text-muted-foreground max-w-2xl mx-auto">
              A diferença entre esperar o telefone tocar e ter clientes chegando todos os dias.
            </p>
          </div>

          {/* Mobile: lista de cards comparativos */}
          <div className="md:hidden space-y-3">
            {comparativo.map(([crit, sem, com]) => (
              <div key={crit} className="bg-card rounded-xl border border-border p-4">
                <p className="text-[13px] font-bold text-foreground mb-2.5">{crit}</p>
                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-lg bg-destructive/5 p-2.5">
                    <p className="text-[10px] uppercase tracking-wide text-destructive/70 font-semibold mb-0.5">Sem</p>
                    <p className="text-[12px] text-destructive/90 leading-snug">{sem}</p>
                  </div>
                  <div className="rounded-lg bg-accent/5 p-2.5">
                    <p className="text-[10px] uppercase tracking-wide text-accent/80 font-semibold mb-0.5">Com</p>
                    <p className="text-[12px] text-accent font-medium leading-snug">{com}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop: tabela */}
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
      <section className="relative py-10 sm:py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <OptimizedImage
            src={imgReuniao}
            alt=""
            placeholderColor="hsl(0 0% 5%)"
            className="w-full h-full object-cover"
            containerClassName="w-full h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-foreground/95 via-foreground/85 to-accent/70" />
        </div>

        <div className="container mx-auto px-5 sm:px-6 lg:px-8 relative z-10 text-center max-w-3xl">
          <h2 className="text-[24px] leading-snug sm:text-3xl lg:text-5xl font-bold text-white lg:leading-tight mb-3 sm:mb-5">
            Pronto para ter <span className="text-accent">causas chegando todo dia?</span>
          </h2>
          <p className="text-[14px] sm:text-base lg:text-lg text-white/80 mb-6 sm:mb-10 max-w-2xl mx-auto">
            Fale agora com um estrategista Drastikos e receba um diagnóstico gratuito do seu escritório.
          </p>
          <Button
            size="lg"
            onClick={handleFinalCTA}
            className="bg-[#25D366] hover:bg-[#1fbb59] text-white border-0 shadow-ignition px-6 sm:px-10 py-5 sm:py-7 text-[15px] sm:text-lg font-semibold rounded-full group"
          >
            <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 mr-2" />
            Falar com estrategista agora
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-1 group-hover:translate-x-1 transition-transform" />
          </Button>
          <p className="text-[12px] sm:text-sm text-white/60 mt-4 sm:mt-6">
            Sem compromisso · Diagnóstico gratuito · Resposta em minutos
          </p>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="bg-foreground text-white py-6 sm:py-16 pb-24 lg:pb-16">
        <div className="container mx-auto px-5 sm:px-6 lg:px-8 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-6 sm:gap-8 items-center">
            <div>
              <img src={logoWhite} alt="Drastikos" className="h-9 sm:h-10 mb-3 sm:mb-4" />
              <p className="text-[12px] sm:text-sm text-white/60 leading-relaxed">
                Av. Brig. Luís Antônio, 2367 Sala 911 · Jardim Paulista · SP
                <br />
                CNPJ: 62.322.124/0001-40
              </p>
            </div>
            <div className="md:text-right">
              <p className="text-accent font-semibold text-[13px] sm:text-base">
                Estratégias validadas pelo Provimento 205/21 OAB
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* ===== STICKY MOBILE CTA ===== */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 px-4 pb-[max(env(safe-area-inset-bottom),12px)] pt-3 bg-gradient-to-t from-background via-background/95 to-transparent pointer-events-none">
        <Button
          onClick={handleFinalCTA}
          className="pointer-events-auto w-full bg-[#25D366] hover:bg-[#1fbb59] text-white border-0 shadow-ignition py-5 text-[15px] font-semibold rounded-full"
        >
          <MessageCircle className="w-5 h-5 mr-2" />
          Falar com Especialista
        </Button>
      </div>

      <PromoPopup />
    </main>
  );
};

export default Advogados;
