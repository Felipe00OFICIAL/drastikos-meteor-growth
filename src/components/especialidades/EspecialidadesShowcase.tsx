import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import OptimizedImage from "@/components/OptimizedImage";
import SectionCTA from "@/components/SectionCTA";


export type Especialidade = {
  id: string;
  menu: string;
  title: string;
  headline: string;
  description: string;
  image: string;
  alt: string;
  ctaMsg: string;
};

export type EspecialidadesTheme = {
  /** Background color of the section */
  background: string;
  /** Primary heading color */
  primary: string;
  /** Accent color (eyebrow + underline + arrows) */
  accent: string;
  /** Body text color */
  text: string;
};

export const especialidadesThemes = {
  classic: {
    background: "#F4F4F4",
    primary: "#123B2F",
    accent: "#C9A45C",
    text: "#555555",
  },
  warm: {
    background: "#faf8f4",
    primary: "#1a1510",
    accent: "#0d9e8a",
    text: "#7a7060",
  },
} satisfies Record<string, EspecialidadesTheme>;

export type EspecialidadesIntro = {
  eyebrow: string;
  title: string;
  paragraphs: string[];
};

type Props = {
  theme: EspecialidadesTheme;
  intro: EspecialidadesIntro;
  items: Especialidade[];
};

const EspecialidadesShowcase = ({ theme, intro, items }: Props) => {
  const [active, setActive] = useState(0);
  const [fade, setFade] = useState(true);
  const menuRef = useRef<HTMLDivElement>(null);

  const change = (idx: number) => {
    if (idx === active) return;
    setFade(false);
    setTimeout(() => {
      setActive(((idx % items.length) + items.length) % items.length);
      setFade(true);
    }, 200);
  };

  const prev = () => change(active - 1);
  const next = () => change(active + 1);

  const didMountRef = useRef(false);
  useEffect(() => {
    if (!didMountRef.current) {
      didMountRef.current = true;
      return;
    }
    const container = menuRef.current;
    const el = container?.querySelector<HTMLElement>(`[data-idx="${active}"]`);
    if (!container || !el) return;
    // Scroll only the horizontal menu container, never the page.
    const offset = el.offsetLeft - container.offsetLeft - (container.clientWidth - el.clientWidth) / 2;
    container.scrollTo({ left: offset, behavior: "smooth" });
  }, [active]);

  const item = items[active];

  return (
    <section
      id="especialidades"
      className="w-full py-12 sm:py-16 lg:py-24 scroll-mt-24"
      style={{ backgroundColor: theme.background }}
    >
      {/* Intro */}
      <div className="w-full px-4 sm:px-6 lg:px-12 mb-8 sm:mb-12 lg:mb-16 text-center">
        <h2
          className="font-serif font-bold leading-tight text-black"
          style={{ fontSize: "clamp(22px, 4vw, 48px)" }}
        >
          Segmentos que já atuamos:
        </h2>
      </div>


      {/* Switcher */}
      <div className="w-full px-4 sm:px-6 lg:px-12">
        <div className="relative flex flex-col lg:grid lg:grid-cols-[40%_60%] lg:gap-16 lg:items-center">
          <button
            type="button"
            aria-label="Anterior"
            onClick={prev}
            className="hidden lg:flex absolute left-[-24px] top-1/2 -translate-y-1/2 z-20 w-12 h-12 items-center justify-center rounded-full bg-white border border-black/10 shadow-sm hover:bg-white transition-colors"
            style={{ color: theme.accent }}
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            type="button"
            aria-label="Próximo"
            onClick={next}
            className="hidden lg:flex absolute right-[-24px] top-1/2 -translate-y-1/2 z-20 w-12 h-12 items-center justify-center rounded-full bg-white border border-black/10 shadow-sm hover:bg-white transition-colors"
            style={{ color: theme.accent }}
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="order-1 lg:order-none flex justify-center lg:justify-start">
            <div
              className={`relative w-[250px] h-[250px] sm:w-[360px] sm:h-[360px] lg:w-[460px] lg:h-[460px] rounded-full overflow-hidden border transition-opacity duration-500 ${fade ? "opacity-100" : "opacity-0"}`}
              style={{ borderColor: "rgba(0,0,0,0.08)" }}
            >
              <OptimizedImage
                src={item.image}
                alt={item.alt}
                placeholderColor="#e8e8e8"
                className="w-full h-full object-cover"
                containerClassName="w-full h-full"
              />
            </div>
          </div>

          <div
            className={`order-3 lg:order-none mt-8 lg:mt-0 text-center lg:text-left transition-opacity duration-500 ${fade ? "opacity-100" : "opacity-0"}`}
          >
            <span
              className="inline-block text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] mb-3 text-black"
            >
              {item.title}
            </span>
            <h3
              className="font-serif font-bold leading-tight mb-5 text-black"
              style={{ fontSize: "clamp(24px, 2.6vw, 36px)" }}
            >
              {item.headline}
            </h3>
            <p
              className="mb-7 mx-auto lg:mx-0 max-w-2xl"
              style={{ color: theme.text, fontSize: "clamp(15px, 1.05vw, 17px)", lineHeight: 1.8 }}
            >
              {item.description}
            </p>
          </div>

          {/* Bottom menu */}
          <div className="order-2 lg:order-none lg:col-span-2 mt-8 lg:mt-20 relative">
            <div className="lg:hidden flex items-center gap-2 mb-3">
              <button
                type="button"
                onClick={prev}
                aria-label="Anterior"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-white border border-black/10"
                style={{ color: theme.accent }}
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Próximo"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-white border border-black/10"
                style={{ color: theme.accent }}
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
            <div
              ref={menuRef}
              className="flex lg:justify-center overflow-x-auto rounded-xl bg-white border border-black/5 shadow-[0_1px_2px_rgba(0,0,0,0.04)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {items.map((e, i) => {
                const isActive = i === active;
                return (
                  <button
                    key={e.id}
                    data-idx={i}
                    type="button"
                    onClick={() => change(i)}
                    className={`relative shrink-0 px-4 sm:px-5 lg:px-6 py-3.5 sm:py-4 text-[13px] sm:text-sm whitespace-nowrap transition-colors ${
                      i < items.length - 1 ? "border-r border-black/5" : ""
                    }`}
                    style={{
                      color: isActive ? theme.primary : theme.text,
                      fontWeight: isActive ? 700 : 500,
                    }}
                  >
                    {e.menu}
                    <span
                      className="absolute left-3 right-3 bottom-1 h-[2px] rounded-full transition-opacity"
                      style={{ backgroundColor: theme.accent, opacity: isActive ? 1 : 0 }}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <SectionCTA
          label="Falar com um especialista da minha área"
          message="Olá! Quero falar com um especialista da Drastikos sobre marketing para a minha área."
          trackLabel="cta_segmentos"
        />
      </div>
    </section>
  );
};


export default EspecialidadesShowcase;
