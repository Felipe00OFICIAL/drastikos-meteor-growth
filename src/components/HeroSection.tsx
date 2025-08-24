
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
    <section className="py-16 bg-gradient-to-br from-background to-secondary md:py-[32px]">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Badge */}
            <Badge variant="secondary" className="gradient-hero text-primary-foreground border-0 shadow-elegant px-4 py-2 text-sm font-semibold">
              🏆 Maior STARTUP de Marketing do Brasil
            </Badge>

            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                <span className="gradient-hero bg-clip-text text-transparent">
                  Impactante
                </span>
                <br />
                como Meteoro
              </h1>
              
              <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
                Tenha um time completo de Marketing por apenas{" "}
                <span className="text-accent font-bold">R$ 199,99 mensais</span>
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="gradient-hero text-primary-foreground border-0 shadow-elegant hover:shadow-glow transition-all duration-300 animate-glow px-8 py-4 text-lg font-semibold"
                onClick={handleWhatsAppClick}
              >
                Quero Meu Time de Marketing
              </Button>
              <Button variant="outline" size="lg" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 px-8 py-4 text-lg" asChild>
                <Link to="/servicos">
                  Saiba Mais
                </Link>
              </Button>
            </div>
          </div>

          {/* Right Content - Meteor Illustration */}
          <div className="relative flex justify-center lg:justify-end bg-transparent">
            <div className="relative">
              <img src="/lovable-uploads/2bdf9dce-4f49-4b3f-ae30-77acbbd1b0d3.png" alt="Meteoro Impactante - ilustração representando o crescimento meteórico do seu negócio" className="w-full max-w-md lg:max-w-lg shadow-meteor rounded-2xl" />
              
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
