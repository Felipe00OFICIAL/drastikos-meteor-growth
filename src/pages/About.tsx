import Header from "@/components/Header";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import nossaJornadaBg from "@/assets/nossa-jornada-bg.png";
import OptimizedImage from "@/components/OptimizedImage";
import ImpactTimeline from "@/components/ImpactTimeline";
import { AuroraBackground } from "@/components/ui/aurora-background";

const About = () => {
  const authorityStats = [
    { value: "7", label: "Anos de Mercado" },
    { value: "50+", label: "Especialistas" },
    { value: "+ 15", label: "Certificações" },
    { value: "98%", label: "Satisfação" },
  ];

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <SEO title="Sobre a Drastikos | Agência de Marketing Premium em SP" description="Conheça a Drastikos: a agência de marketing digital que combina criatividade, dados e tecnologia para impactar negócios como um meteoro." path="/sobre" />
      <AuroraBackground className="!absolute inset-0 h-full w-full pointer-events-none" showRadialGradient={true}>
        <div />
      </AuroraBackground>
      <div className="relative z-10">
        <Header />
        <main>

        <section className="pt-16 pb-4">
...
        </section>

        </main>
        <Footer />
      </div>
    </div>
  );
};

export default About;
