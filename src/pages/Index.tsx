import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import SocialProofSection from "@/components/SocialProofSection";
import WhatYouLookingFor from "@/components/WhatYouLookingFor";
import SolutionsGrid from "@/components/SolutionsGrid";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import { GradientDots } from "@/components/ui/gradient-dots";
import { useTheme } from "@/hooks/use-theme";

const Index = () => {
  const { isDark } = useTheme();

  return (
    <div className="min-h-screen bg-background relative">
      <GradientDots
        className="fixed inset-0 z-0"
        backgroundColor={isDark ? '#050505' : '#ffffff'}
      />

      <div className="relative z-10">
        <Header />
        <HeroSection />
        <div className="py-16 px-0">
          <SocialProofSection className="mx-[54px]" />
        </div>
        <div className="py-16">
          <WhatYouLookingFor />
        </div>
        <div className="py-16">
          <SolutionsGrid />
        </div>
        <CTASection className="mx-0 px-0 my-[4px] mb-0 py-0 mt-0" />
        <Footer />
      </div>
    </div>
  );
};

export default Index;
