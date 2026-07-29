import { ArrowUpRight } from "lucide-react";
import bsof from "@/assets/cases/BSOF.png.asset.json";
import durso from "@/assets/cases/Durso_Borges_trasnparente.png.asset.json";
import ingrid from "@/assets/cases/Ingrd.png.asset.json";
import tozzini from "@/assets/cases/TozziniFilho_Transparente.png.asset.json";

const GOLD = "#C89B3C";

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
      { label: "Projeto em Andamento", value: "Carregando..." },
      { label: "Contatos Qualificados", value: "+21%" },
    ],
    desde: "Cliente desde 2026",
    url: "https://www.advocaciaingridrodrigues.com.br/",
    accent: "#1F2A22",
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
];

const MarcasImpactadasSection = () => {
  return (
    <section aria-labelledby="marcas-impactadas" className="w-full bg-white text-[#111111]">
      <div className="w-full px-4 sm:px-6 lg:px-12 py-16 sm:py-20 lg:py-24">
        <div className="max-w-[1280px] mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <span
              className="inline-block text-[11px] sm:text-xs font-semibold uppercase tracking-[0.28em]"
              style={{ color: GOLD }}
            >
              Cases reais
            </span>
            <h2
              id="marcas-impactadas"
              className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-[#111111]"
            >
              Marcas Impactadas com a Drastikos
            </h2>
            <div className="w-24 h-px mx-auto mt-6" style={{ backgroundColor: GOLD }} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {cases.map((c) => (
              <article
                key={c.n}
                className="relative flex flex-col overflow-hidden rounded-2xl bg-white border border-[#EAEAEA] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_60px_-30px_rgba(0,0,0,0.35)] hover:border-[#C89B3C]/50"
              >
                <span
                  className="absolute left-0 top-0 h-full w-1"
                  style={{ backgroundColor: c.accent }}
                  aria-hidden
                />

                <div className="flex items-center justify-between px-6 sm:px-8 pt-6">
                  <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.22em]" style={{ color: GOLD }}>
                    Case {c.n}
                  </span>
                  <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.22em] text-[#6B6B6B]">
                    {c.segmento}
                  </span>
                </div>

                <a
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visitar site de ${c.nome}`}
                  className="group relative mx-6 sm:mx-8 mt-6 flex items-center justify-center rounded-xl border border-[#F0F0F0] bg-[#FCFBF9] h-36 sm:h-44 overflow-hidden"
                >
                  <img
                    src={c.logo}
                    alt={`Logo ${c.nome}`}
                    loading="lazy"
                    className="max-h-24 sm:max-h-28 w-auto max-w-[75%] object-contain transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 right-3 inline-flex items-center justify-center w-7 h-7 rounded-full bg-white border border-[#EAEAEA] opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                    <ArrowUpRight className="w-3.5 h-3.5" style={{ color: GOLD }} />
                  </span>
                </a>

                <div className="px-6 sm:px-8 pt-6 pb-8 flex flex-col flex-1">
                  <h3 className="text-xl sm:text-2xl font-bold text-[#111111]">{c.nome}</h3>

                  <p className="mt-3 text-xs sm:text-sm text-[#6B6B6B] leading-relaxed">
                    {c.escopo.join("  •  ")}
                  </p>

                  <div className="mt-6 pt-6 border-t border-[#EAEAEA]">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#6B6B6B]">
                      Conquistas
                    </span>
                    <ul className="mt-4 space-y-3">
                      {c.conquistas.map((q) => (
                        <li key={q.label} className="flex items-baseline justify-between gap-4">
                          <span className="text-xs sm:text-sm text-[#6B6B6B]">{q.label}</span>
                          <span
                            className="text-lg sm:text-2xl font-bold leading-none whitespace-nowrap"
                            style={{ color: GOLD }}
                          >
                            {q.value}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-4 text-[11px] sm:text-xs text-[#9A9A9A]">{c.desde}</p>
                  </div>

                  <a
                    href={c.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] transition-transform duration-300 hover:translate-x-1"
                    style={{ color: GOLD }}
                  >
                    Conhecer o projeto
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MarcasImpactadasSection;
