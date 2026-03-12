import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import SocialProofSection from "@/components/SocialProofSection";
import WhatYouLookingFor from "@/components/WhatYouLookingFor";
import SolutionsGrid from "@/components/SolutionsGrid";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const DIAGONAL = 25; // px height of diagonal cut

const Index = () => {
  return (
    <div className="min-h-screen bg-background overflow-hidden">
      <Header />

      {/* === Section 1: Hero — BLACK base, bottom diagonal ↘ === */}
      <div
        className="relative bg-foreground"
        style={{
          clipPath: `polygon(0 0, 100% 0, 100% calc(100% - ${DIAGONAL}px), 0 100%)`,
          zIndex: 40
        }}>
        
        <HeroSection />
        
        {/* White diagonal border line */}
        <svg
          className="absolute bottom-0 left-0 w-full pointer-events-none"
          style={{ height: `${DIAGONAL + 2}px` }}
          preserveAspectRatio="none">
          
          <line x1="0" y1="100%" x2="100%" y2="0" stroke="white" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>

      {/* === Section 2: Social Proof — BLACK, top ↘ bottom ↗ === */}
      <div
        className="relative bg-foreground"
        style={{
          clipPath: `polygon(0 0, 100% ${DIAGONAL}px, 100% 100%, 0 calc(100% - ${DIAGONAL}px))`,
          marginTop: `-${DIAGONAL + 10}px`,
          zIndex: 30
        }}>
        
        <div style={{ paddingTop: `${DIAGONAL + 20}px`, paddingBottom: `${DIAGONAL + 40}px` }} className="mb-0 border-0 mt-0 mx-px mr-0 px-0 pt-[2px] border-primary py-[10px] my-[54px]">
          <SocialProofSection className="mx-[54px]" />
        </div>
      </div>

      {/* === Section 3: WhatYouLookingFor — WHITE, top ↗ bottom ↘ === */}
      <div
        className="relative bg-background"
        style={{
          clipPath: `polygon(0 ${DIAGONAL}px, 100% 0, 100% calc(100% - ${DIAGONAL}px), 0 100%)`,
          marginTop: `-${DIAGONAL + 20}px`,
          zIndex: 20
        }}>
        
        <div style={{ paddingTop: `${DIAGONAL + 40}px`, paddingBottom: `${DIAGONAL + 40}px` }}>
          <WhatYouLookingFor className="py-0 pb-[5px] my-[2px]" />
        </div>
      </div>

      {/* === Section 4: Solutions — BLACK, top ↘ === */}
      <div
        className="relative bg-foreground"
        style={{
          clipPath: `polygon(0 0, 100% ${DIAGONAL}px, 100% 100%, 0 100%)`,
          marginTop: `-${DIAGONAL + 20}px`,
          zIndex: 10
        }}>
        
        <div style={{ paddingTop: `${DIAGONAL + 40}px` }}>
          <SolutionsGrid />
        </div>
      </div>

      {/* === Section 5: CTA + Footer — WHITE bg === */}
      <div className="bg-background">
        <CTASection className="mx-0 px-0 my-[4px] mb-0 py-0 mt-0" />
      </div>

      {/* Diagonal white line between CTA and Footer */}
      <div className="relative bg-primary-foreground my-0 py-0">
        <svg
          className="absolute top-0 left-0 w-full pointer-events-none"
          style={{ height: `${DIAGONAL + 2}px` }}
          preserveAspectRatio="none">
          
          <line x1="0" y1="0" x2="100%" y2="100%" stroke="white" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        </svg>
        <div style={{ clipPath: `polygon(0 ${DIAGONAL}px, 100% 0, 100% 100%, 0 100%)` }}>
          <Footer />
        </div>
      </div>
    </div>);

};

export default Index;