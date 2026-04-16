import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";

const HeroSection = () => {
  const handleWhatsAppClick = () => {
    openWhatsApp("Olá! Quero acelerar meus resultados com a Drastikos!", "hero_cta");
  };

  return (
    <section className="relative min-h-[85vh] flex items-center justify-center bg-background">
      <div className="container mx-auto px-4 sm:px-6 relative z-10 py-32">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-foreground/10 text-foreground text-xs font-medium mb-6">
            <span className="w-2 h-2 rounded-full bg-accent" />
            <span>Maior STARTUP de Marketing do Brasil</span>
          </div>

          <h1 className="font-bold text-foreground leading-[1.15] mb-4 font-display tracking-tight">
            <span className="block text-2xl sm:text-3xl md:text-4xl lg:text-5xl">Agência de Marketing Digital Drastikos:</span>
            <span className="block text-muted-foreground text-base sm:text-lg md:text-xl lg:text-2xl mt-2 font-normal" style={{ fontFamily: "'Montserrat', sans-serif" }}>
              Impactante como um Meteoro
            </span>
          </h1>

          <p className="text-sm md:text-base text-muted-foreground mb-6 leading-relaxed">
            Tenha um time completo de Marketing por apenas{" "}
            <span className="text-accent font-bold text-lg sm:text-xl">R$ 199,99</span>
            <span className="text-muted-foreground"> /mês</span>
          </p>

          <div className="flex justify-center mb-6">
            <Button size="lg" className="gradient-cta text-white border-0 px-8 py-4 text-base font-semibold" onClick={handleWhatsAppClick}>
              Quero Vender Mais
            </Button>
          </div>

          <p className="text-muted-foreground text-xs">
            ✓ Sem compromisso &nbsp;&nbsp; ✓ Resposta em 24h &nbsp;&nbsp; ✓ +150 clientes
          </p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
