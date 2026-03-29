import Header from "@/components/Header";
import Footer from "@/components/Footer";
import OptimizedImage from "@/components/OptimizedImage";

import marketingConteudo from "@/assets/services/marketing-conteudo.jpg";
import lojaVirtual from "@/assets/services/loja-virtual.jpg";
import criacaoDesenvolvimento from "@/assets/services/criacao-desenvolvimento.jpg";
import midiasSociais from "@/assets/services/midias-sociais.jpg";
import elaboracaoVideos from "@/assets/services/elaboracao-videos.jpg";

const services = [
  {
    image: marketingConteudo,
    alt: "Marketing de Conteúdo, SEO e Campanhas Google"
  },
  {
    image: lojaVirtual,
    alt: "Loja Virtual, Sistemas Web e Business Analytics"
  },
  {
    image: criacaoDesenvolvimento,
    alt: "Criação e Desenvolvimento de Website, Landing Page e Hotsite"
  },
  {
    image: midiasSociais,
    alt: "Mídias Sociais, E-mail Marketing e Design de Marca"
  },
  {
    image: elaboracaoVideos,
    alt: "Elaboração de Vídeos"
  }
];

const Services = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-32 pb-16">
        {/* Hero Section */}
        <div className="container mx-auto px-4 mb-16">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Nossos Serviços
            </h1>
            <p className="text-lg text-muted-foreground">
              Soluções completas em marketing digital para impulsionar seu negócio
            </p>
          </div>
        </div>

        {/* Services Images - Alternating Layout */}
        <div className="container mx-auto px-4 space-y-12">
          {services.map((service, index) => (
            <div
              key={index}
              className={`flex ${index % 2 === 0 ? 'justify-start' : 'justify-end'} items-center gap-8`}
            >
              {index === 0 && (
                <div className="hidden md:block md:w-1/2 lg:w-[48%]">
                  <h2 className="text-3xl lg:text-5xl font-bold text-foreground font-display leading-tight">
                    O Caminho para Vender <span className="text-accent">Todos os Dias</span>
                  </h2>
                </div>
              )}
              {index === 2 && (
                <div className="hidden md:block md:w-1/2 lg:w-[48%]">
                  <h2 className="text-3xl lg:text-5xl font-bold text-foreground font-display leading-tight">
                    Seu Site: O Cartão de Visita <span className="text-accent">Digital Perfeito</span>
                  </h2>
                </div>
              )}
              <div className="w-full md:w-1/2 lg:w-[48%]">
                {index === 0 && (
                  <h2 className="md:hidden text-2xl font-bold text-foreground font-display mb-4 text-center">
                    O Caminho para Vender <span className="text-accent">Todos os Dias</span>
                  </h2>
                )}
                {index === 1 && (
                  <h2 className="md:hidden text-2xl font-bold text-foreground font-display mb-4 text-center">
                    Sua Loja Virtual com <span className="text-accent">Tecnologia de Ponta</span>
                  </h2>
                )}
                {index === 2 && (
                  <h2 className="md:hidden text-2xl font-bold text-foreground font-display mb-4 text-center">
                    Seu Site: O Cartão de Visita <span className="text-accent">Digital Perfeito</span>
                  </h2>
                )}
                {index === 3 && (
                  <h2 className="md:hidden text-2xl font-bold text-foreground font-display mb-4 text-center">
                    Engajamento que Transforma <span className="text-accent">Seguidores em Clientes</span>
                  </h2>
                )}
                {index === 4 && (
                  <h2 className="md:hidden text-2xl font-bold text-foreground font-display mb-4 text-center">
                    Produção Audiovisual de <span className="text-accent">Alta Qualidade</span>
                  </h2>
                )}
                <OptimizedImage
                  src={service.image}
                  alt={service.alt}
                  aspectRatio="16/9"
                  placeholderColor="hsl(var(--muted))"
                  className="w-full h-auto rounded-2xl shadow-elegant hover:shadow-ignition transition-shadow duration-300"
                  containerClassName="rounded-2xl"
                />
              </div>
              {index === 4 && (
                <div className="hidden md:block md:w-1/2 lg:w-[48%]">
                  <h2 className="text-3xl lg:text-5xl font-bold text-foreground font-display leading-tight">
                    Produção Audiovisual de <span className="text-accent">Alta Qualidade</span>
                  </h2>
                </div>
              )}
              {index === 2 && (
                <div className="hidden md:block md:w-1/2 lg:w-[48%]">
                  <h2 className="text-3xl lg:text-5xl font-bold text-foreground font-display leading-tight">
                    Seu Site: O Cartão de Visita <span className="text-accent">Digital Perfeito</span>
                  </h2>
                </div>
              )}
              {index === 1 && (
                <div className="hidden md:block md:w-1/2 lg:w-[48%]">
                  <h2 className="text-3xl lg:text-5xl font-bold text-foreground font-display leading-tight">
                    Sua Loja Virtual com <span className="text-accent">Tecnologia de Ponta</span>
                  </h2>
                </div>
              )}
              {index === 3 && (
                <div className="hidden md:block md:w-1/2 lg:w-[48%]">
                  <h2 className="text-3xl lg:text-5xl font-bold text-foreground font-display leading-tight">
                    Engajamento que Transforma <span className="text-accent">Seguidores em Clientes</span>
                  </h2>
                </div>
              )}
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Services;
