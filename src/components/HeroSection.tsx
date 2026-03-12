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
  return <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden">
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
      
      <div className="container mx-auto px-4 sm:px-6 relative z-10 pt-20 pb-10">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-row items-center justify-between gap-6 sm:gap-8 md:gap-12">
            
            {/* Content - Left */}
            <div className="flex-1 text-left min-w-0">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-dark text-white/90 text-xs font-medium mb-4">
                <span className="w-2 h-2 rounded-full bg-accent" />
                <span>Maior STARTUP de Marketing do Brasil</span>
              </div>

              {/* Main Heading */}
              <h1 className="font-bold text-white leading-[1.15] mb-3 font-display tracking-tight">
                <span className="block text-sm sm:text-base md:text-lg lg:text-xl">Agência de Marketing Digital Drastikos:</span>
                <span className="block gradient-text-gold text-outline text-lg sm:text-xl md:text-2xl lg:text-3xl mt-1">
                  Impactante como um Meteoro
                </span>
              </h1>
              
              {/* Subheading */}
              <p className="text-xs md:text-sm text-white/80 max-w-xl mb-4 leading-relaxed">
                Tenha um time completo de Marketing por apenas{" "}
                <span className="text-accent font-bold text-base sm:text-lg text-outline">R$ 199,99</span>
                <span className="text-white/80"> /mês</span>
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 items-start">
                <Button size="default" className="w-full sm:w-auto gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-6 py-3 text-sm font-semibold group animate-ignition" onClick={handleWhatsAppClick}>
                  Quero Acelerar Meus Resultados
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button variant="outline" size="default" className="w-full sm:w-auto border-0 px-6 py-3 text-sm" asChild>
                  <Link to="/servicos" className="text-foreground bg-white/10 rounded-full no-underline hover:bg-white/20">
                    Conheça Nossos Serviços
                  </Link>
                </Button>
              </div>

              {/* Trust Badge */}
              <p className="mt-4 text-foreground text-xs">
                ✓ Sem compromisso &nbsp;&nbsp; ✓ Resposta em 24h &nbsp;&nbsp; ✓ +150 clientes
              </p>
            </div>

            {/* Meteor Visual - Right */}
            <div className="flex-shrink-0">
              <div className="relative">
                {/* Glow behind meteor */}
                <div className="absolute inset-0 -inset-x-8 -inset-y-8 bg-gradient-to-b from-accent/30 via-accent/10 to-transparent rounded-full blur-3xl" />
                
                <OptimizedImage
                  src={meteorHero}
                  alt="Drastikos - Impacto como meteoro"
                  priority
                  placeholderColor="transparent"
                  className="relative w-20 sm:w-32 md:w-48 lg:w-64 h-auto drop-shadow-2xl"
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
