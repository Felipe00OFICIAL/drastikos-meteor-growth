import { useEffect, useRef, useState } from "react";
import { CountUp } from "@/components/ui/count-up";
import {
  TrendingUp,
  Users,
  Wallet,
  Coins,
  BarChart3,
  Gauge,
} from "lucide-react";

const GOLD = "#C6A86A";
const BORDER = "#ECECEC";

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

/* ---------- Card wrapper ---------- */
function Card({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const { ref, inView } = useInView(0.15);
  return (
    <div
      ref={ref}
      className={`group relative bg-white transition-all duration-700 ease-out
        hover:-translate-y-1 ${className}`}
      style={{
        borderRadius: 22,
        border: `1px solid ${BORDER}`,
        boxShadow:
          "0 1px 2px rgba(17,17,17,0.03), 0 8px 24px -12px rgba(17,17,17,0.06)",
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(16px)",
        transitionDelay: `${delay}ms`,
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 rounded-[22px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          boxShadow: `0 0 0 1px ${GOLD}22, 0 20px 60px -20px ${GOLD}33`,
        }}
      />
      <div className="relative">{children}</div>
    </div>
  );
}

function CardHeader({
  icon: Icon,
  eyebrow,
  title,
}: {
  icon: React.ComponentType<any>;
  eyebrow: string;
  title: string;
}) {
  return (
    <div className="flex items-start justify-between gap-4 mb-8">
      <div>
        <div
          className="text-[10px] uppercase tracking-[0.24em] mb-2"
          style={{ color: GOLD }}
        >
          {eyebrow}
        </div>
        <h3 className="text-[18px] font-heading text-[#111111] tracking-tight">
          {title}
        </h3>
      </div>
      <div
        className="relative w-11 h-11 rounded-xl flex items-center justify-center transition-transform duration-500 group-hover:-translate-y-0.5"
        style={{
          background:
            "linear-gradient(180deg, #FFFFFF 0%, #FAFAFA 100%)",
          border: `1px solid ${BORDER}`,
          boxShadow: `inset 0 -1px 0 ${GOLD}22, 0 4px 10px -6px rgba(17,17,17,0.1)`,
        }}
      >
        <Icon className="w-5 h-5" strokeWidth={1.5} />
        <span
          className="absolute inset-0 rounded-xl pointer-events-none"
          style={{
            background: `radial-gradient(60% 60% at 50% 30%, ${GOLD}22, transparent 70%)`,
          }}
        />
      </div>
    </div>
  );
}

/* ---------- CARD 1 — Hero: Carteira Consolidada ---------- */
function HeroCard() {
  const { ref, inView } = useInView(0.2);
  const R = 78;
  const C = 2 * Math.PI * R;
  return (
    <Card className="p-8 md:p-12 lg:col-span-3">
      <div ref={ref} className="grid md:grid-cols-[auto_1fr] lg:grid-cols-[auto_1fr_auto] gap-8 md:gap-10 lg:gap-14 items-center">
        {/* Donut */}
        <div className="relative w-[180px] h-[180px] md:w-[200px] md:h-[200px] mx-auto md:mx-0 flex-none">
          <svg viewBox="0 0 200 200" className="w-full h-full -rotate-90">
            <circle cx="100" cy="100" r={R} fill="none" stroke="#F2F2F2" strokeWidth="10" />
            <circle
              cx="100"
              cy="100"
              r={R}
              fill="none"
              stroke={GOLD}
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={`${inView ? C : 0} ${C}`}
              style={{ transition: "stroke-dasharray 1600ms cubic-bezier(0.22,1,0.36,1)" }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="text-[44px] md:text-[48px] font-heading font-bold text-[#111111] leading-none tabular-nums" style={{ letterSpacing: "-0.03em" }}>
              {inView ? <CountUp end={100} duration={1600} suffix="%" /> : "0%"}
            </div>
            <div className="mt-2 text-[11px] md:text-[13px] text-[#666] uppercase tracking-[0.16em]">
              Clientes ativos
            </div>
          </div>
        </div>

        {/* Texto */}
        <div className="min-w-0">
          <div className="text-[10px] uppercase tracking-[0.24em] mb-3" style={{ color: GOLD }}>
            Carteira consolidada
          </div>
          <h3 className="text-[22px] md:text-[26px] lg:text-[28px] font-heading text-[#111111] leading-[1.15] break-words" style={{ letterSpacing: "-0.02em" }}>
            Todos os clientes ativos e acompanhados pela equipe Drastikos.
          </h3>
          <p className="mt-4 text-[14px] md:text-[15px] text-[#666] leading-relaxed max-w-md">
            Nenhum cliente ativo é deixado sem estratégia. Cada operação é monitorada, otimizada e evoluída semanalmente.
          </p>
        </div>


        {/* Mini dashboard visual */}
        <div className="hidden lg:block w-[260px]">
          <div
            className="rounded-2xl p-5"
            style={{
              background: "linear-gradient(180deg, #FAFAFA 0%, #FFFFFF 100%)",
              border: `1px solid ${BORDER}`,
            }}
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-[11px] text-[#888] uppercase tracking-[0.18em]">Growth</span>
              <span className="text-[11px] font-medium" style={{ color: GOLD }}>+38%</span>
            </div>
            <svg viewBox="0 0 220 80" className="w-full h-16">
              <defs>
                <linearGradient id="heroLine" x1="0" x2="1">
                  <stop offset="0" stopColor={GOLD} stopOpacity="0.1" />
                  <stop offset="1" stopColor={GOLD} stopOpacity="0.6" />
                </linearGradient>
                <linearGradient id="heroFill" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0" stopColor={GOLD} stopOpacity="0.18" />
                  <stop offset="1" stopColor={GOLD} stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M0,60 C30,55 50,50 70,45 C95,38 115,42 140,30 C165,20 185,18 220,10 L220,80 L0,80 Z"
                fill="url(#heroFill)"
                style={{
                  opacity: inView ? 1 : 0,
                  transition: "opacity 1200ms ease-out 600ms",
                }}
              />
              <path
                d="M0,60 C30,55 50,50 70,45 C95,38 115,42 140,30 C165,20 185,18 220,10"
                fill="none"
                stroke="url(#heroLine)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="400"
                strokeDashoffset={inView ? 0 : 400}
                style={{ transition: "stroke-dashoffset 1800ms ease-out" }}
              />
            </svg>
            <div className="mt-3 grid grid-cols-3 gap-2 text-center">
              {["Q1", "Q2", "Q3"].map((q) => (
                <div key={q} className="text-[10px] text-[#999]">{q}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}

/* ---------- CARD 2 — Perfil dos clientes ---------- */
const perfil = [
  { pct: 45, label: "Abrangente", desc: "Operações multi-serviço", color: GOLD },
  { pct: 35, label: "Segmentado", desc: "Foco em um nicho vertical", color: "#111111" },
  { pct: 20, label: "Boutique", desc: "Especializado · Ticket alto", color: "#D9C9A3" },
];
function PerfilCard() {
  const { ref, inView } = useInView(0.25);
  const R = 60;
  const C = 2 * Math.PI * R;
  let offset = 0;
  return (
    <Card className="p-8 md:p-10" delay={100}>
      <CardHeader icon={Users} eyebrow="§ Perfil" title="Perfil dos clientes" />
      <div ref={ref} className="grid grid-cols-[auto_1fr] gap-8 items-center">
        <div className="relative w-[160px] h-[160px]">
          <svg viewBox="0 0 160 160" className="w-full h-full -rotate-90">
            <circle cx="80" cy="80" r={R} fill="none" stroke="#F2F2F2" strokeWidth="12" />
            {perfil.map((p, i) => {
              const len = (p.pct / 100) * C;
              const el = (
                <circle
                  key={i}
                  cx="80"
                  cy="80"
                  r={R}
                  fill="none"
                  stroke={p.color}
                  strokeWidth="12"
                  strokeDasharray={`${inView ? len : 0} ${C}`}
                  strokeDashoffset={-offset}
                  style={{ transition: `stroke-dasharray 1400ms cubic-bezier(0.22,1,0.36,1) ${i * 200}ms` }}
                />
              );
              offset += len;
              return el;
            })}
          </svg>
        </div>
        <ul className="space-y-4">
          {perfil.map((p, i) => (
            <li key={i} className="flex items-baseline gap-3">
              <span className="w-1.5 h-1.5 rounded-full flex-none translate-y-[-2px]" style={{ background: p.color }} />
              <div className="flex-1">
                <div className="flex items-baseline gap-2">
                  <span className="text-[24px] font-heading font-bold text-[#111111] tabular-nums" style={{ letterSpacing: "-0.02em" }}>
                    {inView ? <CountUp end={p.pct} duration={1400} suffix="%" /> : "0%"}
                  </span>
                  <span className="text-[15px] text-[#111111] font-medium">{p.label}</span>
                </div>
                <div className="text-[13px] text-[#888] mt-0.5">{p.desc}</div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}

/* ---------- CARD 3 — Performance Gerenciada ---------- */
function PerformanceCard() {
  const { ref, inView } = useInView(0.25);
  const items = [
    { big: "+R$ 7 Mi", label: "Gerenciados em ADS" },
    { big: "+200 mil", label: "Campanhas criadas, otimizadas ou acompanhadas" },
    { big: "+R$ 2 Mi", label: "Retorno gerado aos clientes" },
  ];
  return (
    <Card className="p-8 md:p-10" delay={200}>
      <CardHeader icon={TrendingUp} eyebrow="§ Performance" title="Performance Gerenciada" />
      <div ref={ref}>
        <svg viewBox="0 0 400 100" className="w-full h-24 mb-8">
          <defs>
            <linearGradient id="perfFill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor={GOLD} stopOpacity="0.2" />
              <stop offset="1" stopColor={GOLD} stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0,80 C60,70 100,72 150,55 C200,40 240,45 290,30 C340,18 370,15 400,10 L400,100 L0,100 Z"
            fill="url(#perfFill)"
            style={{ opacity: inView ? 1 : 0, transition: "opacity 1200ms ease-out 500ms" }}
          />
          <path
            d="M0,80 C60,70 100,72 150,55 C200,40 240,45 290,30 C340,18 370,15 400,10"
            fill="none"
            stroke={GOLD}
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="600"
            strokeDashoffset={inView ? 0 : 600}
            style={{ transition: "stroke-dashoffset 1800ms ease-out" }}
          />
          {[0, 150, 290, 400].map((x, i) => (
            <circle
              key={i}
              cx={x}
              cy={[80, 55, 30, 10][i]}
              r="3"
              fill="#fff"
              stroke={GOLD}
              strokeWidth="1.5"
              style={{
                opacity: inView ? 1 : 0,
                transition: `opacity 400ms ease-out ${1200 + i * 150}ms`,
              }}
            />
          ))}
        </svg>
        <div className="grid grid-cols-3 gap-4">
          {items.map((it, i) => (
            <div key={i} className="border-t pt-4" style={{ borderColor: BORDER }}>
              <div className="text-[22px] md:text-[26px] font-heading font-bold text-[#111111]" style={{ letterSpacing: "-0.02em" }}>
                {it.big}
              </div>
              <div className="text-[13px] text-[#666] mt-1 leading-snug">{it.label}</div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}

/* ---------- CARD 4 — Eficiência Estratégica ---------- */
function EficienciaCard() {
  const { ref, inView } = useInView(0.3);
  return (
    <Card className="p-8 md:p-10 lg:col-span-2" delay={300}>
      <CardHeader icon={Coins} eyebrow="§ Eficiência" title="Eficiência Estratégica" />
      <div ref={ref} className="grid md:grid-cols-[1.2fr_1fr] gap-8 items-center">
        <div className="min-w-0">
          <div className="text-[40px] md:text-[52px] lg:text-[60px] font-heading font-bold text-[#111111] leading-none whitespace-nowrap" style={{ letterSpacing: "-0.03em" }}>
            +R$ 3,6 <span style={{ color: GOLD }}>Mi</span>
          </div>
          <div className="mt-3 text-[14px] md:text-[15px] text-[#666] max-w-md leading-relaxed">
            Economizados através de estratégia, otimização e realocação inteligente de investimento.
          </div>
        </div>
        {/* Ilustração moedas empilhadas */}
        <div className="relative h-[140px] flex items-end justify-center gap-3">
          {[70, 100, 130, 90].map((h, i) => (
            <div
              key={i}
              className="w-10 rounded-t-md"
              style={{
                height: inView ? h : 0,
                background: i % 2 === 0
                  ? "linear-gradient(180deg, #F4E7C7 0%, #C6A86A 100%)"
                  : "linear-gradient(180deg, #FAFAFA 0%, #E5E5E5 100%)",
                border: `1px solid ${BORDER}`,
                boxShadow: "0 4px 10px -6px rgba(17,17,17,0.15)",
                transition: `height 1200ms cubic-bezier(0.22,1,0.36,1) ${i * 150}ms`,
              }}
            />
          ))}
        </div>
      </div>
    </Card>
  );
}

/* ---------- CARD 5 — Retorno Médio ---------- */
function RetornoCard() {
  const { ref, inView } = useInView(0.3);
  return (
    <Card className="p-8 md:p-10" delay={400}>
      <CardHeader icon={BarChart3} eyebrow="§ Retorno" title="Retorno Médio" />
      <div ref={ref}>
        <div className="flex items-baseline gap-3">
          <span className="text-[28px] font-heading text-[#999] tabular-nums">
            {inView ? <CountUp end={30} duration={1200} suffix="%" /> : "0%"}
          </span>
          <span className="text-[#C6A86A]">→</span>
          <span className="text-[48px] font-heading font-bold text-[#111111] tabular-nums" style={{ letterSpacing: "-0.03em" }}>
            {inView ? <CountUp end={75} duration={1600} suffix="%" /> : "0%"}
          </span>
        </div>
        <div className="text-[13px] text-[#666] mt-1">Retorno médio observado</div>
        <div className="mt-6 flex items-end gap-2 h-16">
          {[30, 42, 55, 60, 68, 75].map((v, i) => (
            <div
              key={i}
              className="flex-1 rounded-t-sm"
              style={{
                height: inView ? `${v}%` : "0%",
                background: i === 5 ? GOLD : "#E8E8E8",
                transition: `height 900ms cubic-bezier(0.22,1,0.36,1) ${i * 100}ms`,
              }}
            />
          ))}
        </div>
      </div>
    </Card>
  );
}

/* ---------- CARD 6 — Impacto no faturamento ---------- */
function FaturamentoCard() {
  const { ref, inView } = useInView(0.3);
  // velocímetro semicírculo
  const R = 70;
  const C = Math.PI * R;
  const pct = 0.85;
  return (
    <Card className="p-8 md:p-10" delay={500}>
      <CardHeader icon={Gauge} eyebrow="§ Faturamento" title="Impacto no faturamento" />
      <div ref={ref}>
        <div className="relative mx-auto w-[200px] h-[110px]">
          <svg viewBox="0 0 200 110" className="w-full h-full">
            <path
              d={`M 20 100 A ${R} ${R} 0 0 1 180 100`}
              fill="none"
              stroke="#F2F2F2"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <path
              d={`M 20 100 A ${R} ${R} 0 0 1 180 100`}
              fill="none"
              stroke={GOLD}
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={C}
              strokeDashoffset={inView ? C * (1 - pct) : C}
              style={{ transition: "stroke-dashoffset 1600ms cubic-bezier(0.22,1,0.36,1)" }}
            />
          </svg>
          <div className="absolute inset-x-0 bottom-0 text-center">
            <div className="text-[11px] text-[#888] uppercase tracking-[0.18em]">Aumento potencial</div>
          </div>
        </div>
        <div className="mt-4 flex items-baseline justify-center gap-3">
          <span className="text-[20px] font-heading text-[#999]">+R$ 5k</span>
          <span style={{ color: GOLD }}>→</span>
          <span className="text-[32px] font-heading font-bold text-[#111111]" style={{ letterSpacing: "-0.02em" }}>
            R$ 25k
          </span>
        </div>
        <div className="text-center text-[13px] text-[#666] mt-2">
          Aumento potencial do faturamento mensal
        </div>
      </div>
    </Card>
  );
}

/* ---------- Seção principal ---------- */
export default function NumerosResultadosSection() {
  return (
    <section className="relative py-20 md:py-28 bg-white">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="max-w-3xl mb-14 md:mb-20">
          <div className="flex items-center gap-3 mb-5">
            <div className="h-px w-10" style={{ background: GOLD }} />
            <span className="text-[11px] uppercase tracking-[0.28em]" style={{ color: GOLD }}>
              Performance Report · 2026
            </span>
          </div>
          <h2
            className="font-heading text-[#111111] leading-[1.05]"
            style={{ fontSize: "clamp(2rem, 5.5vw, 4rem)", letterSpacing: "-0.03em" }}
          >
            Resultados em <span style={{ color: GOLD }}>Números</span>
          </h2>
          <p className="mt-5 text-[16px] md:text-[18px] text-[#666] max-w-xl leading-relaxed">
            Estratégia não é promessa. É construção, acompanhamento e resultado mensurável.
          </p>
        </div>

        {/* Grid assimétrico dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          <HeroCard />
          <PerfilCard />
          <PerformanceCard />
          <EficienciaCard />
          <RetornoCard />
          <FaturamentoCard />
        </div>
      </div>
    </section>
  );
}
