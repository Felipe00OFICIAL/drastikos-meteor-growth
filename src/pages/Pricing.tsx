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
  const diamondFeatures = ["GESTÃO DE TRÁFEGO PAGO ESPECIALIZADO: Criação, otimização e monitoramento diário de campanhas de alta performance na Rede de Pesquisa do Google Ads e Meta Ads.", "INTELIGÊNCIA EM AUTOMAÇÃO: Estruturação de fluxos de atendimento integrados para que nenhum lead qualificado fique sem resposta imediata.", "ANALYTICS E RELATÓRIOS: Monitoramento preciso de métricas de cliques (CTR) e origens de tráfego para garantir o máximo retorno sobre o investimento.", "ESTRATÉGIA DE CONVERSÃO DIÁRIA: Ajuste contínuo de palavras-chave negativas para blindar sua conta de cliques curiosos e focar apenas em intenção de compra."];
  const sapphireFeatures = ["SOLUÇÕES 100% PERSONALIZADAS: Alinhamento completo com o plano de negócios e objetivos de faturamento da empresa.", "MÉTODO DE PROSPECÇÃO ATIVA (B2B): Estruturação de processos avançados de atração inbound e outbound para o seu time comercial.", "CONSULTORIA EXCLUSIVA SEMANAL: Reuniões estratégicas de acompanhamento com análise detalhada de funil e taxa de conversão de fechamentos.", "SUPORTE DEDICADO E INTEGRAÇÃO: Acompanhamento integral da nossa equipe técnica para desenvolvimento de novas soluções e evolução de canais."];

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
              <CardTitle className="text-2xl font-bold text-primary">Aceleração Digital & Performance (Tráfego Pago)</CardTitle>
              <p className="text-sm text-muted-foreground mt-2">Campanhas assertivas para colocar sua empresa no topo das buscas e gerar oportunidades reais.</p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                {diamondFeatures.map((feature, index) => <div key={index} className="flex items-start gap-3"><Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" /><span className="text-foreground font-medium text-sm leading-relaxed">{feature}</span></div>)}
              </div>
              <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold" size="lg" onClick={() => openWhatsApp("Olá! Gostaria de saber mais sobre o Pacote Aceleração Digital & Performance!", "pacote_diamante")}>Quero Alavancar Minhas Vendas</Button>
            </CardContent>
            </Card>

            <Card className="relative border-2 border-blue-500/30 bg-background/80 backdrop-blur-sm">
            <CardHeader className="text-center pb-8">
              <CardTitle className="text-2xl font-bold text-blue-600">Assessoria de Business Development Sob Medida</CardTitle>
              <p className="text-sm text-muted-foreground mt-2">Projetos customizados e integrados para empresas que buscam liderança de mercado.</p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                {sapphireFeatures.map((feature, index) => <div key={index} className="flex items-start gap-3"><Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" /><span className="text-foreground font-medium text-sm leading-relaxed">{feature}</span></div>)}
              </div>
              <Button className="w-full bg-black hover:bg-black/90 text-white" size="lg" onClick={() => openWhatsApp("Olá! Gostaria de solicitar um orçamento para a Solução Enterprise sob medida!", "pacote_safira")}>Solicitar Orçamento Customizado</Button>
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
