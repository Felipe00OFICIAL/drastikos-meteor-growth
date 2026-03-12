import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import SocialProofSection from "@/components/SocialProofSection";
import WhatYouLookingFor from "@/components/WhatYouLookingFor";
import SolutionsGrid from "@/components/SolutionsGrid";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import DiagonalSection from "@/components/DiagonalSection";

const Index = () => {
  return (
    <div className="min-h-screen overflow-hidden">
      <Header />

      {/* Hero: flat top, diagonal bottom L→R */}
      <DiagonalSection variant="hero" parallaxSpeed={0.06} zIndex={5}>
        <HeroSection />
      </DiagonalSection>

      {/* Social Proof: even pattern */}
      <DiagonalSection variant="even" parallaxSpeed={0.1} zIndex={4}>
        <SocialProofSection />
      </DiagonalSection>

      {/* What You Looking For: odd pattern (inverted) */}
      <DiagonalSection variant="odd" parallaxSpeed={0.08} zIndex={3}>
        <WhatYouLookingFor />
      </DiagonalSection>

      {/* Solutions Grid: even pattern */}
      <DiagonalSection variant="even" parallaxSpeed={0.1} zIndex={2}>
        <SolutionsGrid />
      </DiagonalSection>

      {/* CTA + Footer */}
      <div className="-mt-[80px] relative z-[1] pt-20">
        <CTASection className="my-0 mx-0 px-0 py-[12px]" />
        <Footer />
      </div>
    </div>
  );
};

export default Index;
