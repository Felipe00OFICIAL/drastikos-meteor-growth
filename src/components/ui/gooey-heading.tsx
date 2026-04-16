"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface GooeyHeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: "h1" | "h2" | "h3";
  duration?: number; // total reveal duration in ms
  children: React.ReactNode;
}

/**
 * Heading with a one-shot gooey/blur morph reveal when it enters the viewport.
 * After the animation completes, the text remains fully legible (no infinite cycling).
 */
export const GooeyHeading = ({
  as: Tag = "h2",
  duration = 1100,
  className,
  children,
  ...props
}: GooeyHeadingProps) => {
  const ref = React.useRef<HTMLHeadingElement>(null);
  const [played, setPlayed] = React.useState(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el || played) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPlayed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [played]);

  return (
    <Tag
      ref={ref}
      className={cn("gooey-reveal", played && "gooey-reveal-active", className)}
      style={{ animationDuration: `${duration}ms` }}
      {...props}
    >
      {children}
    </Tag>
  );
};

export default GooeyHeading;
