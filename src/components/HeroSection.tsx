import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";

const HeroSection = () => {
  const handleWhatsAppClick = () => {
    const phoneNumber = "5511965439284";
    const message = encodeURIComponent("Olá! Gostaria de contratar meu time de marketing completo!");
    const whatsappUrl = `https://web.whatsapp.com/send?phone=${phoneNumber}&text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden gradient-dark">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-grid opacity-50" />
      
      {/* Gradient Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-400/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
      
      <div className="container mx-auto px-4 sm:px-6 relative z-10 pt-24 pb-16">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-dark text-white/90 text-sm font-medium mb-8 animate-fade-up">
            <Sparkles className="w-4 h-4 text-accent" />
            <span>Maior STARTUP de Marketing do Brasil</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 animate-fade-up" style={{ animationDelay: '0.1s' }}>
            Decole Sua Marca com{" "}
            <span className="gradient-text">
              Transformação Digital
            </span>
          </h1>
          
          {/* Subheading */}
          <p className="text-lg sm:text-xl text-white/70 max-w-2xl mx-auto mb-8 leading-relaxed animate-fade-up" style={{ animationDelay: '0.2s' }}>
            Tenha um time completo de Marketing por apenas{" "}
            <span className="text-accent font-bold text-2xl sm:text-3xl">R$ 199,99</span>
            <span className="text-white/50"> /mês</span>
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up" style={{ animationDelay: '0.3s' }}>
            <Button 
              size="lg" 
              className="gradient-cta text-white border-0 shadow-glow hover:shadow-lg transition-all duration-300 px-8 py-6 text-lg font-semibold group animate-pulse-glow"
              onClick={handleWhatsAppClick}
            >
              Quero Decolar Minha Marca
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="border-white/30 text-white hover:bg-white/10 hover:border-white/50 transition-all duration-300 px-8 py-6 text-lg backdrop-blur-sm"
              asChild
            >
              <Link to="/servicos">
                Conheça Nossos Serviços
              </Link>
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="mt-16 flex flex-wrap justify-center gap-8 sm:gap-12 animate-fade-up" style={{ animationDelay: '0.4s' }}>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-white mb-1">+10</div>
              <div className="text-sm text-white/50">Estados Atendidos</div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-white mb-1">+80</div>
              <div className="text-sm text-white/50">Projetos Entregues</div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-white mb-1">+150</div>
              <div className="text-sm text-white/50">Clientes Satisfeitos</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default HeroSection;
