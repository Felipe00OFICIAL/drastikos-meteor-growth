import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import SEO from "@/components/SEO";
import { openWhatsApp } from "@/lib/tracking";
import {
  ArrowRight,
  Play,
  Check,
  X,
  Target,
  Palette,
  Monitor,
  TrendingUp,
  Cog,
  BarChart3,
  ChevronDown,
  Instagram,
  Facebook,
  Linkedin,
  Phone,
  Mail,
  MapPin,
  Clock,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import meteorHero from "@/assets/meteor-hero.png";
import meteorFragment from "@/assets/meteor-fragment.png";
import meteorCta from "@/assets/meteor-cta.jpg";
import logoAsset from "@/assets/logo-drastikos-transparent.png.asset.json";

/* ----------  Tokens locais (paleta editorial premium)  ---------- */
const INK = "#0a0a0a";
const PAPER = "#ffffff";
const MUTED = "#6b6b6b";
const LINE = "#e8e6e0";
const TEAL = "#0f9b8e";
const TEAL_SOFT = "#e6f4f2";

/* ----------  Header  ---------- */
const NAV = [
  { label: "Início", href: "#top" },
  { label: "Sobre Nós", href: "#sobre" },
  { label: "Serviços", href: "#servicos" },
  { label: "Portfólio", href: "#portfolio" },
  { label: "Investimento", href: "#investimento" },
  { label: "Contato", href: "#contato" },
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        backgroundColor: scrolled ? "rgba(250,250,247,0.85)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? `1px solid ${LINE}` : "1px solid transparent",
      }}
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
        <a href="#top" className="flex items-center">
          <img
            src={logoAsset.url}
            alt="DRASTIKOS Logo"
            loading="eager"
            decoding="async"
            width={180}
            height={40}
            className="h-10 sm:h-12 lg:h-14 w-auto object-contain"
          />
        </a>
        <nav className="hidden lg:flex items-center gap-9">
          {NAV.map((n) => (
            <a
              key={n.label}
              href={n.href}
              className="text-[13px] font-medium tracking-wide transition-colors"
              style={{ color: INK }}
            >
              {n.label}
            </a>
          ))}
        </nav>
        <button
          onClick={() =>
            openWhatsApp("Olá! Quero começar agora com a Drastikos.", "header_cta")
          }
          className="hidden md:inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-medium transition-transform hover:scale-[1.02]"
          style={{ backgroundColor: INK, color: PAPER }}
        >
          Começar Agora
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </header>
  );
};

/* ----------  Hero  ---------- */
const Hero = () => (
  <section
    id="top"
    className="relative pt-32 pb-16 lg:pt-40 lg:pb-24 overflow-hidden"
    style={{ backgroundColor: PAPER }}
  >
    <div className="max-w-[1400px] mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-10 items-center">
      <div className="relative z-10 animate-fade-in">
        <span
          className="inline-block text-[11px] font-semibold uppercase tracking-[0.28em] mb-8"
          style={{ color: TEAL }}
        >
          Marketing que gera trajetórias.
        </span>
        <h1
          className="font-serif font-medium leading-[1.05] mb-8"
          style={{ color: INK, fontSize: "clamp(2.25rem, 4.6vw, 4rem)" }}
        >
          Nós não fazemos<br />marketing.<br />
          <span style={{ color: TEAL }}>
            Nós construímos empresas que não podem ser ignoradas.
          </span>
        </h1>
        <p
          className="max-w-lg mb-10 leading-relaxed"
          style={{ color: MUTED, fontSize: "clamp(0.95rem, 1.1vw, 1.05rem)" }}
        >
          Estratégia, tecnologia e criatividade trabalhando juntas para posicionar
          sua marca no topo e gerar crescimento real.
        </p>
        <div className="flex flex-wrap items-center gap-4 mb-14">
          <button
            onClick={() =>
              openWhatsApp("Olá! Quero transformar meu negócio.", "hero_primary")
            }
            className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium transition-transform hover:scale-[1.02]"
            style={{ backgroundColor: INK, color: PAPER }}
          >
            Quero transformar meu negócio
            <ArrowRight className="w-4 h-4" />
          </button>
          <a
            href="#portfolio"
            className="inline-flex items-center gap-3 text-sm font-medium"
            style={{ color: INK }}
          >
            <span
              className="w-9 h-9 rounded-full flex items-center justify-center border"
              style={{ borderColor: INK }}
            >
              <Play className="w-3.5 h-3.5" fill={INK} style={{ color: INK }} />
            </span>
            Ver resultados
          </a>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-2xl">
          {[
            { k: "+ de 7 anos", v: "de mercado" },
            { k: "Atendimento", v: "em todo Brasil" },
            { k: "+ de 300", v: "projetos entregues" },
            { k: "90%+ de", v: "satisfação" },
          ].map((s) => (
            <div key={s.k}>
              <div className="text-[13px] font-semibold" style={{ color: INK }}>
                {s.k}
              </div>
              <div className="text-[12px]" style={{ color: MUTED }}>
                {s.v}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="relative">
        <img
          src={meteorHero}
          alt="Fragmentos de meteoro representando impacto e trajetória"
          width={1400}
          height={1000}
          className="w-full h-auto object-contain select-none pointer-events-none animate-fade-in"
          style={{ maxHeight: 620 }}
          fetchPriority="high"
        />
      </div>
    </div>
    <div className="flex flex-col items-center gap-2 mt-6" style={{ color: MUTED }}>
      <span className="text-[10px] uppercase tracking-[0.28em]">Role para explorar</span>
      <ChevronDown className="w-4 h-4 animate-bounce" />
    </div>
  </section>
);

/* ----------  Serviços  ---------- */
const SERVICES = [
  { icon: Target, title: "Estratégia", desc: "Planejamento inteligente e personalizado para posições sólidas no mercado." },
  { icon: Palette, title: "Branding", desc: "Construímos marcas memoráveis que geram conexão e autoridade." },
  { icon: Monitor, title: "Sites & Landing Pages", desc: "Sites rápidos, otimizados para conversão e experiência impecável." },
  { icon: TrendingUp, title: "Tráfego Pago", desc: "Campanhas que geram leads qualificados e resultados consistentes." },
  { icon: Cog, title: "Automação", desc: "Processos automáticos que economizam tempo e aumentam vendas." },
  { icon: BarChart3, title: "Analytics & SEO", desc: "Decisões baseadas em dados para crescimento sustentável." },
];

const Services = () => (
  <section id="servicos" className="py-24 lg:py-32" style={{ backgroundColor: PAPER }}>
    <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
      <div className="text-center max-w-3xl mx-auto mb-20">
        <span
          className="inline-block text-[11px] font-semibold uppercase tracking-[0.28em] mb-5"
          style={{ color: TEAL }}
        >
          Soluções completas
        </span>
        <h2
          className="font-serif font-medium leading-[1.15] mb-5"
          style={{ color: INK, fontSize: "clamp(1.85rem, 3.4vw, 2.75rem)" }}
        >
          Cada fragmento do nosso impacto<br />impulsiona o seu crescimento.
        </h2>
        <p className="text-[15px] leading-relaxed" style={{ color: MUTED }}>
          Da estratégia à execução, tudo pensado para gerar autoridade, atrair clientes
          e aumentar seus resultados.
        </p>
      </div>

      <div className="relative">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-4 relative z-10">
          {SERVICES.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.title} className="text-center px-2">
                <Icon
                  className="w-8 h-8 mx-auto mb-4"
                  strokeWidth={1.4}
                  style={{ color: INK }}
                />
                <h3 className="text-[14px] font-semibold mb-2" style={{ color: INK }}>
                  {s.title}
                </h3>
                <p className="text-[12px] leading-relaxed" style={{ color: MUTED }}>
                  {s.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* linha + fragmentos */}
        <div className="hidden lg:flex items-center justify-between mt-10 relative px-4">
          <div
            className="absolute left-0 right-0 top-1/2 h-px"
            style={{
              background: `linear-gradient(90deg, transparent, ${TEAL} 20%, ${TEAL} 80%, transparent)`,
            }}
          />
          {SERVICES.map((_, i) => (
            <img
              key={i}
              src={meteorFragment}
              alt=""
              aria-hidden
              width={80}
              height={80}
              loading="lazy"
              className="relative w-14 h-14 object-contain"
              style={{ transform: `rotate(${i * 47}deg)` }}
            />
          ))}
        </div>
      </div>

      <div className="text-center mt-16">
        <a
          href="#contato"
          className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium border transition-colors hover:bg-black hover:text-white"
          style={{ borderColor: INK, color: INK }}
        >
          Ver todos os serviços
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </div>
  </section>
);

/* ----------  Faixa escura de resultados  ---------- */
const METRICS = [
  { k: "+ R$ 3,6 milhões", v: "economizados por nossos clientes com automações e estratégias inteligentes." },
  { k: "91% a 98%", v: "índice de satisfação em todos os projetos entregues." },
  { k: "20 a 75 dias", v: "é o prazo médio para transformar a presença digital do seu negócio." },
  { k: "ROI médio de\n30% a 75%", v: "nos primeiros meses de parceria." },
];

const MiniChart = ({ variant }: { variant: number }) => (
  <svg viewBox="0 0 120 40" className="w-full h-10 mt-6 opacity-80">
    {variant === 0 && (
      <path
        d="M0 32 L20 26 L40 28 L60 18 L80 20 L100 10 L120 6"
        fill="none"
        stroke={TEAL}
        strokeWidth="1.5"
      />
    )}
    {variant === 1 && (
      <path
        d="M60 22 C55 10 50 8 45 18 C40 28 35 32 30 26 C25 20 26 16 30 14 C34 12 40 14 45 22 Z"
        fill={TEAL}
        opacity="0.75"
      />
    )}
    {variant === 2 && (
      <>
        <circle cx="60" cy="20" r="12" fill="none" stroke={TEAL} strokeWidth="1.5" />
        <path d="M60 8 A12 12 0 0 1 72 20" fill="none" stroke="#5eead4" strokeWidth="1.5" />
      </>
    )}
    {variant === 3 && (
      <path
        d="M0 34 Q30 10 60 22 T120 8"
        fill="none"
        stroke={TEAL}
        strokeWidth="1.5"
      />
    )}
  </svg>
);

const Results = () => (
  <section className="relative py-20 lg:py-24" style={{ backgroundColor: "#050505" }}>
    <div
      className="absolute inset-0 opacity-[0.06]"
      style={{
        backgroundImage:
          "radial-gradient(circle at 20% 30%, #14b8a6 0%, transparent 40%), radial-gradient(circle at 80% 70%, #0f766e 0%, transparent 40%)",
      }}
    />
    <div className="relative max-w-[1400px] mx-auto px-6 lg:px-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {METRICS.map((m, i) => (
          <div key={i} className="border-l pl-6" style={{ borderColor: "#1a1a1a" }}>
            <div
              className="font-serif text-[26px] lg:text-[30px] leading-tight whitespace-pre-line"
              style={{ color: "#5eead4" }}
            >
              {m.k}
            </div>
            <p className="text-[13px] mt-3 leading-relaxed" style={{ color: "#9ca3af" }}>
              {m.v}
            </p>
            <MiniChart variant={i} />
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ----------  Comparativo  ---------- */
const COMPARISON = [
  { cat: "Estratégia", d: "Estratégia personalizada e baseada em dados", m: "Modelos prontos e engessados" },
  { cat: "Segurança", d: "Proteção de dados, LGPD e segurança total", m: "Pouca ou nenhuma preocupação" },
  { cat: "Prazos", d: "20 a 75 dias com cronograma estruturado", m: "30 a 90 dias ou mais" },
  { cat: "Atendimento", d: "Atendimento em todo o Brasil", m: "Atuação geralmente regional" },
  { cat: "Equipe", d: "Equipe fixa e especializada", m: "Trocas frequentes de equipe" },
  { cat: "Transparência", d: "Transparência total e relatórios claros", m: "Baixa clareza e pouca comunicação" },
  { cat: "Suporte", d: "Suporte humanizado e foco em resultados", m: "Atendimento demorado e genérico" },
  { cat: "Tecnologia", d: "Tecnologia, IA e automações exclusivas", m: "Dependência de processos manuais" },
];

const Comparison = () => (
  <section id="investimento" className="py-24 lg:py-32" style={{ backgroundColor: PAPER }}>
    <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
      <div className="text-center mb-14">
        <span
          className="inline-block text-[11px] font-semibold uppercase tracking-[0.28em] mb-4"
          style={{ color: TEAL }}
        >
          Comparação Estratégica
        </span>
        <h2
          className="font-serif font-medium leading-[1.15] mb-3"
          style={{ color: INK, fontSize: "clamp(1.85rem, 3.4vw, 2.75rem)" }}
        >
          Drastikos vs. Mercado Tradicional
        </h2>
        <p className="text-[15px]" style={{ color: MUTED }}>
          Mais estratégia, mais tecnologia, mais resultados.
        </p>
      </div>

      {/* Desktop */}
      <div
        className="hidden md:block rounded-xl overflow-hidden border shadow-sm"
        style={{ borderColor: LINE, backgroundColor: "#fff" }}
      >
        <div
          className="grid grid-cols-[1fr_240px_1fr] text-[11px] uppercase tracking-[0.18em] font-semibold"
          style={{ borderBottom: `1px solid ${LINE}` }}
        >
          <div className="py-4 px-6 text-white flex items-center gap-2" style={{ backgroundColor: INK }}>
            <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: TEAL }} />
            Drastikos
          </div>
          <div className="py-4 px-6 text-center" style={{ color: MUTED }}>
            Categoria
          </div>
          <div className="py-4 px-6" style={{ color: MUTED, backgroundColor: "#f5f4ef" }}>
            Agências Tradicionais
          </div>
        </div>
        {COMPARISON.map((r, i) => {
          const Icon = [Target, Cog, Clock, MapPin, Palette, Monitor, TrendingUp, BarChart3][i];
          return (
            <div
              key={r.cat}
              className="grid grid-cols-[1fr_240px_1fr] items-center text-[13px]"
              style={{ borderTop: i === 0 ? "none" : `1px solid ${LINE}` }}
            >
              <div className="py-4 px-6 flex items-center gap-3" style={{ color: INK }}>
                <span
                  className="inline-flex w-5 h-5 rounded-full items-center justify-center shrink-0"
                  style={{ backgroundColor: TEAL_SOFT }}
                >
                  <Check className="w-3 h-3" style={{ color: TEAL }} strokeWidth={3} />
                </span>
                {r.d}
              </div>
              <div
                className="py-4 px-6 text-center flex items-center justify-center gap-2 text-[12px] font-medium"
                style={{ color: INK, borderLeft: `1px solid ${LINE}`, borderRight: `1px solid ${LINE}` }}
              >
                <Icon className="w-4 h-4" strokeWidth={1.5} style={{ color: MUTED }} />
                {r.cat}
              </div>
              <div className="py-4 px-6 flex items-center gap-3" style={{ color: MUTED, backgroundColor: "#faf9f5" }}>
                <span
                  className="inline-flex w-5 h-5 rounded-full items-center justify-center shrink-0"
                  style={{ backgroundColor: "#f4e5e5" }}
                >
                  <X className="w-3 h-3" style={{ color: "#c04a4a" }} strokeWidth={3} />
                </span>
                {r.m}
              </div>
            </div>
          );
        })}
      </div>

      {/* Mobile */}
      <div className="md:hidden space-y-4">
        {COMPARISON.map((r) => (
          <div key={r.cat} className="rounded-xl border p-5" style={{ borderColor: LINE, backgroundColor: "#fff" }}>
            <div className="text-[10px] uppercase tracking-[0.2em] font-semibold mb-3" style={{ color: MUTED }}>
              {r.cat}
            </div>
            <div className="flex gap-3 mb-3">
              <span className="inline-flex w-5 h-5 rounded-full items-center justify-center shrink-0 mt-0.5" style={{ backgroundColor: TEAL_SOFT }}>
                <Check className="w-3 h-3" style={{ color: TEAL }} strokeWidth={3} />
              </span>
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-wider mb-1" style={{ color: TEAL }}>Drastikos</div>
                <p className="text-[13px]" style={{ color: INK }}>{r.d}</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="inline-flex w-5 h-5 rounded-full items-center justify-center shrink-0 mt-0.5" style={{ backgroundColor: "#f4e5e5" }}>
                <X className="w-3 h-3" style={{ color: "#c04a4a" }} strokeWidth={3} />
              </span>
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-wider mb-1" style={{ color: MUTED }}>Tradicional</div>
                <p className="text-[13px]" style={{ color: MUTED }}>{r.m}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ----------  Portfólio  ---------- */
const CASES = [
  { cat: "Clínica de Estética", pct: "+178%", desc: "aumento em novos agendamentos", img: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=70" },
  { cat: "Escritório de Advocacia", pct: "+240%", desc: "crescimento em consultas qualificadas", img: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=70" },
  { cat: "Clínica Odontológica", pct: "+156%", desc: "em faturamento em 6 meses", img: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=70" },
  { cat: "Nutricionista", pct: "+189%", desc: "de alcance e autoridade digital", img: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=800&q=70" },
  { cat: "Médico Especialista", pct: "+203%", desc: "em captação de pacientes particulares", img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=800&q=70" },
];

const Portfolio = () => {
  const [idx, setIdx] = useState(0);
  const per = 4;
  const max = Math.max(0, CASES.length - per);
  return (
    <section id="portfolio" className="py-24 lg:py-32" style={{ backgroundColor: PAPER }}>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="text-center mb-14">
          <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.28em] mb-4" style={{ color: TEAL }}>
            Resultados reais
          </span>
          <h2 className="font-serif font-medium leading-[1.15]" style={{ color: INK, fontSize: "clamp(1.85rem, 3.4vw, 2.75rem)" }}>
            Projetos que viraram histórias de sucesso.
          </h2>
        </div>

        <div className="relative">
          <button
            onClick={() => setIdx(Math.max(0, idx - 1))}
            className="hidden md:flex absolute -left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full items-center justify-center border bg-white shadow-sm"
            style={{ borderColor: LINE, color: INK }}
            aria-label="Anterior"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <div className="overflow-hidden">
            <div
              className="flex gap-5 transition-transform duration-500 ease-out"
              style={{ transform: `translateX(calc(-${idx} * (100% / ${per} + 20px / ${per})))` }}
            >
              {CASES.map((c) => (
                <article
                  key={c.cat}
                  className="relative shrink-0 rounded-2xl overflow-hidden group cursor-pointer"
                  style={{ width: `calc((100% - ${(per - 1) * 20}px) / ${per})`, aspectRatio: "3/4", minWidth: 220 }}
                >
                  <img src={c.img} alt={c.cat} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.85) 100%)" }} />
                  <div className="absolute inset-0 p-5 flex flex-col justify-end text-white">
                    <div className="text-[12px] opacity-90 mb-1">{c.cat}</div>
                    <div className="font-serif text-[28px] leading-none mb-2" style={{ color: "#5eead4" }}>{c.pct}</div>
                    <div className="text-[11px] opacity-80 mb-4">{c.desc}</div>
                    <span className="inline-flex w-9 h-9 rounded-full items-center justify-center border border-white/40 group-hover:bg-white group-hover:text-black transition-all">
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <button
            onClick={() => setIdx(Math.min(max, idx + 1))}
            className="hidden md:flex absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full items-center justify-center border bg-white shadow-sm"
            style={{ borderColor: LINE, color: INK }}
            aria-label="Próximo"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="text-center mt-12">
          <a
            href="#contato"
            className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium border transition-colors hover:bg-black hover:text-white"
            style={{ borderColor: INK, color: INK }}
          >
            Ver todos os cases
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

/* ----------  CTA final  ---------- */
const FinalCTA = () => (
  <section id="contato" className="relative py-24 lg:py-32 overflow-hidden" style={{ backgroundColor: "#050505" }}>
    <div
      className="absolute inset-0 opacity-70"
      style={{
        backgroundImage: `url(${meteorCta})`,
        backgroundSize: "cover",
        backgroundPosition: "center right",
      }}
    />
    <div
      className="absolute inset-0"
      style={{ background: "linear-gradient(90deg, #050505 0%, rgba(5,5,5,0.85) 45%, rgba(5,5,5,0.3) 100%)" }}
    />
    <div className="relative max-w-[1400px] mx-auto px-6 lg:px-12">
      <div className="max-w-2xl">
        <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.28em] mb-6" style={{ color: "#5eead4" }}>
          Pronto para mudar de trajetória?
        </span>
        <h2 className="font-serif font-medium leading-[1.1] mb-6 text-white" style={{ fontSize: "clamp(2rem, 3.8vw, 3rem)" }}>
          Seu próximo nível começa<br />
          com a <span style={{ color: "#5eead4" }}>decisão certa.</span>
        </h2>
        <p className="text-[15px] leading-relaxed mb-10" style={{ color: "#c4c4c4" }}>
          Fale com um especialista e descubra como podemos transformar seu negócio em referência no mercado.
        </p>
        <div className="flex flex-wrap items-center gap-6">
          <button
            onClick={() => openWhatsApp("Olá! Quero uma consultoria gratuita.", "final_cta")}
            className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium transition-transform hover:scale-[1.02]"
            style={{ backgroundColor: "#fff", color: INK }}
          >
            Quero uma consultoria gratuita
            <ArrowRight className="w-4 h-4" />
          </button>
          <div className="flex items-center gap-3">
            <div className="flex -space-x-2">
              {[
                "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=60&q=70",
                "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=60&q=70",
                "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=60&q=70",
                "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=60&q=70",
              ].map((s, i) => (
                <img key={i} src={s} alt="" className="w-8 h-8 rounded-full border-2 object-cover" style={{ borderColor: "#050505" }} loading="lazy" />
              ))}
            </div>
            <span className="text-[12px]" style={{ color: "#c4c4c4" }}>+50 empresas transformadas</span>
          </div>
        </div>
      </div>
    </div>
  </section>
);

/* ----------  Footer  ---------- */
const Footer = () => (
  <footer className="py-16" style={{ backgroundColor: PAPER, borderTop: `1px solid ${LINE}` }}>
    <div className="max-w-[1400px] mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-4 gap-10">
      <div>
        <span className="font-serif text-2xl tracking-[0.15em]" style={{ color: INK }}>
          DRASTIK<span style={{ color: TEAL }}>O</span>S
        </span>
        <p className="text-[13px] mt-4 leading-relaxed max-w-[220px]" style={{ color: MUTED }}>
          Transformando negócios através do marketing, estratégia e tecnologia.
        </p>
      </div>
      <div>
        <div className="text-[11px] uppercase tracking-[0.2em] font-semibold mb-4" style={{ color: INK }}>
          Links Rápidos
        </div>
        <ul className="space-y-2 text-[13px]" style={{ color: MUTED }}>
          {NAV.map((n) => (
            <li key={n.label}><a href={n.href}>{n.label}</a></li>
          ))}
        </ul>
      </div>
      <div>
        <div className="text-[11px] uppercase tracking-[0.2em] font-semibold mb-4" style={{ color: INK }}>
          Contato
        </div>
        <ul className="space-y-3 text-[13px]" style={{ color: MUTED }}>
          <li className="flex items-center gap-2"><Phone className="w-3.5 h-3.5" /> (11) 96543-9284</li>
          <li className="flex items-center gap-2"><Mail className="w-3.5 h-3.5" /> contato@drastikos.com.br</li>
          <li className="flex items-start gap-2"><MapPin className="w-3.5 h-3.5 mt-0.5" /> Av. Brig. Luís Antônio, 2367 — São Paulo/SP</li>
        </ul>
      </div>
      <div>
        <div className="text-[11px] uppercase tracking-[0.2em] font-semibold mb-4" style={{ color: INK }}>
          Atendimento
        </div>
        <p className="text-[13px] mb-1" style={{ color: MUTED }}>Segunda a Sexta</p>
        <p className="text-[15px] font-medium mb-4" style={{ color: INK }}>09:00 – 18:00</p>
        <p className="text-[12px] mb-5" style={{ color: MUTED }}>Atendimento via WhatsApp 24h</p>
        <div className="flex gap-3">
          {[Instagram, Facebook, Linkedin].map((Ic, i) => (
            <a key={i} href="#" className="w-9 h-9 rounded-full border flex items-center justify-center transition-colors hover:bg-black hover:text-white" style={{ borderColor: LINE, color: INK }}>
              <Ic className="w-4 h-4" />
            </a>
          ))}
        </div>
      </div>
    </div>
    <div className="max-w-[1400px] mx-auto px-6 lg:px-12 mt-12 pt-6 flex flex-wrap items-center justify-between gap-3 text-[11px]" style={{ borderTop: `1px solid ${LINE}`, color: MUTED }}>
      <span>© 2025 Drastikos. Todos os direitos reservados.</span>
      <div className="flex gap-5">
        <Link to="/privacidade">Política de Privacidade</Link>
        <a href="#">Termos de Uso</a>
      </div>
    </div>
  </footer>
);

/* ----------  Page  ---------- */
const Index = () => (
  <div style={{ backgroundColor: PAPER, fontFamily: "'Inter', sans-serif" }}>
    <SEO
      title="Drastikos | Marketing que gera trajetórias"
      description="Agência de marketing premium: estratégia, branding, sites, tráfego pago e automações que constroem empresas que não podem ser ignoradas."
      path="/"
    />
    <Header />
    <main>
      <Hero />
      <Services />
      <Results />
      <Comparison />
      <Portfolio />
      <FinalCTA />
    </main>
    <Footer />
  </div>
);

export default Index;
