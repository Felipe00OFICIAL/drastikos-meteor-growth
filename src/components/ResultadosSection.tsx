import { useEffect, useRef, useState } from "react";

const stats = [
  { value: "R$ 3,6M", label: "Eficiência Operacional" },
  { value: "R$ 7M", label: "Gerenciados em Tráfego Pago" },
  { value: "R$ 2M", label: "Retorno Gerado" },
];

type Item = { value: string; label: string };
type Perfil = { label: string; pct: number };

const NICHE_DATA: Record<string, { trust: Item[]; perfil: Perfil[] }> = {
  advogados: {
    trust: [
      { value: "16", label: "Escritórios Atendidos" },
      { value: "360", label: "Advogados Atuantes" },
      { value: "1", label: "Escritório Internacional" },
    ],
    perfil: [
      { label: "Escritório Abrangente", pct: 55 },
      { label: "Escritório Especializado", pct: 35 },
      { label: "Escritório Full Service", pct: 10 },
    ],
  },
  medicos: {
    trust: [
      { value: "22", label: "Consultórios Atendidos" },
      { value: "127", label: "Médicos Atuantes" },
      { value: "3", label: "Franquias Médicas" },
    ],
    perfil: [
      { label: "Clínica Multidisciplinar", pct: 35 },
      { label: "Consultório Especializado", pct: 60 },
      { label: "Clínica com Laboratório", pct: 5 },
    ],
  },
  dentistas: {
    trust: [
      { value: "31", label: "Consultórios Atendidos" },
      { value: "308", label: "Doutores Atuantes" },
      { value: "10", label: "Consultórios de Alto Padrão" },
    ],
    perfil: [
      { label: "Clínica Multidisciplinar", pct: 35 },
      { label: "Consultório Especializado", pct: 60 },
      { label: "Clínica com Laboratório", pct: 5 },
    ],
  },
  nutricionistas: {
    trust: [
      { value: "12", label: "Consultórios Atendidos" },
      { value: "29", label: "Doutores Atuantes" },
      { value: "1", label: "Clínica Médica" },
    ],
    perfil: [
      { label: "Consultório Próprio", pct: 70 },
      { label: "Consultório Online", pct: 25 },
      { label: "Personal Diet", pct: 5 },
    ],
  },
  estetica: {
    trust: [
      { value: "12", label: "Cons. Estética Facial" },
      { value: "7", label: "Cons. Estética Corporal" },
      { value: "3", label: "Cons. Pós Operatório" },
    ],
    perfil: [
      { label: "Clínica Multidisciplinar", pct: 35 },
      { label: "Consultório Especializado", pct: 60 },
      { label: "Clínica com Laboratório", pct: 5 },
    ],
  },
  arquitetos: {
    trust: [
      { value: "3", label: "Escritórios Proj. Residencial" },
      { value: "1", label: "Escritório Proj. Comercial" },
      { value: "1", label: "Escritório Proj. Interiores" },
    ],
    perfil: [
      { label: "Escritório Particular", pct: 80 },
      { label: "Escritório Especializado", pct: 10 },
      { label: "Escritório Boutique", pct: 10 },
    ],
  },
};

interface Props {
  niche?: keyof typeof NICHE_DATA;
}

const ResultadosSection = ({ niche = "advogados" }: Props) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const { trust, perfil } = NICHE_DATA[niche] ?? NICHE_DATA.advogados;

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { threshold: 0.2 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white text-black"
    >
      <div className="relative max-w-6xl mx-auto">
        <h2 className="text-center font-black mb-10 sm:mb-14 text-[2rem] sm:text-4xl lg:text-[2.8rem] leading-tight text-black">
          Resultados Construídos
        </h2>

        {/* Stats principais */}
        <div className="grid gap-6 sm:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mb-10 sm:mb-14">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl p-7 sm:p-8 text-center backdrop-blur-sm transition-all duration-500 hover:-translate-y-2"
              style={{
                background: "#fafafa",
                border: "1px solid rgba(200,155,60,0.45)",
                boxShadow: "0 10px 30px -20px rgba(0,0,0,0.12)",
              }}
            >
              <div
                className="text-[2.2rem] sm:text-[2.8rem] font-black leading-none mb-2"
                style={{
                  background:
                    "linear-gradient(135deg, #B8860B 0%, #D4A63E 50%, #C89B3C 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {s.value}
              </div>
              <div className="text-sm sm:text-base font-semibold text-black">
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {/* Perfil dos clientes */}
        <div
          className="rounded-2xl p-6 sm:p-9 mb-10 sm:mb-14"
          style={{
            background: "#f5f5f5",
            border: "1px solid rgba(0,0,0,0.06)",
          }}
        >
          <h3 className="text-center text-lg sm:text-2xl font-semibold mb-6 sm:mb-8 text-black">
            Perfil dos Nossos Clientes
          </h3>
          <div className="flex flex-col gap-5">
            {perfil.map((p) => (
              <div key={p.label}>
                <div className="flex justify-between mb-2 text-sm sm:text-base font-semibold text-black">
                  <span>{p.label}</span>
                  <span>{p.pct}%</span>
                </div>
                <div
                  className="h-3 sm:h-3.5 rounded-full overflow-hidden"
                  style={{ background: "rgba(0,0,0,0.08)" }}
                >
                  <div
                    className="h-full rounded-full transition-[width] duration-[1800ms] ease-out"
                    style={{
                      width: visible ? `${p.pct}%` : "0%",
                      background:
                        "linear-gradient(90deg, #C89B3C 0%, #F3D98A 100%)",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Trust indicators */}
        <div className="grid gap-6 sm:gap-8 grid-cols-1 sm:grid-cols-3">
          {trust.map((t) => (
            <div
              key={t.label}
              className="rounded-2xl p-7 text-center backdrop-blur-sm"
              style={{
                background: "#fafafa",
                border: "1px solid rgba(200,155,60,0.35)",
              }}
            >
              <div
                className="text-[2.4rem] sm:text-[2.8rem] font-black leading-none mb-2"
                style={{
                  background:
                    "linear-gradient(135deg, #B8860B 0%, #D4A63E 50%, #C89B3C 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {t.value}
              </div>
              <div className="text-sm sm:text-base font-semibold text-black">
                {t.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ResultadosSection;
