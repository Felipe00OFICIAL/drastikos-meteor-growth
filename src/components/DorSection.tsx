import { AlertTriangle } from "lucide-react";
import complianceImg from "@/assets/compliance-regulatorio.jpg";

const linhas = [
  "22h: o cliente manda mensagem. 9h: você responde. Ele já contratou outro.",
  "Seu dia vai embora respondendo \"quanto custa a consulta?\".",
  "O contato que não fechou hoje some, porque ninguém fez o retorno.",
];

/** Seção "A dor": mesmo layout e estilo da ComplianceSection. */
const DorSection = () => (
  <section className="relative section-pad overflow-hidden bg-background">
    <div className="absolute inset-0 z-0">
      <img src={complianceImg} alt="" aria-hidden="true" loading="lazy" width={1600} height={1008} className="w-full h-full object-cover opacity-50" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/40 to-background/80" />
    </div>

    <div className="relative z-10 container-premium max-w-container-narrow text-center">
      <div className="inline-flex flex-wrap justify-center items-center gap-3 mb-4 sm:mb-5">
        <span className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br from-[#C6A86A] to-[#8a7442] shadow-lg">
          <AlertTriangle className="w-6 h-6 sm:w-7 sm:h-7 text-black" strokeWidth={2.4} />
        </span>
        <h2 className="text-h2 font-bold text-foreground">1,5 milhão de advogados. Quem responde primeiro, leva.</h2>
      </div>

      <p className="eyebrow-premium text-foreground/70 mb-3">O problema</p>
      <div className="max-w-3xl mx-auto mb-6 sm:mb-14 space-y-3">
        {linhas.map((l) => (
          <p key={l} className="text-lead text-foreground/85">{l}</p>
        ))}
      </div>

      <h3 className="text-card-title font-bold text-foreground">A Drastikos resolve os três. No automático.</h3>
    </div>
  </section>
);

export default DorSection;
