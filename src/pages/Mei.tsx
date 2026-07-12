import CTASection from "@/components/CTASection";
import NumerosResultadosSection from "@/components/NumerosResultadosSection";
import ComparisonSection from "@/components/ComparisonSection";
import { useEffect, useRef, lazy, Suspense } from "react";
import { ArrowRight, Check, MessageCircle, ChevronDown, Sparkles, X, Instagram, MapPin, Bot, TrendingUp, Wallet, Target } from "lucide-react";
import SEO from "@/components/SEO";
import Header from "@/components/Header";
const PromoPopup = lazy(() => import("@/components/PromoPopup"));
import WhatsAppButton from "@/components/WhatsAppButton";

const WHATSAPP_BASE = "https://wa.me/5511965439284";
const waLink = (msg: string) => `${WHATSAPP_BASE}?text=${encodeURIComponent(msg)}`;

const C = {
  cream: "#f8f5ef",
  cream2: "#f1ede6",
  ink: "#1b1713",
  ink2: "#2d2820",
  mute: "#7c7265",
  border: "#ddd6ca",
  teal: "#2DD4BF",
  tealDark: "#0d9e8a",
  tealSoft: "rgba(13,158,138,0.10)",
};

import heroTeam from "@/assets/mei/hero-team.jpg";
import meiProfissional from "@/assets/mei/profissional-moderno.jpg";
const HERO_IMG = heroTeam;
const TRANSF_IMG = "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1400&q=80";
const CTA_IMG = "https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=1600&q=80";

const dores = [
  "Você trabalha o dia inteiro e sente que está sempre apagando incêndio.",
  "Depende quase 100% de indicação — e quando ela some, a agenda esvazia.",
  "Responde cliente no WhatsApp a noite toda e mesmo assim perde vendas.",
  "Seu Instagram parece amador e afasta clientes de maior valor.",
  "Não aparece no Google quando alguém procura seu serviço na região.",
  "Cobra pouco porque não tem como mostrar o valor do que entrega.",
];

const solucoes = [
  { icon: Instagram, t: "Instagram Profissional", d: "Bio, identidade visual e conteúdo que transmitem autoridade em 3 segundos." },
  { icon: Target, t: "Tráfego Pago Local", d: "Anúncios para pessoas realmente interessadas no seu serviço, na sua região." },
  { icon: MapPin, t: "Google Meu Negócio", d: "Apareça no topo quando alguém pesquisar seu serviço perto de você." },
  { icon: Bot, t: "Automação no WhatsApp", d: "Mensagens automáticas, qualificação e follow-up enquanto você trabalha." },
  { icon: Wallet, t: "Organização Financeira", d: "Precificação correta, separação PF/PJ e controle real do que entra." },
  { icon: TrendingUp, t: "Estratégia de Crescimento", d: "Plano para sair da sobrevivência e construir uma operação previsível." },
  { icon: Sparkles, t: "Branding Profissional", d: "Sua marca deixando de parecer pequena para parecer empresa de verdade." },
  { icon: Check, t: "CRM e Retenção", d: "Clientes antigos voltando constantemente, sem você precisar correr atrás." },
];

const antes = [
  "Indicação aleatória",
  "WhatsApp bagunçado",
  "Instagram sem estratégia",
  "Agenda instável",
  "Desconto o tempo todo",
  "“Faz de tudo um pouco”",
];

const depois = [
  "Fluxo previsível",
  "Atendimento automatizado",
  "Marca forte e desejada",
  "Agenda organizada",
  "Valor percebido alto",
  "Especialista reconhecido",
];

const nichos = [
  "Estética", "Arquitetura", "Barbearia", "Manicure", "Personal Trainer",
  "Dentistas", "Eletricistas", "Marceneiros", "Designers", "Social Media",
  "Fotógrafos", "Mecânicos", "Consultores", "Infoprodutores", "Prestadores de serviço",
];

const depoimentos = [
  { quote: "Saí do MEI engessado e hoje tenho fila de espera. A diferença é parecer profissional. E quero agradecer ao Fernando que fez um ótimo atendimento e super indico a Drastikos, podem contratar sem medo.", name: "Rafael S.", area: "Personal Trainer" },
  { quote: "Tráfego pago é caro, mas estou muito satisfeito com a Drastikos e vou continuar renovando meu contrato enquanto tiver chegando cliente. Agradeço pela paciência e deixo minha satisfação pelo trabalho entregue até agora.", name: "Bruno Lima D.", area: "Eletricista" },
  { quote: "Recebo no meu Instagram e no meu WhatsApp pelo menos 5 clientes por dia, nunca imaginei que seria possível. O que mais gostei foi o site, espetacular. Parabéns Drastikos!", name: "Diego Conceição Alcantara", area: "Fotógrafos" },
];

const checklist = [
  "Orientação de Google ADS (Tráfego Pago)",
  "Social Media (posts + stories)",
  "Criação e Otimização de Sites",
  "Otimização de Google Meu Negócio",
  "Relatório mensal de resultados",
  "Estratégia validada para o seu nicho",
];

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const els = ref.current?.querySelectorAll<HTMLElement>("[data-reveal]");
    if (!els) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("opacity-100", "translate-y-0");
          e.target.classList.remove("opacity-0", "translate-y-4");
          io.unobserve(e.target);
        }
      }),
      { threshold: 0.12 }
    );
    els.forEach((el) => {
      el.classList.add("opacity-0", "translate-y-4", "transition-all", "duration-700", "ease-out");
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return ref;
}

const Wave = ({ flip = false, color = C.cream2 }: { flip?: boolean; color?: string }) => (
  <div style={{ transform: flip ? "rotate(180deg)" : undefined, lineHeight: 0 }} aria-hidden>
    <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="w-full h-12 sm:h-16 block">
      <path d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,80 L0,80 Z" fill={color} />
    </svg>
  </div>
);

const Mei = () => {
  const ref = useReveal();
  const orgRadius = "24px 4px 24px 4px";

  return (
    <main ref={ref} className="min-h-screen" style={{ backgroundColor: C.cream, color: C.ink, fontFamily: "'DM Sans', system-ui, sans-serif" }}>
      <SEO
        title="Marketing e Automação para MEIs | Drastikos"
        description="Transforme seu MEI em uma marca forte, organizada e lucrativa. Tráfego, Instagram, Google e automação no WhatsApp para microempreendedores que querem crescer."
        path="/mei"
        jsonLd={{"@context": "https://schema.org", "@type": "Service", "name": "Marketing e Automa\u00e7\u00e3o para MEIs", "description": "Presen\u00e7a digital profissional, tr\u00e1fego, Instagram, Google e automa\u00e7\u00e3o de WhatsApp para MEIs.", "provider": {"@type": "Organization", "name": "Drastikos", "url": "https://drastikos-meteor-growth.lovable.app"}, "areaServed": {"@type": "Country", "name": "Brasil"}, "url": "https://drastikos-meteor-growth.lovable.app/mei"}}
      />

      <style>{`
        .font-display{font-family:'Cormorant Garamond', Georgia, serif;}
        .img-soft{filter:saturate(0.95) contrast(1.03);}
        .img-soft-wrap{position:relative; overflow:hidden;}
        .img-soft-wrap::after{content:""; position:absolute; inset:0; background:${C.tealSoft}; transition:opacity .5s ease; pointer-events:none;}
        .img-soft-wrap:hover::after{opacity:0;}
        .img-soft-wrap img{transition:transform .8s ease;}
        .img-soft-wrap:hover img{transform:scale(1.04);}
        .card-lift{transition:transform .35s ease, box-shadow .35s ease, border-color .35s ease;}
        .card-lift:hover{transform:translateY(-4px); box-shadow:0 20px 40px -20px rgba(13,158,138,.18); border-color:${C.teal};}
        .top-line{position:relative;}
        .top-line::before{content:""; position:absolute; left:0; right:0; top:0; height:3px; background:${C.teal}; transform:scaleX(0); transform-origin:left; transition:transform .35s ease;}
        .top-line:hover::before{transform:scaleX(1);}
        .radial-cta{background: radial-gradient(80% 60% at 50% 40%, rgba(45,212,191,.18), transparent 60%), ${C.cream};}
        .chip{display:inline-flex; align-items:center; padding:.55rem 1rem; border-radius:9999px; font-size:.78rem; border:1px solid ${C.border}; background:#fff; color:${C.ink2}; transition:all .25s ease;}
        .chip:hover{border-color:${C.teal}; color:${C.tealDark}; transform:translateY(-2px);}
      `}</style>

      <Header />

      {/* HERO */}
      <section className="pt-28 pb-20 sm:pt-36 sm:pb-28">
        <div className="container mx-auto px-6 sm:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div data-reveal>
            <span className="inline-block text-[11px] tracking-[0.18em] uppercase font-medium px-3 py-1.5 rounded-full" style={{ background: C.tealSoft, color: C.tealDark }}>
              MEI Inteligente • Crescimento Acelerado
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05] mt-6" style={{ color: C.ink }}>
              Sua empresa não precisa parecer pequena
              <span className="block italic mt-2" style={{ color: C.tealDark }}>só porque começou como MEI.</span>
            </h1>

            <div className="mt-5 inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#1b1713] border border-[#C6A86A]/40 shadow-md">
              <span className="text-[10px] sm:text-xs uppercase tracking-[0.2em] text-white/80 font-medium">
                Marketing especialista para
              </span>
              <span className="w-px h-3 bg-[#C6A86A]/60" aria-hidden />
              <span className="text-[13px] sm:text-sm font-bold text-[#C6A86A]">
                MEIs
              </span>
            </div>
            <p className="mt-6 text-base sm:text-lg leading-relaxed max-w-xl" style={{ color: C.mute }}>
              A Drastikos ajuda microempreendedores a transformarem serviços simples em marcas fortes, organizadas e lucrativas — com marketing, automação e gestão de verdade.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={waLink("Olá! Quero uma consultoria para profissionalizar meu MEI com a Drastikos.")} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full text-sm font-semibold shadow-lg"
                style={{ background: C.tealDark, color: "#fff", boxShadow: "0 14px 30px -12px rgba(13,158,138,.55)" }}>
                <MessageCircle className="w-4 h-4" /> Quero atrair mais clientes/pacientes.
              </a>
              <a href="#solucoes" className="inline-flex items-center gap-2 px-7 py-4 rounded-full text-sm font-medium border"
                style={{ borderColor: C.border, color: C.ink }}>
                Ver estratégia <ChevronDown className="w-4 h-4" />
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-xs uppercase tracking-wider" style={{ color: C.mute }}>
              <span>• Sem fidelidade</span>
              <span>• Estratégia local</span>
              <span>• Resultado previsível</span>
            </div>
          </div>

          <div data-reveal className="relative">
            <div className="img-soft-wrap shadow-2xl" style={{ borderRadius: orgRadius }}>
              <img src={HERO_IMG} alt="MEI profissional crescendo com marketing digital" className="img-soft w-full h-[460px] sm:h-[560px] object-cover" loading="eager" />
            </div>
            <div className="absolute -bottom-8 -left-4 sm:-left-10 max-w-[280px] p-5 shadow-xl bg-white" style={{ borderRadius: "16px 4px 16px 4px", border: `1px solid ${C.border}` }}>
              <div className="text-[10px] tracking-[0.2em] uppercase font-semibold mb-3" style={{ color: C.tealDark }}>Resultados Drastikos</div>
              <div className="space-y-3">
                <div>
                  <div className="font-display text-2xl" style={{ color: C.ink }}>+412%</div>
                  <div className="text-xs" style={{ color: C.mute }}>Mais clientes em 90 dias</div>
                </div>
                <div className="h-px" style={{ background: C.border }} />
                <div>
                  <div className="font-display text-2xl" style={{ color: C.ink }}>3x</div>
                  <div className="text-xs" style={{ color: C.mute }}>Ticket médio</div>
                </div>
                <div className="h-px" style={{ background: C.border }} />
                <div>
                  <div className="font-display text-2xl" style={{ color: C.ink }}>30 dias</div>
                  <div className="text-xs" style={{ color: C.mute }}>Para os primeiros leads</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Wave color={C.ink} />

      {/* DOR */}
      <section className="py-10 sm:py-32" style={{ background: C.ink, color: C.cream }}>
        <div className="container mx-auto px-6 sm:px-8">
          <div className="max-w-3xl" data-reveal>
            <span className="inline-block text-[11px] tracking-[0.18em] uppercase font-medium px-3 py-1.5 rounded-full" style={{ background: "rgba(45,212,191,0.12)", color: C.teal }}>
              O diagnóstico
            </span>
            <h2 className="font-display text-3xl sm:text-5xl leading-tight mt-5">
              Sua rotina cheia, mas o faturamento travado?
            </h2>
            <p className="mt-3 text-lg sm:text-xl italic" style={{ color: C.teal }}>
              O problema não é falta de esforço. É falta de posicionamento, marketing e estrutura.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-14">
            {dores.map((d, i) => (
              <div key={i} data-reveal className="p-7 card-lift" style={{ borderRadius: orgRadius, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
                <div className="font-display text-lg leading-snug" style={{ color: C.cream }}>{d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Wave flip color={C.ink} />

      {/* QUEBRA DE PADRÃO */}
      <section className="py-28 sm:py-36">
        <div className="container mx-auto px-6 sm:px-8 text-center max-w-3xl" data-reveal>
          <Sparkles className="w-6 h-6 mx-auto mb-6" style={{ color: C.tealDark }} />
          <h2 className="font-display text-4xl sm:text-6xl leading-[1.05]" style={{ color: C.ink }}>
            O MEI moderno precisa parecer empresa grande.
          </h2>
          <p className="font-display italic text-2xl sm:text-3xl mt-4" style={{ color: C.tealDark }}>
            Quem parece mais profissional vende mais.
          </p>
          <p className="mt-8 text-base" style={{ color: C.mute }}>
            Hoje o cliente pesquisa no Google, Instagram e WhatsApp antes de contratar qualquer serviço.
          </p>

          <div data-reveal className="mt-10 sm:mt-14 overflow-hidden mx-auto max-w-4xl" style={{ borderRadius: 24, border: `1px solid ${C.border}` }}>
            <img
              src={meiProfissional}
              alt="Profissional MEI moderno com aparência de empresa grande"
              loading="lazy"
              className="w-full h-[260px] sm:h-[460px] object-cover"
            />
          </div>
        </div>
      </section>

      {/* SOLUÇÃO */}
      <section id="solucoes" className="py-10 sm:py-32" style={{ background: C.cream2 }}>
        <div className="container mx-auto px-6 sm:px-8">
          <div className="max-w-3xl mx-auto text-center" data-reveal>
            <span className="inline-block text-[11px] tracking-[0.18em] uppercase font-medium px-3 py-1.5 rounded-full" style={{ background: C.tealSoft, color: C.tealDark }}>
              Sistema completo
            </span>
            <h2 className="font-display text-3xl sm:text-5xl leading-tight mt-5" style={{ color: C.ink }}>
              O que a Drastikos faz pelo seu MEI
            </h2>
            <p className="mt-4 text-base sm:text-lg" style={{ color: C.mute }}>
              Marketing, automação e gestão para você sair do básico — sem precisar entender de tecnologia.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-14">
            {solucoes.map((s, i) => {
              const Icon = s.icon;
              return (
                <div key={i} data-reveal className="p-7 bg-white card-lift top-line"
                  style={{ borderRadius: i % 2 === 0 ? "24px 4px 24px 4px" : "4px 24px 4px 24px", border: `1px solid ${C.border}` }}>
                  <Icon className="w-6 h-6 mb-4" style={{ color: C.tealDark }} />
                  <div className="font-display text-lg" style={{ color: C.ink }}>{s.t}</div>
                  <p className="mt-3 text-sm leading-relaxed" style={{ color: C.mute }}>{s.d}</p>
                </div>
              );
            })}
          </div>

          <div data-reveal className="mt-10 p-10 sm:p-14 text-center" style={{ borderRadius: orgRadius, background: C.ink, color: C.cream }}>
            <p className="font-display text-2xl sm:text-3xl leading-snug max-w-3xl mx-auto">
              Pare de depender só de indicação.
              <span className="block italic mt-2" style={{ color: C.teal }}>
                Construa uma máquina previsível de clientes.
              </span>
            </p>
          </div>
        </div>
      </section>

      <NumerosResultadosSection />


      {/* ANTES VS DEPOIS */}
      <section className="py-10 sm:py-32">
        <div className="container mx-auto px-6 sm:px-8">
          <div className="max-w-3xl mx-auto text-center" data-reveal>
            <h2 className="font-display text-3xl sm:text-5xl leading-tight" style={{ color: C.ink }}>
              MEI comum <span className="italic" style={{ color: C.tealDark }}>vs.</span> MEI estratégico
            </h2>
          </div>

          <div className="relative grid md:grid-cols-2 gap-6 mt-14 max-w-5xl mx-auto">
            <div data-reveal className="p-8 sm:p-10" style={{ borderRadius: orgRadius, background: C.cream2, border: `1px solid ${C.border}` }}>
              <div className="text-xs uppercase tracking-[0.18em] font-semibold mb-5" style={{ color: C.mute }}>MEI comum</div>
              <ul className="space-y-3">
                {antes.map((a) => (
                  <li key={a} className="flex items-start gap-3 text-base" style={{ color: C.ink2 }}>
                    <X className="w-5 h-5 mt-0.5 shrink-0" style={{ color: "#b85a4a" }} />
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div data-reveal className="p-8 sm:p-10" style={{ borderRadius: orgRadius, background: "#fff", border: `1px solid ${C.teal}`, boxShadow: "0 30px 60px -30px rgba(13,158,138,.35)" }}>
              <div className="text-xs uppercase tracking-[0.18em] font-semibold mb-5" style={{ color: C.tealDark }}>MEI estratégico Drastikos</div>
              <ul className="space-y-3">
                {depois.map((a) => (
                  <li key={a} className="flex items-start gap-3 text-base font-medium" style={{ color: C.ink }}>
                    <Check className="w-5 h-5 mt-0.5 shrink-0" style={{ color: C.tealDark }} />
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* NICHOS */}
      <section className="py-10 sm:py-28" style={{ background: C.cream2 }}>
        <div className="container mx-auto px-6 sm:px-8">
          <div className="max-w-3xl mx-auto text-center" data-reveal>
            <span className="inline-block text-[11px] tracking-[0.18em] uppercase font-medium px-3 py-1.5 rounded-full" style={{ background: C.tealSoft, color: C.tealDark }}>
              Nichos que mais crescem
            </span>
            <h2 className="font-display text-3xl sm:text-5xl leading-tight mt-5" style={{ color: C.ink }}>
              Trabalhamos com MEIs de praticamente todos os setores.
            </h2>
          </div>
          <div className="mt-12 flex flex-wrap justify-center gap-3 max-w-4xl mx-auto" data-reveal>
            {nichos.map((n) => (
              <span key={n} className="chip">{n}</span>
            ))}
          </div>
        </div>
      </section>

      {/* TRANSFORMAÇÃO + PROVA SOCIAL */}
      <section className="py-10 sm:py-32">
        <div className="container mx-auto px-6 sm:px-8 grid lg:grid-cols-5 gap-12 items-center">
          <div className="lg:col-span-2" data-reveal>
            <div className="img-soft-wrap shadow-xl" style={{ borderRadius: orgRadius }}>
              <img src={TRANSF_IMG} alt="MEI organizado e crescendo" className="img-soft w-full h-[480px] object-cover" loading="lazy" />
            </div>
          </div>
          <div className="lg:col-span-3 space-y-6" data-reveal>
            <div className="text-xs uppercase tracking-[0.2em] font-semibold" style={{ color: C.tealDark }}>Histórias reais</div>
            <h2 className="font-display text-3xl sm:text-4xl leading-tight" style={{ color: C.ink }}>
              MEIs que saíram da sobrevivência — e construíram uma operação de verdade.
            </h2>
            <div className="space-y-5 mt-2">
              {depoimentos.map((d, i) => (
                <div key={i} className="p-6 bg-white" style={{ borderRadius: "16px 4px 16px 4px", border: `1px solid ${C.border}` }}>
                  <div className="text-sm tracking-widest mb-2" style={{ color: C.teal }}>★★★★★</div>
                  <p className="text-base leading-relaxed" style={{ color: C.ink2 }}>"{d.quote}"</p>
                  <div className="mt-3 text-xs" style={{ color: C.mute }}>— {d.name} • {d.area}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ComparisonSection />

      {/* OFERTA */}
      <section id="precos" className="py-10 sm:py-32 scroll-mt-28" style={{ background: "#fff" }}>
        <div className="container mx-auto px-6 sm:px-8">
          <div className="max-w-3xl mx-auto text-center" data-reveal>
            <span className="inline-block text-[11px] tracking-[0.18em] uppercase font-medium px-3 py-1.5 rounded-full" style={{ background: C.tealSoft, color: C.tealDark }}>
              Plano MEI
            </span>
            <h2 className="font-display text-3xl sm:text-5xl leading-tight mt-5" style={{ color: C.ink }}>
              Um time inteiro de marketing — pelo preço de um delivery por semana.
            </h2>
            <p className="mt-5 text-base sm:text-lg" style={{ color: C.mute }}>
              Enquanto você executa seu serviço, a Drastikos cuida de marca, captação, automação e crescimento.
            </p>
          </div>

          <div data-reveal className="mt-14 max-w-xl mx-auto p-8 sm:p-10 relative"
            style={{ borderRadius: orgRadius, background: C.cream, border: `1px solid ${C.teal}`, boxShadow: "0 40px 80px -40px rgba(13,158,138,.45)" }}>
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full text-[10px] font-semibold uppercase tracking-[0.18em]"
              style={{ background: C.tealDark, color: "#fff" }}>Mais escolhido</div>
            <div className="text-xs uppercase tracking-[0.2em] font-semibold" style={{ color: C.tealDark }}>Plano MEI</div>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="font-display text-5xl sm:text-6xl" style={{ color: C.ink }}>​</span>
              <span className="text-sm" style={{ color: C.mute }}> </span>
            </div>
            <ul className="mt-7 space-y-3">
              {checklist.map((c) => (
                <li key={c} className="flex items-start gap-3 text-sm" style={{ color: C.ink2 }}>
                  <Check className="w-4 h-4 mt-0.5 shrink-0" style={{ color: C.tealDark }} />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[8px] sm:text-[10px] leading-snug text-red-600">
              ​
            </p>
            <a href={waLink("Olá! Quero começar agora com o Plano MEI da Drastikos.")} target="_blank" rel="noopener noreferrer"
              className="mt-8 w-full inline-flex items-center justify-center gap-2 py-4 rounded-full text-sm font-semibold"
              style={{ background: C.tealDark, color: "#fff", boxShadow: "0 14px 30px -12px rgba(13,158,138,.55)" }}>
              <MessageCircle className="w-4 h-4" /> Quero profissionalizar meu MEI
            </a>
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="relative py-28 sm:py-36 overflow-hidden">
        <div className="absolute inset-0">
          <img src={CTA_IMG} alt="" className="w-full h-full object-cover opacity-25" loading="lazy" />
          <div className="absolute inset-0 radial-cta" />
        </div>
        <div className="container mx-auto px-6 sm:px-8 relative text-center max-w-3xl" data-reveal>
          <h2 className="font-display text-4xl sm:text-6xl leading-[1.05]" style={{ color: C.ink }}>
            O problema não é o mercado.
          </h2>
          <p className="font-display italic text-2xl sm:text-3xl mt-3" style={{ color: C.tealDark }}>
            O problema é parecer invisível.
          </p>
          <p className="mt-6 text-base sm:text-lg" style={{ color: C.mute }}>
            Receba um diagnóstico gratuito do seu MEI e descubra exatamente o que está travando seu crescimento.
          </p>
          <a href={waLink("Olá! Quero o diagnóstico gratuito do meu MEI com um estrategista da Drastikos.")} target="_blank" rel="noopener noreferrer"
            className="mt-9 inline-flex items-center gap-2 px-8 py-4 rounded-full text-sm font-semibold"
            style={{ background: C.tealDark, color: "#fff", boxShadow: "0 16px 32px -10px rgba(13,158,138,.55)" }}>
            <MessageCircle className="w-4 h-4" /> Falar com estrategista
            <ArrowRight className="w-4 h-4" />
          </a>
          <div className="mt-5 text-xs tracking-wider" style={{ color: C.mute }}>
            Diagnóstico e orçamento gratuito • Resposta rápida
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <CTASection />

      <footer className="py-8 sm:py-16" style={{ background: C.ink, color: C.cream }}>
        <div className="container mx-auto px-6 sm:px-8 grid md:grid-cols-3 gap-10 items-start">
          <div>
            <div className="font-display text-2xl tracking-wide" style={{ color: C.teal }}>DRASTIKOS</div>
            <p className="mt-4 text-sm leading-relaxed" style={{ color: "rgba(248,245,239,0.65)" }}>
              Marketing, automação e crescimento para quem quer sair do básico.
            </p>
          </div>
          <div className="text-sm space-y-1" style={{ color: "rgba(248,245,239,0.75)" }}>
            <div className="text-[11px] uppercase tracking-[0.2em] mb-2" style={{ color: C.teal }}>Endereço</div>
            <div>Av. Brig. Luís Antônio, 2367</div>
            <div>Jardim Paulista • São Paulo</div>
          </div>
          <div className="text-sm" style={{ color: "rgba(248,245,239,0.75)" }}>
            <div className="text-[11px] uppercase tracking-[0.2em] mb-2" style={{ color: C.teal }}>CNPJ</div>
            <div>62.322.124/0001-40</div>
          </div>
        </div>
      </footer>

      <WhatsAppButton />
      <Suspense fallback={null}><PromoPopup /></Suspense>
    </main>
  );
};

export default Mei;
