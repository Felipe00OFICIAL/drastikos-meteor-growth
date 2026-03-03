import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Progress } from "@/components/ui/progress";
import { 
  Cross, 
  Scale, 
  Smile, 
  Compass, 
  Gem, 
  Leaf, 
  User 
} from "lucide-react";
import { useState } from "react";

const sectors = [
  {
    icon: Cross,
    title: "Especialidades Médicas",
    subtitle: "Oportunidade de Mercado: Alta",
    description: "Design focado em agendamento e autoridade técnica, respeitando as normas do CFM.",
    potential: 85,
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=600&h=400&fit=crop",
  },
  {
    icon: Scale,
    title: "Direito & Advocacia",
    subtitle: "Foco: Credibilidade Jurídica",
    description: "Sites institucionais sóbrios e identidades visuais que transmitem segurança e ética.",
    potential: 80,
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&h=400&fit=crop",
  },
  {
    icon: Smile,
    title: "Dentistas",
    subtitle: "Demanda Crescente: Muito Alta",
    description: "Estudos mostram um tráfego visual em redes sociais para aumentar sua demanda.",
    potential: 92,
    image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600&h=400&fit=crop",
  },
  {
    icon: Compass,
    title: "Arquitetos",
    subtitle: "Portfólio Visual: Essencial",
    description: "Comunicação visual que eleve seu design e o diferencie no mercado.",
    potential: 78,
    image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=600&h=400&fit=crop",
  },
  {
    icon: Gem,
    title: "Corretores de Luxo",
    subtitle: "Conversão: Exclusiva",
    description: "Estratégias digitais para um público de alto poder aquisitivo.",
    potential: 88,
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&h=400&fit=crop",
  },
  {
    icon: Leaf,
    title: "Nutricionistas",
    subtitle: "Saúde e Bem-Estar",
    description: "Plataforma que promove saúde, com agendamentos fáceis e clientes fiéis.",
    potential: 75,
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600&h=400&fit=crop",
  },
  {
    icon: User,
    title: "Clínicas de Estética",
    subtitle: "Saúde e Bem-Estar: Em Alta",
    description: "Aumento do marketing digital para procedimentos e fidelização de clientes.",
    potential: 90,
    image: "https://images.unsplash.com/photo-1560750588-73207b1ef5b8?w=600&h=400&fit=crop",
  },
];

// Portfolio items with placeholder images (would be replaced with actual project images)
const portfolioItems = [
  { id: 1, title: "Clínica Dermatológica", category: "Médico", image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=600&h=400&fit=crop" },
  { id: 2, title: "Escritório de Advocacia", category: "Direito", image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&h=400&fit=crop" },
  { id: 3, title: "Consultório Odontológico", category: "Dentista", image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600&h=400&fit=crop" },
  { id: 4, title: "Studio de Arquitetura", category: "Arquitetura", image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=600&h=400&fit=crop" },
  { id: 5, title: "Imobiliária de Alto Padrão", category: "Imóveis", image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&h=400&fit=crop" },
  { id: 6, title: "Clínica de Nutrição", category: "Nutrição", image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600&h=400&fit=crop" },
  { id: 7, title: "Centro Estético Premium", category: "Estética", image: "https://images.unsplash.com/photo-1560750588-73207b1ef5b8?w=600&h=400&fit=crop" },
  { id: 8, title: "Clínica Cardiológica", category: "Médico", image: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=600&h=400&fit=crop" },
];

const Portfolio = () => {
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-32 pb-16">
        {/* Hero Section */}
        <section className="container mx-auto px-4 mb-20">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 font-display">
              Portfólio
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Analisamos o comportamento de busca dos setores mais competitivos de 2026 
              para entregar sites e identidades que convertem visitantes em clientes.
            </p>
          </div>
        </section>

        {/* Sectors Section */}
        <section className="container mx-auto px-4 mb-24">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground text-center mb-4 font-display">
            Setores Atendidos
          </h2>
          <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
            Expertise especializada para cada segmento do mercado
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-3">
            {sectors.map((sector, index) => (
              <div 
                key={index}
                className="group bg-[hsl(210,20%,96%)] rounded-xl border border-white/60 hover:border-accent/50 transition-all duration-300 hover:shadow-ignition overflow-hidden"
              >
                <div className="aspect-[3/2] overflow-hidden">
                  <img 
                    src={sector.image} 
                    alt={sector.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                      <sector.icon className="w-4 h-4 text-accent" strokeWidth={1.5} />
                    </div>
                    <h3 className="text-sm font-bold text-foreground font-display leading-tight">
                      {sector.title}
                    </h3>
                  </div>
                  <p className="text-xs text-accent mb-2">{sector.subtitle}</p>
                  <p className="text-xs text-muted-foreground mb-3 leading-relaxed">
                    {sector.description}
                  </p>
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px]">
                      <span className="text-muted-foreground">Potencial</span>
                      <span className="text-accent font-medium">{sector.potential}%</span>
                    </div>
                    <Progress value={sector.potential} className="h-1.5 bg-white/60" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Portfolio Grid - Masonry Style */}
        <section className="container mx-auto px-4 mb-24">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground text-center mb-4 font-display">
            Nossos Projetos
          </h2>
          <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
            Trabalhos que transformam marcas e geram resultados
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {portfolioItems.map((item) => (
              <div 
                key={item.id}
                className="relative overflow-hidden rounded-2xl cursor-pointer group aspect-[3/2]"
                onMouseEnter={() => setHoveredItem(item.id)}
                onMouseLeave={() => setHoveredItem(null)}
              >
                <img 
                  src={item.image} 
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className={`w-full h-full object-cover transition-all duration-500 ${
                    hoveredItem === item.id 
                      ? 'grayscale-0 scale-105' 
                      : 'grayscale'
                  }`}
                />
                <div className={`absolute inset-0 bg-gradient-to-t from-void-900/90 via-void-900/20 to-transparent flex flex-col justify-end p-6 transition-opacity duration-300 ${
                  hoveredItem === item.id ? 'opacity-100' : 'opacity-0'
                }`}>
                  <span className="text-accent text-sm font-medium mb-1">{item.category}</span>
                  <h3 className="text-white text-xl font-bold font-display">{item.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* LGPD Section */}
        <section className="container mx-auto px-4">
          <div className="bg-[hsl(210,20%,96%)] rounded-2xl p-5 md:p-6 border border-white/60 max-w-xl mx-auto text-center">
            <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center mx-auto mb-3">
              <span className="text-xl">🔒</span>
            </div>
            <h2 className="text-lg md:text-xl font-bold text-foreground mb-2 font-display">
              Compromisso com a Privacidade e Ética
            </h2>
            <p className="text-xs text-muted-foreground leading-relaxed max-w-md mx-auto">
              Na Drastikos, todos os dados coletados em nossas campanhas e sites são tratados 
              sob os mais rigorosos padrões da <span className="text-accent font-medium">LGPD (Lei 13.709/2018)</span>. 
              Garantimos a segurança das informações de seus clientes e a conformidade ética 
              junto aos conselhos de classe <span className="text-accent font-medium">(OAB, CRM, CRO)</span>.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Portfolio;
