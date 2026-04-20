import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { AuroraBackground } from "@/components/ui/aurora-background";
import InteractiveSelector, { InteractiveSelectorOption } from "@/components/ui/interactive-selector";
import {
  Globe,
  Palette,
  BarChart3,
  Image as ImageIcon,
  LayoutTemplate,
  Megaphone,
  Share2,
  Target,
} from "lucide-react";

import sitePersonalizado from "@/assets/servicos/site-personalizado.jpg";
import brandingCompleto from "@/assets/servicos/branding-completo.jpg";
import relatorioMercadologico from "@/assets/servicos/relatorio-mercadologico.jpg";
import artesDigitais from "@/assets/servicos/artes-digitais.jpg";
import banners from "@/assets/servicos/banners.jpg";
import padronizacaoDestaque from "@/assets/servicos/padronizacao-destaque.jpg";
import gestaoRedesSociais from "@/assets/servicos/gestao-redes-sociais.jpg";
import trafegoPago from "@/assets/servicos/trafego-pago.jpg";

const Services = () => {
  const services: InteractiveSelectorOption[] = [
    {
      title: "Site Personalizado",
      description: "Taxa zero, lucro 60% maior, liberdade total",
      image: sitePersonalizado,
      icon: Globe,
    },
    {
      title: "Branding Completo",
      description: "Kit exclusivo que multiplica seus clientes",
      image: brandingCompleto,
      icon: Palette,
    },
    {
      title: "Relatório Mercadológico",
      description: "Dados de elite e clareza estratégica total",
      image: relatorioMercadologico,
      icon: BarChart3,
    },
    {
      title: "Artes Digitais",
      description: "Criativos de impacto para Facebook e Instagram",
      image: artesDigitais,
      icon: ImageIcon,
    },
    {
      title: "Banners",
      description: "Visual atraente com máxima credibilidade",
      image: banners,
      icon: LayoutTemplate,
    },
    {
      title: "Padronização & Destaque",
      description: "Performance digital máxima em todos os canais",
      image: padronizacaoDestaque,
      icon: Megaphone,
    },
    {
      title: "Gestão Redes Sociais",
      description: "Engajamento que vende e converte seguidores",
      image: gestaoRedesSociais,
      icon: Share2,
    },
    {
      title: "Tráfego Pago",
      description: "Vendas todos os dias e clientes no WhatsApp",
      image: trafegoPago,
      icon: Target,
    },
  ];

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <AuroraBackground className="!absolute inset-0 h-full w-full pointer-events-none" showRadialGradient={true}>
        <div />
      </AuroraBackground>
      <div className="relative z-10">
        <Header />
        <main className="pt-32 pb-16">
          <div className="container mx-auto px-4 mb-10">
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 font-display">
                Nossos Serviços
              </h1>
              <p className="text-lg text-muted-foreground">
                Soluções completas em marketing digital para impulsionar seu negócio
              </p>
            </div>
          </div>

          <div className="container mx-auto px-4">
            <InteractiveSelector options={services} />
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default Services;
