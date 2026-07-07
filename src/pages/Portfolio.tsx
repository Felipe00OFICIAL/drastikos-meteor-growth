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


        </main>
        <Footer />
      </div>
    </div>
  );
};

export default Portfolio;
