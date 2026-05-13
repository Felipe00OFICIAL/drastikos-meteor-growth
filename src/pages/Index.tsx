import Header from "@/components/Header";
import SEO from "@/components/SEO";
import HeroSection from "@/components/HeroSection";
import SocialProofSection from "@/components/SocialProofSection";
import WhatYouLookingFor from "@/components/WhatYouLookingFor";
import SolutionsGrid from "@/components/SolutionsGrid";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import { AuroraBackground } from "@/components/ui/aurora-background";

const Index = () => {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <SEO title="Drastikos | Agência de Marketing Digital com time completo por R$199/mês" description="Drastikos é a agência de marketing digital em São Paulo que entrega site, tráfego pago, social media e branding com um time completo a partir de R$199/mês." path="/" />
      <AuroraBackground className="!absolute inset-0 h-full w-full pointer-events-none" showRadialGradient={true}>
        <div />
      </AuroraBackground>
      <div className="relative z-10">
        <Header />
        <HeroSection />
        <div className="py-4 px-0">
          <SocialProofSection className="mx-[54px]" />
        </div>
        <div className="py-4">
          <WhatYouLookingFor />
        </div>
        <div className="py-4">
          <SolutionsGrid />
        </div>
        <CTASection className="mx-0 px-0 my-[4px] mb-0 py-0 mt-0" />
        <Footer />
      </div>
    </div>
  );
};

export default Index;
