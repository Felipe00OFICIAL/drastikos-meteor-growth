import { ReactNode } from "react";
import { useParallax } from "@/hooks/use-parallax";

type DiagonalVariant = "hero" | "even" | "odd";

interface DiagonalSectionProps {
  children: ReactNode;
  variant: DiagonalVariant;
  bgClassName?: string;
  className?: string;
  parallaxSpeed?: number;
  zIndex?: number;
}

const ANGLE_HEIGHT = 80; // px for the diagonal cut

const DiagonalSection = ({
  children,
  variant,
  bgClassName = "",
  className = "",
  parallaxSpeed = 0.15,
  zIndex = 1,
}: DiagonalSectionProps) => {
  const { ref, offset } = useParallax(parallaxSpeed);

  const clipPaths: Record<DiagonalVariant, string> = {
    hero: `polygon(0 0, 100% 0, 100% calc(100% - ${ANGLE_HEIGHT}px), 0 100%)`,
    even: `polygon(0 0, 100% ${ANGLE_HEIGHT}px, 100% 100%, 0 calc(100% - ${ANGLE_HEIGHT}px))`,
    odd: `polygon(0 ${ANGLE_HEIGHT}px, 100% 0, 100% calc(100% - ${ANGLE_HEIGHT}px), 0 100%)`,
  };

  const overlap = ANGLE_HEIGHT + 20; // extra 20px to prevent white gaps

  return (
    <div
      ref={ref}
      className={`relative ${className}`}
      style={{
        zIndex,
        marginTop: variant !== "hero" ? `-${overlap}px` : undefined,
      }}
    >
      {/* Background layer with clip-path - extends full area */}
      <div
        className={`absolute inset-0 ${bgClassName}`}
        style={{ clipPath: clipPaths[variant] }}
      />

      {/* Content layer with clip-path + parallax */}
      <div
        className="relative"
        style={{
          clipPath: clipPaths[variant],
          transform: `translateY(${offset * 0.08}px)`,
          willChange: "transform",
        }}
      >
        <div
          style={{
            paddingTop: variant === "hero" ? 0 : `${ANGLE_HEIGHT + 40}px`,
            paddingBottom: `${ANGLE_HEIGHT + 40}px`,
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
};

export default DiagonalSection;
