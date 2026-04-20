import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

export interface InteractiveSelectorOption {
  title: string;
  description: string;
  image: string;
  icon: LucideIcon;
  bullets?: string[];
}

interface InteractiveSelectorProps {
  options: InteractiveSelectorOption[];
  className?: string;
}

const InteractiveSelector: React.FC<InteractiveSelectorProps> = ({ options, className }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [animatedOptions, setAnimatedOptions] = useState<number[]>([]);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    options.forEach((_, i) => {
      const t = setTimeout(() => {
        setAnimatedOptions((prev) => [...prev, i]);
      }, 140 * i);
      timers.push(t);
    });
    return () => timers.forEach(clearTimeout);
  }, [options.length]);

  return (
    <div
      className={cn(
        "flex w-full items-stretch gap-2 sm:gap-3 overflow-hidden",
        "h-[820px] sm:h-[960px] lg:h-[1080px]",
        className
      )}
    >
      {options.map((option, index) => {
        const Icon = option.icon;
        const isActive = activeIndex === index;
        const isAnimated = animatedOptions.includes(index);

        return (
          <div
            key={option.title}
            onClick={() => setActiveIndex(index)}
            onMouseEnter={() => setActiveIndex(index)}
            className={cn(
              "relative cursor-pointer overflow-hidden rounded-2xl transition-all duration-700 ease-in-out",
              "border border-border/40 shadow-lg",
              isActive ? "flex-[12] sm:flex-[7]" : "flex-[0.35] sm:flex-[1]",
              isAnimated ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            )}
          >
            {/* Background image - only this layer blurs */}
            <div
              className="absolute inset-0 bg-cover bg-center transition-[filter,transform] duration-700 ease-in-out"
              style={{
                backgroundImage: `url(${option.image})`,
                filter: isActive ? "blur(0px)" : "blur(8px)",
                transform: isActive ? "scale(1)" : "scale(1.1)",
              }}
            />

            {/* Gradient overlay */}
            <div
              className={cn(
                "absolute inset-0 transition-opacity duration-500",
                isActive
                  ? "bg-gradient-to-t from-black/85 via-black/30 to-transparent"
                  : "bg-gradient-to-t from-black/80 via-black/50 to-black/40"
              )}
            />

            {/* Bottom label */}
            <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4 flex items-end gap-3">
              <div
                className={cn(
                  "flex-shrink-0 w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center",
                  "bg-white/15 backdrop-blur-md border border-white/30"
                )}
              >
                <Icon className="w-5 h-5 text-white" />
              </div>
              <div
                className={cn(
                  "min-w-0 flex-1 transition-all duration-500",
                  isActive ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4 pointer-events-none"
                )}
              >
                <h3 className="text-white font-bold text-base sm:text-lg leading-tight font-display whitespace-nowrap">
                  {option.title}
                </h3>
                <p className="text-white/80 text-xs sm:text-sm leading-snug whitespace-nowrap">
                  {option.description}
                </p>
              </div>
            </div>

            {/* Vertical title for collapsed state - sharp, above blur */}
            {!isActive && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <span
                  className="text-white font-extrabold text-lg sm:text-xl lg:text-2xl font-display tracking-wider uppercase"
                  style={{
                    writingMode: "vertical-rl",
                    transform: "rotate(180deg)",
                    textShadow: "0 2px 12px rgba(0,0,0,0.95), 0 0 24px rgba(0,0,0,0.7)",
                  }}
                >
                  {option.title}
                </span>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default InteractiveSelector;
