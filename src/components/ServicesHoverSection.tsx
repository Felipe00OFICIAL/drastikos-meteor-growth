import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { Headset, Handshake, Target, MessageCircleHeart } from "lucide-react";
import "./ServicesHoverSection.css";

const services = [
  { title: "Secretária Virtual", icon: Headset, benefits: [
    "Responde na hora. Às 22h, no domingo, no feriado.",
    "Sem contratar, sem folha de pagamento, sem funcionário desmotivado. Um chatbot humanizado de verdade, com personalidade e personalizado para o seu escritório e a sua área de atuação. Responde TODAS as mensagens, 24 horas por dia.",
  ] },
  { title: "Agente Comercial", icon: Handshake, benefits: [
    "Seu CRM próprio, que se preenche sozinho.",
    "O Agente Comercial salva os dados de cada cliente e marca as próximas reuniões direto na sua agenda. Sem Excel, sem planilha. Nenhum contato se perde: tudo automático e organizado.",
  ] },
  { title: "Gestor de Tráfego Pago", icon: Target, benefits: [
    "Cada real investido, analisado.",
    "Um analista sênior rodando e analisando cada campanha e cada centavo investido. Você recebe relatórios e uma estratégia feita para o seu mercado: modelos já validados, métricas reais da sua área e decisões tomadas com base em números e na sua região.",
  ] },
  { title: "Social Media", icon: MessageCircleHeart, benefits: [
    "Post todo dia, sem você postar nada.",
    "Imagine não precisar postar todos os dias.",
    "Agora imagine algo melhor: post novo TODO DIA, no automático. Sem se preocupar com design nem com legenda.",
    "Tudo isso no automático.",
  ] },
];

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
      <div className="services-hover-header">
        <h2 className="text-h2">Resolvemos 3 PROBLEMAS de uma só vez.</h2>
        <p className="mt-4 text-base md:text-lg">A Drastikos te dá uma EQUIPE COMPLETA pelo preço de UM funcionário.</p>
      </div>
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
            className="services-hover-row"
          >
            <motion.div className="flex min-w-0 items-center gap-2" animate={{ x: !reducedMotion && active ? 8 : 0 }} transition={{ duration: 0.4, ease: "easeOut" }}>
              <motion.div className="h-7 w-7 shrink-0" initial={false} animate={{ scale: reducedMotion ? 1 : active ? 1 : 0.85, rotate: reducedMotion ? 0 : active ? 0 : -20 }} transition={{ duration: reducedMotion ? 0.15 : active ? 0.7 : 0.4, ease: [0.22, 1, 0.36, 1] }} aria-hidden="true">
                <motion.div className="services-hover-sphere relative flex h-full w-full items-center justify-center rounded-full" animate={{ y: active && !reducedMotion ? [0, -2, 0, 2, 0] : 0 }} transition={{ duration: 4, repeat: active && !reducedMotion ? Infinity : 0, ease: "easeInOut" }}>
                  <ServiceIcon size={18} strokeWidth={1.5} stroke={`url(#${gradientId})`} className="relative h-[18px] w-[18px]">
                    <defs><linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--services-silver-light)" /><stop offset="50%" stopColor="var(--services-silver-mid)" /><stop offset="100%" stopColor="var(--services-silver-dark)" /></linearGradient></defs>
                  </ServiceIcon>
                </motion.div>
              </motion.div>
              <h3 className="services-hover-title min-w-0 text-[28px] md:text-[40px]">{title}</h3>
            </motion.div>
            <div className="services-hover-benefits space-y-4 text-base font-medium leading-7">
              {benefits.map((benefit, benefitIndex) => (
                <motion.p key={benefit} initial={false} animate={{ opacity: active ? [0.35, 1] : 1, y: !reducedMotion && !active ? 8 : 0 }} transition={{ duration: 0.4, delay: active && !reducedMotion ? benefitIndex * 0.06 : 0 }}>
                  {benefit}
                </motion.p>
              ))}
            </div>
          </div>
        );
      })}
      <motion.div aria-hidden="true" className="services-hover-cursor pointer-events-none fixed left-0 top-0 z-50 hidden h-6 w-6 rounded-full md:block" style={{ x: reducedMotion ? mouseX : cursorX, y: reducedMotion ? mouseY : cursorY }} animate={{ opacity: cursorVisible ? 1 : 0 }} transition={{ duration: 0.15 }} />
    </section>
  );
}