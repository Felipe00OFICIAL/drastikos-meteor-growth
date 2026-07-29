import { useState } from "react";
import {
  Scale,
  FileText,
  Landmark,
  Users,
  Building2,
  ShieldCheck,
  Gavel,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import OptimizedImage from "@/components/OptimizedImage";
import { openWhatsApp } from "@/lib/tracking";

import imgTrabalhista from "@/assets/advogados/especialidades/trabalhista.jpg";
import imgCivel from "@/assets/advogados/especialidades/civel.jpg";
import imgTributario from "@/assets/advogados/especialidades/tributario.jpg";
import imgFamilia from "@/assets/advogados/especialidades/familia.jpg";
import imgImobiliario from "@/assets/advogados/especialidades/imobiliario.jpg";
import imgPrevidenciario from "@/assets/advogados/especialidades/previdenciario.jpg";
import imgCriminal from "@/assets/advogados/especialidades/criminal.jpg";

type Segmento = {
  id: string;
  menu: string;
  label: string;
  headline: string;
  subtitle: string;
  image: string;
  alt: string;
  icon: LucideIcon;
  ctaMsg: string;
};

const segmentos: Segmento[] = [
  {
    id: "trabalhista",
    menu: "Trabalhista",
    label: "Direito Trabalhista",
    headline: "Pós-reforma, sucumbência virou risco real — e casos ruins custam caro.",
    subtitle:
      "Triagem que enche a pauta com clientes qualificados e causas viáveis, dentro do Provimento 205/2021.",
    image: imgTrabalhista,
    alt: "Direito Trabalhista",
    icon: Scale,
    ctaMsg: "Olá! Quero atrair mais clientes para minha atuação em Direito Trabalhista.",
  },
  {
    id: "civel",
    menu: "Cível",
    label: "Direito Cível",
    headline: "31% dos advogados do Brasil disputam essa área.",
    subtitle:
      "Presença digital que faz \"advogado cível em [cidade]\" encontrar você primeiro — com consistência, não sorte.",
    image: imgCivel,
    alt: "Direito Cível",
    icon: FileText,
    ctaMsg: "Olá! Quero atrair mais clientes para minha atuação em Direito Cível.",
  },
  {
    id: "tributario",
    menu: "Tributário",
    label: "Direito Tributário",
    headline: "Nunca houve tanta demanda por tributarista.",
    subtitle:
      "Conteúdo com autoridade técnica que fala a língua de CFO, controller e sócio — quem assina o contrato.",
    image: imgTributario,
    alt: "Direito Tributário",
    icon: Landmark,
    ctaMsg: "Olá! Quero atrair mais clientes para minha atuação em Direito Tributário.",
  },
  {
    id: "familia",
    menu: "Família & Sucessões",
    label: "Família & Sucessões",
    headline: "Ninguém pesquisa advogado de família num dia tranquilo.",
    subtitle:
      "Seu nome posicionado exatamente no instante da decisão: divórcio, inventário travado, guarda em disputa.",
    image: imgFamilia,
    alt: "Direito de Família e Sucessões",
    icon: Users,
    ctaMsg: "Olá! Quero atrair mais clientes para minha atuação em Família e Sucessões.",
  },
  {
    id: "imobiliario",
    menu: "Imobiliário",
    label: "Direito Imobiliário",
    headline: "O cliente busca o corretor antes do advogado.",
    subtitle:
      "Invertemos essa ordem: seu nome aparece antes da decisão de compra, não depois do problema.",
    image: imgImobiliario,
    alt: "Direito Imobiliário",
    icon: Building2,
    ctaMsg: "Olá! Quero atrair mais clientes para minha atuação em Direito Imobiliário.",
  },
  {
    id: "previdenciario",
    menu: "Previdenciário",
    label: "Direito Previdenciário",
    headline: "Cada benefício tem um cliente pesquisando termos diferentes.",
    subtitle:
      "Segmentação de demanda para gerar leads qualificados sem diluir a qualidade dos casos.",
    image: imgPrevidenciario,
    alt: "Direito Previdenciário",
    icon: ShieldCheck,
    ctaMsg: "Olá! Quero atrair mais clientes para minha atuação em Direito Previdenciário.",
  },
  {
    id: "criminal",
    menu: "Criminal",
    label: "Direito Criminal",
    headline: "Prisão em flagrante não espera indicação.",
    subtitle:
      "Presença que transmite credibilidade imediata no momento em que ela mais importa.",
    image: imgCriminal,
    alt: "Direito Criminal",
    icon: Gavel,
    ctaMsg: "Olá! Quero atrair mais clientes para minha atuação em Direito Criminal.",
  },
];

const GOLD = "#C9A45C";

const Hexagon = ({
  Icon,
  active,
  size = "md",
}: {
  Icon: LucideIcon;
  active?: boolean;
  size?: "md" | "lg";
}) => (
  <span
    className={
      (size === "lg" ? "w-14 h-14 sm:w-16 sm:h-16 " : "w-11 h-11 sm:w-12 sm:h-12 ") +
      "inline-flex items-center justify-center transition-colors duration-300"
    }
    style={{
      clipPath:
        "polygon(50% 0%, 93% 25%, 93% 75%, 50% 100%, 7% 75%, 7% 25%)",
      background: active ? GOLD : "transparent",
      border: `1px solid ${active ? GOLD : "rgba(201,164,92,0.45)"}`,
    }}
  >
    <Icon
      className={size === "lg" ? "w-6 h-6 sm:w-7 sm:h-7" : "w-5 h-5"}
      strokeWidth={1.4}
      style={{ color: active ? "#000000" : GOLD }}
    />
  </span>
);

const SegmentosAtuamosDark = () => {
  const [active, setActive] = useState(0);
  const item = segmentos[active];
  const Icon = item.icon;

  return (
    <section className="relative bg-[hsl(0_0%_97%)] lg:bg-black text-black py-16 sm:py-24 overflow-hidden">
      {/* Left light half with diagonal wedge (desktop) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 hidden lg:block w-[54%] bg-[hsl(0_0%_97%)]"
        style={{ clipPath: "polygon(0 0, 100% 0, calc(100% - 90px) 100%, 0 100%)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 hidden lg:block w-[54%] opacity-60"
        style={{
          clipPath: "polygon(0 0, 100% 0, calc(100% - 90px) 100%, 0 100%)",
          backgroundImage:
            "radial-gradient(hsl(0 0% 0% / 0.08) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      />

      <div className="relative container mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          {/* Image (first on mobile) */}
          <div className="order-1 lg:order-2 relative">
            <div
              className="absolute -inset-3 hidden sm:block pointer-events-none"
              style={{
                border: `1px solid rgba(201,164,92,0.35)`,
                clipPath:
                  "polygon(8% 0, 100% 0, 100% 88%, 92% 100%, 0 100%, 0 12%)",
              }}
              aria-hidden
            />
            <OptimizedImage
              key={item.id}
              src={item.image}
              alt={item.alt}
              className="w-full h-[240px] sm:h-[340px] lg:h-[400px] object-cover"
              style={{
                clipPath:
                  "polygon(8% 0, 100% 0, 100% 88%, 92% 100%, 0 100%, 0 12%)",
              }}
            />
          </div>

          {/* Text */}
          <div className="order-2 lg:order-1 lg:pr-10">
            <span
              className="block text-[10px] sm:text-xs font-semibold uppercase tracking-[0.3em]"
              style={{ color: GOLD }}
            >
              Áreas de atuação
            </span>
            <h2 className="mt-4 text-3xl sm:text-5xl font-bold leading-[1.1] text-black">
              Segmentos que
              <br />
              já atuamos:
            </h2>
            <p className="mt-4 text-sm sm:text-base text-black/60 leading-relaxed max-w-lg">
              Atuação estratégica e especializada para proteger seus direitos e
              impulsionar resultados.
            </p>

            <div className="mt-10 flex items-center gap-4">
              <Hexagon Icon={Icon} size="lg" />
              <span
                className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.25em]"
                style={{ color: GOLD }}
              >
                {item.label}
              </span>
            </div>

            <h3 className="mt-6 text-2xl sm:text-3xl font-bold leading-snug text-black">
              {item.headline}
            </h3>

            <div className="mt-6 w-16 h-px" style={{ background: GOLD }} />

            <p className="mt-6 text-sm sm:text-base text-black/65 leading-relaxed max-w-lg">
              {item.subtitle}
            </p>

            <button
              type="button"
              onClick={() => openWhatsApp(item.ctaMsg, `cta_segmento_${item.id}`)}
              className="group mt-8 inline-flex items-center gap-3 pb-2 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em]"
              style={{ color: GOLD, borderBottom: `1px solid ${GOLD}` }}
            >
              Saiba mais
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </button>

            {/* Nav */}
            <div className="mt-12 relative">
              <div
                className="hidden md:block absolute left-0 right-0 top-6 h-px"
                style={{ background: "rgba(201,164,92,0.35)" }}
                aria-hidden
              />
              <div className="relative flex md:grid md:grid-cols-7 gap-6 md:gap-1 overflow-x-auto md:overflow-visible pb-2 no-scrollbar">
                {segmentos.map((s, i) => {
                  const SIcon = s.icon;
                  const isActive = i === active;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setActive(i)}
                      className="shrink-0 md:shrink flex flex-col items-center gap-2 min-w-[76px] md:min-w-0 focus:outline-none"
                      aria-label={s.label}
                    >
                      <span className="bg-[hsl(0_0%_97%)] px-1">
                        <Hexagon Icon={SIcon} active={isActive} />
                      </span>
                      <span
                        className="w-1.5 h-1.5 rounded-full transition-colors"
                        style={{
                          background: isActive ? GOLD : "rgba(0,0,0,0.2)",
                        }}
                      />
                      <span
                        className={
                          "text-[10px] text-center leading-tight transition-colors " +
                          (isActive ? "font-semibold text-black" : "text-black/50")
                        }
                      >
                        {s.menu}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SegmentosAtuamosDark;
