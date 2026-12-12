import { Scale, Stethoscope, Smile, Apple, Compass, Sparkles, ShieldCheck, LucideIcon } from "lucide-react";
import complianceImg from "@/assets/compliance-regulatorio.jpg";

type NicheKey = "advogados" | "medicos" | "dentistas" | "nutricionistas" | "arquitetos" | "estetica";

const NICHE_MAP: Record<NicheKey, { title: string; icon: LucideIcon; text: string }> = {
  advogados: {
    title: "Advogados",
    icon: Scale,
    text: "Mais clientes, com ética e autoridade. Tudo em conformidade com o Provimento nº 205/2021 da OAB, que regulamenta a publicidade e o marketing jurídico.",
  },
  dentistas: {
    title: "Dentistas",
    icon: Smile,
    text: "Cresça com autoridade e previsibilidade, respeitando os princípios éticos estabelecidos pelo Código de Ética Odontológica do Conselho Federal de Odontologia (CFO).",
  },
  medicos: {
    title: "Médicos",
    icon: Stethoscope,
    text: "Construa uma presença digital sólida, fortalecendo sua reputação profissional em conformidade com o Código de Ética Médica e as normas de publicidade do Conselho Federal de Medicina (CFM).",
  },
  nutricionistas: {
    title: "Nutricionistas",
    icon: Apple,
    text: "Fortaleça sua autoridade profissional com estratégias alinhadas aos princípios éticos definidos pelo Conselho Federal de Nutrição (CFN).",
  },
  arquitetos: {
    title: "Arquitetos",
    icon: Compass,
    text: "Valorize seu portfólio e amplie sua presença no mercado respeitando os princípios éticos estabelecidos pelo Conselho de Arquitetura e Urbanismo (CAU/BR).",
  },
  estetica: {
    title: "Estética",
    icon: Sparkles,
    text: "Fortaleça sua autoridade com estratégias que respeitam integralmente as normas éticas e de publicidade dos conselhos profissionais que regulamentam o setor de estética.",
  },
};

interface ComplianceSectionProps {
  niche: NicheKey;
}

const ComplianceSection = ({ niche }: ComplianceSectionProps) => {
  const data = NICHE_MAP[niche];
  const NicheIcon = data.icon;

  return (
    <section className="relative section-pad overflow-hidden bg-background">
      {/* Background image at 50% opacity */}
      <div className="absolute inset-0 z-0">
        <img
          src={complianceImg}
          alt=""
          aria-hidden="true"
          loading="lazy"
          width={1600}
          height={1008}
          className="w-full h-full object-cover opacity-25 grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/70 to-background" />
      </div>

      <div className="relative z-10 container-premium max-w-container-narrow text-center">
        {/* Compliance heading with gold shield icon */}
        <div className="inline-flex flex-wrap justify-center items-center gap-3 mb-4 sm:mb-5">
          <span className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-[12px] bg-[image:var(--gradient-iris)] shadow-[var(--shadow-iris)]">
            <ShieldCheck className="w-6 h-6 sm:w-7 sm:h-7 text-background" strokeWidth={2} />
          </span>
          <h2 className="text-h2 font-bold text-foreground">
             Crescer rápido, <span className="text-foreground">dentro das regras da OAB.</span>
          </h2>
        </div>

        <p className="eyebrow-premium text-foreground/70 mb-3 justify-center">100% dentro do Provimento 205/2021</p>
        <p className="text-lead text-foreground/85 max-w-3xl mx-auto mb-6 sm:mb-14">
          Toda automação, anúncio e post segue as regras de publicidade da OAB.
        </p>

        {/* Niche-specific block */}
        <div className="inline-flex flex-wrap justify-center items-center gap-3 mb-3 sm:mb-4">
          <span className="inline-flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-[10px] bg-pastel-lavender">
            <NicheIcon className="w-5 h-5 sm:w-6 sm:h-6 text-foreground" strokeWidth={2} />
          </span>
          <h3 className="text-card-title font-bold text-foreground">
            {data.title}
          </h3>
        </div>

        <p className="text-body text-foreground/80 max-w-2xl mx-auto">
          {data.text}
        </p>
      </div>
    </section>
  );
};

export default ComplianceSection;
