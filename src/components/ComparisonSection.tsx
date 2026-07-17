import { useState } from "react";
import SectionCTA from "@/components/SectionCTA";

import {
  ChevronDown,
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
  BarChart3,
  Rocket,
} from "lucide-react";

const WHATSAPP =
  "https://wa.me/5511965439284?text=" +
  encodeURIComponent("Olá! Quero falar com um especialista da Drastikos.");

const GOLD = "#C89B3C";
const RED = "#C62828";
const INK = "#111111";
const MUTED = "#555555";
const LINE = "#EAEAEA";

const rows: { icon: React.ElementType; criterio: string; drastikos: string; mercado: string }[] = [
  { icon: DollarSign, criterio: "Investimento", drastikos: "R$ 2.399 a R$ 35.000", mercado: "R$ 8.000 a R$ 60.000+" },
  { icon: Lock, criterio: "LGPD e privacidade", drastikos: "Proteção de dados e sigilo total", mercado: "Processos nem sempre estruturados" },
  { icon: Clock, criterio: "Prazo de entrega", drastikos: "20 a 75 dias, cronograma claro", mercado: "30 a 90 dias ou mais" },
  { icon: Star, criterio: "Índice de satisfação", drastikos: "91% a 98%", mercado: "Média de mercado: 30% a 55%" },
  { icon: MapPin, criterio: "Atendimento nacional", drastikos: "Em todo o Brasil", mercado: "Atuação geralmente regional" },
  { icon: FileText, criterio: "Contrato e nota fiscal", drastikos: "Contrato digital + emissão de NF", mercado: "Formalização variável" },
  { icon: Users, criterio: "Equipe de projeto", drastikos: "Mesma equipe do início ao fim", mercado: "Trocas frequentes de equipe" },
  { icon: Eye, criterio: "Transparência", drastikos: "Etapas e entregas documentadas", mercado: "Baixo nível de documentação" },
  { icon: MessageCircle, criterio: "Comunicação", drastikos: "Suporte próximo e humanizado", mercado: "Atendimento demorado e genérico" },
  { icon: Lightbulb, criterio: "Estratégia personalizada", drastikos: "Projetos por nicho e objetivo", mercado: "Estratégias padronizadas" },
  { icon: Cpu, criterio: "Tecnologia e automação", drastikos: "Integrações e otimização de processos", mercado: "Dependência de processos manuais" },
  { icon: Scale, criterio: "Compliance", drastikos: "Alinhado a normas e boas práticas", mercado: "Pouca atenção a compliance" },
  { icon: Rocket, criterio: "Visão de crescimento", drastikos: "Estratégia pensada para expansão", mercado: "Execução limitada ao curto prazo" },
];

const ComparisonSection = ({ className = "" }: { className?: string }) => {
  return (
    <section
      aria-labelledby="por-que-drastikos"
      className={`w-full bg-white ${className}`}
      style={{ color: INK }}
    >
      <div className="w-full px-4 sm:px-6 lg:px-12 py-16 sm:py-20 lg:py-28">
        {/* SEÇÃO 1 — Header + 4 pilares */}
        <header className="max-w-3xl mb-12 sm:mb-16">
          <span
            className="inline-block text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] mb-4"
            style={{ color: GOLD }}
          >
            Por que Drastikos
          </span>
          <h2
            id="por-que-drastikos"
            className="font-serif font-semibold leading-[1.15] mb-5"
            style={{ color: INK, fontSize: "clamp(28px, 3.6vw, 44px)" }}
          >
            Por que escolher a Drastikos?
          </h2>
          <p
            className="leading-relaxed"
            style={{ color: MUTED, fontSize: "clamp(15px, 1.1vw, 18px)" }}
          >
            Enquanto muitas agências apenas executam tarefas, a Drastikos constrói
            posicionamento, previsibilidade e crescimento.
          </p>
        </header>

        {/* SEÇÃO 2 — Comparação Estratégica */}
        <div className="mb-6 sm:mb-7 text-center">
          <span
            className="inline-block text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.22em] mb-2"
            style={{ color: GOLD }}
          >
            Comparação Estratégica
          </span>
          <h3
            className="font-serif font-semibold leading-tight"
            style={{ color: INK, fontSize: "clamp(16px, 1.7vw, 22px)" }}
          >
            Drastikos vs. Mercado Tradicional
          </h3>
        </div>

        {/* Tabela — desktop / tablet */}
        <div
          className="hidden md:block rounded-sm overflow-hidden border mx-auto"
          style={{ borderColor: LINE, maxWidth: "1200px" }}
        >
          <table className="w-full border-collapse text-center">
            <thead>
              <tr style={{ backgroundColor: "#FAFAFA" }}>
                <th
                  className="text-xs font-semibold uppercase tracking-[0.18em] py-5 px-4 text-center"
                  style={{ color: MUTED, width: "28%" }}
                >
                  Critério
                </th>
                <th
                  className="text-xs font-semibold py-5 px-4 relative text-center"
                  style={{
                    color: INK,
                    backgroundColor: "#FFFFFF",
                    borderLeft: `1px solid ${GOLD}`,
                    borderRight: `1px solid ${GOLD}`,
                    borderTop: `2px solid ${GOLD}`,
                    boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
                  }}
                >
                  <span className="inline-flex items-center justify-center gap-2 tracking-[0.18em] uppercase">
                    <span
                      className="inline-block w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: GOLD }}
                    />
                    Drastikos
                  </span>
                </th>
                <th
                  className="text-xs font-semibold uppercase tracking-[0.18em] py-5 px-4 text-center"
                  style={{ color: MUTED }}
                >
                  Mercado Tradicional
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => {
                const Icon = r.icon;
                const last = i === rows.length - 1;
                return (
                  <tr key={r.criterio} style={{ borderTop: `1px solid ${LINE}` }}>
                    <td className="py-6 px-4 align-middle text-center">
                      <div className="flex flex-col items-center justify-center gap-2">
                        <Icon className="w-6 h-6 shrink-0" strokeWidth={1.5} style={{ color: GOLD }} />
                        <span className="text-sm font-medium leading-snug" style={{ color: INK }}>
                          {r.criterio}
                        </span>
                      </div>
                    </td>
                    <td
                      className="py-6 px-4 align-middle text-center"
                      style={{
                        borderLeft: `1px solid ${GOLD}`,
                        borderRight: `1px solid ${GOLD}`,
                        borderBottom: last ? `2px solid ${GOLD}` : undefined,
                        backgroundColor: "#FFFFFF",
                        boxShadow: last ? "0 2px 4px rgba(0,0,0,0.04)" : undefined,
                      }}
                    >
                      <div className="flex flex-col items-center justify-center gap-2">
                        <span
                          className="inline-flex items-center justify-center w-6 h-6 rounded-full shrink-0"
                          style={{ backgroundColor: GOLD }}
                          aria-hidden
                        >
                          <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />
                        </span>
                        <span className="text-sm leading-snug max-w-[240px]" style={{ color: INK }}>
                          {r.drastikos}
                        </span>
                      </div>
                    </td>
                    <td className="py-6 px-4 align-middle text-center">
                      <div className="flex flex-col items-center justify-center gap-2">
                        <span
                          className="inline-flex items-center justify-center w-6 h-6 rounded-full shrink-0"
                          style={{ backgroundColor: RED }}
                          aria-hidden
                        >
                          <X className="w-3.5 h-3.5 text-white" strokeWidth={3} />
                        </span>
                        <span className="text-sm leading-snug max-w-[240px]" style={{ color: MUTED }}>
                          {r.mercado}
                        </span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>


        {/* Lista colapsável — mobile */}
        <MobileComparisonList rows={rows} />

        <SectionCTA
          label="Falar com um especialista Drastikos"
          message="Olá! Quero entender por que a Drastikos é diferente das agências tradicionais."
          trackLabel="cta_comparativo"
        />
      </div>
    </section>
  );
};


type Row = { icon: React.ElementType; criterio: string; drastikos: string; mercado: string };

const MobileComparisonList = ({ rows }: { rows: Row[] }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  return (
    <div className="md:hidden mx-auto border-t" style={{ borderColor: LINE, maxWidth: "440px" }}>
      {rows.map((r, i) => {
        const Icon = r.icon;
        const isOpen = openIndex === i;
        return (
          <div key={r.criterio} className="border-b" style={{ borderColor: LINE }}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-2 py-3 px-2 text-left"
            >
              <span className="flex items-center gap-2">
                <Icon className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} style={{ color: GOLD }} />
                <span className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: INK }}>
                  {r.criterio}
                </span>
              </span>
              <ChevronDown
                className={`w-4 h-4 shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`}
                style={{ color: GOLD }}
              />
            </button>
            {isOpen && (
              <div className="px-2 pb-3 space-y-2">
                <div className="flex items-start gap-2">
                  <span
                    className="inline-flex items-center justify-center w-3.5 h-3.5 rounded-full shrink-0 mt-0.5"
                    style={{ backgroundColor: GOLD }}
                    aria-hidden
                  >
                    <Check className="w-2 h-2 text-white" strokeWidth={3} />
                  </span>
                  <div>
                    <div className="text-[9px] font-semibold uppercase tracking-[0.16em] mb-0.5" style={{ color: GOLD }}>
                      Drastikos
                    </div>
                    <p className="text-[11px] leading-snug" style={{ color: INK }}>
                      {r.drastikos}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span
                    className="inline-flex items-center justify-center w-3.5 h-3.5 rounded-full shrink-0 mt-0.5"
                    style={{ backgroundColor: RED }}
                    aria-hidden
                  >
                    <X className="w-2 h-2 text-white" strokeWidth={3} />
                  </span>
                  <div>
                    <div className="text-[9px] font-semibold uppercase tracking-[0.16em] mb-0.5" style={{ color: MUTED }}>
                      Mercado Tradicional
                    </div>
                    <p className="text-[11px] leading-snug" style={{ color: MUTED }}>
                      {r.mercado}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default ComparisonSection;

