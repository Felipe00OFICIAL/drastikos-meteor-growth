import { ReactNode } from "react";
import { useParallax } from "@/hooks/use-parallax";

type DiagonalVariant = "hero" | "even" | "odd";

interface DiagonalSectionProps {
  children: ReactNode;
  variant: DiagonalVariant;
  className?: string;
  parallaxSpeed?: number;
  zIndex?: number;
}

const DiagonalSection = ({
  children,
  variant,
  className = "",
  parallaxSpeed = 0.15,
  zIndex = 1,
}: DiagonalSectionProps) => {
  const { ref, offset } = useParallax(parallaxSpeed);

  // Use SVG-style polygon clip-paths with ~5% angle height
  const clipPaths: Record<DiagonalVariant, string> = {
    // Hero: flat top, angled bottom (left full height, right shorter)
    hero: "polygon(0 0, 100% 0, 100% calc(100% - 80px), 0 100%)",
    // Even sections (2nd, 4th): top-left is cut, bottom-right is cut
    even: "polygon(0 0, 100% 80px, 100% 100%, 0 calc(100% - 80px))",
    // Odd sections (3rd): top-right is cut, bottom-left is cut  
    odd: "polygon(0 80px, 100% 0, 100% calc(100% - 80px), 0 100%)",
  };

  return (
    <div
      ref={ref}
      className={`relative ${variant !== "hero" ? "-mt-[80px]" : ""} ${className}`}
      style={{ zIndex, position: "relative" }}
    >
      <div
        className="relative"
        style={{
          clipPath: clipPaths[variant],
          transform: `translateY(${offset * 0.08}px)`,
          willChange: "transform",
        }}
      >
        {/* Extra padding to keep content away from clipped edges */}
        <div className={variant === "hero" ? "pb-20" : "pt-24 pb-24"}>
          {children}
        </div>
      </div>
    </div>
  );
};

export default DiagonalSection;
