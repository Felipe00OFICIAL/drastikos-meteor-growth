import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { openWhatsApp } from "@/lib/tracking";
import { AuroraBackground } from "@/components/ui/aurora-background";
import precosAvulsos from "@/assets/precos-avulsos.png";

const Pricing = () => {
  const goldFeatures = ["BRANDING COMPLETO: Definição de identidade visual, posicionamento de mercado e arquitetura de marca de alto padrão.", "SITE PROFISSIONAL PREMIUM: Landing Page de alta conversão, totalmente otimizada para o Google Ads, com carregamento rápido e foco em captura de leads.", "REDES SOCIAIS ESTRATÉGICAS: Planejamento de conteúdo direcionado para tomadores de decisão, focando em autoridade, reputação e engajamento qualificado.", "CONSULTORIA ESTRATÉGICA: Diagnóstico inicial de canais e fornecimento de matriz de comunicação para validação de marca."];
  const diamondFeatures = ["Tudo do Pacote Gold +", "Tráfego pago especializado", "Automação de marketing", "SEO avançado", "E-mail marketing", "Analytics avançado", "Consultoria estratégica semanal", "Mockup impresso (Consultar quantidade)", "Material Estrategico impresso (Consultar quantidade)", "Material de Venda Impresso (Consultar quantidade)"];
  const sapphireFeatures = ["Soluções 100% personalizadas", "Consultoria exclusiva", "Desenvolvimento customizado", "Suporte dedicado", "Integração completa", "Análise detalhada do negócio", "Estratégia sob medida"];

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <SEO title="Planos e Investimento | Drastikos Marketing Digital" description="Planos de marketing digital a partir de R$199/mês com time completo: gestão de redes sociais, tráfego pago, branding e site." path="/precos" />
      <AuroraBackground className="!absolute inset-0 h-full w-full pointer-events-none" showRadialGradient={true}>
        <div />
      </AuroraBackground>
      <div className="relative z-10">
        <Header />
        <main className="container mx-auto px-4 pt-32 pb-16">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Escolha seu Plano</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">Soluções personalizadas para cada necessidade da sua empresa</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-7xl 2xl:max-w-[1500px] mx-auto">
            <Card className="relative border-2 bg-background/80 backdrop-blur-sm">
              <Badge className="absolute -top-3 left-6 bg-red-600 hover:bg-red-700">Promoção</Badge>
              <CardHeader className="text-center pb-8">
                <CardTitle className="text-2xl font-bold text-primary">Posicionamento & Autoridade</CardTitle>
                <p className="text-sm text-muted-foreground mt-2">Consolide sua presença no mercado e atraia a atenção do público certo.</p>
                <div className="mt-4"><span className="text-4xl font-bold text-foreground">R$ 199,99</span><span className="text-muted-foreground"> por mês</span></div>
                <p className="text-sm text-muted-foreground mt-2">(Estratégia de Marca & Canais Digitais)</p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  {goldFeatures.map((feature, index) => <div key={index} className="flex items-start gap-3"><Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" /><span className="text-foreground font-medium text-sm leading-relaxed">{feature}</span></div>)}
                </div>
                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground" size="lg" onClick={() => openWhatsApp("Olá! Gostaria de saber mais sobre o Pacote Posicionamento & Autoridade!", "pacote_gold")}>Falar com um Especialista</Button>
              </CardContent>
            </Card>

            <Card className="relative border-2 border-primary/30 bg-background/80 backdrop-blur-sm">
              <CardHeader className="text-center pb-8">
                <CardTitle className="text-2xl font-bold text-primary">Pacote Diamante</CardTitle>
                <div className="mt-4"><span className="text-4xl font-bold text-foreground">R$ 279,99</span><span className="text-muted-foreground"> por mês</span></div>
                <p className="text-sm text-muted-foreground mt-2">(Conteúdo Impresso)</p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  {diamondFeatures.map((feature, index) => <div key={index} className="flex items-center gap-3"><Check className="w-5 h-5 text-green-500 flex-shrink-0" /><span className="text-foreground font-medium">{feature}</span></div>)}
                </div>
                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold" size="lg" onClick={() => openWhatsApp("Olá! Gostaria de contratar o Pacote Diamante!", "pacote_diamante")}>Quero o Melhor</Button>
              </CardContent>
            </Card>

            <Card className="relative border-2 border-blue-500/30 bg-background/80 backdrop-blur-sm">
              <CardHeader className="text-center pb-8">
                <CardTitle className="text-2xl font-bold text-blue-600">Pacote Safira</CardTitle>
                <div className="mt-4"><span className="text-4xl font-bold text-foreground">Sob Medida</span></div>
                <p className="text-sm text-muted-foreground mt-2">(Consulte-nos)</p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  {sapphireFeatures.map((feature, index) => <div key={index} className="flex items-center gap-3"><Check className="w-5 h-5 text-green-500 flex-shrink-0" /><span className="text-foreground font-medium">{feature}</span></div>)}
                </div>
                <Button className="w-full bg-black hover:bg-black/90 text-white" size="lg" onClick={() => openWhatsApp("Olá! Gostaria de solicitar um orçamento para o Pacote Safira sob medida!", "pacote_safira")}>Solicitar Orçamento</Button>
              </CardContent>
            </Card>
          </div>

          <p className="text-center text-[10px] md:text-xs leading-snug text-red-600 mt-6 max-w-3xl mx-auto px-4">
            Obs: Projeto com execução progressiva em até 12 meses. Entrega integral antecipada mediante quitação total.
          </p>



          <div className="text-center mt-16">
            <p className="text-muted-foreground mb-6">Ainda tem dúvidas? Fale com nossos especialistas</p>
            <Button variant="outline" size="lg">Agendar Consultoria Gratuita</Button>
          </div>

          <div className="text-center mt-20">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-8 font-display">
              Investimento <span className="text-accent">personalizado</span>
            </h2>
            <div className="max-w-3xl mx-auto">
              <img
                src={precosAvulsos}
                alt="Tabela de preços avulsos da Drastikos: Branding, Site, Artes, Gestão de Redes, Consultoria e mais"
                className="w-full h-auto rounded-2xl shadow-lg border border-foreground/10"
                loading="lazy"
              />
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default Pricing;
