import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import SocialProofSection from "@/components/SocialProofSection";
import WhatYouLookingFor from "@/components/WhatYouLookingFor";
import SolutionsGrid from "@/components/SolutionsGrid";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
const Index = () => {
  return <div className="min-h-screen">
      <Header />
      <HeroSection />
      <SocialProofSection />
      <WhatYouLookingFor />
      <SolutionsGrid />
      <CTASection className="my-0 mx-0 px-0 py-[12px]" />
      <Footer />
    </div>;
};
export default Index;