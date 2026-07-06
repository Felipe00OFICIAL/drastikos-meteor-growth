import { motion, useReducedMotion } from "framer-motion";
import Chapter, { ChapterLabel } from "./Chapter";
import { services, ServiceChapter } from "@/data/home-chapters";
import { openWhatsApp } from "@/lib/tracking";

const ServiceBlock = ({ s, index }: { s: ServiceChapter; index: number }) => {
  const reduce = useReducedMotion();
  const flip = index % 2 === 1;
  const handleClick = () =>
    openWhatsApp(`Olá! Quero saber mais sobre ${s.eyebrow}.`, `service_${s.id}`);

  return (
    <Chapter id={s.id} full>
      <div className="grid grid-cols-12 gap-y-14 gap-x-8">
        {/* Left column */}
        <div className={`col-span-12 md:col-span-5 ${flip ? "md:order-2" : ""}`}>
          <ChapterLabel number={s.chapter} label={s.eyebrow} />
          <motion.h2
            initial={reduce ? {} : { opacity: 0, y: 20, filter: "blur(6px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0)" }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-ink-900 leading-[1.02] tracking-[-0.02em] text-[clamp(2.2rem,5vw,4.4rem)]"
          >
            {s.title.split(".")[0]}
            {s.title.includes(".") && <span className="text-petrol">.</span>}
            {s.title.split(".").slice(1).join(".")}
          </motion.h2>
        </div>

        {/* Right column — narrative */}
        <div className={`col-span-12 md:col-span-7 md:pl-8 ${flip ? "md:order-1 md:pl-0 md:pr-8" : ""}`}>
          <div className="space-y-10 md:space-y-12 border-l border-ink-200 pl-8 md:pl-10">
            <Beat kicker="O problema" text={s.problem} />
            <Beat kicker="O impacto" text={s.impact} />
            <Beat kicker="A solução Drastikos" text={s.solution} accent />
            <Beat kicker="O resultado" text={s.result} />

            <div className="pt-4">
              <button
                onClick={handleClick}
                className="group inline-flex items-center gap-3 text-ink-900 hover:text-petrol transition-colors duration-500"
              >
                <span className="font-body text-sm uppercase tracking-[0.22em]">
                  Falar sobre {s.eyebrow.toLowerCase()}
                </span>
                <span className="w-10 h-px bg-ink-900 group-hover:bg-petrol group-hover:w-16 transition-all duration-500" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </Chapter>
  );
};

const Beat = ({ kicker, text, accent }: { kicker: string; text: string; accent?: boolean }) => (
  <div>
    <div className="mb-3 flex items-center gap-3">
      <span
        className={
          "font-body uppercase tracking-[0.22em] text-[10px] " +
          (accent ? "text-petrol" : "text-ink-400")
        }
      >
        {kicker}
      </span>
    </div>
    <p
      className={
        "font-body leading-[1.7] " +
        (accent
          ? "text-ink-900 text-xl sm:text-2xl font-body max-w-[54ch]"
          : "text-ink-500 text-lg max-w-[58ch]")
      }
    >
      {text}
    </p>
  </div>
);

const ChapterServices = () => (
  <>
    {services.map((s, i) => (
      <ServiceBlock key={s.id} s={s} index={i} />
    ))}
  </>
);

export default ChapterServices;
