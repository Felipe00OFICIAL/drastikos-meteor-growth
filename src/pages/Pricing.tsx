
import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Pricing = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 15,
    hours: 8,
    minutes: 45,
    seconds: 30
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const goldFeatures = [
    "BRANDING COMPLETO: Identidade visual, posicionamento, arquitetura, gestão de reputação, comunicação, branding digital, experiência do cliente e branding de serviços",
    "SITE PROFISSIONAL: Responsivo, conectado ao Google, links diretos para WhatsApp e redes sociais, layout personalizado, sem manutenção", 
    "REDES SOCIAIS: Otimização, orientação estratégica de posts, estratégia individualizada e 20 artes para posts e campanhas",
    "CONSULTORIA ESTRATÉGICA: Planejamento de campanhas, scripts para Facebook e Google, indicação de softwares e prospecção, material em PDF",
    "NOVIDADE: Orientação para Registro de Marca"
  ];

  const diamondFeatures = [
    "Tudo do Pacote Gold +",
    "Tráfego pago especializado",
    "Automação de marketing", 
    "SEO avançado",
    "E-mail marketing",
    "Analytics avançado",
    "Consultoria estratégica semanal",
    "Mockup impresso (Consultar quantidade)",
    "Material Estrategico impresso (Consultar quantidade)",
    "Material de Venda Impresso (Consultar quantidade)"
  ];

  const sapphireFeatures = [
    "Soluções 100% personalizadas",
    "Consultoria exclusiva",
    "Desenvolvimento customizado", 
    "Suporte dedicado",
    "Integração completa",
    "Análise detalhada do negócio",
    "Estratégia sob medida"
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Banner promocional */}
      <div className="bg-red-600 text-white py-2 text-center">
        <p className="text-sm font-medium">
          Bônus exclusivo para assinantes do mês 11/2025
        </p>
      </div>
      
      {/* Faixa promocional */}
      <div className="bg-red-700 text-white py-3 text-center">
        <p className="text-lg font-bold animate-pulse">
          CORRA, PREÇO PROMOCIONAL !!!
        </p>
      </div>

      {/* Cronômetro */}
      <div className="bg-red-800 text-white py-6">
        <div className="container mx-auto px-4">
          <div className="flex justify-center items-center gap-4 text-center">
            <div className="bg-red-900 rounded-lg p-3 min-w-[80px]">
              <div className="text-2xl font-bold">{timeLeft.days.toString().padStart(2, '0')}</div>
              <div className="text-xs">DIAS</div>
            </div>
            <div className="text-2xl">:</div>
            <div className="bg-red-900 rounded-lg p-3 min-w-[80px]">
              <div className="text-2xl font-bold">{timeLeft.hours.toString().padStart(2, '0')}</div>
              <div className="text-xs">HORAS</div>
            </div>
            <div className="text-2xl">:</div>
            <div className="bg-red-900 rounded-lg p-3 min-w-[80px]">
              <div className="text-2xl font-bold">{timeLeft.minutes.toString().padStart(2, '0')}</div>
              <div className="text-xs">MINUTOS</div>
            </div>
            <div className="text-2xl">:</div>
            <div className="bg-red-900 rounded-lg p-3 min-w-[80px]">
              <div className="text-2xl font-bold">{timeLeft.seconds.toString().padStart(2, '0')}</div>
              <div className="text-xs">SEGUNDOS</div>
            </div>
          </div>
        </div>
      </div>

      <main className="container mx-auto px-4 py-16">
        {/* Header da seção */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Escolha seu Plano
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Soluções personalizadas para cada necessidade da sua empresa
          </p>
        </div>

        {/* Planos */}
        <div className="grid md:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {/* Pacote Gold */}
          <Card className="relative border-2 hover:border-primary/50 transition-all duration-300 animate-fade-in">
            <Badge className="absolute -top-3 left-6 bg-red-600 hover:bg-red-700">
              Promoção
            </Badge>
            <CardHeader className="text-center pb-8">
              <CardTitle className="text-2xl font-bold text-primary">
                Pacote Gold
              </CardTitle>
              <div className="mt-4">
                <span className="text-4xl font-bold text-foreground">R$ 199,99</span>
                <span className="text-muted-foreground"> por mês</span>
              </div>
              <p className="text-sm text-muted-foreground mt-2">(Conteúdo Digital)</p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                {goldFeatures.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                    <span className="text-foreground font-medium text-sm leading-relaxed">{feature}</span>
                  </div>
                ))}
              </div>
              <Button 
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                size="lg"
                onClick={() => {
                  const phoneNumber = "5511965439284";
                  const message = encodeURIComponent("Olá! Gostaria de contratar o Pacote Gold!");
                  const whatsappUrl = `https://web.whatsapp.com/send?phone=${phoneNumber}&text=${message}`;
                  window.open(whatsappUrl, '_blank');
                }}
              >
                Começar Agora
              </Button>
            </CardContent>
          </Card>

          {/* Pacote Diamante */}
          <Card className="relative border-2 border-primary/30 hover:border-primary/50 transition-all duration-300 animate-fade-in [animation-delay:200ms]">
            <CardHeader className="text-center pb-8">
              <CardTitle className="text-2xl font-bold text-primary">
                Pacote Diamante
              </CardTitle>
              <div className="mt-4">
                <span className="text-4xl font-bold text-foreground">R$ 259,99</span>
                <span className="text-muted-foreground"> por mês</span>
              </div>
              <p className="text-sm text-muted-foreground mt-2">(Conteúdo Impresso)</p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                {diamondFeatures.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-foreground font-medium">{feature}</span>
                  </div>
                ))}
              </div>
              <Button 
                className="w-full bg-gradient-primary text-white hover:opacity-90"
                size="lg"
                onClick={() => {
                  const phoneNumber = "5511965439284";
                  const message = encodeURIComponent("Olá! Gostaria de contratar o Pacote Diamante!");
                  const whatsappUrl = `https://web.whatsapp.com/send?phone=${phoneNumber}&text=${message}`;
                  window.open(whatsappUrl, '_blank');
                }}
              >
                Quero o Melhor
              </Button>
            </CardContent>
          </Card>

          {/* Pacote Safira */}
          <Card className="relative border-2 border-blue-500/30 hover:border-blue-500/50 transition-all duration-300 animate-fade-in [animation-delay:400ms]">
            <CardHeader className="text-center pb-8">
              <CardTitle className="text-2xl font-bold text-blue-600">
                Pacote Safira
              </CardTitle>
              <div className="mt-4">
                <span className="text-4xl font-bold text-foreground">Sob Medida</span>
              </div>
              <p className="text-sm text-muted-foreground mt-2">(Consulte-nos)</p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                {sapphireFeatures.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-foreground font-medium">{feature}</span>
                  </div>
                ))}
              </div>
              <Button 
                className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                size="lg"
                onClick={() => {
                  const phoneNumber = "5511965439284";
                  const message = encodeURIComponent("Olá! Gostaria de solicitar um orçamento para o Pacote Safira sob medida!");
                  const whatsappUrl = `https://web.whatsapp.com/send?phone=${phoneNumber}&text=${message}`;
                  window.open(whatsappUrl, '_blank');
                }}
              >
                Solicitar Orçamento
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* CTA adicional */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-6">
            Ainda tem dúvidas? Fale com nossos especialistas
          </p>
          <Button variant="outline" size="lg">
            Agendar Consultoria Gratuita
          </Button>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Pricing;
