import { Button } from "@/components/ui/button";
import { ArrowRight, MessageCircle } from "lucide-react";

const CTASection = () => {
  const handleWhatsAppClick = () => {
    const phoneNumber = "5511965439284";
    const message = encodeURIComponent("Olá! Gostaria de começar minha transformação digital com a Drastikos!");
    const whatsappUrl = `https://web.whatsapp.com/send?phone=${phoneNumber}&text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section className="relative py-24 sm:py-32 overflow-hidden gradient-dark">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-cyan-400/10 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
            Pronto para <span className="gradient-text">transformar</span> seu negócio?
          </h2>
          <p className="text-lg sm:text-xl text-white/70 mb-10 max-w-2xl mx-auto">
            Junte-se a mais de 150 empresas que já decolaram suas marcas com a Drastikos. 
            Comece sua transformação digital hoje mesmo.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              className="gradient-cta text-white border-0 shadow-glow hover:shadow-lg transition-all duration-300 px-8 py-6 text-lg font-semibold group animate-pulse-glow"
              onClick={handleWhatsAppClick}
            >
              <MessageCircle className="mr-2 w-5 h-5" />
              Falar com Especialista
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          {/* Trust badge */}
          <p className="mt-8 text-white/40 text-sm">
            ✓ Sem compromisso &nbsp;&nbsp; ✓ Resposta em até 24h &nbsp;&nbsp; ✓ Consultoria gratuita
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
