import { useEffect, useRef, useState } from "react";
import { CountUp } from "@/components/ui/count-up";
import { trackWhatsAppClick } from "@/lib/tracking";

const WHATSAPP_URL =
  "https://wa.me/5511965439284?text=Quero%20entender%20como%20a%20Drastikos%20pode%20construir%20esses%20resultados%20no%20meu%20neg%C3%B3cio";

const GOLD = "#D4A63E";

function useInView(threshold = 0.25) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

/* ---------- Bloco 1: Timeline ---------- */
const timeline = [
  { value: "+7", label: "Anos de mercado" },
  { value: "Brasil", label: "Atendimento nacional" },
  { value: "+90%", label: "Satisfação dos clientes" },
  { value: "+10", label: "Estados atendidos" },
  { value: "+1.500", label: "Projetos entregues" },
  { value: "+600", label: "Clientes satisfeitos" },
];

function TimelineBlock() {
  const { ref, inView } = useInView();
  return (
    <div ref={ref} className="relative">
      {/* linha horizontal desktop */}
      <div className="hidden md:block absolute left-0 right-0 top-[38px] h-px overflow-hidden">
        <div
          className="h-full origin-left transition-transform duration-[1400ms] ease-out"
          style={{
            transform: `scaleX(${inView ? 1 : 0})`,
            background: `linear-gradient(90deg, transparent 0%, ${GOLD} 20%, ${GOLD} 80%, transparent 100%)`,
          }}
        />
      </div>
      {/* linha vertical mobile */}
      <div className="md:hidden absolute left-[22px] top-0 bottom-0 w-px overflow-hidden">
        <div
          className="w-full origin-top transition-transform duration-[1400ms] ease-out"
          style={{
            transform: `scaleY(${inView ? 1 : 0})`,
            background: `linear-gradient(180deg, transparent 0%, ${GOLD} 20%, ${GOLD} 80%, transparent 100%)`,
          }}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-6 gap-8 md:gap-4">
        {timeline.map((item, i) => (
          <div
            key={i}
            className={`relative md:text-center pl-12 md:pl-0 transition-all duration-700 ease-out ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: `${200 + i * 120}ms` }}
          >
            {/* nó */}
            <div
              className="absolute md:relative md:mx-auto left-[14px] md:left-auto top-6 md:top-0 md:mb-4 w-[18px] h-[18px] rounded-full flex items-center justify-center"
              style={{
                background: "hsl(0 0% 4%)",
                border: `1px solid ${GOLD}`,
                boxShadow: inView ? `0 0 12px ${GOLD}55` : "none",
              }}
            >
              <div
                className="w-[6px] h-[6px] rounded-full"
                style={{ background: GOLD }}
              />
            </div>

            <div
              className="text-2xl md:text-4xl font-heading font-semibold tracking-tight text-white"
              style={{ letterSpacing: "-0.02em" }}
            >
              {item.value}
            </div>
            <div className="mt-1 text-[11px] md:text-[12px] uppercase tracking-[0.14em] text-white/55">
              {item.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Bloco 2: Perfil dos clientes (donut) ---------- */
const perfil = [
  { pct: 45, label: "Abrangente", desc: "Operações multi-serviço" },
  { pct: 35, label: "Segmentado", desc: "Foco em um nicho vertical" },
  { pct: 20, label: "Boutique Especializado", desc: "Ticket alto, premium" },
];

function PerfilBlock() {
  const { ref, inView } = useInView(0.35);
  const R = 78;
  const C = 2 * Math.PI * R;
  let offset = 0;
  const colors = [GOLD, "#8A6A24", "#EDD79A"];

  return (
    <div ref={ref} className="grid md:grid-cols-[280px_1fr] gap-10 md:gap-16 items-center">
      <div className="relative w-[240px] h-[240px] md:w-[280px] md:h-[280px] mx-auto">
        <svg viewBox="0 0 200 200" className="w-full h-full -rotate-90">
          <circle cx="100" cy="100" r={R} fill="none" stroke="hsl(0 0% 14%)" strokeWidth="14" />
          {perfil.map((p, i) => {
            const len = (p.pct / 100) * C;
            const dasharray = `${inView ? len : 0} ${C}`;
            const el = (
              <circle
                key={i}
                cx="100"
                cy="100"
                r={R}
                fill="none"
                stroke={colors[i]}
                strokeWidth="14"
                strokeDasharray={dasharray}
                strokeDashoffset={-offset}
                strokeLinecap="butt"
                style={{ transition: `stroke-dasharray 1400ms cubic-bezier(0.22,1,0.36,1) ${i * 250}ms` }}
              />
            );
            offset += len;
            return el;
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="text-[10px] uppercase tracking-[0.24em] text-white/45">Carteira</div>
          <div className="mt-1 text-3xl md:text-4xl font-heading text-white">100%</div>
          <div className="text-[11px] text-white/50 mt-0.5">clientes ativos</div>
        </div>
      </div>

      <ul className="space-y-6">
        {perfil.map((p, i) => (
          <li
            key={i}
            className={`transition-all duration-700 ease-out ${
              inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-3"
            }`}
            style={{ transitionDelay: `${300 + i * 180}ms` }}
          >
            <div className="flex items-baseline gap-4">
              <span
                className="w-2 h-2 rounded-full flex-none translate-y-[-3px]"
                style={{ background: colors[i] }}
              />
              <span
                className="text-4xl md:text-5xl font-heading text-white tabular-nums"
                style={{ letterSpacing: "-0.02em" }}
              >
                {inView ? <CountUp end={p.pct} duration={1400} suffix="%" /> : "0%"}
              </span>
              <span className="text-sm md:text-base text-white/70 font-medium">
                {p.label}
              </span>
            </div>
            <div className="pl-6 mt-1 text-xs md:text-sm text-white/45">
              {p.desc}
            </div>
            <div className="mt-3 h-px bg-white/8" />
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- Bloco 3: Performance gerenciada ---------- */
const performance = [
  { big: "+R$ 7 Mi", label: "Gerenciados em ADS", pct: 100 },
  { big: "+200 mil", label: "Campanhas criadas, otimizadas ou acompanhadas", pct: 82 },
  { big: "+R$ 2 Mi", label: "De retorno gerado para clientes", pct: 68 },
];

function PerformanceBlock() {
  const { ref, inView } = useInView(0.25);
  return (
    <div ref={ref} className="space-y-8">
      {performance.map((p, i) => (
        <div
          key={i}
          className={`transition-all duration-700 ease-out ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
          style={{ transitionDelay: `${200 + i * 180}ms` }}
        >
          <div className="flex items-baseline justify-between gap-4 flex-wrap">
            <div
              className="text-3xl md:text-5xl font-heading text-white"
              style={{ letterSpacing: "-0.02em" }}
            >
              {p.big}
            </div>
            <div className="text-xs md:text-sm text-white/55 max-w-md md:text-right">
              {p.label}
            </div>
          </div>
          <div className="mt-4 h-[2px] bg-white/6 overflow-hidden">
            <div
              className="h-full origin-left transition-transform duration-[1500ms] ease-out"
              style={{
                transform: `scaleX(${inView ? p.pct / 100 : 0})`,
                transitionDelay: `${400 + i * 200}ms`,
                background: `linear-gradient(90deg, ${GOLD} 0%, #EDD79A 100%)`,
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---------- Bloco 4: Eficiência estratégica ---------- */
function EficienciaBlock() {
  const { ref, inView } = useInView(0.3);
  return (
    <div ref={ref} className="grid md:grid-cols-[1.4fr_1fr] gap-10 md:gap-16 items-start">
      <div>
        <div className="text-[11px] uppercase tracking-[0.24em] text-white/45 mb-4">
          Impacto consolidado
        </div>
        <div
          className={`font-heading text-white leading-[0.9] transition-all duration-1000 ease-out ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
          style={{
            fontSize: "clamp(3.5rem, 11vw, 8.5rem)",
            letterSpacing: "-0.04em",
          }}
        >
          <span style={{ color: GOLD }}>+R$&nbsp;3,6</span>
          <span className="text-white/90"> Mi</span>
        </div>
        <div className="mt-4 text-sm md:text-base text-white/60 max-w-lg">
          Economizados aos nossos clientes através de estratégia, otimização e realocação inteligente de investimento.
        </div>
      </div>

      <div className="space-y-8 md:pt-14">
        <div
          className={`transition-all duration-700 ${
            inView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-3"
          }`}
          style={{ transitionDelay: "300ms" }}
        >
          <div className="text-[11px] uppercase tracking-[0.24em] text-white/45 mb-2">
            Retorno médio observado
          </div>
          <div
            className="text-4xl md:text-5xl font-heading text-white"
            style={{ letterSpacing: "-0.02em" }}
          >
            30% <span className="text-white/40 text-3xl md:text-4xl">→</span> 75%
          </div>
          <div className="mt-2 h-px w-24" style={{ background: GOLD }} />
        </div>

        <div
          className={`transition-all duration-700 ${
            inView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-3"
          }`}
          style={{ transitionDelay: "500ms" }}
        >
          <div className="text-[11px] uppercase tracking-[0.24em] text-white/45 mb-2">
            Aumento potencial · faturamento mensal
          </div>
          <div
            className="text-4xl md:text-5xl font-heading text-white"
            style={{ letterSpacing: "-0.02em" }}
          >
            +R$ 5k <span className="text-white/40 text-3xl md:text-4xl">→</span> R$ 25k
          </div>
          <div className="mt-2 h-px w-24" style={{ background: GOLD }} />
        </div>
      </div>
    </div>
  );
}

/* ---------- Mapa abstrato do Brasil ---------- */
function BrazilMap() {
  const { ref, inView } = useInView(0.2);
  // pontos aproximados normalizados (x,y em %)
  const points = [
    { x: 32, y: 28, big: true },  // Manaus
    { x: 48, y: 26 },              // Belém
    { x: 62, y: 34 },              // Fortaleza
    { x: 68, y: 42 },              // Recife
    { x: 66, y: 52 },              // Salvador
    { x: 44, y: 46 },              // Brasília
    { x: 55, y: 62, big: true },  // SP/RJ
    { x: 50, y: 68 },              // Curitiba
    { x: 42, y: 76 },              // Porto Alegre
    { x: 38, y: 58 },              // MS
  ];
  return (
    <div ref={ref} className="relative w-full h-full min-h-[280px]">
      <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full opacity-70" preserveAspectRatio="none">
        {/* silhueta simplificada e abstrata do Brasil */}
        <path
          d="M30 20 L55 18 L68 24 L74 34 L72 46 L70 56 L64 66 L58 74 L48 80 L40 78 L34 68 L28 56 L26 44 L28 32 Z"
          fill="none"
          stroke={GOLD}
          strokeOpacity={0.35}
          strokeWidth="0.3"
          strokeDasharray="0.8 0.8"
          style={{
            strokeDashoffset: inView ? 0 : 200,
            transition: "stroke-dashoffset 2000ms ease-out",
          }}
        />
      </svg>
      {points.map((p, i) => (
        <div
          key={i}
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${p.x}%`, top: `${p.y}%` }}
        >
          <span
            className="block rounded-full transition-all duration-700"
            style={{
              width: p.big ? 10 : 6,
              height: p.big ? 10 : 6,
              background: GOLD,
              boxShadow: inView ? `0 0 ${p.big ? 20 : 10}px ${GOLD}` : "none",
              opacity: inView ? 1 : 0,
              transitionDelay: `${i * 90}ms`,
            }}
          />
          {p.big && inView && (
            <span
              className="absolute inset-0 rounded-full animate-ping"
              style={{
                background: GOLD,
                opacity: 0.3,
                width: 10,
                height: 10,
              }}
            />
          )}
        </div>
      ))}
    </div>
  );
}

/* ---------- Seção principal ---------- */
export default function NumerosResultadosSection() {
  return (
    <section
      className="relative overflow-hidden py-20 md:py-28"
      style={{
        background:
          "radial-gradient(1200px 600px at 15% 0%, hsl(0 0% 8%) 0%, transparent 60%), radial-gradient(900px 500px at 90% 100%, hsl(0 0% 6%) 0%, transparent 55%), hsl(0 0% 3%)",
      }}
    >
      {/* grid sutil */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.25]"
        style={{
          backgroundImage:
            "linear-gradient(hsl(0 0% 100% / 0.04) 1px, transparent 1px), linear-gradient(90deg, hsl(0 0% 100% / 0.04) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />
      {/* linha dourada topo */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${GOLD} 50%, transparent 100%)`,
          opacity: 0.4,
        }}
      />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <div className="max-w-4xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-10" style={{ background: GOLD }} />
            <span className="text-[11px] uppercase tracking-[0.28em]" style={{ color: GOLD }}>
              Performance Report · 2026
            </span>
          </div>
          <h2
            className="font-heading text-white leading-[1.02]"
            style={{ fontSize: "clamp(2rem, 6vw, 4.5rem)", letterSpacing: "-0.02em" }}
          >
            Nossos Números <span className="italic" style={{ color: GOLD }}>e Resultados</span>
          </h2>
          <p className="mt-5 text-base md:text-lg text-white/60 max-w-2xl">
            Estratégia não é promessa. É construção, acompanhamento e resultado mensurável.
          </p>
        </div>

        {/* Bloco 1 — Timeline */}
        <div className="mt-20 md:mt-24">
          <div className="flex items-center gap-4 mb-10">
            <span className="text-[10px] uppercase tracking-[0.28em] text-white/40">§ 01</span>
            <span className="text-sm text-white/70">Trajetória de impacto</span>
            <div className="flex-1 h-px bg-white/8" />
          </div>
          <TimelineBlock />
        </div>

        {/* Bloco 2 — Perfil + Mapa */}
        <div className="mt-24 md:mt-32 grid lg:grid-cols-[1.4fr_1fr] gap-12 lg:gap-20">
          <div>
            <div className="flex items-center gap-4 mb-10">
              <span className="text-[10px] uppercase tracking-[0.28em] text-white/40">§ 02</span>
              <span className="text-sm text-white/70">Perfil dos clientes</span>
              <div className="flex-1 h-px bg-white/8" />
            </div>
            <PerfilBlock />
          </div>
          <div className="hidden lg:flex flex-col">
            <div className="flex items-center gap-4 mb-10">
              <span className="text-[10px] uppercase tracking-[0.28em] text-white/40">§ 02.1</span>
              <span className="text-sm text-white/70">Cobertura nacional</span>
              <div className="flex-1 h-px bg-white/8" />
            </div>
            <div className="flex-1 min-h-[320px]">
              <BrazilMap />
            </div>
          </div>
        </div>

        {/* Bloco 3 — Performance */}
        <div className="mt-24 md:mt-32">
          <div className="flex items-center gap-4 mb-10">
            <span className="text-[10px] uppercase tracking-[0.28em] text-white/40">§ 03</span>
            <span className="text-sm text-white/70">Performance gerenciada</span>
            <div className="flex-1 h-px bg-white/8" />
          </div>
          <PerformanceBlock />
        </div>

        {/* Bloco 4 — Eficiência */}
        <div className="mt-24 md:mt-32">
          <div className="flex items-center gap-4 mb-10">
            <span className="text-[10px] uppercase tracking-[0.28em] text-white/40">§ 04</span>
            <span className="text-sm text-white/70">Eficiência estratégica</span>
            <div className="flex-1 h-px bg-white/8" />
          </div>
          <EficienciaBlock />
        </div>

        {/* CTA */}
        <div className="mt-24 md:mt-32 flex flex-col items-center text-center">
          <div className="h-px w-16 mb-6" style={{ background: GOLD }} />
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick("numeros_resultados_cta")}
            className="group inline-flex items-center gap-3 text-sm md:text-base text-white/85 hover:text-white transition-colors"
          >
            <span>Veja como esses resultados podem ser construídos no seu negócio</span>
            <span
              className="inline-block transition-transform group-hover:translate-x-1"
              style={{ color: GOLD }}
            >
              →
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
