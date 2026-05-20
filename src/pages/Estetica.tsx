import ComparisonSection from "@/components/ComparisonSection";
import { useEffect, useRef } from "react";
import { ArrowRight, Check, MessageCircle, ChevronDown, Sparkles, X } from "lucide-react";
import SEO from "@/components/SEO";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import PromoPopup from "@/components/PromoPopup";
import WhatsAppButton from "@/components/WhatsAppButton";

const WHATSAPP_BASE = "https://wa.me/5511965439284";
const waLink = (msg: string) => `${WHATSAPP_BASE}?text=${encodeURIComponent(msg)}`;

// Page-scoped palette
const C = {
  cream: "#faf8f4",
  cream2: "#f3efe8",
  ink: "#1a1510",
  ink2: "#2d2820",
  mute: "#7a7060",
  border: "#ddd8ce",
  teal: "#2DD4BF",
  tealDark: "#0d9e8a",
  tealSoft: "rgba(13,158,138,0.12)",
};

const HERO_IMG = "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1400&q=80";
const TRANSF_IMG = "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1400&q=80";
const CTA_IMG = "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1600&q=80";

const dores = [
  "Você atrai pessoas que pedem desconto — não pacientes premium.",
  "Seu Instagram recebe curtidas, mas não agenda procedimentos.",
  "Você vive presa em promoções para conseguir fechar protocolos.",
  "Seu posicionamento não transmite valor, luxo ou exclusividade.",
  "Você domina procedimentos incríveis, mas ninguém percebe isso.",
  "Enquanto você cresce no orgânico, outras clínicas compram atenção todos os dias.",
];

const solucoes = [
  { t: "Google Ads para Estética", d: "Campanhas para quem já procura harmonização, bioestimulador e protocolos premium." },
  { t: "Instagram de Autoridade", d: "Conteúdo editorial premium que vende posicionamento — não desconto." },
  { t: "Landing Pages de Conversão", d: "Páginas sofisticadas desenhadas para fechar protocolos high ticket." },
  { t: "Estratégia High Ticket", d: "Funis e ofertas para protocolos de R$ 5k a R$ 20k." },
  { t: "Google Meu Negócio", d: "Sua clínica em primeiro lugar nas buscas locais por procedimentos premium." },
  { t: "CRM + Automação WhatsApp", d: "Atendimento concierge automatizado da primeira mensagem ao agendamento." },
  { t: "Posicionamento Premium", d: "Identidade visual, copy e percepção de marca de clínica boutique." },
  { t: "Público Classe A", d: "Segmentação cirúrgica para atrair quem paga sem perguntar o preço." },
];

const antes = [
  "Desconto para fechar",
  "Pacientes curiosos",
  "Agenda instável",
  "Depende de indicação",
  "Guerra de preço",
  "Estética genérica",
];

const depois = [
  "Protocolos premium",
  "Pacientes qualificados",
  "Agenda previsível",
  "Autoridade local",
  "Ticket alto",
  "Percepção de luxo",
];

const depoimentos = [
  { quote: "Saímos de uma clínica comum para referência em harmonização facial na região. Hoje os pacientes chegam perguntando como fechar o protocolo.", name: "Amanda R.", area: "Harmonização Facial" },
  { quote: "Em menos de 60 dias começamos a vender protocolos acima de R$ 8 mil.", name: "Fernanda M.", area: "Clínica Estética Premium" },
  { quote: "A Drastikos transformou completamente nosso posicionamento. Hoje atraímos exatamente o público que queríamos.", name: "Juliana C.", area: "Estética Corporal" },
];

const checklist = [
  "Orientação de Google ADS (Tráfego Pago)",
  "Social Media (posts + stories)",
  "Criação e Otimização de Sites",
  "Otimização de Google Meu Negócio",
  "Relatório mensal de resultados",
  "Estratégia 100% dentro da ANVISA",
];

// Reveal-on-scroll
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

const Estetica = () => {
  const ref = useReveal();
  const orgRadius = "24px 4px 24px 4px";

  return (
    <main ref={ref} className="min-h-screen" style={{ backgroundColor: C.cream, color: C.ink, fontFamily: "'DM Sans', system-ui, sans-serif" }}>
      <SEO
        title="Marketing para Clínicas de Estética Premium | Drastikos"
        description="Posicionamento, tráfego e autoridade para clínicas de estética, harmonização facial e protocolos high ticket. Sua agenda lotada de pacientes premium."
        path="/estetica"
      />

      <style>{`
        .font-display{font-family:'Playfair Display', Georgia, serif;}
        .img-soft{filter:saturate(1.05) contrast(1.02);}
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
      `}</style>

      <Header />

      {/* HERO */}
      <section className="pt-20 pb-10 sm:pt-36 sm:pb-28">
        <div className="container mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-8 sm:gap-12 items-center">
          <div data-reveal>
            <span className="inline-block text-[10px] sm:text-[11px] tracking-[0.18em] uppercase font-medium px-3 py-1.5 rounded-full" style={{ background: C.tealSoft, color: C.tealDark }}>
              Estética • Premium • Alta Conversão
            </span>
            <h1 className="font-display text-[30px] sm:text-5xl lg:text-6xl leading-[1.08] mt-4 sm:mt-6" style={{ color: C.ink }}>
              Sua clínica não precisa de mais seguidores.
              <span className="block italic mt-2" style={{ color: C.tealDark }}>Precisa de pacientes dispostos a pagar por transformação.</span>
            </h1>
            <p className="mt-4 sm:mt-6 text-[15px] sm:text-lg leading-relaxed max-w-xl" style={{ color: C.mute }}>
              A maioria das clínicas vive presa em promoções e pacientes que só perguntam preço.
              <span className="hidden sm:inline"> A Drastikos cria posicionamento, tráfego e autoridade para transformar sua clínica em referência no seu bairro ou cidade.</span>
            </p>
            <div className="mt-5 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap gap-3">
              <a href={waLink("Olá! Quero lotar minha clínica de estética com pacientes premium.")} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 sm:py-4 rounded-full text-sm font-semibold shadow-lg"
                style={{ background: C.tealDark, color: "#fff", boxShadow: "0 14px 30px -12px rgba(13,158,138,.55)" }}>
                <MessageCircle className="w-4 h-4" /> Quero meu time agora.
              </a>
              <a href="#solucoes" className="hidden sm:inline-flex items-center gap-2 px-7 py-4 rounded-full text-sm font-medium border"
                style={{ borderColor: C.border, color: C.ink }}>
                Como funciona <ChevronDown className="w-4 h-4" />
              </a>
            </div>

            {/* Inline stats mobile */}
            <div className="lg:hidden grid grid-cols-3 gap-2 mt-6 p-4 rounded-2xl bg-white" style={{ border: `1px solid ${C.border}` }}>
              <div className="text-center">
                <div className="font-display text-lg leading-none" style={{ color: C.ink }}>+412%</div>
                <div className="text-[10px] mt-1 leading-tight" style={{ color: C.mute }}>Leads qualif.</div>
              </div>
              <div className="text-center border-x" style={{ borderColor: C.border }}>
                <div className="font-display text-lg leading-none" style={{ color: C.ink }}>R$5–20k</div>
                <div className="text-[10px] mt-1 leading-tight" style={{ color: C.mute }}>Protocolos</div>
              </div>
              <div className="text-center">
                <div className="font-display text-lg leading-none" style={{ color: C.ink }}>30d</div>
                <div className="text-[10px] mt-1 leading-tight" style={{ color: C.mute }}>1º agend.</div>
              </div>
            </div>

            <div className="hidden sm:flex mt-8 flex-wrap gap-x-6 gap-y-2 text-xs uppercase tracking-wider" style={{ color: C.mute }}>
              <span>• Sem fidelidade</span>
              <span>• Estratégia premium</span>
              <span>• Leads em até 30 dias</span>
            </div>
          </div>

          <div data-reveal className="relative mt-2 lg:mt-0">
            <div className="img-soft-wrap shadow-2xl" style={{ borderRadius: orgRadius }}>
              <img src={HERO_IMG} alt="Clínica de estética premium" className="img-soft w-full h-[260px] sm:h-[460px] lg:h-[560px] object-cover" loading="eager" />
            </div>
            <div className="hidden lg:block absolute -bottom-8 -left-4 sm:-left-10 max-w-[280px] p-5 shadow-xl bg-white" style={{ borderRadius: "16px 4px 16px 4px", border: `1px solid ${C.border}` }}>
              <div className="text-[10px] tracking-[0.2em] uppercase font-semibold mb-3" style={{ color: C.tealDark }}>Resultados Drastikos</div>
              <div className="space-y-3">
                <div>
                  <div className="font-display text-2xl" style={{ color: C.ink }}>+412%</div>
                  <div className="text-xs" style={{ color: C.mute }}>Mais leads qualificados</div>
                </div>
                <div className="h-px" style={{ background: C.border }} />
                <div>
                  <div className="font-display text-2xl" style={{ color: C.ink }}>R$ 5k–20k</div>
                  <div className="text-xs" style={{ color: C.mute }}>Protocolos premium vendidos</div>
                </div>
                <div className="h-px" style={{ background: C.border }} />
                <div>
                  <div className="font-display text-2xl" style={{ color: C.ink }}>30 dias</div>
                  <div className="text-xs" style={{ color: C.mute }}>Para os primeiros agendamentos</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Wave color={C.ink} />

      {/* DOR */}
      <section className="py-12 sm:py-32" style={{ background: C.ink, color: C.cream }}>
        <div className="container mx-auto px-5 sm:px-8">
          <div className="max-w-3xl" data-reveal>
            <span className="inline-block text-[10px] sm:text-[11px] tracking-[0.18em] uppercase font-medium px-3 py-1.5 rounded-full" style={{ background: "rgba(45,212,191,0.12)", color: C.teal }}>
              O diagnóstico
            </span>
            <h2 className="font-display text-[26px] sm:text-5xl leading-tight mt-4 sm:mt-5">
              O problema não é seu procedimento.
            </h2>
            <p className="mt-3 text-base sm:text-xl italic" style={{ color: C.teal }}>
              O problema é que sua clínica parece igual a todas as outras.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5 mt-8 sm:mt-14">
            {dores.map((d, i) => (
              <div key={i} data-reveal className="p-4 sm:p-7 card-lift" style={{ borderRadius: orgRadius, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
                <div className="font-display text-[13px] sm:text-lg leading-snug" style={{ color: C.cream }}>{d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Wave flip color={C.ink} />

      {/* QUEBRA DE PADRÃO */}
      <section className="py-14 sm:py-36">
        <div className="container mx-auto px-5 sm:px-8 text-center max-w-3xl" data-reveal>
          <Sparkles className="w-6 h-6 mx-auto mb-4 sm:mb-6" style={{ color: C.tealDark }} />
          <h2 className="font-display text-[28px] sm:text-6xl leading-[1.08]" style={{ color: C.ink }}>
            Clínicas premium não vendem sessões.
          </h2>
          <p className="font-display italic text-lg sm:text-3xl mt-3 sm:mt-4" style={{ color: C.tealDark }}>
            Elas vendem desejo, transformação e status.
          </p>
          <p className="mt-5 sm:mt-8 text-sm sm:text-base" style={{ color: C.mute }}>
            A Drastikos transforma clínicas invisíveis em referências locais.
          </p>
        </div>
      </section>

      {/* SOLUÇÃO */}
      <section id="solucoes" className="py-12 sm:py-32" style={{ background: C.cream2 }}>
        <div className="container mx-auto px-5 sm:px-8">
          <div className="max-w-3xl mx-auto text-center" data-reveal>
            <span className="inline-block text-[10px] sm:text-[11px] tracking-[0.18em] uppercase font-medium px-3 py-1.5 rounded-full" style={{ background: C.tealSoft, color: C.tealDark }}>
              Sistema completo
            </span>
            <h2 className="font-display text-[26px] sm:text-5xl leading-tight mt-4 sm:mt-5" style={{ color: C.ink }}>
              O que a Drastikos faz pela sua clínica
            </h2>
            <p className="mt-3 sm:mt-4 text-sm sm:text-lg" style={{ color: C.mute }}>
              Um sistema completo de crescimento para estética premium.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 mt-8 sm:mt-14">
            {solucoes.map((s, i) => (
              <div key={i} data-reveal className="p-4 sm:p-7 bg-white card-lift top-line"
                style={{ borderRadius: i % 2 === 0 ? "20px 4px 20px 4px" : "4px 20px 4px 20px", border: `1px solid ${C.border}` }}>
                <div className="font-display text-[14px] sm:text-lg leading-snug" style={{ color: C.ink }}>{s.t}</div>
                <p className="mt-2 sm:mt-3 text-[12px] sm:text-sm leading-relaxed" style={{ color: C.mute }}>{s.d}</p>
              </div>
            ))}
          </div>

          <div data-reveal className="mt-8 sm:mt-10 p-6 sm:p-14 text-center" style={{ borderRadius: orgRadius, background: C.ink, color: C.cream }}>
            <p className="font-display text-lg sm:text-3xl leading-snug max-w-3xl mx-auto">
              Você não precisa viralizar.
              <span className="block italic mt-2" style={{ color: C.teal }}>
                Você precisa aparecer para quem já está procurando o seu procedimento.
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* ANTES VS DEPOIS */}
      <section className="py-12 sm:py-32">
        <div className="container mx-auto px-5 sm:px-8">
          <div className="max-w-3xl mx-auto text-center" data-reveal>
            <h2 className="font-display text-[26px] sm:text-5xl leading-tight" style={{ color: C.ink }}>
              Antes da Drastikos <span className="italic" style={{ color: C.tealDark }}>vs.</span> Depois
            </h2>
          </div>

          <div className="relative grid grid-cols-2 md:grid-cols-2 gap-3 sm:gap-6 mt-8 sm:mt-14 max-w-5xl mx-auto">
            <div data-reveal className="p-4 sm:p-10" style={{ borderRadius: orgRadius, background: C.cream2, border: `1px solid ${C.border}` }}>
              <div className="text-[10px] sm:text-xs uppercase tracking-[0.18em] font-semibold mb-3 sm:mb-5" style={{ color: C.mute }}>Clínica comum</div>
              <ul className="space-y-2 sm:space-y-3">
                {antes.map((a) => (
                  <li key={a} className="flex items-start gap-2 sm:gap-3 text-[13px] sm:text-base" style={{ color: C.ink2 }}>
                    <X className="w-4 h-4 sm:w-5 sm:h-5 mt-0.5 shrink-0" style={{ color: "#b85a4a" }} />
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div data-reveal className="p-4 sm:p-10" style={{ borderRadius: orgRadius, background: "#fff", border: `1px solid ${C.teal}`, boxShadow: "0 30px 60px -30px rgba(13,158,138,.35)" }}>
              <div className="text-[10px] sm:text-xs uppercase tracking-[0.18em] font-semibold mb-3 sm:mb-5" style={{ color: C.tealDark }}>Posicionada</div>
              <ul className="space-y-2 sm:space-y-3">
                {depois.map((a) => (
                  <li key={a} className="flex items-start gap-2 sm:gap-3 text-[13px] sm:text-base font-medium" style={{ color: C.ink }}>
                    <Check className="w-4 h-4 sm:w-5 sm:h-5 mt-0.5 shrink-0" style={{ color: C.tealDark }} />
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* TRANSFORMAÇÃO IMG + PROVA SOCIAL */}
      <section className="py-12 sm:py-32" style={{ background: C.cream2 }}>
        <div className="container mx-auto px-5 sm:px-8 grid lg:grid-cols-5 gap-8 lg:gap-12 items-center">
          <div className="hidden lg:block lg:col-span-2" data-reveal>
            <div className="img-soft-wrap shadow-xl" style={{ borderRadius: orgRadius }}>
              <img src={TRANSF_IMG} alt="Transformação estética premium" className="img-soft w-full h-[480px] object-cover" loading="lazy" />
            </div>
          </div>
          <div className="lg:col-span-3 space-y-5 sm:space-y-6" data-reveal>
            <div className="text-[10px] sm:text-xs uppercase tracking-[0.2em] font-semibold" style={{ color: C.tealDark }}>Histórias reais</div>
            <h2 className="font-display text-[24px] sm:text-4xl leading-tight" style={{ color: C.ink }}>
              Clínicas que pararam de competir por preço — e passaram a ditar valor.
            </h2>

            {/* Mobile carousel */}
            <div className="lg:hidden -mx-5 px-5 flex gap-3 overflow-x-auto snap-x snap-mandatory pb-2" style={{ scrollbarWidth: "none" }}>
              {depoimentos.map((d, i) => (
                <div key={i} className="snap-center shrink-0 w-[82%] p-5 bg-white" style={{ borderRadius: "16px 4px 16px 4px", border: `1px solid ${C.border}` }}>
                  <div className="text-xs tracking-widest mb-2" style={{ color: C.teal }}>★★★★★</div>
                  <p className="text-[14px] leading-relaxed" style={{ color: C.ink2 }}>"{d.quote}"</p>
                  <div className="mt-3 text-[11px]" style={{ color: C.mute }}>— {d.name} • {d.area}</div>
                </div>
              ))}
            </div>

            {/* Desktop list */}
            <div className="hidden lg:block space-y-5 mt-2">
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
      <section id="precos" className="py-12 sm:py-32 scroll-mt-28" style={{ background: "#fff" }}>
        <div className="container mx-auto px-5 sm:px-8">
          <div className="max-w-3xl mx-auto text-center" data-reveal>
            <span className="inline-block text-[10px] sm:text-[11px] tracking-[0.18em] uppercase font-medium px-3 py-1.5 rounded-full" style={{ background: C.tealSoft, color: C.tealDark }}>
              Plano Estética
            </span>
            <h2 className="font-display text-[26px] sm:text-5xl leading-tight mt-4 sm:mt-5" style={{ color: C.ink }}>
              Um time inteiro de marketing pelo preço de uma funcionária.
            </h2>
            <p className="mt-4 sm:mt-5 text-sm sm:text-lg" style={{ color: C.mute }}>
              Enquanto você realiza procedimentos, a Drastikos cresce sua clínica.
            </p>
          </div>

          <div data-reveal className="mt-8 sm:mt-14 max-w-xl mx-auto p-6 sm:p-10 relative"
            style={{ borderRadius: orgRadius, background: C.cream, border: `1px solid ${C.teal}`, boxShadow: "0 40px 80px -40px rgba(13,158,138,.45)" }}>
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full text-[10px] font-semibold uppercase tracking-[0.18em]"
              style={{ background: C.tealDark, color: "#fff" }}>Mais escolhido</div>
            <div className="text-xs uppercase tracking-[0.2em] font-semibold" style={{ color: C.tealDark }}>Plano Estética</div>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="font-display text-5xl sm:text-6xl" style={{ color: C.ink }}>R$199</span>
              <span className="text-sm" style={{ color: C.mute }}>/mês</span>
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
              Obs: Projeto com execução progressiva em até 12 meses. Entrega integral antecipada mediante quitação total.
            </p>
            <a href={waLink("Olá! Quero começar agora com o Plano Estética da Drastikos.")} target="_blank" rel="noopener noreferrer"
              className="mt-8 w-full inline-flex items-center justify-center gap-2 py-4 rounded-full text-sm font-semibold"
              style={{ background: C.tealDark, color: "#fff", boxShadow: "0 14px 30px -12px rgba(13,158,138,.55)" }}>
              <MessageCircle className="w-4 h-4" /> Quero começar agora
            </a>
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="relative py-16 sm:py-36 overflow-hidden">
        <div className="absolute inset-0">
          <img src={CTA_IMG} alt="" className="w-full h-full object-cover opacity-25" loading="lazy" />
          <div className="absolute inset-0 radial-cta" />
        </div>
        <div className="container mx-auto px-5 sm:px-8 relative text-center max-w-3xl" data-reveal>
          <h2 className="font-display text-[30px] sm:text-6xl leading-[1.08]" style={{ color: C.ink }}>
            Sua clínica pode continuar disputando preço…
          </h2>
          <p className="font-display italic text-lg sm:text-3xl mt-3" style={{ color: C.tealDark }}>
            ou começar a ser desejada.
          </p>
          <p className="mt-4 sm:mt-6 text-sm sm:text-lg" style={{ color: C.mute }}>
            Receba um diagnóstico gratuito da sua presença digital.
          </p>
          <a href={waLink("Olá! Quero o diagnóstico gratuito da minha clínica de estética com um estrategista da Drastikos.")} target="_blank" rel="noopener noreferrer"
            className="mt-6 sm:mt-9 inline-flex items-center gap-2 px-7 sm:px-8 py-3.5 sm:py-4 rounded-full text-sm font-semibold"
            style={{ background: C.tealDark, color: "#fff", boxShadow: "0 16px 32px -10px rgba(13,158,138,.55)" }}>
            <MessageCircle className="w-4 h-4" /> Falar com estrategista
            <ArrowRight className="w-4 h-4" />
          </a>
          <div className="mt-4 sm:mt-5 text-[11px] sm:text-xs tracking-wider" style={{ color: C.mute }}>
            Sem compromisso • Diagnóstico gratuito • Resposta rápida
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-8 sm:py-16" style={{ background: C.ink, color: C.cream }}>
        <div className="container mx-auto px-6 sm:px-8 grid md:grid-cols-3 gap-10 items-start">
          <div>
            <div className="font-display text-2xl tracking-wide" style={{ color: C.teal }}>DRASTIKOS</div>
            <p className="mt-4 text-sm leading-relaxed" style={{ color: "rgba(250,248,244,0.65)" }}>
              Marketing para clínicas que querem ser referência — não apenas mais uma opção.
            </p>
          </div>
          <div className="text-sm space-y-1" style={{ color: "rgba(250,248,244,0.75)" }}>
            <div className="text-[11px] uppercase tracking-[0.2em] mb-2" style={{ color: C.teal }}>Endereço</div>
            <div>Av. Brig. Luís Antônio, 2367</div>
            <div>Jardim Paulista • São Paulo</div>
          </div>
          <div className="text-sm" style={{ color: "rgba(250,248,244,0.75)" }}>
            <div className="text-[11px] uppercase tracking-[0.2em] mb-2" style={{ color: C.teal }}>CNPJ</div>
            <div>62.322.124/0001-40</div>
          </div>
        </div>
      </footer>

      {/* Sticky mobile CTA */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 px-4 pb-3 pt-3" style={{ background: "rgba(250,248,244,0.85)", backdropFilter: "blur(12px)", borderTop: `1px solid ${C.border}` }}>
        <a href={waLink("Olá! Quero falar com um especialista da Drastikos sobre minha clínica de estética.")} target="_blank" rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full text-sm font-semibold"
          style={{ background: C.tealDark, color: "#fff", boxShadow: "0 14px 30px -12px rgba(13,158,138,.55)" }}>
          <MessageCircle className="w-4 h-4" /> Falar com Especialista
        </a>
      </div>
      <div className="lg:hidden h-20" aria-hidden />

      <WhatsAppButton />
      <PromoPopup />
    </main>
  );
};

export default Estetica;
