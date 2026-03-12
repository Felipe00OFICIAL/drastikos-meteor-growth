import starMarker from "@/assets/star-marker.png";

const milestones = [
  {
    year: "2019",
    title: "O Big Bang",
    description: "A Drastikos nasce com a missão de democratizar o marketing digital.",
  },
  {
    year: "2020",
    title: "Primeiro Marco",
    description: "+100 projetos realizados e R$ 85K economizados para clientes.",
  },
  {
    year: "2021",
    title: "Reconhecimento",
    description: "91% de feedback positivo e 250 projetos realizados.",
  },
  {
    year: "2022",
    title: "Expansão",
    description: "Crescimento acelerado e equipe colaborativa em expansão.",
  },
  {
    year: "2023",
    title: "Consolidação",
    description: "Presença digital fortalecida em múltiplos segmentos.",
  },
  {
    year: "2024",
    title: "Novos Mercados",
    description: "Conquista de novos mercados e parcerias estratégicas.",
  },
  {
    year: "2025",
    title: "O Futuro",
    description: "+300 projetos e integração de IA para resultados expressivos.",
  },
];

const ImpactTimeline = () => {
  return (
    <section className="pt-4 pb-16 md:pt-6 md:pb-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-foreground mb-12">
          Marcos de Impacto
        </h2>

        {/* Vertical timeline */}
        <div className="relative max-w-md mx-auto">
          {/* Vertical line */}
          <div className="absolute left-5 top-0 bottom-0 w-px bg-border" />

          <div className="space-y-8">
            {milestones.map((m, i) => (
              <div key={i} className="relative flex items-start gap-4 pl-0">
                {/* Star marker icon */}
                <div className="relative z-10 flex-shrink-0 w-10 h-10 flex items-center justify-center bg-white">
                  <img src={starMarker} alt="" className="w-7 h-7 object-contain" />
                </div>

                {/* Content */}
                <div className="pt-1">
                  <span className="text-xs font-semibold tracking-widest uppercase text-muted-foreground">
                    {m.year}
                  </span>
                  <h3 className="text-sm font-bold text-foreground mt-0.5">{m.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed mt-1">
                    {m.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImpactTimeline;
