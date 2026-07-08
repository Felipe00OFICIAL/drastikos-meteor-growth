import { useEffect, useRef, useState } from "react";
import { CountUp } from "@/components/ui/count-up";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { cn } from "@/lib/utils";

const GOLD = "#D4A63E";
const PAPER = "#FAFAF8";
const INK = "#111111";

/* ---------- helpers ---------- */

const Rule = ({ className = "" }: { className?: string }) => (
  <span
    aria-hidden
    className={cn("block h-px w-full", className)}
    style={{ background: GOLD }}
  />
);

const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <span
    className="inline-block text-[10px] sm:text-xs tracking-[0.28em] uppercase font-medium"
    style={{ color: GOLD }}
  >
    {children}
  </span>
);

/* Animated horizontal bar */
const GrowBar = ({
  target,
  delay = 0,
  duration = 1600,
}: {
  target: number; // 0-100
  delay?: number;
  duration?: number;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          const t = setTimeout(() => setW(target), delay);
          io.disconnect();
          return () => clearTimeout(t);
        }
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [target, delay]);
  return (
    <div ref={ref} className="relative h-[2px] w-full" style={{ background: "rgba(17,17,17,0.08)" }}>
      <div
        className="absolute inset-y-0 left-0"
        style={{
          width: `${w}%`,
          background: GOLD,
          transition: `width ${duration}ms cubic-bezier(0.22, 1, 0.36, 1)`,
        }}
      />
    </div>
  );
};

/* Decimal count-up (e.g. 3.6) — renders BR locale with comma */
const DecimalCount = ({
  end,
  duration = 2200,
  decimals = 1,
}: {
  end: number;
  duration?: number;
  decimals?: number;
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [val, setVal] = useState(0);
  const [started, setStarted] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || started) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setStarted(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [started]);
  useEffect(() => {
    if (!started) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(eased * end);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [started, end, duration]);
  return (
    <span ref={ref}>
      {val.toFixed(decimals).replace(".", ",")}
    </span>
  );
};

/* Animated SVG path (draw-in) */
const DrawPath = ({
  d,
  delay = 0,
  duration = 2400,
  strokeWidth = 1,
  className = "",
}: {
  d: string;
  delay?: number;
  duration?: number;
  strokeWidth?: number;
  className?: string;
}) => {
  const ref = useRef<SVGPathElement>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const len = el.getTotalLength();
    el.style.strokeDasharray = `${len}`;
    el.style.strokeDashoffset = `${len}`;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setTimeout(() => {
            el.style.transition = `stroke-dashoffset ${duration}ms cubic-bezier(0.22, 1, 0.36, 1)`;
            el.style.strokeDashoffset = "0";
            setDrawn(true);
          }, delay);
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [delay, duration]);

  return (
    <path
      ref={ref}
      d={d}
      fill="none"
      stroke={GOLD}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      className={className}
      data-drawn={drawn}
    />
  );
};

/* ---------- section ---------- */

const TrajetoriaSection = () => {
  const header = useScrollAnimation(0.2);
  const meteor = useScrollAnimation(0.15);
  const finance = useScrollAnimation(0.2);
  const clients = useScrollAnimation(0.25);
  const impact = useScrollAnimation(0.25);

  const trajectoryPoints = [
    { label: "Anos de mercado", value: "+7", note: "2019 → hoje" },
    { label: "Cobertura", value: "Brasil", note: "atendimento nacional" },
    { label: "Satisfação", value: "+90%", note: "NPS positivo" },
    { label: "Estados atendidos", value: "+10", note: "presença ampla" },
    { label: "Projetos entregues", value: "+1.500", note: "portfólio ativo" },
    { label: "Clientes atendidos", value: "+600", note: "relacionamentos" },
  ];

  const financialLines = [
    { big: 7, prefix: "+R$ ", suffix: " Mi", label: "Gerenciados em ADS", bar: 100 },
    { big: 200, prefix: "+", suffix: " mil", label: "Campanhas criadas, otimizadas ou acompanhadas", bar: 72 },
    { big: 2, prefix: "+R$ ", suffix: " Mi", label: "De retorno gerado para clientes", bar: 48 },
  ];

  const clientProfile = [
    { pct: 35, name: "Segmentado", desc: "Foco em um nicho vertical" },
    { pct: 45, name: "Abrangente", desc: "Operações multi-serviço" },
    { pct: 20, name: "Boutique Especializado", desc: "Ticket alto, atendimento premium" },
  ];

  const slide = (v: boolean) =>
    cn(
      "transition-all duration-1000 ease-out",
      v ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
    );

  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ background: PAPER, color: INK }}
      aria-labelledby="trajetoria-heading"
    >
      {/* Top hairline */}
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16 pt-16 sm:pt-24 lg:pt-32">
        <Rule className="opacity-60" />
      </div>

      {/* ============ HEADER ============ */}
      <div
        ref={header.ref}
        className={cn("max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16 pt-8 sm:pt-14", slide(header.isVisible))}
      >
        <div className="grid grid-cols-12 gap-6 sm:gap-10 items-end">
          <div className="col-span-12 lg:col-span-2 flex lg:block items-center gap-3">
            <Eyebrow>01 — Relatório</Eyebrow>
          </div>
          <div className="col-span-12 lg:col-span-8">
            <h2
              id="trajetoria-heading"
              className="font-display font-normal leading-[1.02] tracking-tight"
              style={{
                color: INK,
                fontSize: "clamp(2rem, 5.4vw, 4.5rem)",
              }}
            >
              Números que <em className="not-italic" style={{ color: GOLD }}>comprovam</em>
              <br className="hidden sm:block" /> nossa trajetória.
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-2 text-right">
            <span className="text-[10px] tracking-[0.28em] uppercase text-black/50">
              Ed. 2026
            </span>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-6 sm:gap-10 mt-8 sm:mt-12">
          <div className="hidden lg:block lg:col-span-2" />
          <p className="col-span-12 lg:col-span-7 text-sm sm:text-base leading-relaxed text-black/70 max-w-2xl">
            Um panorama executivo da Drastikos — sete anos operando na fronteira entre performance,
            estratégia e branding. Os indicadores abaixo consolidam o volume, a distribuição e o
            impacto financeiro do nosso trabalho até 2026.
          </p>
          <div className="col-span-12 lg:col-span-3 flex lg:justify-end items-start">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-10" style={{ background: GOLD }} />
              <span className="text-[10px] tracking-[0.28em] uppercase text-black/50">Sumário</span>
            </div>
          </div>
        </div>
      </div>

      {/* ============ 1. METEOR TRAJECTORY ============ */}
      <div
        ref={meteor.ref}
        className={cn(
          "max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16 pt-20 sm:pt-32",
          slide(meteor.isVisible)
        )}
      >
        <div className="flex items-baseline justify-between mb-10 sm:mb-16">
          <Eyebrow>§ 01 · Trajetória</Eyebrow>
          <span className="text-[10px] tracking-[0.28em] uppercase text-black/40">
            06 marcos
          </span>
        </div>

        {/* Desktop meteor path */}
        <div className="hidden md:block relative">
          <svg
            viewBox="0 0 1200 340"
            className="w-full h-auto"
            preserveAspectRatio="none"
            aria-hidden
          >
            <DrawPath
              d="M 20 280 C 220 260, 320 90, 520 130 S 820 300, 980 120 L 1170 60"
              strokeWidth={1.25}
              duration={2800}
            />
            {/* dot markers */}
            {[
              { x: 20, y: 280 },
              { x: 260, y: 175 },
              { x: 520, y: 130 },
              { x: 720, y: 210 },
              { x: 980, y: 120 },
              { x: 1170, y: 60 },
            ].map((p, i) => (
              <circle
                key={i}
                cx={p.x}
                cy={p.y}
                r={3}
                fill={GOLD}
                style={{
                  opacity: 0,
                  animation: `trj-dot 400ms ease-out forwards`,
                  animationDelay: `${900 + i * 260}ms`,
                }}
              />
            ))}
          </svg>

          {/* labels floating on the trajectory */}
          <div className="absolute inset-0">
            {trajectoryPoints.map((pt, i) => {
              const positions = [
                { left: "1%", top: "78%", align: "left" },
                { left: "20%", top: "38%", align: "left" },
                { left: "42%", top: "8%", align: "left" },
                { left: "58%", top: "58%", align: "left" },
                { left: "78%", top: "18%", align: "right" },
                { left: "92%", top: "-4%", align: "right" },
              ][i];
              return (
                <div
                  key={pt.label}
                  className="absolute max-w-[180px]"
                  style={{
                    left: positions.left,
                    top: positions.top,
                    transform: positions.align === "right" ? "translateX(-100%)" : undefined,
                    textAlign: positions.align as "left" | "right",
                    opacity: 0,
                    animation: `trj-fade 600ms ease-out forwards`,
                    animationDelay: `${1100 + i * 260}ms`,
                  }}
                >
                  <div className="text-[10px] tracking-[0.24em] uppercase text-black/50 mb-1">
                    {pt.label}
                  </div>
                  <div
                    className="font-display font-normal leading-none"
                    style={{ fontSize: "clamp(1.4rem, 2.4vw, 2.2rem)", color: INK }}
                  >
                    {pt.value}
                  </div>
                  <div className="text-[11px] text-black/45 mt-1 italic">{pt.note}</div>
                </div>
              );
            })}
          </div>

          {/* spacer so absolutely-positioned labels don't overlap next block */}
          <div className="h-32" />
        </div>

        {/* Mobile: vertical trajectory */}
        <div className="md:hidden relative pl-6">
          <span
            aria-hidden
            className="absolute left-[7px] top-2 bottom-2 w-px"
            style={{ background: GOLD, opacity: 0.6 }}
          />
          <div className="space-y-8">
            {trajectoryPoints.map((pt, i) => (
              <div key={pt.label} className="relative">
                <span
                  aria-hidden
                  className="absolute -left-[22px] top-2 w-2 h-2 rounded-full"
                  style={{ background: GOLD }}
                />
                <div className="text-[9px] tracking-[0.24em] uppercase text-black/50 mb-1">
                  {pt.label}
                </div>
                <div
                  className="font-display font-normal leading-none"
                  style={{ fontSize: "1.9rem", color: INK }}
                >
                  {pt.value}
                </div>
                <div className="text-[11px] text-black/45 mt-1 italic">{pt.note}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ============ 2. FINANCIAL PANEL ============ */}
      <div
        ref={finance.ref}
        className={cn(
          "max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16 pt-24 sm:pt-40",
          slide(finance.isVisible)
        )}
      >
        <div className="grid grid-cols-12 gap-6 sm:gap-10">
          <div className="col-span-12 lg:col-span-3">
            <Eyebrow>§ 02 · Volume Financeiro</Eyebrow>
            <p className="mt-6 text-sm text-black/60 leading-relaxed max-w-xs">
              Capital operado, campanhas conduzidas e retorno gerado ao longo da operação.
            </p>
          </div>

          <div className="col-span-12 lg:col-span-9 lg:pl-10 lg:border-l lg:border-black/10">
            <div className="space-y-12 sm:space-y-16">
              {financialLines.map((row, i) => (
                <div key={row.label}>
                  <div className="flex items-end justify-between gap-6 mb-4">
                    <div
                      className="font-display font-normal leading-none flex items-baseline"
                      style={{
                        fontSize: "clamp(2.4rem, 6vw, 5.2rem)",
                        color: INK,
                      }}
                    >
                      <CountUp
                        end={row.big}
                        prefix={row.prefix}
                        suffix={row.suffix}
                        duration={1800 + i * 200}
                      />
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-[10px] tracking-[0.28em] uppercase text-black/50">
                        Indicador {String(i + 1).padStart(2, "0")}
                      </div>
                    </div>
                  </div>
                  <GrowBar target={row.bar} delay={200 + i * 180} />
                  <div className="mt-3 text-sm sm:text-base text-black/70">{row.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ============ 3. CLIENT PROFILE ============ */}
      <div
        ref={clients.ref}
        className={cn(
          "max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16 pt-24 sm:pt-40",
          slide(clients.isVisible)
        )}
      >
        <div className="flex items-baseline justify-between mb-12 sm:mb-16">
          <Eyebrow>§ 03 · Perfil dos Clientes</Eyebrow>
          <span className="text-[10px] tracking-[0.28em] uppercase text-black/40 hidden sm:inline">
            Composição da carteira
          </span>
        </div>

        {/* Editorial composition — big number aligned to a hairline column */}
        <div className="grid grid-cols-12 gap-y-14 sm:gap-y-20">
          {clientProfile.map((c, i) => {
            const alignments = [
              "col-span-12 lg:col-span-4 lg:col-start-1 text-left",
              "col-span-12 lg:col-span-5 lg:col-start-5 text-left lg:text-center",
              "col-span-12 lg:col-span-3 lg:col-start-10 text-left lg:text-right",
            ];
            return (
              <div key={c.name} className={alignments[i]}>
                <div className="flex items-baseline gap-3 lg:gap-4 justify-start lg:justify-inherit"
                     style={{ justifyContent: i === 1 ? "center" : i === 2 ? "flex-end" : "flex-start" }}>
                  <div
                    className="font-display font-normal leading-none"
                    style={{
                      fontSize: "clamp(3.2rem, 8vw, 7rem)",
                      color: INK,
                    }}
                  >
                    <CountUp end={c.pct} suffix="%" duration={1600 + i * 200} />
                  </div>
                </div>
                <div className="mt-3 flex items-center gap-3"
                     style={{ justifyContent: i === 1 ? "center" : i === 2 ? "flex-end" : "flex-start" }}>
                  <span className="h-px w-8" style={{ background: GOLD }} />
                  <span className="text-[11px] tracking-[0.24em] uppercase" style={{ color: INK }}>
                    {c.name}
                  </span>
                </div>
                <div className="mt-2 text-sm text-black/55 max-w-xs"
                     style={{ marginLeft: i === 2 ? "auto" : undefined,
                              marginRight: i === 1 ? "auto" : undefined }}>
                  {c.desc}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ============ 4. IMPACT BLOCK ============ */}
      <div
        ref={impact.ref}
        className={cn(
          "max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16 pt-24 sm:pt-40 pb-20 sm:pb-32",
          slide(impact.isVisible)
        )}
      >
        <div className="flex items-baseline justify-between mb-10">
          <Eyebrow>§ 04 · Impacto</Eyebrow>
          <span className="text-[10px] tracking-[0.28em] uppercase text-black/40">
            Resultado consolidado
          </span>
        </div>

        <Rule className="opacity-40" />

        <div className="pt-10 sm:pt-16">
          <div className="text-[11px] tracking-[0.32em] uppercase text-black/50 mb-4 sm:mb-6">
            Economia total gerada aos clientes
          </div>
          <div
            className="font-display font-normal leading-[0.9] tracking-[-0.02em]"
            style={{
              color: INK,
              fontSize: "clamp(3.8rem, 14vw, 12rem)",
            }}
          >
            +R${" "}
            <DecimalCount end={3.6} />
            <span className="whitespace-nowrap"> Mi</span>
          </div>
        </div>

        <div className="mt-14 sm:mt-20 grid grid-cols-12 gap-6 sm:gap-10">
          <div className="col-span-12 lg:col-span-6 lg:border-r lg:border-black/10 lg:pr-10">
            <div className="text-[10px] tracking-[0.28em] uppercase text-black/50 mb-3">
              Retorno médio observado
            </div>
            <div
              className="font-display font-normal leading-none"
              style={{ fontSize: "clamp(2rem, 4.4vw, 3.6rem)", color: INK }}
            >
              30% <span className="text-black/40 italic">a</span> 75%
            </div>
            <div className="mt-6">
              <GrowBar target={75} delay={300} />
            </div>
            <p className="mt-4 text-sm text-black/60 max-w-md">
              Faixa de ROI verificada nos projetos de performance conduzidos pela Drastikos.
            </p>
          </div>

          <div className="col-span-12 lg:col-span-6 lg:pl-10">
            <div className="text-[10px] tracking-[0.28em] uppercase text-black/50 mb-3">
              Potencial de aumento no faturamento mensal
            </div>
            <div
              className="font-display font-normal leading-none"
              style={{ fontSize: "clamp(2rem, 4.4vw, 3.6rem)", color: INK }}
            >
              +R$ 5<span className="text-black/40">k</span>{" "}
              <span className="text-black/40 italic">a</span> R$ 25
              <span className="text-black/40">k</span>
            </div>
            <div className="mt-6">
              <GrowBar target={62} delay={500} />
            </div>
            <p className="mt-4 text-sm text-black/60 max-w-md">
              Incremento estimado com base na média dos clientes ativos no último ciclo.
            </p>
          </div>
        </div>

        <div className="mt-16 sm:mt-24 flex items-center gap-4">
          <span className="h-px flex-1" style={{ background: GOLD, opacity: 0.5 }} />
          <span className="text-[10px] tracking-[0.32em] uppercase text-black/50">
            Drastikos · Executive Report
          </span>
          <span className="h-px flex-1" style={{ background: GOLD, opacity: 0.5 }} />
        </div>
      </div>

      {/* keyframes */}
      <style>{`
        @keyframes trj-dot {
          from { opacity: 0; transform: scale(0.4); transform-origin: center; }
          to   { opacity: 1; transform: scale(1); }
        }
        @keyframes trj-fade {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
};

export default TrajetoriaSection;
