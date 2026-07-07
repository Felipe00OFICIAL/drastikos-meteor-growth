import Header from "@/components/Header";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import { Instagram } from "lucide-react";

const Portfolio = () => {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <SEO title="Portfólio Drastikos | Cases de Marketing Digital" description="Veja cases reais de clientes Drastikos em saúde, jurídico, estética e mais — resultados concretos em tráfego pago e branding." path="/portfolio" />
      <div className="relative z-10">
        <Header />
        <main className="pt-32 pb-16">
          <section className="container mx-auto px-4 mb-20">
            <div className="text-center max-w-4xl mx-auto">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 font-display">Portfólio</h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed inline-flex items-center gap-2 flex-wrap justify-center">
                Confira nosso portfólio completo no nosso Instagram.
                <a
                  href="https://www.instagram.com/drastikos/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram da Drastikos"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-accent/10 text-accent hover:bg-accent hover:text-accent-foreground transition-colors"
                >
                  <Instagram className="w-5 h-5" />
                </a>
              </p>
            </div>
          </section>

          <section className="container mx-auto px-4 mb-24">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground text-center mb-4 font-display flex flex-wrap items-baseline justify-center gap-x-3"><span>Setores</span><span className="text-accent">Atendidos</span></h2>
            <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">Expertise especializada para cada segmento do mercado</p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-3">
              {sectors.map((sector, index) => (
                <Link
                  to={sector.href}
                  key={index}
                  className="bg-background/80 backdrop-blur-sm rounded-xl border border-border overflow-hidden block transition-all duration-300 hover:border-accent hover:shadow-lg hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-accent"
                  aria-label={`Ver página ${sector.title}`}
                >
                  <div className="aspect-[3/2] overflow-hidden">
                    <img src={sector.image} alt={sector.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" />
                  </div>
                  <div className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
                        <sector.icon className="w-4 h-4 text-accent" strokeWidth={1.5} />
                      </div>
                      <h3 className="text-sm font-bold text-foreground font-display leading-tight">{sector.title}</h3>
                    </div>
                    <p className="text-xs text-accent mb-2">{sector.subtitle}</p>
                    <p className="text-xs text-muted-foreground mb-3 leading-relaxed">{sector.description}</p>
                    <div className="space-y-1">
                      <div className="flex justify-between text-[10px]">
                        <span className="text-muted-foreground">Potencial</span>
                        <span className="text-accent font-medium">{sector.potential}%</span>
                      </div>
                      <Progress value={sector.potential} className="h-1.5 bg-foreground/10" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>

        </main>
        <Footer />
      </div>
    </div>
  );
};

export default Portfolio;
