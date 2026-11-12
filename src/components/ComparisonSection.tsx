import { useState, useEffect } from "react";
import SectionCTA from "@/components/SectionCTA";
import {
  ChevronLeft,
  ChevronRight,
  Check,
  X,
  DollarSign,
  Lock,
  Clock,
  Star,
  MapPin,
  FileText,
  Users,
  Eye,
  MessageCircle,
  Lightbulb,
  Cpu,
  Scale,
  Rocket,
} from "lucide-react";

const GOLD = "#C89B3C";
const INK = "#111111";
const MUTED = "#6B6B6B";
const LINE = "#EAEAEA";
const SOFT = "#F6F3EE";

type Row = {
  icon: React.ElementType;
  criterio: string;
  drastikos: string;
  mercado: string;
};

const rows: Row[] = [
  { icon: Lock, criterio: "LGPD e Privacidade", drastikos: "Proteção de dados e confidencialidade em todas as etapas.", mercado: "Processos sem padronização e sigilo variável." },
  { icon: Users, criterio: "Equipe", drastikos: "Equipe fixa e dedicada do início ao fim do projeto.", mercado: "Trocas frequentes de profissionais." },
  { icon: Clock, criterio: "Prazo de Entrega", drastikos: "20 a 75 dias, cronograma claro e realista.", mercado: "30 a 90 dias ou mais." },
  { icon: Lightbulb, criterio: "Estratégia", drastikos: "Projetos personalizados para o seu objetivo.", mercado: "Soluções prontas e genéricas." },
  { icon: DollarSign, criterio: "Investimento", drastikos: "R$ 2.399 a R$ 35.000, com escopo definido.", mercado: "R$ 8.000 a R$ 60.000+ sem clareza." },
  { icon: Star, criterio: "Satisfação", drastikos: "Índice entre 91% e 98% dos clientes.", mercado: "Média de mercado entre 30% e 55%." },
  { icon: MapPin, criterio: "Alcance", drastikos: "Atendimento em todo o Brasil.", mercado: "Atuação geralmente regional." },
  { icon: FileText, criterio: "Formalização", drastikos: "Contrato digital e emissão de nota fiscal.", mercado: "Formalização variável e sem garantia." },
  { icon: Eye, criterio: "Transparência", drastikos: "Etapas e entregas documentadas.", mercado: "Baixo nível de documentação." },
  { icon: MessageCircle, criterio: "Comunicação", drastikos: "Suporte próximo e humanizado.", mercado: "Atendimento demorado e genérico." },
  { icon: Cpu, criterio: "Tecnologia", drastikos: "Integrações e automações inteligentes.", mercado: "Dependência de processos manuais." },
  { icon: Scale, criterio: "Compliance", drastikos: "Alinhado a normas e boas práticas.", mercado: "Pouca atenção a compliance." },
  { icon: Rocket, criterio: "Crescimento", drastikos: "Estratégia pensada para expansão.", mercado: "Execução limitada ao curto prazo." },
];

const differentials = [
  "Metodologia própria em 4 etapas",
  "Compliance e LGPD em todas as etapas",
  "Equipe dedicada e especializada",
  "Tecnologia e automação aplicadas ao atendimento",
  "Foco no crescimento estruturado do seu escritório",
];

const ComparisonSection = ({ className = "" }: { className?: string }) => {
  const [perView, setPerView] = useState(2);
  const [page, setPage] = useState(0);

  useEffect(() => {
    const update = () => setPerView(window.innerWidth < 768 ? 1 : 2);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const totalPages = Math.ceil(rows.length / perView);
  const safePage = Math.min(page, totalPages - 1);
  const start = safePage * perView;
  const visible = rows.slice(start, start + perView);

  const go = (dir: -1 | 1) => {
    setPage((p) => (p + dir + totalPages) % totalPages);
  };

  return (
    <section
      aria-labelledby="por-que-drastikos"
      className={`w-full bg-white ${className}`}
      style={{ color: INK }}
    >
      <div className="w-full px-4 sm:px-6 lg:px-12 py-16 sm:py-20 lg:py-28">
        <div className="max-w-[1280px] mx-auto grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.35fr)] gap-10 lg:gap-16 items-start">
          {/* LEFT */}
          <div className="lg:pt-6">
            <span
              className="inline-block text-[11px] sm:text-xs font-semibold uppercase tracking-[0.28em] mb-6"
              style={{ color: GOLD }}
            >
              O que nos torna diferentes
            </span>
            <h2
              id="por-que-drastikos"
              className="font-serif font-normal leading-[1.02] mb-6"
              style={{ fontSize: "clamp(40px, 5.4vw, 72px)", color: INK }}
            >
              Estratégia.
              <br />
              <span style={{ color: GOLD }}>Segurança.</span>
            </h2>
            <p
              className="mb-6 max-w-md"
              style={{ color: MUTED, fontSize: "clamp(15px, 1.1vw, 17px)", lineHeight: 1.6 }}
            >
              Processos documentados, dados protegidos e estratégias desenhadas para a realidade do seu escritório.
            </p>
            <div className="w-24 h-px mb-6" style={{ backgroundColor: GOLD }} />
            <ul className="space-y-3">
              {differentials.map((d) => (
                <li key={d} className="flex items-center gap-3">
                  <span
                    className="inline-flex items-center justify-center w-5 h-5 rounded-full shrink-0"
                    style={{ backgroundColor: GOLD }}
                    aria-hidden
                  >
                    <Check className="w-3 h-3 text-white" strokeWidth={3} />
                  </span>
                  <span className="text-sm sm:text-[15px]" style={{ color: INK }}>
                    {d}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* RIGHT — carousel */}
          <div className="relative">
            <div
              className="relative rounded-2xl p-5 sm:p-8 lg:p-10"
              style={{
                background: `linear-gradient(180deg, ${SOFT} 0%, #FFFFFF 100%)`,
                border: `1px solid ${LINE}`,
              }}
            >
              <div className={`grid gap-4 sm:gap-6 ${perView === 2 ? "grid-cols-2" : "grid-cols-1"}`}>
                {visible.map((r) => {
                  const Icon = r.icon;
                  return (
                    <article
                      key={r.criterio}
                      className="bg-white rounded-xl overflow-hidden flex flex-col"
                      style={{
                        border: `1px solid ${LINE}`,
                        boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
                      }}
                    >
                      <div className="flex flex-col items-center text-center pt-6 sm:pt-8 pb-5 px-4">
                        <Icon className="w-7 h-7 sm:w-8 sm:h-8 mb-3" strokeWidth={1.5} style={{ color: GOLD }} />
                        <h3
                          className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em]"
                          style={{ color: INK }}
                        >
                          {r.criterio}
                        </h3>
                      </div>
                      <div className="grid grid-cols-2 border-t" style={{ borderColor: LINE }}>
                        <div className="p-4 sm:p-5 flex flex-col items-center text-center gap-3 border-r" style={{ borderColor: LINE }}>
                          <span className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.18em]" style={{ color: MUTED }}>
                            Mercado
                            <br />
                            Tradicional
                          </span>
                          <span
                            className="inline-flex items-center justify-center w-7 h-7 rounded-full"
                            style={{ backgroundColor: "#EDEDED" }}
                            aria-hidden
                          >
                            <X className="w-3.5 h-3.5" strokeWidth={3} style={{ color: "#9A9A9A" }} />
                          </span>
                          <p className="text-[11px] sm:text-xs leading-snug" style={{ color: MUTED }}>
                            {r.mercado}
                          </p>
                        </div>
                        <div className="p-4 sm:p-5 flex flex-col items-center text-center gap-3">
                          <span className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.18em]" style={{ color: GOLD }}>
                            Drastikos
                          </span>
                          <span
                            className="inline-flex items-center justify-center w-7 h-7 rounded-full"
                            style={{ backgroundColor: GOLD }}
                            aria-hidden
                          >
                            <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />
                          </span>
                          <p className="text-[11px] sm:text-xs leading-snug" style={{ color: INK }}>
                            {r.drastikos}
                          </p>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* dots */}
              <div className="flex items-center justify-center gap-2 mt-8">
                {Array.from({ length: totalPages }).map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={`Ir para página ${i + 1}`}
                    onClick={() => setPage(i)}
                    className="transition-all rounded-full"
                    style={{
                      width: i === safePage ? 22 : 7,
                      height: 7,
                      backgroundColor: i === safePage ? GOLD : "#D9D2C4",
                    }}
                  />
                ))}
              </div>
            </div>

            {/* arrows */}
            <button
              type="button"
              aria-label="Anterior"
              onClick={() => go(-1)}
              className="absolute top-1/2 -translate-y-1/2 -left-3 sm:-left-5 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white flex items-center justify-center transition hover:scale-105"
              style={{ border: `1px solid ${LINE}`, boxShadow: "0 4px 14px rgba(0,0,0,0.08)" }}
            >
              <ChevronLeft className="w-5 h-5" style={{ color: INK }} />
            </button>
            <button
              type="button"
              aria-label="Próximo"
              onClick={() => go(1)}
              className="absolute top-1/2 -translate-y-1/2 -right-3 sm:-right-5 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white flex items-center justify-center transition hover:scale-105"
              style={{ border: `1px solid ${LINE}`, boxShadow: "0 4px 14px rgba(0,0,0,0.08)" }}
            >
              <ChevronRight className="w-5 h-5" style={{ color: INK }} />
            </button>
          </div>
        </div>

        <SectionCTA
          label="Conversar sobre meu escritório"
          message="Olá! Quero conversar sobre o posicionamento digital do meu escritório."
          trackLabel="cta_comparativo"
        />
      </div>
    </section>
  );
};

export default ComparisonSection;
