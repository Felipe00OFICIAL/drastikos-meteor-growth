import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { AuroraBackground } from "@/components/ui/aurora-background";

const Services = () => {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <AuroraBackground className="!absolute inset-0 h-full w-full pointer-events-none" showRadialGradient={true}>
        <div />
      </AuroraBackground>
      <div className="relative z-10">
        <Header />
        <main className="pt-32 pb-16">
          <div className="container mx-auto px-4 mb-10">
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 font-display">
                Nossos Serviços
              </h1>
              <p className="text-lg text-muted-foreground">
                Soluções completas em marketing digital para impulsionar seu negócio
              </p>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default Services;
