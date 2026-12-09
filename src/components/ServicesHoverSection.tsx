import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { Headset, Handshake, Target, MessageCircleHeart } from "lucide-react";
import "./ServicesHoverSection.css";

const services = [
  { title: "Secretária Virtual", icon: Headset, benefits: ["Benefício 1", "Benefício 2", "Benefício 3", "Benefício 4"] },
  { title: "Agente Comercial", icon: Handshake, benefits: ["Benefício 1", "Benefício 2", "Benefício 3", "Benefício 4"] },
  { title: "Gestor Tráfego Pago", icon: Target, benefits: ["Benefício 1", "Benefício 2", "Benefício 3", "Benefício 4"] },
  { title: "Social Media", icon: MessageCircleHeart, benefits: ["Benefício 1", "Benefício 2", "Benefício 3", "Benefício 4"] },
];
const numerals = ["I", "II", "III", "IV"];

export default function ServicesHoverSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [cursorVisible, setCursorVisible] = useState(false);
  const rows = useRef<Array<HTMLDivElement | null>>([]);
  const reducedMotion = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const cursorX = useSpring(mouseX, { stiffness: 300, damping: 30 });
  const cursorY = useSpring(mouseY, { stiffness: 300, damping: 30 });

  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 767px)");
    let observer: IntersectionObserver | undefined;
    const observe = () => {
      observer?.disconnect();
      if (!mobile.matches) return;
      observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveIndex(Number((entry.target as HTMLElement).dataset.index));
        }
      }, { rootMargin: "-45% 0px -45% 0px", threshold: 0 });
      rows.current.forEach((row) => { if (row) observer?.observe(row); });
    };
    observe();
    mobile.addEventListener("change", observe);
    return () => { observer?.disconnect(); mobile.removeEventListener("change", observe); };
  }, []);

  return (
    <section
      aria-label="Serviços Drastikos"
      className="services-hover-section relative w-full"
      onMouseMove={(event) => {
        if (!window.matchMedia("(min-width: 768px) and (hover: hover) and (pointer: fine)").matches) return;
        mouseX.set(event.clientX - 12);
        mouseY.set(event.clientY - 12);
        setCursorVisible(true);
      }}
      onMouseLeave={() => setCursorVisible(false)}
    >
      {services.map(({ title, icon: ServiceIcon, benefits }, index) => {
        const active = index === activeIndex;
        const gradientId = `services-silver-${index}`;
        return (
          <div
            key={title}
            ref={(element) => { rows.current[index] = element; }}
            data-index={index}
            data-active={active}
            tabIndex={0}
            role="group"
            aria-label={title}
            onMouseEnter={() => setActiveIndex(index)}
            onFocus={() => setActiveIndex(index)}
            onClick={() => setActiveIndex(index)}
            className="services-hover-row grid min-h-[200px] grid-cols-1 items-center gap-6 px-6 py-10 md:grid-cols-12 md:gap-4 md:px-12"
          >
            <div className="flex min-w-0 items-center gap-5 md:col-span-4">
              <span className="services-hover-dot flex h-4 w-4 shrink-0 items-center justify-center rounded-full" aria-hidden="true">
                <motion.span className="services-hover-dot-inner h-2 w-2 rounded-full" animate={{ scale: reducedMotion ? 1 : active ? 1 : 0, opacity: active ? 1 : 0 }} transition={{ duration: 0.3 }} />
              </span>
              <motion.h3 className="services-hover-title min-w-0 text-[28px] md:text-[40px]" animate={{ x: !reducedMotion && active ? 8 : 0 }} transition={{ duration: 0.4, ease: "easeOut" }}>{title}</motion.h3>
            </div>
            <ul className="space-y-0 text-base font-medium leading-7 md:col-span-4">
              {benefits.map((benefit, benefitIndex) => (
                <motion.li key={benefit} initial={false} animate={{ opacity: active ? [0.35, 1] : 1, y: !reducedMotion && !active ? 8 : 0 }} transition={{ duration: 0.4, delay: active && !reducedMotion ? benefitIndex * 0.06 : 0 }}>
                  {numerals[benefitIndex]}. {benefit}
                </motion.li>
              ))}
            </ul>
            <div className="h-24 md:col-span-4 md:h-[150px]" aria-hidden="true">
              <motion.div className="h-full w-24 md:w-[150px]" initial={false} animate={{ opacity: active ? 1 : 0, scale: reducedMotion ? 1 : active ? 1 : 0.6, rotate: reducedMotion ? 0 : active ? 0 : -20, filter: reducedMotion ? "none" : active ? "blur(0px)" : "blur(10px)" }} transition={{ duration: reducedMotion ? 0.15 : active ? 0.7 : 0.4, ease: [0.22, 1, 0.36, 1] }}>
                <motion.div className="services-hover-sphere relative flex h-full w-full items-center justify-center rounded-full" animate={{ y: active && !reducedMotion ? [0, -8, 0, 8, 0] : 0 }} transition={{ duration: 4, repeat: active && !reducedMotion ? Infinity : 0, ease: "easeInOut" }}>
                  <ServiceIcon size={64} strokeWidth={1.5} stroke={`url(#${gradientId})`} className="relative h-11 w-11 md:h-16 md:w-16">
                    <defs><linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--services-silver-light)" /><stop offset="50%" stopColor="var(--services-silver-mid)" /><stop offset="100%" stopColor="var(--services-silver-dark)" /></linearGradient></defs>
                  </ServiceIcon>
                </motion.div>
              </motion.div>
            </div>
          </div>
        );
      })}
      <motion.div aria-hidden="true" className="services-hover-cursor pointer-events-none fixed left-0 top-0 z-50 hidden h-6 w-6 rounded-full md:block" style={{ x: reducedMotion ? mouseX : cursorX, y: reducedMotion ? mouseY : cursorY }} animate={{ opacity: cursorVisible ? 1 : 0 }} transition={{ duration: 0.15 }} />
    </section>
  );
}