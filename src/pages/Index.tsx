import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import SocialProofSection from "@/components/SocialProofSection";
import WhatYouLookingFor from "@/components/WhatYouLookingFor";
import SolutionsGrid from "@/components/SolutionsGrid";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const DIAGONAL = 70; // px height of diagonal cut

const Index = () => {
  return (
    <div className="min-h-screen bg-background overflow-hidden">
      <Header />

      {/* === Section 1: Hero — WHITE base, bottom diagonal ↘ === */}
      <div
        className="relative bg-background"
        style={{
          clipPath: `polygon(0 0, 100% 0, 100% calc(100% - ${DIAGONAL}px), 0 100%)`,
          zIndex: 40,
        }}
      >
        <HeroSection />
        {/* Extra bottom padding so content stays away from the cut */}
        <div style={{ height: `${DIAGONAL}px` }} />
      </div>

      {/* === Section 2: Social Proof — BLACK, top ↘ bottom ↗ === */}
      <div
        className="relative bg-foreground"
        style={{
          clipPath: `polygon(0 0, 100% ${DIAGONAL}px, 100% 100%, 0 calc(100% - ${DIAGONAL}px))`,
          marginTop: `-${DIAGONAL + 20}px`,
          zIndex: 30,
        }}
      >
        <div style={{ paddingTop: `${DIAGONAL + 40}px`, paddingBottom: `${DIAGONAL + 40}px` }}>
          <SocialProofSection />
        </div>
      </div>

      {/* === Section 3: WhatYouLookingFor — WHITE, top ↗ bottom ↘ === */}
      <div
        className="relative bg-background"
        style={{
          clipPath: `polygon(0 ${DIAGONAL}px, 100% 0, 100% calc(100% - ${DIAGONAL}px), 0 100%)`,
          marginTop: `-${DIAGONAL + 20}px`,
          zIndex: 20,
        }}
      >
        <div style={{ paddingTop: `${DIAGONAL + 40}px`, paddingBottom: `${DIAGONAL + 40}px` }}>
          <WhatYouLookingFor />
        </div>
      </div>

      {/* === Section 4: Solutions + CTA + Footer — BLACK, top ↘ === */}
      <div
        className="relative bg-foreground"
        style={{
          clipPath: `polygon(0 0, 100% ${DIAGONAL}px, 100% 100%, 0 100%)`,
          marginTop: `-${DIAGONAL + 20}px`,
          zIndex: 10,
        }}
      >
        <div style={{ paddingTop: `${DIAGONAL + 40}px` }}>
          <SolutionsGrid />
          <CTASection className="my-0 mx-0 px-0 py-[12px]" />
          <Footer />
        </div>
      </div>
    </div>
  );
};

export default Index;
