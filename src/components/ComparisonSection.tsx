import {
  Shield,
  Target,
  TrendingUp,
  Handshake,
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

const pillars = [
  {
    icon: Shield,
    title: "Segurança",
    desc: "Adequação às normas, LGPD, contratos e boas práticas.",
  },
  {
    icon: Target,
    title: "Estratégia",
    desc: "Metodologia própria focada em crescimento estruturado.",
  },
  {
    icon: TrendingUp,
    title: "Resultados",
    desc: "Foco em métricas reais, previsibilidade e crescimento.",
  },
  {
    icon: Handshake,
    title: "Parceria",
    desc: "Acompanhamento próximo, transparência e comunicação constante.",
  },
];

const rows: { icon: React.ElementType; criterio: string; drastikos: string; mercado: string }[] = [
  { icon: DollarSign, criterio: "Investimento", drastikos: "R$ 2.399 a R$ 35.000", mercado: "R$ 8.000 a R$ 60.000+" },
  { icon: Lock, criterio: "LGPD e Privacidade", drastikos: "Proteção de dados, sigilo de informações e projetos", mercado: "Processos de LGPD nem sempre estruturados" },
  { icon: Clock, criterio: "Prazo de Entrega", drastikos: "20 a 75 dias com cronograma estruturado", mercado: "30 a 90 dias ou mais" },
  { icon: Star, criterio: "Índice de Satisfação", drastikos: "91% a 98% de satisfação", mercado: "Média de mercado inferior (30% a 55%)" },
  { icon: MapPin, criterio: "Atendimento Nacional", drastikos: "Atendimento em todo o Brasil", mercado: "Atuação geralmente regional" },
  { icon: FileText, criterio: "Contrato e Nota Fiscal", drastikos: "Contrato digital + emissão de NF", mercado: "Formalização variável ou sem emissão de NF" },
  { icon: Users, criterio: "Equipe de Projeto", drastikos: "Continuidade e acompanhamento da mesma equipe", mercado: "Trocas frequentes de equipe" },
  { icon: Eye, criterio: "Transparência", drastikos: "Tudo documentado: etapas, processos e entregas", mercado: "Baixo nível de transparência e documentação" },
  { icon: MessageCircle, criterio: "Comunicação", drastikos: "Suporte humanizado e acompanhamento próximo", mercado: "Atendimento demorado e genérico" },
  { icon: Lightbulb, criterio: "Estratégia Personalizada", drastikos: "Projetos adaptados para cada nicho e objetivo", mercado: "Estratégias padronizadas e pouco personalizadas" },
  { icon: Cpu, criterio: "Tecnologia e Automação", drastikos: "Integrações, automações e otimização de processos", mercado: "Dependência de processos manuais" },
  { icon: Scale, criterio: "Segurança Jurídica e Compliance", drastikos: "Adequação às normas, boas práticas e conselhos profissionais", mercado: "Pouca preocupação com compliance e boas práticas" },
  { icon: BarChart3, criterio: "Foco em Resultado", drastikos: "Crescimento, autoridade e previsibilidade", mercado: "Foco limitado em execução operacional" },
  { icon: Rocket, criterio: "Visão de Crescimento", drastikos: "Estratégia pensada para expansão da marca", mercado: "Execução limitada ao curto prazo" },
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[color:var(--line)] mb-20 sm:mb-24" style={{ ["--line" as any]: LINE }}>
          {pillars.map((p) => {
            const Icon = p.icon;
            return (
              <div key={p.title} className="bg-white p-7 sm:p-8">
                <Icon className="w-7 h-7 mb-5" strokeWidth={1.5} style={{ color: GOLD }} />
                <h3 className="text-base sm:text-lg font-semibold mb-2" style={{ color: INK }}>
                  {p.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: MUTED }}>
                  {p.desc}
                </p>
              </div>
            );
          })}
        </div>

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
          style={{ borderColor: LINE, maxWidth: "880px" }}
        >
          <table className="w-full border-collapse text-center">
            <thead>
              <tr style={{ backgroundColor: "#FAFAFA" }}>
                <th
                  className="text-[10px] font-semibold uppercase tracking-[0.18em] py-2 px-2 text-center"
                  style={{ color: MUTED, width: "28%" }}
                >
                  Critério
                </th>
                <th
                  className="text-[10px] font-semibold py-2 px-2 relative text-center"
                  style={{
                    color: INK,
                    backgroundColor: "#FFFFFF",
                    borderLeft: `1px solid ${GOLD}`,
                    borderRight: `1px solid ${GOLD}`,
                    borderTop: `2px solid ${GOLD}`,
                    boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
                  }}
                >
                  <span className="inline-flex items-center justify-center gap-1.5">
                    <span
                      className="inline-block w-1 h-1 rounded-full"
                      style={{ backgroundColor: GOLD }}
                    />
                    Drastikos
                  </span>
                </th>
                <th
                  className="text-[10px] font-semibold py-2 px-2 text-center"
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
                    <td className="py-2 px-2 align-middle text-center">
                      <div className="flex items-center justify-center gap-1.5">
                        <Icon className="w-3 h-3 shrink-0" strokeWidth={1.5} style={{ color: GOLD }} />
                        <span className="text-[10px] font-medium" style={{ color: INK }}>
                          {r.criterio}
                        </span>
                      </div>
                    </td>
                    <td
                      className="py-2 px-2 align-middle text-center"
                      style={{
                        borderLeft: `1px solid ${GOLD}`,
                        borderRight: `1px solid ${GOLD}`,
                        borderBottom: last ? `2px solid ${GOLD}` : undefined,
                        backgroundColor: "#FFFFFF",
                        boxShadow: last ? "0 2px 4px rgba(0,0,0,0.04)" : undefined,
                      }}
                    >
                      <div className="flex items-center justify-center gap-1.5">
                        <span
                          className="inline-flex items-center justify-center w-3.5 h-3.5 rounded-full shrink-0"
                          style={{ backgroundColor: GOLD }}
                          aria-hidden
                        >
                          <Check className="w-2 h-2 text-white" strokeWidth={3} />
                        </span>
                        <span className="text-[10px] leading-snug" style={{ color: INK }}>
                          {r.drastikos}
                        </span>
                      </div>
                    </td>
                    <td className="py-2 px-2 align-middle text-center">
                      <div className="flex items-center justify-center gap-1.5">
                        <span
                          className="inline-flex items-center justify-center w-3.5 h-3.5 rounded-full shrink-0"
                          style={{ backgroundColor: RED }}
                          aria-hidden
                        >
                          <X className="w-2 h-2 text-white" strokeWidth={3} />
                        </span>
                        <span className="text-[10px] leading-snug" style={{ color: MUTED }}>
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

        {/* Cards — mobile */}
        <div className="md:hidden space-y-3 mx-auto" style={{ maxWidth: "440px" }}>
          {rows.map((r) => {
            const Icon = r.icon;
            return (
              <article
                key={r.criterio}
                className="border bg-white p-3 text-center"
                style={{ borderColor: LINE, borderTop: `2px solid ${GOLD}` }}
              >
                <div className="flex items-center justify-center gap-2 mb-2 pb-2" style={{ borderBottom: `1px solid ${LINE}` }}>
                  <Icon className="w-3 h-3 shrink-0" strokeWidth={1.5} style={{ color: GOLD }} />
                  <h4 className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: INK }}>
                    {r.criterio}
                  </h4>
                </div>
                <div className="space-y-2">
                  <div className="flex flex-col items-center gap-1">
                    <span
                      className="inline-flex items-center justify-center w-3.5 h-3.5 rounded-full shrink-0"
                      style={{ backgroundColor: GOLD }}
                      aria-hidden
                    >
                      <Check className="w-2 h-2 text-white" strokeWidth={3} />
                    </span>
                    <div>
                      <div className="text-[9px] font-semibold uppercase tracking-[0.16em] mb-0.5" style={{ color: GOLD }}>
                        Drastikos
                      </div>
                      <p className="text-[10px] leading-snug" style={{ color: INK }}>
                        {r.drastikos}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <span
                      className="inline-flex items-center justify-center w-3.5 h-3.5 rounded-full shrink-0"
                      style={{ backgroundColor: RED }}
                      aria-hidden
                    >
                      <X className="w-2 h-2 text-white" strokeWidth={3} />
                    </span>
                    <div>
                      <div className="text-[9px] font-semibold uppercase tracking-[0.16em] mb-0.5" style={{ color: MUTED }}>
                        Mercado Tradicional
                      </div>
                      <p className="text-[10px] leading-snug" style={{ color: MUTED }}>
                        {r.mercado}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* SEÇÃO 3 — Bloco horizontal */}
        <div
          className="mt-20 sm:mt-24 border p-8 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-12"
          style={{ borderColor: LINE, borderLeft: `3px solid ${GOLD}` }}
        >
          <p
            className="flex-1 font-serif leading-snug"
            style={{ color: INK, fontSize: "clamp(18px, 1.5vw, 24px)" }}
          >
            A Drastikos foi criada para empresas e profissionais que desejam mais do que
            presença digital. Desejam{" "}
            <span style={{ color: GOLD }}>crescimento estruturado, segurança e autoridade</span>.
          </p>
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => (window as any).trackWhatsAppConversion?.()}
            className="inline-flex items-center justify-center px-7 py-4 text-sm font-semibold uppercase tracking-[0.14em] bg-white transition-colors hover:bg-[#FFFBF1] shrink-0"
            style={{ color: INK, border: `1.5px solid ${GOLD}` }}
          >
            Falar com um especialista
          </a>
        </div>
      </div>
    </section>
  );
};

export default ComparisonSection;
