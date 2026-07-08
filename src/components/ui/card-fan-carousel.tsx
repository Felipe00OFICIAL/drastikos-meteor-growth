import { cn } from "@/lib/utils";

export type FanCard = {
  imgUrl: string;
  alt: string;
  title?: string;
  subtitle?: string;
  href?: string;
  onClick?: () => void;
};

type Props = {
  cards: FanCard[];
  className?: string;
};

/**
 * Static fan layout: cards spread edge-to-edge in an arc, each slightly rotated
 * and overlapping. Hover / focus lifts the card in front of its neighbors.
 */
const SocialCards = ({ cards, className }: Props) => {
  const n = cards.length;
  const mid = (n - 1) / 2;
  // Max tilt angle at the outermost cards
  const maxAngle = 14;
  // Vertical arc depth (px) — outer cards sit slightly lower
  const arcDepth = 40;

  return (
    <div
      className={cn(
        "relative w-full",
        "h-[220px] sm:h-[460px] lg:h-[540px]",
        className
      )}
      style={{ perspective: "1400px" }}
    >
      {cards.map((card, i) => {
        const offset = i - mid; // negative = left, positive = right
        const t = offset / mid; // -1 … 1
        const angle = t * maxAngle;
        // Horizontal position: spread across full width, leaving small padding
        const leftPct = 9 + (i / (n - 1)) * 82; // 9% .. 91%
        const translateY = Math.abs(t) * arcDepth;

        const Wrapper = card.href ? "a" : "div";
        const wrapperProps: Record<string, unknown> = card.href
          ? { href: card.href, "aria-label": card.alt }
          : { role: "button", "aria-label": card.alt, onClick: card.onClick };

        return (
          <Wrapper
            key={i}
            {...wrapperProps}
            className={cn(
              "group absolute top-0",
              "w-[20%] sm:w-[26%] md:w-[20%] lg:w-[17%] xl:w-[15%]",
              "aspect-[3/4]",
              "rounded-2xl overflow-hidden",
              "shadow-[0_18px_40px_-16px_rgba(0,0,0,0.45)]",
              "border border-white/10 bg-muted",
              "cursor-pointer",
              "transition-transform duration-500 ease-out",
              "hover:!z-50 focus-visible:!z-50",
              "hover:-translate-y-6 hover:scale-110 hover:!rotate-0",
              "focus-visible:-translate-y-6 focus-visible:scale-110 focus-visible:!rotate-0",
              "outline-none focus-visible:ring-2 focus-visible:ring-accent"
            )}
            style={{
              left: `${leftPct}%`,
              transform: `translate(-50%, ${translateY}px) rotate(${angle}deg)`,
              transformOrigin: "center bottom",
              zIndex: 10 + (n - Math.abs(Math.round(offset))),
            }}
          >
            <div className="relative w-full h-full">
              {card.imgUrl && (
                <img
                  src={card.imgUrl}
                  alt={card.alt}
                  loading="lazy"
                  draggable={false}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              )}
              {(card.title || card.subtitle) && (
                <div className="absolute inset-x-0 bottom-0 p-1.5 sm:p-4 bg-gradient-to-t from-black/90 via-black/50 to-transparent text-white">
                  {card.title && (
                    <h3 className="font-display font-bold text-[9px] sm:text-base leading-tight">
                      {card.title}
                    </h3>
                  )}
                  {card.subtitle && (
                    <p className="hidden sm:block text-[11px] text-white/80 mt-1 leading-snug">
                      {card.subtitle}
                    </p>
                  )}
                </div>
              )}
            </div>
          </Wrapper>
        );
      })}
    </div>
  );
};

export default SocialCards;
