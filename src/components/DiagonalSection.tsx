import { ReactNode } from "react";
import { useParallax } from "@/hooks/use-parallax";

type DiagonalVariant = "hero" | "left-to-right" | "right-to-left" | "flat";

interface DiagonalSectionProps {
  children: ReactNode;
  variant: DiagonalVariant;
  className?: string;
  parallaxSpeed?: number;
}

/**
 * Wraps a section with diagonal clip-path dividers and parallax.
 * 
 * Variants control the diagonal directions:
 * - hero: flat top, diagonal bottom (left high → right low)
 * - left-to-right: diagonal top matching previous, diagonal bottom (right high → left low)  
 * - right-to-left: inverted diagonal top, diagonal bottom (left high → right low)
 * - flat: no diagonals
 */
const DiagonalSection = ({
  children,
  variant,
  className = "",
  parallaxSpeed = 0.15,
}: DiagonalSectionProps) => {
  const { ref, offset } = useParallax(parallaxSpeed);

  const clipPaths: Record<DiagonalVariant, string> = {
    hero: "polygon(0 0, 100% 0, 100% calc(100% - 60px), 0 100%)",
    "left-to-right": "polygon(0 0, 100% 60px, 100% 100%, 0 calc(100% - 60px))",
    "right-to-left": "polygon(0 60px, 100% 0, 100% calc(100% - 60px), 0 100%)",
    flat: "none",
  };

  const overlapMargin = variant === "hero" ? "" : "-mt-[40px]";
  const paddingCompensation = variant === "hero" ? "pb-32" : "py-32";

  return (
    <div
      ref={ref}
      className={`relative ${overlapMargin} ${className}`}
      style={{ zIndex: variant === "hero" ? 10 : undefined }}
    >
      <div
        className={`relative ${paddingCompensation}`}
        style={{
          clipPath: clipPaths[variant],
          transform: `translateY(${offset * 0.1}px)`,
          willChange: "transform",
        }}
      >
        {children}
      </div>
    </div>
  );
};

export default DiagonalSection;
