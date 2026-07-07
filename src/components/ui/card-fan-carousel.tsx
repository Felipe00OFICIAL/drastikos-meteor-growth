import { useEffect, useState } from "react";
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
  autoPlay?: boolean;
  interval?: number;
  className?: string;
};

/**
 * Card fan carousel: cards are stacked in a subtle fan.
 * Click the top card (or use arrows) to send it to the back with a smooth animation.
 */
const SocialCards = ({ cards, autoPlay = true, interval = 3500, className }: Props) => {
  const [order, setOrder] = useState<number[]>(() => cards.map((_, i) => i));
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    setOrder(cards.map((_, i) => i));
  }, [cards.length]);

  const advance = () => {
    if (animating) return;
    setAnimating(true);
    setTimeout(() => {
      setOrder((prev) => {
        const [first, ...rest] = prev;
        return [...rest, first];
      });
      setAnimating(false);
    }, 450);
  };

  useEffect(() => {
    if (!autoPlay || cards.length < 2) return;
    const id = setInterval(advance, interval);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoPlay, interval, animating, cards.length]);

  const total = order.length;

  return (
    <div className={cn("relative w-full flex items-center justify-center select-none", className)}>
      <div
        className="relative"
        style={{
          width: "min(320px, 78vw)",
          height: "min(440px, 62vh)",
          perspective: "1200px",
        }}
      >
        {order.map((cardIdx, stackPos) => {
          const card = cards[cardIdx];
          // stackPos 0 = top card; higher = further back
          const depth = stackPos;
          const isTop = stackPos === 0;
          // Fan rotation: alternate slight tilt based on stack position
          const rot = depth === 0 ? 0 : (depth % 2 === 0 ? -1 : 1) * Math.min(depth * 4, 14);
          const translateY = depth * 10;
          const translateX = depth === 0 ? 0 : (depth % 2 === 0 ? -1 : 1) * depth * 6;
          const scale = 1 - depth * 0.04;
          const zIndex = total - depth;
          const opacity = depth > 4 ? 0 : 1 - depth * 0.08;

          const topExitStyle = isTop && animating
            ? {
                transform: `translate(-140%, -10%) rotate(-18deg) scale(0.9)`,
                opacity: 0,
              }
            : {
                transform: `translate(${translateX}px, ${translateY}px) rotate(${rot}deg) scale(${scale})`,
                opacity,
              };

          const CardInner = (
            <div
              className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-muted"
              style={{ boxShadow: "0 20px 45px -15px rgba(0,0,0,0.45)" }}
            >
              <img
                src={card.imgUrl}
                alt={card.alt}
                loading="lazy"
                className="w-full h-full object-cover"
                draggable={false}
              />
              {(card.title || card.subtitle) && (
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/85 via-black/40 to-transparent text-white">
                  {card.title && (
                    <h3 className="font-display font-bold text-lg leading-tight">{card.title}</h3>
                  )}
                  {card.subtitle && (
                    <p className="text-xs text-white/80 mt-1">{card.subtitle}</p>
                  )}
                </div>
              )}
            </div>
          );

          const commonProps = {
            key: cardIdx,
            "aria-label": card.alt,
            className: cn(
              "absolute inset-0 rounded-2xl transition-all duration-500 ease-out",
              isTop ? "cursor-pointer" : "pointer-events-none"
            ),
            style: {
              zIndex,
              transformOrigin: "center bottom",
              ...topExitStyle,
            } as React.CSSProperties,
            onClick: isTop
              ? () => {
                  if (card.href) window.location.href = card.href;
                  else card.onClick?.();
                  advance();
                }
              : undefined,
          };

          if (card.href && isTop) {
            return (
              <a href={card.href} {...commonProps}>
                {CardInner}
              </a>
            );
          }
          return (
            <div role={isTop ? "button" : undefined} {...commonProps}>
              {CardInner}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SocialCards;
