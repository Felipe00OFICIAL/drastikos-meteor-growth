import { ArrowUpRight, Building2, Globe, TrendingUp, Users } from "lucide-react";
import bsof from "@/assets/cases/BSOF.png.asset.json";
import calheiros from "@/assets/cases/Calheiros.png.asset.json";
import durso from "@/assets/cases/Durso_Borges_logo.png.asset.json";
import ingrid from "@/assets/cases/Ingrid_logo.png.asset.json";
import queirozLima from "@/assets/cases/Queiroz_Lima_logo.png.asset.json";
import tozzini from "@/assets/cases/TozziniFilho_Transparente.png.asset.json";
import beatrizCosta from "@/assets/cases/Beatriz_Costa_Cardiologia.png.asset.json";
import dianaReis from "@/assets/cases/Diana_Reis_Ginecologia.png.asset.json";
import ingridDerma from "@/assets/cases/Ingrid_Dermatologia.png.asset.json";
import linSato from "@/assets/cases/LIN_SATO.png.asset.json";
import raphaelLins from "@/assets/cases/Raphael_Links_Otorrino.png.asset.json";
import anaCoelho from "@/assets/cases/Ana_Coelho.png.asset.json";
import astheticVilla from "@/assets/cases/Asthetic_Villa.png.asset.json";
import auraPura from "@/assets/cases/Aura_Pura.png.asset.json";
import fernandaMathias from "@/assets/cases/Fernanda_Mathias.jpeg.asset.json";
import luzDaBeleza from "@/assets/cases/Luz_da_Beleza.png.asset.json";
import yasminMiranda from "@/assets/cases/Yasmin_Miranda.png.asset.json";
import helenaCondori from "@/assets/cases/Helena_Condori.png.asset.json";
import lidiaRicci from "@/assets/cases/Lidia_Ricci.png.asset.json";
import marianaOliveira from "@/assets/cases/Mariana_Oliveira.png.asset.json";
import matheusLopes from "@/assets/cases/Matheus_Lopes.png.asset.json";
import albertoBarreto from "@/assets/cases/Alberto_Barreto.png.asset.json";
import institutoPerez from "@/assets/cases/Instituto_Perez.png.asset.json";
import leniaSilva from "@/assets/cases/Lenia_Silva_2.png.asset.json";
import mariaLuiza from "@/assets/cases/Maria_Luiza.png.asset.json";
import hugoOliveira from "@/assets/cases/Hugo_Oliviveira.png.asset.json";

const GOLD = "#C89B3C";

/**
 * Valores ainda sem dado confirmado. Cards de projeto em andamento não
 * exibem indicadores incompletos: mostram apenas o que já é real.
 */
const isPlaceholder = (value: string) =>
  /^(Atualizando|Processando|Carregando)(?:\.{3}|…)?$/i.test(value.trim());

const isInProgress = (value: string) =>
  /projeto em andamento/i.test(value);

type Case = {
  n: string;
  segmento: string;
  logo: string;
  nome: string;
  escopo: string[];
  conquistas: { label: string; value: string }[];
  desde: string;
  url: string;
  accent: string;
  logoClass?: string;
  containerClass?: string;
};

const cases: Case[] = [
  {
    n: "01",
    segmento: "Advocacia",
    logo: bsof.url,
    nome: "Advocacia BSOF",
    escopo: ["Estratégia Digital", "Site", "Tráfego Pago"],
    conquistas: [
      { label: "Crescimento Orgânico", value: "+42%" },
      { label: "Contatos Qualificados", value: "+31%" },
    ],
    desde: "Cliente desde 2022",
    url: "https://www.advocaciabsof.com.br/",
    accent: "#1B2A4A",
  },
  {
    n: "02",
    segmento: "Advocacia",
    logo: durso.url,
    nome: "Advocacia D'Urso e Borges",
    escopo: ["Estratégia Digital", "Site", "Tráfego Pago", "Redes Sociais"],
    conquistas: [
      { label: "Valores Gerenciados em Campanhas", value: "+250 Mil" },
      { label: "Contatos Qualificados", value: "+60%" },
    ],
    desde: "Cliente desde 2022",
    url: "https://www.dursoborgesadvocacia.com.br/",
    accent: "#7A1F2B",
  },
  {
    n: "03",
    segmento: "Advocacia",
    logo: ingrid.url,
    nome: "Advocacia Ingrid Rodrigues",
    escopo: ["Estratégia Digital", "Site", "Tráfego Pago", "Redes Sociais"],
    conquistas: [
      { label: "Projeto em Andamento", value: "Atualizando..." },
      { label: "Contatos Qualificados", value: "+21%" },
    ],
    desde: "Cliente desde 2026",
    url: "https://www.advocaciaingridrodrigues.com.br/",
    accent: "#1F2A22",
    logoClass: "max-h-28 sm:max-h-40",
  },
  {
    n: "04",
    segmento: "Advocacia",
    logo: tozzini.url,
    nome: "Advocacia Tozzini Filho",
    escopo: ["Site", "Tráfego Pago"],
    conquistas: [
      { label: "Valores Gerenciados em Campanhas", value: "+450 Mil" },
      { label: "Crescimento Orgânico", value: "+44%" },
      { label: "Contatos Qualificados", value: "+72%" },
    ],
    desde: "Cliente desde 2020",
    url: "https://www.tozzinifilho.com.br/",
    accent: "#F26522",
  },
  {
    n: "05",
    segmento: "Advocacia",
    logo: queirozLima.url,
    nome: "Advocacia Queiroz Lima",
    escopo: ["Estratégia de Marketing", "Site", "Tráfego Pago", "Automação"],
    conquistas: [
      { label: "Projeto em Andamento", value: "Atualizando..." },
      { label: "Crescimento Orgânico", value: "Atualizando..." },
      { label: "Contatos Qualificados", value: "Atualizando..." },
    ],
    desde: "Cliente desde 2026",
    url: "https://www.queirozlimaadv.com.br/",
    accent: "#3D2B1F",
  },
  {
    n: "06",
    segmento: "Advocacia",
    logo: calheiros.url,
    nome: "Advocacia Calheiros",
    escopo: ["Site", "Tráfego Pago", "Branding", "Automação"],
    conquistas: [
      { label: "Projeto em Andamento", value: "Atualizando..." },
      { label: "Crescimento Orgânico", value: "Atualizando..." },
      { label: "Contatos Qualificados", value: "Atualizando..." },
    ],
    desde: "Cliente Novo 2026",
    url: "https://www.calheirosadvocacia.com.br",
    accent: "#C89B3C",
  },
];


const medicosCases: Case[] = [
  {
    n: "01",
    segmento: "Cardiologia",
    logo: beatrizCosta.url,
    nome: "Beatriz Costa Cardiologia",
    escopo: ["Site", "Tráfego Pago"],
    conquistas: [
      { label: "Crescimento Orgânico", value: "Atualizando..." },
      { label: "Contatos Qualificados", value: "+9%" },
    ],
    desde: "Cliente desde 2026",
    url: "https://www.cardiologiabc.com.br",
    accent: "#8C1C2B",
  },
  {
    n: "02",
    segmento: "Ginecologia",
    logo: dianaReis.url,
    nome: "Diana Reis Ginecologia",
    escopo: ["Tráfego Pago", "Automação"],
    conquistas: [
      { label: "Crescimento Orgânico", value: "+55%" },
      { label: "Contatos Qualificados", value: "+17%" },
    ],
    desde: "Cliente desde 2022",
    url: "https://www.consultoriodianareis.com.br",
    accent: "#1F4034",
  },
  {
    n: "03",
    segmento: "Dermatologia",
    logo: ingridDerma.url,
    nome: "Ingrid Dermatologia",
    escopo: ["Site", "Tráfego Pago", "Automação"],
    conquistas: [
      { label: "Crescimento Orgânico", value: "+23%" },
      { label: "Contatos Qualificados", value: "+46%" },
    ],
    desde: "Cliente desde 2022",
    url: "https://www.dermatoingrid.com.br",
    accent: "#C0687C",
  },
  {
    n: "04",
    segmento: "Ortopedia",
    logo: linSato.url,
    nome: "Lin Sato",
    escopo: ["Site", "Tráfego Pago", "Edição de Vídeos"],
    conquistas: [
      { label: "Crescimento Orgânico", value: "Atualizando..." },
      { label: "Contatos Qualificados", value: "+3%" },
    ],
    desde: "Cliente desde 2026",
    url: "https://www.linsato.com.br",
    accent: "#1B2A4A",
  },
  {
    n: "05",
    segmento: "Otorrinolaringologia",
    logo: raphaelLins.url,
    nome: "Dr. Raphael Lins Otorrino",
    escopo: ["Site", "Tráfego Pago", "Social Media"],
    conquistas: [
      { label: "Crescimento Orgânico", value: "Atualizando..." },
      { label: "Contatos Qualificados", value: "Atualizando..." },
    ],
    desde: "Cliente desde 2025",
    url: "https://www.otorrinolins.com.br",
    accent: "#2C4A63",
  },
];

const esteticaCases: Case[] = [
  { n: "01", nome: "Ana Coelho", logo: anaCoelho.url },
  { n: "02", nome: "Asthetic Villa", logo: astheticVilla.url },
  { n: "03", nome: "Aura Pura", logo: auraPura.url },
  { n: "04", nome: "Fernanda Mathias", logo: fernandaMathias.url },
  { n: "05", nome: "Luz da Beleza", logo: luzDaBeleza.url },
  { n: "06", nome: "Yasmin Miranda", logo: yasminMiranda.url },
].map(({ n, nome, logo }) => ({
  n,
  segmento: "Estética",
  logo,
  nome,
  escopo: ["Estratégia Digital", "Site", "Tráfego Pago"],
  conquistas: [
    { label: "Valores Gerenciados em Campanhas", value: "Processando..." },
    { label: "Crescimento Orgânico", value: "Processando..." },
    { label: "Contatos Qualificados", value: "Processando..." },
  ],
  desde: "Processando...",
  url: "",
  accent: "#C89B3C",
  logoClass: "max-h-20 sm:max-h-24",
}));

const dentistasCases: Case[] = [
  { n: "01", segmento: "Odontologia", nome: "Dra. Helena Condori", logo: helenaCondori.url },
  { n: "02", segmento: "Ortodontia", nome: "Dra. Lidia Ricci", logo: lidiaRicci.url },
  { n: "03", segmento: "Endodontia", nome: "Dra. Mariana Oliveira", logo: marianaOliveira.url },
  { n: "04", segmento: "Prótese Dentária", nome: "Dr. Matheus Lopes", logo: matheusLopes.url },
].map(({ n, segmento, nome, logo }) => ({
  n,
  segmento,
  logo,
  nome,
  escopo: ["Estratégia Digital", "Site", "Tráfego Pago"],
  conquistas: [
    { label: "Valores Gerenciados em Campanhas", value: "Atualizando..." },
    { label: "Crescimento Orgânico", value: "Atualizando..." },
    { label: "Contatos Qualificados", value: "Atualizando..." },
  ],
  desde: "Atualizando...",
  url: "",
  accent: "#C89B3C",
  logoClass: "max-h-20 sm:max-h-24",
}));

const nutricionistasCases: Case[] = [
  { n: "01", segmento: "Nutrição Esportiva", nome: "Alberto Barreto", logo: albertoBarreto.url },
  { n: "02", segmento: "Clínica Esportiva", nome: "Instituto Perez", logo: institutoPerez.url },
  { n: "03", segmento: "Nutrição Clínica", nome: "Lenia Silva", logo: leniaSilva.url },
  { n: "04", segmento: "Nutrição Vegetariana", nome: "Maria Luiza", logo: mariaLuiza.url },
  { n: "05", segmento: "Nutrição Esportiva", nome: "Hugo Oliveira", logo: hugoOliveira.url },
].map(({ n, segmento, nome, logo }) => ({
  n,
  segmento,
  logo,
  nome,
  escopo: ["Estratégia Digital", "Site", "Tráfego Pago"],
  conquistas: [
    { label: "Valores Gerenciados em Campanhas", value: "Atualizando..." },
    { label: "Crescimento Orgânico", value: "Atualizando..." },
    { label: "Contatos Qualificados", value: "Atualizando..." },
  ],
  desde: "Atualizando...",
  url: "",
  accent: "#C89B3C",
  logoClass: "max-h-20 sm:max-h-24",
}));

type NicheKey = "advogados" | "medicos" | "dentistas" | "nutricionistas" | "estetica";

const NICHE_CASES: Record<NicheKey, Case[]> = {
  advogados: cases,
  medicos: medicosCases,
  dentistas: dentistasCases,
  nutricionistas: nutricionistasCases,
  estetica: esteticaCases,
};

/** Dados vindos da seção "Resultados Construídos" de cada nicho. */
const NICHE_STATS: Record<NicheKey, { value: string; label: string }[]> = {
  advogados: [
    { value: "R$ 7M", label: "Gerenciados em Tráfego Pago" },
    { value: "16", label: "Escritórios Atendidos" },
    { value: "360", label: "Advogados Atuantes" },
    { value: "1", label: "Escritório Internacional" },
  ],
  medicos: [
    { value: "R$ 7M", label: "Gerenciados em Tráfego Pago" },
    { value: "22", label: "Consultórios Atendidos" },
    { value: "127", label: "Doutores Atuantes" },
    { value: "3", label: "Clínica Médica" },
  ],
  dentistas: [
    { value: "R$ 7M", label: "Gerenciados em Tráfego Pago" },
    { value: "31", label: "Consultórios Atendidos" },
    { value: "308", label: "Doutores Atuantes" },
    { value: "10", label: "Clínica Médica" },
  ],
  nutricionistas: [
    { value: "R$ 7M", label: "Gerenciados em Tráfego Pago" },
    { value: "12", label: "Consultórios Atendidos" },
    { value: "29", label: "Doutores Atuantes" },
    { value: "1", label: "Clínica Médica" },
  ],
  estetica: [
    { value: "R$ 7M", label: "Gerenciados em Tráfego Pago" },
    { value: "22", label: "Consultórios Atendidos" },
    { value: "64", label: "Doutores Atuantes" },
    { value: "3", label: "Clínica Médica" },
  ],
};

const STAT_ICONS = [TrendingUp, Building2, Users, Globe];

interface Props {
  niche?: NicheKey;
}

const MarcasImpactadasSection = ({ niche = "advogados" }: Props) => {
  const list = NICHE_CASES[niche] ?? NICHE_CASES.advogados;
  const stats = NICHE_STATS[niche] ?? NICHE_STATS.advogados;

  return (
    <section aria-labelledby="marcas-impactadas" className="w-full bg-white text-[#111111]">
      <div className="w-full container-premium section-pad">
        <div className="max-w-container mx-auto">
          <div className="text-center max-w-container-narrow mx-auto mb-6 sm:mb-8">

            <span
              className="inline-block eyebrow-premium font-semibold"
              style={{ color: GOLD }}
            >
              Experiência na advocacia
            </span>
            <h2
              id="marcas-impactadas"
              className="mt-2 text-h2 font-bold text-[#111111]"
            >
              Estratégias reais. Projetos reais. Resultados que podem ser analisados.
            </h2>
            <div className="w-24 h-px mx-auto mt-4" style={{ backgroundColor: GOLD }} />
            <p className="mt-5 text-lead text-[#111111]/70 max-w-3xl mx-auto">
              Cada escritório possui características próprias, desafios diferentes e objetivos específicos.
              Nossa experiência em projetos de marketing jurídico orienta a construção de estratégias
              adaptadas à realidade de cada operação.
            </p>
          </div>

          <div
            className="relative group overflow-hidden"
            style={{
              maskImage: "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
              WebkitMaskImage: "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
            }}
          >
            <div
              className="flex w-max animate-marquee group-hover:[animation-play-state:paused]"
              style={{ animationDuration: "45s" }}
            >
            {[...list, ...list].map((c, i) => (
              <article
                key={`${c.n}-${i}`}
                className="relative mx-2 sm:mx-3 w-[78vw] sm:w-[340px] lg:w-[380px] shrink-0 flex flex-col overflow-hidden rounded-xl bg-white border border-[#EAEAEA] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_32px_-20px_rgba(0,0,0,0.28)] hover:border-[#C89B3C]/40"
              >

                <span
                  className="absolute left-0 top-0 h-full w-0.5"
                  style={{ backgroundColor: c.accent }}
                  aria-hidden
                />

                <div className="flex items-center justify-between px-5 pt-5">
                  <span className="text-aux font-semibold uppercase tracking-[0.16em]" style={{ color: GOLD }}>
                    Case {c.n}
                  </span>
                  <span className="text-aux font-semibold uppercase tracking-[0.16em] text-[#6B6B6B]">
                    {c.segmento}
                  </span>
                </div>

                {c.logo ? (
                  (() => {
                    const Wrapper: any = c.url ? "a" : "div";
                    const linkProps = c.url
                      ? {
                          href: c.url,
                          target: "_blank",
                          rel: "noopener noreferrer",
                          "aria-label": `Visitar site de ${c.nome}`,
                        }
                      : {};
                    return (
                      <Wrapper
                        {...linkProps}
                        className={`group relative mx-5 mt-3 flex items-center justify-center rounded-lg border border-[#F0F0F0] bg-[#FCFBF9] h-40 sm:h-48 overflow-hidden ${c.containerClass || ""}`}
                      >
                        <img
                          src={c.logo}
                          alt={`Logo ${c.nome}`}
                          loading="eager"
                          decoding="async"
                          className={`w-auto max-w-[92%] object-contain transition-transform duration-300 group-hover:scale-105 ${c.logoClass || "max-h-36 sm:max-h-44"}`}
                        />

                        {c.url && (
                          <span className="absolute top-2 right-2 inline-flex items-center justify-center w-7 h-7 rounded-full bg-white border border-[#EAEAEA] opacity-0 translate-y-0.5 transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0">
                            <ArrowUpRight className="w-4 h-4" style={{ color: GOLD }} />
                          </span>
                        )}
                      </Wrapper>
                    );
                  })()
                ) : (
                  <div
                    className="mx-5 mt-3 flex items-center justify-center rounded-lg border border-dashed border-[#EAEAEA] bg-[#FCFBF9] h-40 sm:h-48"
                    aria-hidden
                  >
                    <span className="text-aux uppercase tracking-[0.16em] text-[#B0B0B0]">
                      Atualizando...
                    </span>
                  </div>
                )}


                <div className="px-5 pt-4 pb-5 flex flex-col flex-1">
                  <h3 className="text-card-title font-extrabold text-[#111111] leading-tight line-clamp-2 min-h-[2.2em]">
                    {c.nome}
                  </h3>

                  <p className="mt-2 text-aux text-[#6B6B6B] leading-snug">
                    {c.escopo.join("  •  ")}
                  </p>

                  {(() => {
                    const confirmed = c.conquistas.filter((q) => !isPlaceholder(q.value));
                    const status = c.conquistas.find(
                      (q) => isPlaceholder(q.value) && isInProgress(q.label)
                    )?.label;
                    const period = c.desde && !isPlaceholder(c.desde) ? c.desde : "";

                    if (!confirmed.length && !status && !period) return null;

                    return (
                      <div className="mt-3 pt-3 border-t border-[#EAEAEA]">
                        {status && (
                          <p className="text-aux text-[#6B6B6B] leading-snug">{status}</p>
                        )}
                        {confirmed.length > 0 && (
                          <ul className={status ? "mt-2 space-y-1.5" : "space-y-1.5"}>
                            {confirmed.map((q) => (
                              <li
                                key={q.label}
                                className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1"
                              >
                                <span className="text-aux text-[#6B6B6B] leading-tight">
                                  {q.label}
                                </span>
                                <span
                                  className="text-xl sm:text-2xl font-extrabold leading-none whitespace-nowrap"
                                  style={{ color: GOLD }}
                                >
                                  {q.value}
                                </span>
                              </li>
                            ))}
                          </ul>
                        )}
                        {period && (
                          <p className="mt-2 text-aux text-[#9A9A9A]">{period}</p>
                        )}
                      </div>
                    );
                  })()}

                  {c.url && (
                    <a
                      href={c.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-auto pt-3 inline-flex items-center gap-1.5 text-aux font-bold uppercase tracking-[0.12em] transition-transform duration-200 hover:translate-x-0.5"
                      style={{ color: GOLD }}
                    >
                      Conhecer
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}

                </div>
              </article>
            ))}
            </div>
          </div>

          {/* Faixa de resultados */}
          <div className="mt-6 sm:mt-8 rounded-2xl bg-white border border-[#EAEAEA] shadow-[0_10px_30px_-24px_rgba(0,0,0,0.35)] overflow-hidden">
            <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-[#EEEEEE]">
              {stats.map(({ value, label }, i) => {
                const Icon = STAT_ICONS[i % STAT_ICONS.length];
                return (

                <div key={label} className="flex flex-col items-center justify-center text-center gap-3 px-6 py-8">
                  <span
                    className="inline-flex items-center justify-center w-12 h-12 rounded-full border"
                    style={{ borderColor: "rgba(200,155,60,0.45)" }}
                  >
                    <Icon className="w-5 h-5" style={{ color: GOLD }} strokeWidth={1.6} />
                  </span>
                  <div>
                    <div className="text-3xl sm:text-5xl font-extrabold text-[#111111] leading-none">
                      {value}
                    </div>
                    <div className="mt-2 text-aux text-[#6B6B6B] leading-snug">
                      {label}
                    </div>
                  </div>
                </div>
                );
              })}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default MarcasImpactadasSection;
