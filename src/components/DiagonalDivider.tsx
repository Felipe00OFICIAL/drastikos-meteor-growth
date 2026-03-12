import { useParallax } from "@/hooks/use-parallax";

type Direction = "left-to-right" | "right-to-left";

interface DiagonalDividerProps {
  /** Top section color, bottom section color */
  topColor: string;
  bottomColor: string;
  direction: Direction;
  parallaxSpeed?: number;
  height?: number;
}

/**
 * A diagonal divider placed between two sections.
 * Uses SVG polygon to create a seamless angled transition.
 * Parallax makes the divider move at a different speed than content.
 */
const DiagonalDivider = ({
  topColor,
  bottomColor,
  direction,
  parallaxSpeed = 0.15,
  height = 80,
}: DiagonalDividerProps) => {
  const { ref, offset } = useParallax(parallaxSpeed);

  // left-to-right: top-left is topColor, diagonal goes down-right
  // right-to-left: top-right is topColor, diagonal goes down-left
  const points =
    direction === "left-to-right"
      ? `0,0 ${100},0 ${100},${100} 0,${0}` // top polygon
      : `0,0 ${100},0 ${100},${0} 0,${100}`; // inverted

  return (
    <div
      ref={ref}
      className="relative w-full overflow-hidden"
      style={{
        height: `${height}px`,
        marginTop: `-1px`,
        marginBottom: `-1px`,
        transform: `translateY(${offset * 0.1}px)`,
        willChange: "transform",
        zIndex: 10,
      }}
    >
      {/* Top color fills completely */}
      <div className="absolute inset-0" style={{ backgroundColor: topColor }} />
      {/* Bottom color as diagonal overlay */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        {direction === "left-to-right" ? (
          <>
            <polygon points="0,100 100,0 100,100" fill={bottomColor} />
            <line x1="0" y1="100" x2="100" y2="0" stroke="white" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
          </>
        ) : (
          <>
            <polygon points="0,0 100,100 0,100" fill={bottomColor} />
            <line x1="0" y1="0" x2="100" y2="100" stroke="white" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
          </>
        )}
      </svg>
    </div>
  );
};

export default DiagonalDivider;
