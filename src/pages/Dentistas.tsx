import CTASection from "@/components/CTASection";
import { lazy, Suspense } from "react";
import ComparisonSection from "@/components/ComparisonSection";
import SEO from "@/components/SEO";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import OptimizedImage from "@/components/OptimizedImage";
const PromoPopup = lazy(() => import("@/components/PromoPopup"));
import EspecialidadesOdontologia from "@/components/EspecialidadesOdontologia";
import NicheHero from "@/components/NicheHero";
import BlogContentSection from "@/components/BlogContentSection";
import ResultadosSection from "@/components/ResultadosSection";
import TestimonialsCarousel from "@/components/TestimonialsCarousel";
import ComplianceSection from "@/components/ComplianceSection";
import imgClinica from "@/assets/dentistas/clinica.webp";
import imgAutoridade from "@/assets/dentistas/sorriso-escala.png";

const WHATSAPP_BASE = "https://wa.me/5511965439284";
const waLink = (msg: string) => `${WHATSAPP_BASE}?text=${encodeURIComponent(msg)}`;

const depoimentos = [
  { quote: "Em 60 dias com a Drastikos, fechei 3 protocolos de implante — algo que antes levava 6 meses. O Google Ads trouxe pacientes que já chegaram sabendo o que queriam.", name: "Dra. Marina F.", area: "Implantodontia · São Paulo", initial: "M" },
  { quote: "Saí do convênio com medo de ficar sem pacientes. A Drastikos montou minha estratégia particular e em 3 meses faturei mais do que no semestre inteiro de convênio.", name: "Dr. Rafael S.", area: "Estética Dental · Campinas", initial: "R" },
  { quote: "Minha secretária usou o script da Drastikos e a taxa de fechamento subiu de 30% para 70%. Os pacientes chegam pelo Instagram já querendo fazer faceta.", name: "Dra. Patricia L.", area: "Odontologia Estética · SP", initial: "P" },
];

const WaveDivider = ({ flip = false, color = "hsl(var(--background))" }: { flip?: boolean; color?: string }) => (
  <div className="w-full overflow-hidden leading-[0]" aria-hidden>
    <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className={`w-full h-12 sm:h-16 ${flip ? "rotate-180" : ""}`}>
      <path d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,80 L0,80 Z" fill={color} />
    </svg>
  </div>
);

const Dentistas = () => {
  const handleFinalCTA = () => window.open(waLink("Olá! Quero um diagnóstico gratuito para minha clínica odontológica."), "_blank");

  return (
    <main className="min-h-screen bg-background pb-20 md:pb-0">
      <SEO
        title="Marketing Digital para Dentistas | Drastikos"
        description="Atraia pacientes particulares de implante, ortodontia, estética e reabilitação oral — 100% ético CFO."
        path="/dentistas"
        jsonLd={{"@context": "https://schema.org", "@type": "Service", "name": "Marketing para Dentistas e Cl\u00ednicas Odontol\u00f3gicas", "description": "Capta\u00e7\u00e3o de pacientes particulares para protocolos, implantes, ortodontia e est\u00e9tica dental.", "provider": {"@type": "Organization", "name": "Drastikos", "url": "https://drastikos-meteor-growth.lovable.app"}, "areaServed": {"@type": "Country", "name": "Brasil"}, "url": "https://drastikos-meteor-growth.lovable.app/dentistas"}}
      />

      <Header />

      {/* ===== HERO ===== */}
      <NicheHero
        specialty="Dentistas"
        authorityText={<>Líderes na construção de autoridade e credibilidade para consultórios de alto padrão.</>}
        phrase={<>Agenda cheia de pacientes que pagam para <span className="text-gold-stripe">sorrir.</span></>}
        ctaMessage="Olá! Sou dentista e quero atrair mais pacientes particulares com a Drastikos."
      />


      <EspecialidadesOdontologia />

      <BlogContentSection />

      <ResultadosSection />

      <WaveDivider flip color="hsl(var(--muted))" />

      <ComparisonSection />

      {/* ===== PROVA SOCIAL ===== */}
      <TestimonialsCarousel
        testimonials={depoimentos}
        eyebrow="Quem já cresceu"
        heading={<span>Dentistas que pararam de depender de convênio.</span>}
      />

      {/* ===== CTA FINAL ===== */}
      <section className="relative py-10 sm:py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <OptimizedImage
            src={imgAutoridade}
            alt=""
            placeholderColor="hsl(0 0% 5%)"
            className="w-full h-full object-cover"
            containerClassName="w-full h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-foreground/95 via-foreground/85 to-accent/70" />
        </div>

        <div className="w-full px-4 sm:px-6 lg:px-12 relative z-10 text-center">
          <h2 className="text-[24px] leading-snug sm:text-3xl lg:text-5xl font-bold text-white lg:leading-tight mb-3 sm:mb-5">
            Pronto para encher a agenda de <span className="text-gold-stripe">pacientes que investem no sorriso?</span>
          </h2>
          <p className="text-[14px] sm:text-base lg:text-lg text-white/80 mb-6 sm:mb-10 max-w-2xl mx-auto">
            Fale agora com um estrategista Drastikos e receba um diagnóstico gratuito da sua clínica.
          </p>
          {/* CTA removido a pedido do cliente */}
        </div>
      </section>

      <CTASection />

      <Footer />

      <Suspense fallback={null}><PromoPopup /></Suspense>
    </main>
  );
};

export default Dentistas;
