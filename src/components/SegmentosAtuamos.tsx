import { useState, type ReactNode } from "react";
import { ArrowRight, type LucideIcon } from "lucide-react";
import OptimizedImage from "@/components/OptimizedImage";
import { openWhatsApp } from "@/lib/tracking";

export type SegmentoItem = {
  id: string;
  menu: string;
  label: string;
  headline: string;
  subtitle: string;
  image: string;
  alt: string;
  icon: LucideIcon;
  ctaMsg: string;
};

export const GOLD = "#C9A45C";

export const Hexagon = ({
  Icon,
  active,
  size = "md",
}: {
  Icon: LucideIcon;
  active?: boolean;
  size?: "md" | "lg";
}) => (
  <span
    className={
      (size === "lg"
        ? "w-11 h-11 sm:w-14 sm:h-14 lg:w-16 lg:h-16 "
        : "w-9 h-9 sm:w-11 sm:h-11 lg:w-12 lg:h-12 ") +
      "inline-flex items-center justify-center transition-colors duration-300"
    }
    style={{
      clipPath: "polygon(50% 0%, 93% 25%, 93% 75%, 50% 100%, 7% 75%, 7% 25%)",
      background: active ? GOLD : "transparent",
      border: `1px solid ${active ? GOLD : "rgba(201,164,92,0.45)"}`,
    }}
  >
    <Icon
      className={
        size === "lg"
          ? "w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7"
          : "w-4 h-4 sm:w-5 sm:h-5"
      }
      strokeWidth={1.4}
      style={{ color: active ? "#000000" : GOLD }}
    />
  </span>
);

interface Props {
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  items: SegmentoItem[];
}

/**
 * Seção "Segmentos que já atuamos" — gabarito visual da página Advogados.
 * Split diagonal preto/claro, navegação em hexágonos e troca dinâmica de conteúdo.
 */
const SegmentosAtuamos = ({
  eyebrow = "Áreas de atuação",
  title = (
    <>
      Segmentos que
      <br />
      já atuamos:
    </>
  ),
  description = "Cada especialidade tem um público, um vocabulário e um momento de decisão diferentes. A estratégia começa por essa diferença.",
  items,
}: Props) => {
  const [active, setActive] = useState(0);
  const item = items[active];
  const Icon = item.icon;

  return (
    <section className="relative bg-black text-white py-10 sm:py-24 overflow-hidden">
      {/* Right light half with diagonal wedge (desktop) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 hidden lg:block w-[54%] bg-[hsl(0_0%_97%)]"
        style={{ clipPath: "polygon(90px 0, 100% 0, 100% 100%, 0 100%)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 hidden lg:block w-[54%] opacity-60"
        style={{
          clipPath: "polygon(90px 0, 100% 0, 100% 100%, 0 100%)",
          backgroundImage: "radial-gradient(hsl(0 0% 0% / 0.08) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      />

      <div className="relative container mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-6 sm:gap-10 lg:gap-14 items-center">
          {/* Image (first on mobile) */}
          <div className="order-1 lg:order-2 relative">
            <div
              className="absolute -inset-2 sm:-inset-3 hidden sm:block pointer-events-none rounded-none"
              style={{ border: `1px solid rgba(201,164,92,0.35)` }}
              aria-hidden
            />
            <OptimizedImage
              key={item.id}
              src={item.image}
              alt={item.alt}
              className="w-full h-[180px] sm:h-[340px] lg:h-[400px] object-cover rounded-none"
            />
          </div>

          {/* Text */}
          <div className="order-2 lg:order-1 lg:pr-10">
            <span
              className="block text-[9px] sm:text-xs font-semibold uppercase tracking-[0.3em]"
              style={{ color: GOLD }}
            >
              {eyebrow}
            </span>
            <h2 className="mt-3 sm:mt-4 text-2xl sm:text-5xl font-bold leading-[1.1] text-white">
              {title}
            </h2>
            <p className="mt-3 sm:mt-4 text-xs sm:text-base text-white/60 leading-relaxed max-w-lg">
              {description}
            </p>

            <div className="mt-6 sm:mt-10 flex items-center gap-3 sm:gap-4">
              <Hexagon Icon={Icon} size="lg" />
              <span
                className="text-[9px] sm:text-xs font-semibold uppercase tracking-[0.25em]"
                style={{ color: GOLD }}
              >
                {item.label}
              </span>
            </div>

            <h3 className="mt-4 sm:mt-6 text-lg sm:text-3xl font-bold leading-snug text-white">
              {item.headline}
            </h3>

            <div className="mt-4 sm:mt-6 w-16 h-px" style={{ background: GOLD }} />

            <p className="mt-4 sm:mt-6 text-xs sm:text-base text-white/65 leading-relaxed max-w-lg">
              {item.subtitle}
            </p>

            <button
              type="button"
              onClick={() => openWhatsApp(item.ctaMsg, `cta_segmento_${item.id}`)}
              className="group mt-6 sm:mt-8 inline-flex items-center gap-3 pb-2 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.22em]"
              style={{ color: GOLD, borderBottom: `1px solid ${GOLD}` }}
            >
              Entender esta solução
              <ArrowRight
                size={14}
                className="sm:w-4 sm:h-4 transition-transform duration-300 group-hover:translate-x-1"
              />
            </button>

            {/* Nav */}
            <div className="mt-8 sm:mt-12 relative">
              <div
                className="hidden md:block absolute left-0 right-0 top-6 h-px"
                style={{ background: "rgba(201,164,92,0.35)" }}
                aria-hidden
              />
              <div className="relative flex md:grid md:grid-cols-7 gap-4 sm:gap-6 md:gap-1 overflow-x-auto md:overflow-visible pb-2 no-scrollbar">
                {items.map((s, i) => {
                  const SIcon = s.icon;
                  const isActive = i === active;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setActive(i)}
                      className="shrink-0 md:shrink flex flex-col items-center gap-1.5 sm:gap-2 min-w-[64px] sm:min-w-[76px] md:min-w-0 focus:outline-none"
                      aria-label={s.label}
                    >
                      <span className="bg-black px-1">
                        <Hexagon Icon={SIcon} active={isActive} />
                      </span>
                      <span
                        className="w-1.5 h-1.5 rounded-full transition-colors"
                        style={{ background: isActive ? GOLD : "rgba(255,255,255,0.25)" }}
                      />
                      <span
                        className={
                          "text-[9px] sm:text-[10px] text-center leading-tight transition-colors " +
                          (isActive ? "font-semibold text-white" : "text-white/50")
                        }
                      >
                        {s.menu}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SegmentosAtuamos;
