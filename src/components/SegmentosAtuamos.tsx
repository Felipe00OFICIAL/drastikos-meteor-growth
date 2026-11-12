import { useEffect, useState, type ReactNode } from "react";
import { ArrowRight, type LucideIcon } from "lucide-react";
import OptimizedImage from "@/components/OptimizedImage";
import { openWhatsApp } from "@/lib/tracking";
import { nextSpecialtyIndex } from "@/lib/specialty-rotation";
import { Button } from "@/components/ui/button";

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
        ? "w-14 h-14 sm:w-16 sm:h-16 lg:w-20 lg:h-20 "
        : "w-11 h-11 sm:w-12 sm:h-12 lg:w-14 lg:h-14 ") +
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
          ? "w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8"
          : "w-5 h-5 sm:w-6 sm:h-6"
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
  autoAdvanceMs?: number;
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
  autoAdvanceMs,
}: Props) => {
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (!autoAdvanceMs || items.length < 2) return;
    const timer = window.setTimeout(() => {
      setActive((current) => nextSpecialtyIndex(current, items.length));
    }, autoAdvanceMs);
    return () => window.clearTimeout(timer);
  }, [active, autoAdvanceMs, items.length]);
  const item = items[active];
  const Icon = item.icon;

  return (
    <section className="relative bg-black text-white section-pad overflow-hidden">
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

      <div className="relative container-premium max-w-container">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-16 items-center">
          {/* Image (first on mobile) */}
          <div className="order-1 lg:order-2 relative min-w-0">
            <div
              className="absolute -inset-2 sm:-inset-3 hidden sm:block pointer-events-none rounded-none"
              style={{ border: `1px solid rgba(201,164,92,0.35)` }}
              aria-hidden
            />
            <OptimizedImage
              key={item.id}
              src={item.image}
              alt={item.alt}
              className="w-full h-[240px] sm:h-[400px] lg:h-[480px] object-cover rounded-none"
            />
          </div>

          {/* Text */}
          <div className="order-2 lg:order-1 min-w-0 lg:pr-10">
            <span
              className="block eyebrow-premium font-semibold"
              style={{ color: GOLD }}
            >
              {eyebrow}
            </span>
            <h2 className="mt-3 sm:mt-4 text-h2 font-bold text-white [text-wrap:balance]">
              {title}
            </h2>
            <p className="mt-3 sm:mt-4 text-lead text-white/60 max-w-lg">
              {description}
            </p>

            <div className="mt-6 sm:mt-10 flex items-center gap-3 sm:gap-4">
              <Hexagon Icon={Icon} size="lg" />
              <span
                className="text-aux font-semibold uppercase tracking-[0.25em]"
                style={{ color: GOLD }}
              >
                {item.label}
              </span>
            </div>

            <h3 className="mt-4 sm:mt-6 text-card-title font-bold text-white [text-wrap:balance]">
              {item.headline}
            </h3>

            <div className="mt-4 sm:mt-6 w-24 h-px" style={{ background: GOLD }} />

            <p className="mt-4 sm:mt-6 text-body text-white/65 max-w-lg">
              {item.subtitle}
            </p>

            <button
              type="button"
              onClick={() => openWhatsApp(item.ctaMsg, `cta_segmento_${item.id}`)}
              className="group mt-6 sm:mt-8 inline-flex max-w-full items-center gap-3 pb-2 text-btn font-bold uppercase tracking-[0.22em]"
              style={{ color: GOLD, borderBottom: `1px solid ${GOLD}` }}
            >
              Entender esta solução
              <ArrowRight
                size={18}
                className="w-5 h-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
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
                    <Button
                      variant="ghost"
                      key={s.id}
                      type="button"
                      onClick={() => setActive(i)}
                      className="h-auto p-0 whitespace-normal rounded-none hover:bg-transparent shrink-0 md:shrink flex flex-col items-center gap-1.5 sm:gap-2 min-w-[80px] sm:min-w-[96px] md:min-w-0"
                      aria-label={s.label}
                      aria-pressed={isActive}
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
                          "text-aux text-center leading-tight [overflow-wrap:anywhere] transition-colors " +
                          (isActive ? "font-semibold text-white" : "text-white/50")
                        }
                      >
                        {s.menu}
                      </span>
                    </Button>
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
