import { Scale, Stethoscope, Smile, Apple, Compass, Sparkles, ShieldCheck, LucideIcon } from "lucide-react";
import complianceImg from "@/assets/compliance-regulatorio.jpg";

type NicheKey = "advogados" | "medicos" | "dentistas" | "nutricionistas" | "arquitetos" | "estetica";

const NICHE_MAP: Record<NicheKey, { title: string; icon: LucideIcon; text: string }> = {
  advogados: {
    title: "Advogados",
    icon: Scale,
    text: "Cresça com consistência, reputação e ética, sempre em conformidade com o Provimento nº 205/2021 da OAB, que regulamenta a publicidade e o marketing jurídico.",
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
    <section className="relative py-10 sm:py-20 lg:py-28 overflow-hidden bg-background">
      {/* Background image at 50% opacity */}
      <div className="absolute inset-0 z-0">
        <img
          src={complianceImg}
          alt=""
          aria-hidden="true"
          loading="lazy"
          width={1600}
          height={1008}
          className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/40 to-background/80" />
      </div>

      <div className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Compliance heading with gold shield icon */}
        <div className="inline-flex items-center gap-2 sm:gap-3 mb-4 sm:mb-5">
          <span className="inline-flex items-center justify-center w-8 h-8 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-[#C6A86A] to-[#8a7442] shadow-lg">
            <ShieldCheck className="w-4 h-4 sm:w-6 sm:h-6 text-black" strokeWidth={2.4} />
          </span>
          <h2 className="text-lg sm:text-3xl lg:text-4xl font-bold text-foreground">
            Compliance <span className="text-gold-stripe">Regulatório</span>
          </h2>
        </div>

        <p className="text-xs sm:text-base lg:text-lg text-foreground/85 max-w-3xl mx-auto mb-6 sm:mb-14 leading-relaxed">
          Desenvolvemos estratégias específicas para profissionais regulamentados, respeitando integralmente as normas de publicidade, ética e comunicação definidas pelos respectivos Conselhos Profissionais.
        </p>

        {/* Niche-specific block */}
        <div className="inline-flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
          <span className="inline-flex items-center justify-center w-7 h-7 sm:w-11 sm:h-11 rounded-full border border-[#C6A86A]/60 bg-background/60 backdrop-blur">
            <NicheIcon className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-[#C6A86A]" strokeWidth={2.2} />
          </span>
          <h3 className="text-base sm:text-2xl lg:text-3xl font-semibold text-foreground">
            {data.title}
          </h3>
        </div>

        <p className="text-xs sm:text-base lg:text-lg text-foreground/80 max-w-2xl mx-auto leading-relaxed">
          {data.text}
        </p>
      </div>
    </section>
  );
};

export default ComplianceSection;
