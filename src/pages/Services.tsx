import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const Services = () => {
  const services = [
    {
      title: "SEO",
      subtitle: "Otimização para mecanismos de busca",
      description: "Posicionamento orgânico no Google para aumentar sua visibilidade",
      icon: "🔍"
    },
    {
      title: "Tráfego Pago",
      subtitle: "Google Ads e Facebook Ads",
      description: "Campanhas direcionadas para gerar leads qualificados",
      icon: "🎯"
    },
    {
      title: "BRANDING COMPLETO",
      subtitle: "Identidade visual completa, posicionamento e propósito da marca, arquitetura de marca, gestão de reputação e percepção, comunicação da marca, branding digital, experiência do cliente, branding serviços e produtos.",
      description: "Identidade visual, posicionamento, arquitetura, gestão de reputação, comunicação, branding digital, experiência do cliente",
      icon: "🎨"
    },
    {
      title: "CONSULTORIA ESTRATÉGICA",
      subtitle: "Planejamento de campanhas, script de campanhas para Facebook e Google, indicação de softwares, indicação de prospecção, material em PDF.",
      description: "Planejamento de campanhas, scripts para Facebook e Google, indicação de softwares",
      icon: "💡"
    },
    {
      title: "E-mail Marketing",
      subtitle: "Automação e campanhas",
      description: "Nutrição de leads e relacionamento com clientes",
      icon: "📧"
    },
    {
      title: "REDES SOCIAIS",
      subtitle: "Otimização das redes sociais, orientação estratégica de posts, estratégia individualizada para cada rede social, 20 artes para posts e campanhas.",
      description: "Otimização, orientação estratégica, estratégia individualizada, 20 artes para posts",
      icon: "📱"
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-background to-secondary">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="gradient-hero bg-clip-text text-transparent">Nossos Diferenciais</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Um time completo de especialistas trabalhando para o sucesso da sua empresa
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div 
                key={index}
                className="gradient-card p-8 rounded-2xl shadow-elegant hover:shadow-glow transition-all duration-300 animate-float"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-4xl mb-6">{service.icon}</div>
                <h3 className="text-2xl font-bold gradient-hero bg-clip-text text-transparent mb-4">
                  {service.title}
                </h3>
                <p className="text-primary font-semibold mb-4 leading-relaxed">
                  {service.subtitle}
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Profile Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-accent">
              Qual é o seu perfil?
            </h2>
            <p className="text-xl leading-relaxed max-w-3xl mx-auto">
              Oferecemos soluções personalizadas para cada momento da sua jornada empresarial
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Pacote Gold */}
            <div className="bg-primary-foreground text-primary p-8 rounded-2xl shadow-elegant">
              <div className="text-center mb-8">
                <Badge variant="secondary" className="gradient-hero text-primary-foreground border-0 mb-4">
                  🥇 Pacote Gold
                </Badge>
                <h3 className="text-2xl font-bold mb-4">Estou começando do zero</h3>
                <p className="text-muted-foreground">
                  Ideal para empresas que estão iniciando sua jornada digital e precisam de uma base sólida de marketing
                </p>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-primary rounded-full"></span>
                  <span className="font-semibold">BRANDING COMPLETO</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-primary rounded-full"></span>
                  <span className="font-semibold">SITE PROFISSIONAL</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-primary rounded-full"></span>
                  <span className="font-semibold">REDES SOCIAIS</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-primary rounded-full"></span>
                  <span className="font-semibold">CONSULTORIA ESTRATÉGICA</span>
                </div>
              </div>

              <Button className="w-full gradient-hero text-primary-foreground border-0 shadow-elegant hover:shadow-glow transition-all duration-300">
                Conheça o Pacote Gold
              </Button>
            </div>

            {/* Pacote Diamante */}
            <div className="bg-primary-foreground text-primary p-8 rounded-2xl shadow-elegant">
              <div className="text-center mb-8">
                <Badge variant="secondary" className="gradient-meteor text-primary-foreground border-0 mb-4">
                  💎 Pacote Diamante
                </Badge>
                <h3 className="text-2xl font-bold mb-4">Já tenho estrutura e quero aprimorar</h3>
                <p className="text-muted-foreground">
                  Perfeito para empresas que já possuem presença digital e buscam otimização e escala
                </p>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-accent rounded-full"></span>
                  <span className="font-semibold">Otimização avançada</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-accent rounded-full"></span>
                  <span className="font-semibold">Tráfego pago especializado</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-accent rounded-full"></span>
                  <span className="font-semibold">Automação de marketing</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-accent rounded-full"></span>
                  <span className="font-semibold">Analytics avançado</span>
                </div>
              </div>

              <Button className="w-full gradient-meteor text-primary-foreground border-0 shadow-elegant hover:shadow-glow transition-all duration-300">
                Conheça o Pacote Diamante
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;