import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import SocialProofSection from "@/components/SocialProofSection";
import WhatYouLookingFor from "@/components/WhatYouLookingFor";
import SolutionsGrid from "@/components/SolutionsGrid";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import DiagonalDivider from "@/components/DiagonalDivider";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <HeroSection />

      {/* Hero (warm sunset bottom) → Social Proof (white-ish) */}
      <DiagonalDivider
        topColor="hsl(25 60% 75%)"
        bottomColor="hsl(0 0% 100%)"
        direction="left-to-right"
        parallaxSpeed={0.12}
        height={100}
      />

      <SocialProofSection />

      {/* Social Proof (white) → WhatYouLookingFor (black) */}
      <DiagonalDivider
        topColor="hsl(0 0% 100%)"
        bottomColor="hsl(0 0% 0%)"
        direction="right-to-left"
        parallaxSpeed={0.15}
        height={100}
      />

      <WhatYouLookingFor />

      {/* WhatYouLookingFor (black) → SolutionsGrid (white) */}
      <DiagonalDivider
        topColor="hsl(0 0% 0%)"
        bottomColor="hsl(0 0% 100%)"
        direction="left-to-right"
        parallaxSpeed={0.1}
        height={100}
      />

      <SolutionsGrid />

      {/* SolutionsGrid (white) → CTA/Footer (dark) */}
      <DiagonalDivider
        topColor="hsl(0 0% 100%)"
        bottomColor="hsl(0 0% 0%)"
        direction="right-to-left"
        parallaxSpeed={0.12}
        height={100}
      />

      <CTASection className="my-0 mx-0 px-0 py-[12px]" />
      <Footer />
    </div>
  );
};

export default Index;
