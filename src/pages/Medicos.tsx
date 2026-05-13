import { ArrowRight, ShieldCheck } from "lucide-react";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import WhatsAppButton from "@/components/WhatsAppButton";
import PromoPopup from "@/components/PromoPopup";
import logoWhite from "@/assets/logo-white.png";
import imgConsultorio from "@/assets/medicos/consultorio.webp";
import OptimizedImage from "@/components/OptimizedImage";
import SectionDivider from "@/components/medicos/SectionDivider";
import SectionResidencia from "@/components/medicos/SectionResidencia";
import SectionPlantao from "@/components/medicos/SectionPlantao";
import SectionCNPJ from "@/components/medicos/SectionCNPJ";
import SectionFIES from "@/components/medicos/SectionFIES";
import SectionBanco from "@/components/medicos/SectionBanco";
import SectionWhitebook from "@/components/medicos/SectionWhitebook";
import SectionSeguro from "@/components/medicos/SectionSeguro";
import SectionCRM from "@/components/medicos/SectionCRM";
import SectionPosGraduacao from "@/components/medicos/SectionPosGraduacao";
import SectionPrescricao from "@/components/medicos/SectionPrescricao";
import SectionPacientesParticulares from "@/components/medicos/SectionPacientesParticulares";
import SectionSoftwareGestao from "@/components/medicos/SectionSoftwareGestao";
import SectionIAMedicina from "@/components/medicos/SectionIAMedicina";
import SectionAutoridadeInstagram from "@/components/medicos/SectionAutoridadeInstagram";
import SectionInvestimentos from "@/components/medicos/SectionInvestimentos";
import SectionDireitoMedico from "@/components/medicos/SectionDireitoMedico";
import SectionFidelizacao from "@/components/medicos/SectionFidelizacao";
import SectionTrafegoPago from "@/components/medicos/SectionTrafegoPago";
import SectionBurnout from "@/components/medicos/SectionBurnout";

const Medicos = () => {
  const handleCTA = () => {
    openWhatsApp(
      "Olá! Sou médico(a) e gostaria de solicitar um Diagnóstico de Presença Digital.",
      "lp_medicos_cta"
    );
  };

  return (
    <main className="min-h-screen bg-background">
      <SEO title="Marketing Digital para Médicos | Drastikos" description="Atraia pacientes particulares e construa autoridade médica no Instagram com estratégias de marketing dentro das normas do CFM." path="/medicos" />
      {/* Logo top bar */}
      <div className="absolute top-0 left-0 right-0 z-20 py-6 px-6 sm:px-12">
        <a href="https://www.drastikos.com.br" target="_blank" rel="noopener noreferrer">
          <img src={logoWhite} alt="Drastikos" loading="eager" decoding="async" className="h-8 hover:opacity-80 transition-opacity" />
        </a>
      </div>

      {/* ===== HERO ===== */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <OptimizedImage
            src={imgConsultorio}
            alt=""
            priority
            placeholderColor="hsl(var(--primary))"
            className="w-full h-full object-cover"
            containerClassName="w-full h-full"
          />
          <div className="absolute inset-0 bg-primary/80" />
        </div>
        <div className="absolute inset-0 bg-grid-dark opacity-20" />

        <div className="container mx-auto px-6 sm:px-8 relative z-10 py-24">
          <div className="max-w-3xl mx-auto">
            <div className="flex-1 text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-dark text-white/80 text-xs font-medium mb-6 uppercase tracking-widest">
                <ShieldCheck className="w-4 h-4 text-accent" />
                Marketing Médico Ético
              </div>

              <h1 className="text-base sm:text-lg font-semibold text-white/70 mb-3 font-display font-serif tracking-wide uppercase">
                Marketing Digital para Médicos
              </h1>
              <h2 className="text-2xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-[1.15] mb-5 font-display font-serif tracking-tight">
                Sua autoridade médica convertida em{" "}
                <span className="gradient-text-gold">pacientes particulares.</span>
              </h2>

              <p className="text-sm sm:text-lg text-white/50 max-w-lg mx-auto mb-8 leading-relaxed">
                Estratégias de tráfego e posicionamento 100% alinhadas ao novo código de ética do CFM.
              </p>

              <Button
                size="lg"
                onClick={handleCTA}
                className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-6 sm:px-8 py-5 sm:py-6 text-sm sm:text-base font-semibold group rounded-full w-full sm:w-auto"
              >
                Solicitar Diagnóstico de Presença Digital
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* ===== CONTENT SECTIONS ===== */}
      <div id="residencia" className="scroll-mt-[100px]"><SectionResidencia /></div>
      <SectionDivider />
      <div id="plantao" className="scroll-mt-[100px]"><SectionPlantao /></div>
      <SectionDivider />
      <div id="cnpj" className="scroll-mt-[100px]"><SectionCNPJ /></div>
      <SectionDivider />
      <div id="fies" className="scroll-mt-[100px]"><SectionFIES /></div>
      <SectionDivider />
      <div id="banco" className="scroll-mt-[100px]"><SectionBanco /></div>
      <SectionDivider />
      <div id="whitebook" className="scroll-mt-[100px]"><SectionWhitebook /></div>
      <SectionDivider />
      <div id="seguro" className="scroll-mt-[100px]"><SectionSeguro /></div>
      <SectionDivider />
      <div id="crm" className="scroll-mt-[100px]"><SectionCRM /></div>
      <SectionDivider />
      <div id="pos-graduacao" className="scroll-mt-[100px]"><SectionPosGraduacao /></div>
      <SectionDivider />
      <div id="prescricao" className="scroll-mt-[100px]"><SectionPrescricao /></div>
      <SectionDivider />
      <div id="pacientes-particulares" className="scroll-mt-[100px]"><SectionPacientesParticulares /></div>
      <SectionDivider />
      <div id="software-gestao" className="scroll-mt-[100px]"><SectionSoftwareGestao /></div>
      <SectionDivider />
      <div id="ia-medicina" className="scroll-mt-[100px]"><SectionIAMedicina /></div>
      <SectionDivider />
      <div id="autoridade-instagram" className="scroll-mt-[100px]"><SectionAutoridadeInstagram /></div>
      <SectionDivider />
      <div id="investimentos" className="scroll-mt-[100px]"><SectionInvestimentos /></div>
      <SectionDivider />
      <div id="direito-medico" className="scroll-mt-[100px]"><SectionDireitoMedico /></div>
      <SectionDivider />
      <div id="fidelizacao" className="scroll-mt-[100px]"><SectionFidelizacao /></div>
      <SectionDivider />
      <div id="trafego-pago" className="scroll-mt-[100px]"><SectionTrafegoPago /></div>
      <SectionDivider />
      <div id="burnout" className="scroll-mt-[100px]"><SectionBurnout /></div>

      {/* ===== CTA FINAL ===== */}
      <section className="py-20 sm:py-28 pb-32 sm:pb-28 bg-background">
        <div className="container mx-auto px-6 sm:px-8 text-center max-w-2xl">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 font-display">
            Pronto para lotar sua agenda com{" "}
            <span className="gradient-text">pacientes particulares?</span>
          </h2>
          <p className="text-muted-foreground mb-10">
            Fale com nosso especialista em marketing médico e receba um diagnóstico completo da sua presença digital.
          </p>
          <Button
            size="lg"
            onClick={handleCTA}
            className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-6 sm:px-10 py-5 sm:py-7 text-base sm:text-lg font-semibold group rounded-full w-full sm:w-auto"
          >
            Falar com Especialista via WhatsApp
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </section>

      <WhatsAppButton />
      <PromoPopup />
    </main>
  );
};

export default Medicos;
