import { Scale, Stethoscope, Sparkles, Apple, Smile, Star } from "lucide-react";

/**
 * HeroRightPanel
 * Glassmorphism panel for the right side of the Hero.
 * - Stylized Brazil SVG with neon connection lines
 * - 5 profession glass cards (asymmetric, floating)
 * - Rating card + feedback notification
 * Responsive: on mobile it stacks below the hero text.
 */
const professions = [
  { label: "Advogado", Icon: Scale, gradient: "from-amber-400/40 to-amber-600/20", delay: "0s" },
  { label: "Dentista", Icon: Smile, gradient: "from-cyan-400/40 to-blue-600/20", delay: "0.4s" },
  { label: "Médico", Icon: Stethoscope, gradient: "from-emerald-400/40 to-teal-600/20", delay: "0.8s" },
  { label: "Esteticista", Icon: Sparkles, gradient: "from-pink-400/40 to-fuchsia-600/20", delay: "1.2s" },
  { label: "Nutricionista", Icon: Apple, gradient: "from-lime-400/40 to-green-600/20", delay: "1.6s" },
];

const HeroRightPanel = () => {
  return (
    <div className="relative w-full h-full min-h-[420px] md:min-h-[560px]">
      {/* Brazil map + connection lines */}
      <svg
        viewBox="0 0 400 460"
        className="absolute inset-0 w-full h-full opacity-70"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="brMapGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="hsl(174 72% 50%)" stopOpacity="0.55" />
            <stop offset="100%" stopColor="hsl(270 60% 55%)" stopOpacity="0.45" />
          </linearGradient>
          <linearGradient id="brLineGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="hsl(174 80% 60%)" />
            <stop offset="100%" stopColor="hsl(280 80% 65%)" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2.4" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Simplified Brazil silhouette */}
        <path
          d="M170 50 L210 40 L245 55 L275 70 L295 105 L320 130 L335 170 L345 210 L335 245 L320 275 L300 305 L280 335 L255 365 L225 395 L195 415 L170 420 L150 405 L130 380 L120 350 L105 320 L95 285 L88 250 L92 215 L105 180 L120 150 L135 120 L150 90 Z"
          fill="url(#brMapGrad)"
          stroke="hsl(174 72% 55%)"
          strokeOpacity="0.6"
          strokeWidth="1.2"
          filter="url(#glow)"
        />

        {/* Connection nodes (capitals - approximate) */}
        {[
          { x: 215, y: 95, name: "Manaus" },
          { x: 295, y: 120, name: "Fortaleza" },
          { x: 280, y: 180, name: "Salvador" },
          { x: 260, y: 240, name: "BH" },
          { x: 240, y: 295, name: "SP" },
          { x: 230, y: 335, name: "RS" },
          { x: 180, y: 230, name: "Brasília" },
          { x: 150, y: 320, name: "Curitiba" },
        ].map((n, i) => (
          <g key={i}>
            <circle cx={n.x} cy={n.y} r="4" fill="hsl(174 80% 60%)" filter="url(#glow)" />
            <circle cx={n.x} cy={n.y} r="9" fill="hsl(174 80% 60%)" opacity="0.15">
              <animate attributeName="r" values="6;14;6" dur="2.4s" repeatCount="indefinite" begin={`${i * 0.3}s`} />
              <animate attributeName="opacity" values="0.4;0;0.4" dur="2.4s" repeatCount="indefinite" begin={`${i * 0.3}s`} />
            </circle>
          </g>
        ))}

        {/* Connection lines between capitals */}
        {[
          ["M215 95 L295 120", 0],
          ["M215 95 L180 230", 0.4],
          ["M180 230 L260 240", 0.8],
          ["M260 240 L240 295", 1.2],
          ["M240 295 L150 320", 1.6],
          ["M180 230 L280 180", 2.0],
          ["M240 295 L230 335", 2.4],
        ].map(([d, delay], i) => (
          <path
            key={i}
            d={d as string}
            stroke="url(#brLineGrad)"
            strokeWidth="1.2"
            strokeOpacity="0.55"
            strokeDasharray="4 4"
            filter="url(#glow)"
          >
            <animate attributeName="stroke-dashoffset" from="32" to="0" dur="3s" repeatCount="indefinite" begin={`${delay}s`} />
          </path>
        ))}
      </svg>

      {/* Floating profession glass cards */}
      <div className="absolute inset-0">
        {professions.map((p, i) => {
          const positions = [
            "top-[6%] left-[4%]",
            "top-[14%] right-[6%]",
            "top-[42%] left-[2%]",
            "bottom-[22%] right-[4%]",
            "bottom-[6%] left-[24%]",
          ];
          return (
            <div
              key={p.label}
              className={`absolute ${positions[i]} animate-float`}
              style={{ animationDelay: p.delay, animationDuration: "6s" }}
            >
              <div className="flex items-center gap-2.5 px-3 py-2 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.35)]">
                <div
                  className={`w-9 h-9 rounded-xl bg-gradient-to-br ${p.gradient} border border-white/25 flex items-center justify-center`}
                >
                  <p.Icon className="w-4.5 h-4.5 text-white" strokeWidth={2} />
                </div>
                <span className="text-white text-xs font-semibold tracking-wide whitespace-nowrap">
                  {p.label}
                </span>
              </div>
            </div>
          );
        })}

        {/* Rating card */}
        <div
          className="absolute top-[32%] right-[10%] animate-float"
          style={{ animationDelay: "0.6s", animationDuration: "7s" }}
        >
          <div className="px-4 py-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.35)]">
            <div className="flex items-center gap-1 mb-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <div className="text-white text-sm font-bold leading-tight">4.9</div>
            <div className="text-white/70 text-[10px] uppercase tracking-wider">Doutores Satisfeitos</div>
          </div>
        </div>

        {/* Feedback notification */}
        <div
          className="absolute bottom-[38%] left-[28%] animate-float"
          style={{ animationDelay: "1.4s", animationDuration: "8s" }}
        >
          <div className="max-w-[210px] px-3.5 py-2.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.35)]">
            <div className="flex items-center gap-1.5 mb-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-emerald-300 text-[10px] font-semibold uppercase tracking-wider">
                Novo resultado
              </span>
            </div>
            <p className="text-white text-xs leading-snug">
              "Meus agendamentos <span className="font-bold">triplicaram</span> este mês!"
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroRightPanel;
