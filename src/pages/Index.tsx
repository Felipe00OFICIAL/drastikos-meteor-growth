import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import SocialProofSection from "@/components/SocialProofSection";
import WhatYouLookingFor from "@/components/WhatYouLookingFor";
import SolutionsGrid from "@/components/SolutionsGrid";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="bg-background">
        <HeroSection />
      </div>

      <div className="bg-background">
        <div className="py-16 px-0">
          <SocialProofSection className="mx-[54px]" />
        </div>
      </div>

      <div className="bg-background">
        <div className="py-16">
          <WhatYouLookingFor />
        </div>
      </div>

      <div className="bg-background">
        <div className="py-16">
          <SolutionsGrid />
        </div>
      </div>

      <div className="bg-background">
        <CTASection className="mx-0 px-0 my-[4px] mb-0 py-0 mt-0" />
      </div>

      <div>
        <Footer />
      </div>
    </div>
  );
};

export default Index;
