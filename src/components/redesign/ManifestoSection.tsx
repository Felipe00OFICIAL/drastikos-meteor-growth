import { useEffect, useRef, useState } from "react";

const STYLES = [
  "font-condensed uppercase",
  "font-editorial",
  "font-sans font-extrabold",
  "font-editorial text-gold",
  "font-sans font-light italic",
];

const ManifestoSection = () => {
  const ref = useRef<HTMLElement>(null);
  const [idx, setIdx] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setIdx((i) => (i + 1) % STYLES.length), 1000);
    return () => window.clearInterval(t);
  }, [visible]);

  return (
    <section ref={ref} aria-label="Manifesto" className="relative flex min-h-[60vh] lg:min-h-[85vh] items-center justify-center overflow-hidden bg-manifesto py-24">
      <span aria-hidden="true" className="pointer-events-none select-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap font-condensed uppercase leading-none text-paper text-[clamp(7rem,27vw,34rem)]">
        Drastikos
      </span>
      <p className="relative z-10 mx-auto max-w-5xl px-6 text-center font-sans font-bold text-charcoal text-[clamp(2rem,5vw,4.75rem)] leading-[1.08] tracking-tight">
        Feito para quem quer resultados de{" "}
        <span className="relative inline-grid align-baseline">
          {/* reserva a largura máxima para evitar layout shift */}
          {STYLES.map((s) => (
            <span key={s} aria-hidden="true" className={`invisible col-start-1 row-start-1 ${s}`}>verdade.</span>
          ))}
          {STYLES.map((s, i) => (
            <span key={s + i} aria-hidden={i !== idx} className={`col-start-1 row-start-1 text-left transition-opacity duration-300 ${s} ${i === idx ? "opacity-100" : "opacity-0"}`}>
              verdade.
            </span>
          ))}
        </span>
      </p>
    </section>
  );
};

export default ManifestoSection;
