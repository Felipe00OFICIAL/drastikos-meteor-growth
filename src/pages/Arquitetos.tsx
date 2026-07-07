import { useEffect, useRef, lazy, Suspense } from "react";
import { ArrowRight, Check, MessageCircle, ChevronDown, Sparkles, X } from "lucide-react";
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

const HERO_IMG = "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80";
const TRANSF_IMG = "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1400&q=80";
const CTA_IMG = "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1600&q=80";

const dores = [
  "Você atrai pessoas que querem desconto — não clientes de alto padrão.",
  "Seu Instagram recebe elogios, mas não gera reuniões.",
  "Você passa horas fazendo orçamento para clientes que desaparecem.",
  "Seu escritório parece mais um perfil de inspiração do que uma marca premium.",
  "Você entrega projetos sofisticados, mas compete por preço.",
  "Enquanto você depende de indicação, outros escritórios compram autoridade diariamente.",
];

const solucoes = [
  { t: "Google Ads para Arquitetura", d: "Campanhas para quem já procura arquiteto, reforma premium e design de interiores." },
  { t: "Instagram de Autoridade", d: "Conteúdo editorial que vende posicionamento — não inspiração gratuita." },
  { t: "Landing Pages de Conversão", d: "Páginas sofisticadas desenhadas para fechar projetos high ticket." },
  { t: "Estratégia para Alto Padrão", d: "Funis e ofertas para projetos autorais de alto padrão." },
  { t: "Google Meu Negócio", d: "Seu escritório no topo das buscas locais por arquitetura premium." },
  { t: "CRM + Automação WhatsApp", d: "Atendimento qualificado da primeira mensagem à reunião." },
  { t: "Posicionamento Premium", d: "Identidade, copy e percepção de marca de escritório boutique." },
  { t: "Estratégia High Ticket", d: "Segmentação cirúrgica para atrair quem valoriza projeto autoral." },
];

const antes = [
  "Clientes buscando preço",
  "Reuniões improdutivas",
  "Orçamentos ignorados",
  "Agenda instável",
  "Depende de indicação",
  "Perfil genérico",
];

const depois = [
  "Clientes premium",
  "Reuniões qualificadas",
  "Autoridade percebida",
  "Projetos high ticket",
  "Previsibilidade",
  "Marca desejada",
];

const depoimentos = [
  { quote: "Saímos de projetos pequenos para clientes de alto padrão em poucos meses.", name: "Mariana R.", area: "Arquitetura Residencial" },
  { quote: "Hoje recebemos contatos praticamente todos os dias de pessoas já decididas a fechar.", name: "Felipe M.", area: "Design de Interiores" },
  { quote: "A Drastikos transformou completamente nosso posicionamento digital.", name: "Studio Horizon", area: "Arquitetura Comercial" },
];

const checklist = [
  "Gestão de tráfego pago",
  "Landing page premium",
  "Social media",
  "Estratégia de posicionamento",
  "Google Meu Negócio",
  "Automação WhatsApp",
  "Scripts de conversão",
  "Relatórios mensais",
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

const Arquitetos = () => {
  const ref = useReveal();
  const orgRadius = "24px 4px 24px 4px";

  return (
    <main ref={ref} className="min-h-screen" style={{ backgroundColor: C.cream, color: C.ink, fontFamily: "'DM Sans', system-ui, sans-serif" }}>
      <SEO
        title="Marketing para Arquitetos e Escritórios Premium | Drastikos"
        description="Posicionamento, tráfego e autoridade para arquitetos, escritórios boutique e design de interiores. Atraia clientes de alto padrão e projetos high ticket."
        path="/arquitetos"
        jsonLd={{"@context": "https://schema.org", "@type": "Service", "name": "Marketing para Arquitetos e Escrit\u00f3rios", "description": "Capta\u00e7\u00e3o de projetos autorais de alto padr\u00e3o com posicionamento boutique.", "provider": {"@type": "Organization", "name": "Drastikos", "url": "https://drastikos-meteor-growth.lovable.app"}, "areaServed": {"@type": "Country", "name": "Brasil"}, "url": "https://drastikos-meteor-growth.lovable.app/arquitetos"}}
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
      `}</style>

      <Header />

      {/* HERO */}
      <section className="pt-28 pb-20 sm:pt-36 sm:pb-28">
        <div className="container mx-auto px-6 sm:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div data-reveal>
            <span className="inline-block text-[11px] tracking-[0.18em] uppercase font-medium px-3 py-1.5 rounded-full" style={{ background: C.tealSoft, color: C.tealDark }}>
              Marketing para Arquitetos • Alto Padrão • Leads Qualificados
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05] mt-6" style={{ color: C.ink }}>
              Seu escritório não precisa de mais seguidores.
              <span className="block italic mt-2" style={{ color: C.tealDark }}>Precisa de clientes que valorizem projetos premium.</span>
            </h1>
            <p className="mt-6 text-base sm:text-lg leading-relaxed max-w-xl" style={{ color: C.mute }}>
              A maioria dos arquitetos posta projetos incríveis e mesmo assim continua presa em orçamentos desvalorizados e clientes que só querem preço.
              A Drastikos transforma seu posicionamento digital em uma máquina previsível de clientes qualificados.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={waLink("Olá! Quero atrair clientes premium para meu escritório de arquitetura.")} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full text-sm font-semibold shadow-lg"
                style={{ background: C.tealDark, color: "#fff", boxShadow: "0 14px 30px -12px rgba(13,158,138,.55)" }}>
                <MessageCircle className="w-4 h-4" /> Quero atrair clientes premium
              </a>
              <a href="#solucoes" className="inline-flex items-center gap-2 px-7 py-4 rounded-full text-sm font-medium border"
                style={{ borderColor: C.border, color: C.ink }}>
                Ver estratégia <ChevronDown className="w-4 h-4" />
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-xs uppercase tracking-wider" style={{ color: C.mute }}>
              <span>• Sem fidelidade</span>
              <span>• Estratégia premium</span>
              <span>• Leads qualificados</span>
            </div>
          </div>

          <div data-reveal className="relative">
            <div className="img-soft-wrap shadow-2xl" style={{ borderRadius: orgRadius }}>
              <img src={HERO_IMG} alt="Escritório de arquitetura premium" className="img-soft w-full h-[460px] sm:h-[560px] object-cover" loading="eager" />
            </div>
            <div className="absolute -bottom-8 -left-4 sm:-left-10 max-w-[280px] p-5 shadow-xl bg-white" style={{ borderRadius: "16px 4px 16px 4px", border: `1px solid ${C.border}` }}>
              <div className="text-[10px] tracking-[0.2em] uppercase font-semibold mb-3" style={{ color: C.tealDark }}>Resultados Drastikos</div>
              <div className="space-y-3">
                <div>
                  <div className="font-display text-2xl" style={{ color: C.ink }}>+368%</div>
                  <div className="text-xs" style={{ color: C.mute }}>Mais reuniões qualificadas</div>
                </div>
                <div className="h-px" style={{ background: C.border }} />
                <div>
                  <div className="font-display text-2xl" style={{ color: C.ink }}>Alto Padrão</div>
                  <div className="text-xs" style={{ color: C.mute }}>Projetos fechados</div>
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
              O problema não é seu projeto.
            </h2>
            <p className="mt-3 text-lg sm:text-xl italic" style={{ color: C.teal }}>
              O problema é que seu posicionamento não transmite o valor que você entrega.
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
            Arquitetos premium não vendem plantas.
          </h2>
          <p className="font-display italic text-2xl sm:text-3xl mt-4" style={{ color: C.tealDark }}>
            Vendem status, experiência e exclusividade.
          </p>
          <p className="mt-8 text-base" style={{ color: C.mute }}>
            A Drastikos transforma escritórios invisíveis em referências locais.
          </p>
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
              O que a Drastikos faz pelo seu escritório
            </h2>
            <p className="mt-4 text-base sm:text-lg" style={{ color: C.mute }}>
              Um sistema completo de posicionamento e aquisição para arquitetos.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-14">
            {solucoes.map((s, i) => (
              <div key={i} data-reveal className="p-7 bg-white card-lift top-line"
                style={{ borderRadius: i % 2 === 0 ? "24px 4px 24px 4px" : "4px 24px 4px 24px", border: `1px solid ${C.border}` }}>
                <div className="font-display text-lg" style={{ color: C.ink }}>{s.t}</div>
                <p className="mt-3 text-sm leading-relaxed" style={{ color: C.mute }}>{s.d}</p>
              </div>
            ))}
          </div>

          <div data-reveal className="mt-10 p-10 sm:p-14 text-center" style={{ borderRadius: orgRadius, background: C.ink, color: C.cream }}>
            <p className="font-display text-2xl sm:text-3xl leading-snug max-w-3xl mx-auto">
              Você não precisa viralizar no Instagram.
              <span className="block italic mt-2" style={{ color: C.teal }}>
                Você precisa aparecer para quem já está procurando um arquiteto.
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* ANTES VS DEPOIS */}
      <section className="py-10 sm:py-32">
        <div className="container mx-auto px-6 sm:px-8">
          <div className="max-w-3xl mx-auto text-center" data-reveal>
            <h2 className="font-display text-3xl sm:text-5xl leading-tight" style={{ color: C.ink }}>
              Antes da Drastikos <span className="italic" style={{ color: C.tealDark }}>vs.</span> Depois da Drastikos
            </h2>
          </div>

          <div className="relative grid md:grid-cols-2 gap-6 mt-14 max-w-5xl mx-auto">
            <div data-reveal className="p-8 sm:p-10" style={{ borderRadius: orgRadius, background: C.cream2, border: `1px solid ${C.border}` }}>
              <div className="text-xs uppercase tracking-[0.18em] font-semibold mb-5" style={{ color: C.mute }}>Escritório comum</div>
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
              <div className="text-xs uppercase tracking-[0.18em] font-semibold mb-5" style={{ color: C.tealDark }}>Escritório posicionado</div>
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

      {/* TRANSFORMAÇÃO + PROVA SOCIAL */}
      <section className="py-10 sm:py-32" style={{ background: C.cream2 }}>
        <div className="container mx-auto px-6 sm:px-8 grid lg:grid-cols-5 gap-12 items-center">
          <div className="lg:col-span-2" data-reveal>
            <div className="img-soft-wrap shadow-xl" style={{ borderRadius: orgRadius }}>
              <img src={TRANSF_IMG} alt="Projeto arquitetônico premium" className="img-soft w-full h-[480px] object-cover" loading="lazy" />
            </div>
          </div>
          <div className="lg:col-span-3 space-y-6" data-reveal>
            <div className="text-xs uppercase tracking-[0.2em] font-semibold" style={{ color: C.tealDark }}>Histórias reais</div>
            <h2 className="font-display text-3xl sm:text-4xl leading-tight" style={{ color: C.ink }}>
              Escritórios que pararam de competir por preço — e passaram a ditar valor.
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

      {/* OFERTA */}
      <section className="py-10 sm:py-32" style={{ background: "#fff" }}>
        <div className="container mx-auto px-6 sm:px-8">
          <div className="max-w-3xl mx-auto text-center" data-reveal>
            <span className="inline-block text-[11px] tracking-[0.18em] uppercase font-medium px-3 py-1.5 rounded-full" style={{ background: C.tealSoft, color: C.tealDark }}>
              Plano Arquitetura
            </span>
            <h2 className="font-display text-3xl sm:text-5xl leading-tight mt-5" style={{ color: C.ink }}>
              Um time inteiro de marketing pelo preço de uma contratação.
            </h2>
            <p className="mt-5 text-base sm:text-lg" style={{ color: C.mute }}>
              Enquanto você desenvolve projetos incríveis, a Drastikos trabalha diariamente no crescimento do seu escritório.
            </p>
          </div>

          <div data-reveal className="mt-14 max-w-xl mx-auto p-8 sm:p-10 relative"
            style={{ borderRadius: orgRadius, background: C.cream, border: `1px solid ${C.teal}`, boxShadow: "0 40px 80px -40px rgba(13,158,138,.45)" }}>
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full text-[10px] font-semibold uppercase tracking-[0.18em]"
              style={{ background: C.tealDark, color: "#fff" }}>Mais escolhido</div>
            <div className="text-xs uppercase tracking-[0.2em] font-semibold" style={{ color: C.tealDark }}>Plano Arquitetura</div>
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
            <a href={waLink("Olá! Quero começar agora com o Plano Arquitetura da Drastikos.")} target="_blank" rel="noopener noreferrer"
              className="mt-8 w-full inline-flex items-center justify-center gap-2 py-4 rounded-full text-sm font-semibold"
              style={{ background: C.tealDark, color: "#fff", boxShadow: "0 14px 30px -12px rgba(13,158,138,.55)" }}>
              <MessageCircle className="w-4 h-4" /> Quero começar agora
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
            Seu escritório pode continuar disputando orçamento…
          </h2>
          <p className="font-display italic text-2xl sm:text-3xl mt-3" style={{ color: C.tealDark }}>
            ou começar a ser desejado.
          </p>
          <p className="mt-6 text-base sm:text-lg" style={{ color: C.mute }}>
            Receba um diagnóstico gratuito da sua presença digital e descubra exatamente o que impede seu escritório de atrair clientes premium.
          </p>
          <a href={waLink("Olá! Quero o diagnóstico gratuito do meu escritório de arquitetura com um estrategista da Drastikos.")} target="_blank" rel="noopener noreferrer"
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
      <footer className="py-8 sm:py-16" style={{ background: C.ink, color: C.cream }}>
        <div className="container mx-auto px-6 sm:px-8 grid md:grid-cols-3 gap-10 items-start">
          <div>
            <div className="font-display text-2xl tracking-wide" style={{ color: C.teal }}>DRASTIKOS</div>
            <p className="mt-4 text-sm leading-relaxed" style={{ color: "rgba(248,245,239,0.65)" }}>
              Marketing para arquitetos que querem ser referência — não apenas mais uma opção.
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

export default Arquitetos;
