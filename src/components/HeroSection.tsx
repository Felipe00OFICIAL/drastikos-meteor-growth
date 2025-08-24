
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";

const HeroSection = () => {
  const handleWhatsAppClick = () => {
    const phoneNumber = "5511965439284"; // Número sem formatação
    const message = encodeURIComponent("Olá! Gostaria de contratar meu time de marketing completo!");
    const whatsappUrl = `https://web.whatsapp.com/send?phone=${phoneNumber}&text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section className="py-8 sm:py-12 lg:py-16 bg-gradient-to-br from-background to-secondary">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6 lg:space-y-8 text-center lg:text-left">
            {/* Badge */}
            <Badge variant="secondary" className="gradient-hero text-primary-foreground border-0 shadow-elegant px-3 py-2 text-xs sm:text-sm font-semibold inline-flex">
              🏆 Maior STARTUP de Marketing do Brasil
            </Badge>

            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight">
                <span className="gradient-hero bg-clip-text text-transparent">
                  Impactante
                </span>
                <br />
                como Meteoro
              </h1>
              
              <p className="text-lg sm:text-xl lg:text-2xl text-muted-foreground leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Tenha um time completo de Marketing por apenas{" "}
                <span className="text-accent font-bold text-xl sm:text-2xl lg:text-3xl">R$ 199,99 mensais</span>
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button 
                size="lg" 
                className="gradient-hero text-primary-foreground border-0 shadow-elegant hover:shadow-glow transition-all duration-300 animate-glow px-6 py-4 text-base sm:text-lg font-semibold w-full sm:w-auto"
                onClick={handleWhatsAppClick}
              >
                Quero Meu Time de Marketing
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 px-6 py-4 text-base sm:text-lg w-full sm:w-auto" 
                asChild
              >
                <Link to="/servicos">
                  Saiba Mais
                </Link>
              </Button>
            </div>
          </div>

          {/* Right Content - Meteor Illustration */}
          <div className="relative flex justify-center lg:justify-end order-first lg:order-last">
            <div className="relative w-full max-w-sm sm:max-w-md lg:max-w-lg">
              <img 
                src="/lovable-uploads/2bdf9dce-4f49-4b3f-ae30-77acbbd1b0d3.png" 
                alt="Meteoro Impactante - ilustração representando o crescimento meteórico do seu negócio" 
                className="w-full h-auto shadow-meteor rounded-2xl" 
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
