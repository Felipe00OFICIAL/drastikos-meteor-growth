import { useEffect, useRef, useState } from "react";

/**
 * Global scroll progress from 0 (top of doc) to 1 (bottom).
 * Uses rAF to stay smooth without thrashing React on every scroll event.
 */
export function useScrollProgress() {
  const [progress, setProgress] = useState(0);
  const raf = useRef<number | null>(null);

  useEffect(() => {
    const compute = () => {
      const h = document.documentElement;
      const scrollable = h.scrollHeight - h.clientHeight;
      const p = scrollable > 0 ? Math.min(1, Math.max(0, h.scrollTop / scrollable)) : 0;
      setProgress(p);
      raf.current = null;
    };
    const onScroll = () => {
      if (raf.current == null) raf.current = requestAnimationFrame(compute);
    };
    compute();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf.current != null) cancelAnimationFrame(raf.current);
    };
  }, []);

  return progress;
}
