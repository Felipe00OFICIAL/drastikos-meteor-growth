import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import meteorHero from "@/assets/meteor-hero.png";

const HeroSection = () => {
  const handleWhatsAppClick = () => {
    const phoneNumber = "5511965439284";
    const message = encodeURIComponent("Olá! Quero acelerar meus resultados com a Drastikos!");
    const whatsappUrl = `https://web.whatsapp.com/send?phone=${phoneNumber}&text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background - Deep Space Gradient */}
      <div className="absolute inset-0 gradient-hero" />
      
      {/* Subtle Grid Pattern */}
      <div className="absolute inset-0 bg-grid-dark opacity-40" />
      
      {/* Light Trails - Ascending Energy */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Trail 1 */}
        <div 
          className="light-trail h-[200px]"
          style={{ left: '15%', bottom: '-50px', animationDelay: '0s' }}
        />
        {/* Trail 2 */}
        <div 
          className="light-trail h-[150px]"
          style={{ left: '25%', bottom: '-50px', animationDelay: '1.5s' }}
        />
        {/* Trail 3 */}
        <div 
          className="light-trail h-[180px]"
          style={{ left: '70%', bottom: '-50px', animationDelay: '3s' }}
        />
        {/* Trail 4 */}
        <div 
          className="light-trail h-[120px]"
          style={{ left: '85%', bottom: '-50px', animationDelay: '4.5s' }}
        />
        
        {/* Ambient Glow */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-to-t from-accent/20 via-accent/5 to-transparent blur-3xl" />
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 relative z-10 pt-28 pb-20">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            
            {/* Content */}
            <div className="flex-1 text-center lg:text-left">
              {/* Badge */}
              <div 
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-dark text-white/90 text-sm font-medium mb-8 animate-fade-up"
                style={{ animationDelay: '0s' }}
              >
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                <span>Maior STARTUP de Marketing do Brasil</span>
              </div>

              {/* Main Heading */}
              <h1 
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-6 animate-fade-up font-display tracking-tight"
                style={{ animationDelay: '0.1s' }}
              >
                Decole com a{" "}
                <span className="gradient-text-gold">
                  sua Marca!
                </span>
              </h1>
              
              {/* Subheading */}
              <p 
                className="text-lg sm:text-xl text-white/60 max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed animate-fade-up"
                style={{ animationDelay: '0.2s' }}
              >
                Tenha um time completo de Marketing por apenas{" "}
                <span className="text-accent font-bold text-2xl sm:text-3xl">R$ 199,99</span>
                <span className="text-white/40"> /mês</span>
              </p>

              {/* CTA Buttons */}
              <div 
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-up"
                style={{ animationDelay: '0.3s' }}
              >
                <Button 
                  size="lg" 
                  className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-8 py-6 text-lg font-semibold group animate-ignition"
                  onClick={handleWhatsAppClick}
                >
                  Quero Acelerar Meus Resultados
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="border-white/20 text-white hover:bg-white/5 hover:border-white/40 transition-all duration-300 px-8 py-6 text-lg backdrop-blur-sm"
                  asChild
                >
                  <Link to="/servicos">
                    Conheça Nossos Serviços
                  </Link>
                </Button>
              </div>

              {/* Trust Badge */}
              <p 
                className="mt-8 text-white/30 text-sm animate-fade-up"
                style={{ animationDelay: '0.4s' }}
              >
                ✓ Sem compromisso &nbsp;&nbsp; ✓ Resposta em 24h &nbsp;&nbsp; ✓ +150 clientes
              </p>
            </div>

            {/* Meteor Visual */}
            <div 
              className="flex-shrink-0 animate-fade-up"
              style={{ animationDelay: '0.3s' }}
            >
              <div className="relative">
                {/* Glow behind meteor */}
                <div className="absolute inset-0 -inset-x-8 -inset-y-8 bg-gradient-to-b from-accent/30 via-accent/10 to-transparent rounded-full blur-3xl animate-pulse-slow" />
                
                {/* Meteor Image */}
                <img 
                  src={meteorHero}
                  alt="Drastikos - Impacto como meteoro"
                  className="relative w-48 sm:w-56 md:w-64 lg:w-80 h-auto animate-float animate-meteor drop-shadow-2xl"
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
    </section>
  );
};

export default HeroSection;