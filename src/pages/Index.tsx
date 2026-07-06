import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import MeteorTrail from "@/components/home/MeteorTrail";
import ChapterHero from "@/components/home/ChapterHero";
import {
  ChapterProblem,
  ChapterDifference,
  ChapterMethodology,
} from "@/components/home/ChapterNarrative";
import ChapterServices from "@/components/home/ChapterServices";
import {
  ChapterResults,
  ChapterComparison,
  ChapterCases,
  ChapterProcess,
  ChapterFaq,
} from "@/components/home/ChapterEditorial";
import ChapterCta from "@/components/home/ChapterCta";

const Index = () => {
  return (
    <div className="min-h-screen bg-paper text-ink-900 relative overflow-x-hidden">
      <SEO
        title="Drastikos | Construímos empresas que não podem ser ignoradas"
        description="Drastikos é uma agência de crescimento premium: estratégia, branding, website, SEO, tráfego pago, social media, automação, analytics e consultoria — como um único sistema."
        path="/"
      />

      {/* Global visual thread — meteor fragments across the entire narrative */}
      <MeteorTrail />

      {/* Content layer */}
      <div className="relative z-10">
        <Header />
        <main>
          <ChapterHero />
          <ChapterProblem />
          <ChapterDifference />
          <ChapterMethodology />
          <ChapterServices />
          <ChapterResults />
          <ChapterComparison />
          <ChapterCases />
          <ChapterProcess />
          <ChapterFaq />
          <ChapterCta />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default Index;
