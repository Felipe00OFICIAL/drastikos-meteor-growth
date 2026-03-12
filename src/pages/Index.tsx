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

      {/* Hero: flat top, diagonal bottom descending L→R */}
      <DiagonalSection variant="hero" parallaxSpeed={0.08}>
        <HeroSection />
      </DiagonalSection>

      {/* Social Proof: diagonal top + bottom ascending R→L */}
      <DiagonalSection variant="right-to-left" parallaxSpeed={0.12}>
        <SocialProofSection />
      </DiagonalSection>

      {/* What You Looking For: inverted diagonal */}
      <DiagonalSection variant="left-to-right" parallaxSpeed={0.1}>
        <WhatYouLookingFor />
      </DiagonalSection>

      {/* Solutions Grid: zigzag continues */}
      <DiagonalSection variant="right-to-left" parallaxSpeed={0.12}>
        <SolutionsGrid />
      </DiagonalSection>

      {/* CTA + Footer: flat, no diagonal */}
      <div className="-mt-[40px] relative z-20">
        <CTASection className="my-0 mx-0 px-0 py-[12px]" />
        <Footer />
      </div>
    </div>
  );
};

export default Index;
