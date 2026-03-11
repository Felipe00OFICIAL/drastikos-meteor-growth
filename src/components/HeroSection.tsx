import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import meteorHero from "@/assets/meteor-hero.png";
import heroBg from "@/assets/hero-bg.jpg";
import { openWhatsApp } from "@/lib/tracking";
import OptimizedImage from "@/components/OptimizedImage";

const HeroSection = () => {
  const handleWhatsAppClick = () => {
    openWhatsApp("Olá! Quero acelerar meus resultados com a Drastikos!", "hero_cta");
  };
  return <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image - LCP priority */}
      <div className="absolute inset-0">
        <OptimizedImage
          src={heroBg}
          alt=""
          priority
          placeholderColor="hsl(0 0% 5%)"
          className="w-full h-full object-cover"
          containerClassName="w-full h-full"
        />
      </div>
      
      {/* Ambient Glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none hidden sm:block">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[400px] h-[200px] bg-gradient-to-t from-accent/15 via-accent/5 to-transparent blur-2xl" />
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 relative z-10 pt-28 pb-20">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            
            {/* Content */}
            <div className="flex-1 text-center lg:text-left">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-dark text-white/90 text-sm font-medium mb-8">
                <span className="w-2 h-2 rounded-full bg-accent" />
                <span>Maior STARTUP de Marketing do Brasil</span>
              </div>

              {/* Main Heading */}
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-[1.1] mb-6 font-display tracking-tight">
                Agência de Marketing Digital Drastikos:{" "}
                <span className="gradient-text-gold text-outline shimmer-light">
                  Impactante como um Meteoro
                </span>
              </h1>
              
              {/* Subheading */}
              <p className="text-lg text-black max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed sm:text-sm">
                Tenha um time completo de Marketing por apenas{" "}
                <span className="text-accent font-bold text-2xl sm:text-3xl text-outline">R$ 199,99</span>
                <span className="text-black"> /mês</span>
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button size="lg" className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-8 py-6 text-lg font-semibold group animate-ignition" onClick={handleWhatsAppClick}>
                  Quero Acelerar Meus Resultados
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button variant="outline" size="lg" className="border-0 px-8 py-6 text-lg" asChild>
                  <Link to="/servicos" className="text-black bg-[#f2f2f2] rounded-full no-underline hover:bg-[#f2f2f2]">
                    Conheça Nossos Serviços
                  </Link>
                </Button>
              </div>

              {/* Trust Badge */}
              <p className="mt-8 text-foreground text-sm">
                ✓ Sem compromisso &nbsp;&nbsp; ✓ Resposta em 24h &nbsp;&nbsp; ✓ +150 clientes
              </p>
            </div>

            {/* Meteor Visual */}
            <div className="flex-shrink-0">
              <div className="relative">
                {/* Glow behind meteor */}
                <div className="absolute inset-0 -inset-x-8 -inset-y-8 bg-gradient-to-b from-accent/30 via-accent/10 to-transparent rounded-full blur-3xl" />
                
                {/* Meteor Image - also LCP */}
                <OptimizedImage
                  src={meteorHero}
                  alt="Drastikos - Impacto como meteoro"
                  priority
                  placeholderColor="transparent"
                  className="relative w-48 sm:w-56 md:w-64 lg:w-80 h-auto drop-shadow-2xl"
                  containerClassName="relative"
                />
                
                {/* Light trail under meteor */}
                <div className="absolute top-full left-1/2 -translate-x-1/2 w-1 h-32 bg-gradient-to-b from-accent/60 via-accent/20 to-transparent blur-sm" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background to-transparent" />
    </section>;
};
export default HeroSection;
