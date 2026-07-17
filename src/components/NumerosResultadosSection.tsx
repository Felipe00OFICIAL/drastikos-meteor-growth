import { useEffect, useRef, useState } from "react";
import { CountUp } from "@/components/ui/count-up";
import { Megaphone, Target, TrendingUp } from "lucide-react";
import goldenBars from "@/assets/golden-bars-3d.jpg";
import SectionCTA from "@/components/SectionCTA";


const GOLD = "#C6A86A";
const HAIRLINE = "#EAEAEA";
const INK = "#111111";
const MUTED = "#6B6B6B";

/* ---------- Hook ---------- */
function useInView(threshold = 0.2) {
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

/* ---------- Reveal wrapper (fade + translateY) ---------- */
function Reveal({
  children,
  delay = 0,
  className = "",
  as: Tag = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: any;
}) {
  const { ref, inView } = useInView(0.15);
  return (
    <Tag
      ref={ref as any}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(18px)",
        transition: `opacity 900ms ease-out ${delay}ms, transform 900ms cubic-bezier(0.22,1,0.36,1) ${delay}ms`,
      }}
    >
      {children}
    </Tag>
  );
}

/* Small editorial section label */
function Kicker({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="text-[10px] md:text-[11px] uppercase mb-4 md:mb-6"
      style={{ color: GOLD, letterSpacing: "0.28em", fontWeight: 500 }}
    >
      {children}
    </div>
  );
}

/* Hairline divider between editorial blocks */
function Rule() {
  return <div className="h-px w-full" style={{ background: HAIRLINE }} />;
}

/* ---------- HERO EDITORIAL CARD ---------- */
function HeroBlock() {
  const { ref, inView } = useInView(0.25);
  return (
    <div
      ref={ref}
      className="relative overflow-hidden col-span-12"
      style={{ background: INK }}
    >
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.06]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, #ffffff 0, #ffffff 1px, transparent 1px, transparent 84px)",
        }}
      />
      <div
        className="absolute top-0 left-0 h-[2px]"
        style={{
          background: GOLD,
          width: inView ? "18%" : "0%",
          transition: "width 1600ms cubic-bezier(0.22,1,0.36,1) 200ms",
        }}
      />

      <div className="relative px-6 py-14 md:px-20 md:py-24 lg:py-28 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-center">
        <div className="md:col-span-6">
          <div
            className="text-[10px] md:text-[11px] uppercase mb-5"
            style={{ color: GOLD, letterSpacing: "0.32em" }}
          >
            § 01 — Carteira
          </div>
          <h3
            className="font-heading text-white leading-[1.1]"
            style={{ fontSize: "clamp(1.5rem, 3vw, 2.5rem)", letterSpacing: "-0.02em" }}
          >
            Nenhum cliente fica sem estratégia.
          </h3>
          <p
            className="mt-6 md:mt-8 text-[13px] md:text-[15px] leading-[1.7] max-w-md"
            style={{ color: "rgba(255,255,255,0.62)" }}
          >
            Todos os projetos são acompanhados semanalmente, com otimizações
            constantes, indicadores de desempenho e evolução contínua.
          </p>
        </div>

        <div className="md:col-span-6 flex md:justify-end justify-center">
          <div
            className="relative flex items-center justify-center rounded-full"
            style={{
              width: "clamp(240px, 32vw, 380px)",
              height: "clamp(240px, 32vw, 380px)",
              border: `1px solid ${GOLD}`,
              boxShadow: inView
                ? `0 0 0 12px rgba(198,168,106,0.06), inset 0 0 0 1px rgba(198,168,106,0.25)`
                : "none",
              transition: "box-shadow 1400ms ease-out 400ms",
            }}
          >
            <div className="text-center px-6">
              <div
                className="font-heading text-white leading-none tabular-nums"
                style={{
                  fontSize: "clamp(3.5rem, 7vw, 6rem)",
                  letterSpacing: "-0.05em",
                  fontWeight: 400,
                }}
              >
                {inView ? <CountUp end={100} duration={2000} suffix="%" /> : "0%"}
              </div>
              <div
                className="mt-4 uppercase text-[10px] md:text-[11px]"
                style={{ color: GOLD, letterSpacing: "0.32em" }}
              >
                Clientes Ativos
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- PERFIL DOS CLIENTES ---------- */
const perfil = [
  { pct: 45, label: "Empresas com operações multi-serviço" },
  { pct: 35, label: "Negócios especializados" },
  { pct: 20, label: "Empresas Premium" },
];
function PerfilBlock() {
  const { ref, inView } = useInView(0.25);
  const R = 70;
  const C = 2 * Math.PI * R;
  let offset = 0;
  const shades = [GOLD, INK, "#D9D9D9"];

  return (
    <Reveal className="col-span-12 md:col-span-7" delay={100}>
      <div ref={ref} className="px-2 md:px-4 py-10 md:py-16">
        <Kicker>§ 02 — Perfil</Kicker>
        <h3
          className="font-heading text-[#111111] leading-[1.15]"
          style={{ fontSize: "clamp(1.4rem, 2.4vw, 2rem)", letterSpacing: "-0.02em" }}
        >
          Quem confia na Drastikos.
        </h3>

        <div className="mt-10 md:mt-14 grid grid-cols-1 md:grid-cols-[auto_1fr] gap-10 md:gap-16 items-center">
          <div className="relative w-[180px] h-[180px] md:w-[220px] md:h-[220px] mx-auto md:mx-0">
            <svg viewBox="0 0 200 200" className="w-full h-full -rotate-90">
              <circle cx="100" cy="100" r={R} fill="none" stroke="#F4F4F4" strokeWidth="2" />
              {perfil.map((p, i) => {
                const len = (p.pct / 100) * C;
                const el = (
                  <circle
                    key={i}
                    cx="100"
                    cy="100"
                    r={R}
                    fill="none"
                    stroke={shades[i]}
                    strokeWidth="2"
                    strokeDasharray={`${inView ? len : 0} ${C}`}
                    strokeDashoffset={-offset}
                    style={{
                      transition: `stroke-dasharray 1600ms cubic-bezier(0.22,1,0.36,1) ${i * 260}ms`,
                    }}
                  />
                );
                offset += len;
                return el;
              })}
            </svg>
          </div>

          <ul className="space-y-6 md:space-y-8">
            {perfil.map((p, i) => (
              <li key={i}>
                <div className="flex items-baseline gap-4">
                  <span
                    className="font-heading tabular-nums text-[#111111]"
                    style={{
                      fontSize: "clamp(2rem, 3.5vw, 3rem)",
                      letterSpacing: "-0.03em",
                      fontWeight: 400,
                    }}
                  >
                    {inView ? <CountUp end={p.pct} duration={1400} suffix="%" /> : "0%"}
                  </span>
                  <span
                    className="h-px flex-1"
                    style={{ background: HAIRLINE }}
                  />
                </div>
                <div
                  className="mt-2 text-[13px] md:text-[14px]"
                  style={{ color: MUTED, letterSpacing: "0.01em" }}
                >
                  {p.label}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Reveal>
  );
}

/* ---------- EFICIÊNCIA ESTRATÉGICA ---------- */
function EficienciaBlock() {
  const { ref, inView } = useInView(0.3);
  return (
    <Reveal className="col-span-12 md:col-span-5" delay={200}>
      <div
        ref={ref}
        className="relative overflow-hidden px-6 md:px-10 py-10 md:py-16 h-full"
        style={{ background: INK }}
      >
        <Kicker>§ 03 — Eficiência</Kicker>
        <div
          className="font-heading text-white leading-none tabular-nums"
          style={{
            fontSize: "clamp(3rem, 6vw, 5rem)",
            letterSpacing: "-0.05em",
            fontWeight: 400,
          }}
        >
          +R$ 3,6 <span style={{ color: GOLD }}>Milhões</span>
        </div>
        <p
          className="mt-6 text-[13px] md:text-[15px] leading-[1.7] max-w-sm"
          style={{ color: "rgba(255,255,255,0.62)" }}
        >
          Economizados através de estratégia, otimização e inteligência operacional.
        </p>

        <div
          className="mt-10 md:mt-14 relative w-full overflow-hidden rounded-sm"
          style={{
            aspectRatio: "16 / 10",
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(16px)",
            transition: "opacity 1200ms ease-out 300ms, transform 1200ms cubic-bezier(0.22,1,0.36,1) 300ms",
          }}
        >
          <img
            src={goldenBars}
            alt="Barras douradas representando eficiência"
            loading="lazy"
            width={1024}
            height={1024}
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </Reveal>
  );
}

/* ---------- PERFORMANCE GERENCIADA ---------- */
function PerformanceBlock() {
  const { ref, inView } = useInView(0.25);
  const items = [
    { big: "+R$ 7 Milhões", label: "Gerenciados em mídia paga", Icon: Megaphone },
    { big: "200 Mil", label: "Campanhas analisadas", Icon: Target },
    { big: "R$ 2 Milhões", label: "Retorno gerado", Icon: TrendingUp },
  ];
  // dots along the line path
  const dots = [
    { cx: 60, cy: 100 },
    { cx: 160, cy: 88 },
    { cx: 260, cy: 66 },
    { cx: 360, cy: 52 },
    { cx: 460, cy: 34 },
    { cx: 560, cy: 18 },
  ];
  return (
    <Reveal className="col-span-12" delay={100}>
      <div
        ref={ref}
        className="relative overflow-hidden px-6 md:px-16 py-14 md:py-20"
        style={{ background: INK }}
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-end">
          <div className="md:col-span-5">
            <div
              className="text-[10px] md:text-[11px] uppercase mb-4 md:mb-6"
              style={{ color: GOLD, letterSpacing: "0.28em", fontWeight: 500 }}
            >
              § 04 — Performance
            </div>
            <h3
              className="font-heading text-white leading-[1.15]"
              style={{ fontSize: "clamp(1.6rem, 2.8vw, 2.4rem)", letterSpacing: "-0.02em" }}
            >
              Performance que se vê nos números.
            </h3>
          </div>

          <div className="md:col-span-7">
            <svg viewBox="0 0 600 140" className="w-full h-28 md:h-36">
              <line x1="0" y1="120" x2="600" y2="120" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
              {[30, 60, 90].map((y) => (
                <line
                  key={y}
                  x1="0"
                  y1={y}
                  x2="600"
                  y2={y}
                  stroke="rgba(255,255,255,0.06)"
                  strokeDasharray="2 4"
                  strokeWidth="1"
                />
              ))}
              <path
                d="M0,110 C90,100 150,92 220,78 C290,60 340,58 410,42 C480,26 530,20 600,10"
                fill="none"
                stroke={GOLD}
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeDasharray="900"
                strokeDashoffset={inView ? 0 : 900}
                style={{ transition: "stroke-dashoffset 2200ms ease-out 200ms" }}
              />
              {dots.map((d, i) => (
                <circle
                  key={i}
                  cx={d.cx}
                  cy={d.cy}
                  r="4"
                  fill={INK}
                  stroke={GOLD}
                  strokeWidth="1.5"
                  style={{
                    opacity: inView ? 1 : 0,
                    transition: `opacity 400ms ease-out ${800 + i * 220}ms`,
                  }}
                />
              ))}
            </svg>
          </div>
        </div>

        <div className="mt-12 md:mt-16">
          <div
            className="grid grid-cols-1 md:grid-cols-3"
            style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}
          >
            {items.map((it, i) => {
              const Icon = it.Icon;
              return (
                <div
                  key={i}
                  className="py-10 md:py-14 md:px-10 flex flex-col items-center text-center"
                  style={{
                    borderLeft:
                      i > 0 ? "1px solid rgba(255,255,255,0.08)" : "none",
                    borderTop:
                      i > 0 ? "1px solid rgba(255,255,255,0.08)" : "none",
                  }}
                >
                  <div
                    className="flex items-center justify-center rounded-full mb-6"
                    style={{
                      width: 56,
                      height: 56,
                      border: `1px solid ${GOLD}`,
                    }}
                  >
                    <Icon size={22} color={GOLD} strokeWidth={1.4} />
                  </div>
                  <div
                    className="font-heading text-white leading-none tabular-nums"
                    style={{
                      fontSize: "clamp(2.25rem, 4.5vw, 3.5rem)",
                      letterSpacing: "-0.04em",
                      fontWeight: 400,
                    }}
                  >
                    {it.big}
                  </div>
                  <div
                    className="mt-4 text-[11px] md:text-[12px] uppercase"
                    style={{ color: GOLD, letterSpacing: "0.22em" }}
                  >
                    {it.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Reveal>
  );
}

/* ---------- RETORNO MÉDIO ---------- */
function RetornoBlock() {
  const { ref, inView } = useInView(0.3);
  return (
    <Reveal className="col-span-12" delay={100}>
      <div
        ref={ref}
        className="px-6 md:px-16 pb-14 md:pb-24 pt-0 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-center"
      >
        <div className="md:col-span-5 pt-14 md:pt-24">
          <Kicker>§ 05 — Retorno</Kicker>
          <h3
            className="font-heading text-[#111111] leading-[1.15]"
            style={{ fontSize: "clamp(1.4rem, 2.4vw, 2rem)", letterSpacing: "-0.02em" }}
          >
            ROI médio observado.
          </h3>
          <p
            className="mt-6 text-[13px] md:text-[15px] leading-[1.7] max-w-md"
            style={{ color: MUTED }}
          >
            Resultados variam conforme cada segmento, mas nossa metodologia
            busca maximizar o potencial de cada operação.
          </p>
        </div>

        <div className="md:col-span-7 pt-14 md:pt-24">
          <div className="flex items-center gap-4 md:gap-6 justify-start md:justify-end flex-wrap">
            {/* Círculo cinza — inicial */}
            <div
              className="relative flex items-center justify-center rounded-full"
              style={{
                width: "clamp(140px, 18vw, 200px)",
                height: "clamp(140px, 18vw, 200px)",
                border: `1px solid ${HAIRLINE}`,
                background: "#F5F5F5",
              }}
            >
              <div className="text-center">
                <div
                  className="font-heading tabular-nums leading-none"
                  style={{
                    fontSize: "clamp(2rem, 3.5vw, 3rem)",
                    color: "#9A9A9A",
                    letterSpacing: "-0.03em",
                    fontWeight: 400,
                  }}
                >
                  {inView ? <CountUp end={30} duration={1200} suffix="%" /> : "0%"}
                </div>
                <div
                  className="mt-2 text-[9px] md:text-[10px] uppercase"
                  style={{ color: MUTED, letterSpacing: "0.24em" }}
                >
                  Médio Inicial
                </div>
              </div>
            </div>

            {/* Seta */}
            <div
              className="flex items-center justify-center rounded-full"
              style={{
                width: 36,
                height: 36,
                background: GOLD,
                color: INK,
                fontSize: 18,
              }}
            >
              →
            </div>

            {/* Círculo preto — potencial */}
            <div
              className="relative flex items-center justify-center rounded-full"
              style={{
                width: "clamp(170px, 22vw, 240px)",
                height: "clamp(170px, 22vw, 240px)",
                background: INK,
                boxShadow: inView
                  ? `0 0 0 10px rgba(198,168,106,0.06)`
                  : "none",
                transition: "box-shadow 1200ms ease-out 400ms",
              }}
            >
              <div className="text-center">
                <div
                  className="font-heading tabular-nums leading-none"
                  style={{
                    fontSize: "clamp(2.6rem, 4.5vw, 4rem)",
                    color: GOLD,
                    letterSpacing: "-0.04em",
                    fontWeight: 400,
                  }}
                >
                  {inView ? <CountUp end={75} duration={1800} suffix="%" /> : "0%"}
                </div>
                <div
                  className="mt-2 text-[9px] md:text-[10px] uppercase"
                  style={{ color: "rgba(255,255,255,0.6)", letterSpacing: "0.24em" }}
                >
                  Médio Potencial
                </div>
              </div>
            </div>
          </div>

          <div
            className="mt-6 md:text-right text-[12px] md:text-[13px]"
            style={{ color: GOLD, letterSpacing: "0.02em" }}
          >
            Aumento potencial <span style={{ borderBottom: `1px solid ${GOLD}` }}>de retorno.</span>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

/* ---------- Seção principal ---------- */
export default function NumerosResultadosSection() {
  return (
    <section className="relative bg-white py-20 md:py-40">
      <div className="container mx-auto px-6 md:px-10 max-w-[1240px]">
        {/* Editorial header */}
        <Reveal>
          <div className="max-w-3xl mb-16 md:mb-28">
            <div className="flex items-center gap-4 mb-8">
              <div className="h-px w-10" style={{ background: GOLD }} />
              <span
                className="text-[10px] md:text-[11px] uppercase"
                style={{ color: GOLD, letterSpacing: "0.34em" }}
              >
                Performance Report · 2026
              </span>
            </div>
            <h2
              className="font-heading text-[#111111]"
              style={{
                fontSize: "clamp(2.25rem, 6vw, 5rem)",
                letterSpacing: "-0.035em",
                lineHeight: 1.02,
                fontWeight: 400,
              }}
            >
              Resultados construídos.
              <br />
              <span style={{ color: MUTED }}>Não prometidos.</span>
            </h2>
            <p
              className="mt-8 md:mt-10 text-[14px] md:text-[16px] leading-[1.75] max-w-xl"
              style={{ color: MUTED }}
            >
              Enquanto muitas agências vendem expectativas, nós acompanhamos
              métricas, processos e crescimento real. Cada projeto é
              monitorado continuamente para gerar previsibilidade,
              eficiência e retorno mensurável.
            </p>
          </div>
        </Reveal>

        {/* Editorial composition */}
        <div className="grid grid-cols-12 gap-0">
          <HeroBlock />
          <PerfilBlock />
          <EficienciaBlock />
        </div>

        <PerformanceBlock />

        <RetornoBlock />

        <SectionCTA
          label="Construir meus resultados"
          message="Olá! Quero construir resultados reais e mensuráveis com a Drastikos."
          trackLabel="cta_resultados"
        />
      </div>
    </section>
  );
}

