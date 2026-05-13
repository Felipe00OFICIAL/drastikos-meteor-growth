import { ArrowRight, Smile } from "lucide-react";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import WhatsAppButton from "@/components/WhatsAppButton";
import PromoPopup from "@/components/PromoPopup";
import logoWhite from "@/assets/logo-white.png";
import imgClinica from "@/assets/dentistas/clinica.webp";
import OptimizedImage from "@/components/OptimizedImage";
import SectionDivider from "@/components/dentistas/SectionDivider";
import SectionProtocolos from "@/components/dentistas/SectionProtocolos";
import SectionScanner from "@/components/dentistas/SectionScanner";
import SectionGestaoFinanceira from "@/components/dentistas/SectionGestaoFinanceira";
import SectionConvenioParticular from "@/components/dentistas/SectionConvenioParticular";
import SectionAutoridade from "@/components/dentistas/SectionAutoridade";
import SectionImpressao3D from "@/components/dentistas/SectionImpressao3D";
import SectionTreinarSecretaria from "@/components/dentistas/SectionTreinarSecretaria";
import SectionPlanejamentoTributario from "@/components/dentistas/SectionPlanejamentoTributario";
import SectionSucessao from "@/components/dentistas/SectionSucessao";
import SectionSedacao from "@/components/dentistas/SectionSedacao";
import SectionMateriais from "@/components/dentistas/SectionMateriais";
import SectionPrimeirosPacientes from "@/components/dentistas/SectionPrimeirosPacientes";
import SectionPrecificacao from "@/components/dentistas/SectionPrecificacao";
import SectionFranquias from "@/components/dentistas/SectionFranquias";
import SectionPosHOF from "@/components/dentistas/SectionPosHOF";
import SectionPrescricao from "@/components/dentistas/SectionPrescricao";
import SectionContabilidade from "@/components/dentistas/SectionContabilidade";
import SectionSoftwareAgenda from "@/components/dentistas/SectionSoftwareAgenda";

const Dentistas = () => {
  const handleCTA = () => {
    openWhatsApp(
      "Olá! Sou dentista e gostaria de saber como lotar minha agenda com pacientes de alto valor.",
      "lp_dentistas_cta"
    );
  };

  return (
    <main className="min-h-screen bg-background">
      <SEO title="Marketing Digital para Dentistas | Drastikos" description="Lote a agenda do seu consultório odontológico com tráfego pago, branding e estratégias para vender protocolos, facetas e implantes." path="/dentistas" />
      <div className="absolute top-0 left-0 right-0 z-20 py-6 px-6 sm:px-12">
        <a href="https://www.drastikos.com.br" target="_blank" rel="noopener noreferrer">
          <img src={logoWhite} alt="Drastikos" loading="eager" decoding="async" className="h-8 hover:opacity-80 transition-opacity" />
        </a>
      </div>

      {/* ===== HERO ===== */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <OptimizedImage src={imgClinica} alt="" priority placeholderColor="hsl(0 0% 5%)" className="w-full h-full object-cover" containerClassName="w-full h-full" />
          <div className="absolute inset-0 bg-primary/80" />
        </div>
        <div className="absolute inset-0 bg-grid-dark opacity-20" />

        <div className="container mx-auto px-6 sm:px-8 relative z-10 py-24">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-dark text-white/80 text-xs font-medium mb-6 uppercase tracking-widest">
              <Smile className="w-4 h-4 text-accent" />
              Marketing Odontológico Premium
            </div>

            <h1 className="text-base sm:text-lg font-semibold text-white/70 mb-3 tracking-wide uppercase">Marketing Digital para Dentistas</h1>
            <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-[1.15] mb-5 tracking-tight">
              Transforme cliques em consultas de{" "}
              <span className="gradient-text-gold">alto valor.</span>
            </h2>

            <p className="text-sm sm:text-lg text-white/50 max-w-lg mx-auto mb-8 leading-relaxed">
              Estratégias de tráfego pago para dentistas que desejam atrair pacientes de implantes, lentes e estética. Agenda cheia com previsibilidade.
            </p>

            <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-6 sm:px-8 py-5 sm:py-6 text-sm sm:text-base font-semibold group rounded-full w-full sm:w-auto">
              Quero lotar minha agenda
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* ===== CONTENT SECTIONS ===== */}
      <div id="protocolos" className="scroll-mt-[100px]"><SectionProtocolos /></div>
      <SectionDivider />
      <div id="scanner" className="scroll-mt-[100px]"><SectionScanner /></div>
      <SectionDivider />
      <div id="gestao-financeira" className="scroll-mt-[100px]"><SectionGestaoFinanceira /></div>
      <SectionDivider />
      <div id="convenio-particular" className="scroll-mt-[100px]"><SectionConvenioParticular /></div>
      <SectionDivider />
      <div id="autoridade" className="scroll-mt-[100px]"><SectionAutoridade /></div>
      <SectionDivider />
      <div id="impressao-3d" className="scroll-mt-[100px]"><SectionImpressao3D /></div>
      <SectionDivider />
      <div id="treinar-secretaria" className="scroll-mt-[100px]"><SectionTreinarSecretaria /></div>
      <SectionDivider />
      <div id="planejamento-tributario" className="scroll-mt-[100px]"><SectionPlanejamentoTributario /></div>
      <SectionDivider />
      <div id="sucessao" className="scroll-mt-[100px]"><SectionSucessao /></div>
      <SectionDivider />
      <div id="sedacao" className="scroll-mt-[100px]"><SectionSedacao /></div>
      <SectionDivider />
      <div id="materiais" className="scroll-mt-[100px]"><SectionMateriais /></div>
      <SectionDivider />
      <div id="primeiros-pacientes" className="scroll-mt-[100px]"><SectionPrimeirosPacientes /></div>
      <SectionDivider />
      <div id="precificacao" className="scroll-mt-[100px]"><SectionPrecificacao /></div>
      <SectionDivider />
      <div id="franquias" className="scroll-mt-[100px]"><SectionFranquias /></div>
      <SectionDivider />
      <div id="pos-hof" className="scroll-mt-[100px]"><SectionPosHOF /></div>
      <SectionDivider />
      <div id="prescricao" className="scroll-mt-[100px]"><SectionPrescricao /></div>
      <SectionDivider />
      <div id="contabilidade" className="scroll-mt-[100px]"><SectionContabilidade /></div>
      <SectionDivider />
      <div id="software-agenda" className="scroll-mt-[100px]"><SectionSoftwareAgenda /></div>

      {/* ===== CTA FINAL ===== */}
      <section className="py-20 sm:py-28 pb-32 sm:pb-28 bg-background">
        <div className="container mx-auto px-6 sm:px-8 text-center max-w-2xl">
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Pronto para lotar sua agenda com{" "}
            <span className="gradient-text">pacientes de alto valor?</span>
          </h2>
          <p className="text-muted-foreground mb-10">Fale com nosso especialista em marketing odontológico e receba uma consultoria estratégica personalizada.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-6 sm:px-10 py-5 sm:py-7 text-base sm:text-lg font-semibold group rounded-full w-full sm:w-auto">
            Quero lotar minha agenda
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </section>

      <WhatsAppButton />
      <PromoPopup />
    </main>
  );
};

export default Dentistas;
