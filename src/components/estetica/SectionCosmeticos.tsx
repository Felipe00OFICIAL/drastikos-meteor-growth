import { ArrowRight, Sparkles, Wrench, BarChart3, Rocket, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import img from "@/assets/estetica/cosmeticos.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionCosmeticos = () => {
  const handleCTA = () => openWhatsApp("Olá! Quero uma sugestão de Kit Iniciante de cosméticos profissionais com melhor custo-benefício.", "lp_estetica_cosmeticos");

  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row-reverse items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
            <img src={img} alt="Cosméticos profissionais" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest">
              <Sparkles className="w-4 h-4" /> Custo-Benefício
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">
              Melhores marcas de cosméticos <span className="gradient-text">profissionais</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Marcas de referência 2026 que dominam o mercado brasileiro pela entrega técnica e viabilidade financeira.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto mb-16">
          {[
            { title: "Adcos Profissional", desc: "Padrão ouro nacional. Rendimento superior em Vitamina C e Ácidos. O valor se paga na autoridade que a marca traz." },
            { title: "Bioage", desc: "Excelente para protocolos diferenciados como Bio-Filler. Linha de Drug Delivery muito forte para microagulhamento." },
            { title: "Extratos da Terra", desc: "Melhor custo-benefício corporal. Galões de rendimento industrial com ativos funcionais imbatíveis." },
            { title: "Tulípia", desc: "Cresceu pela transparência nas concentrações. Ideal para limpezas de pele e tratamentos de manchas." },
            { title: "Mezzo Nutricosméticos", desc: "Referência para associar tratamento tópico ao In & Out (suplementação), aumentando o ticket médio." },
          ].map((item) => (
            <div key={item.title} className="p-6 rounded-2xl border border-border bg-card hover:shadow-card transition-shadow">
              <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="max-w-5xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-6"><Wrench className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Arsenal de Gestão de Estoque Drastikos</h3></div>
          <div className="grid sm:grid-cols-2 gap-4">
            {["Calculadora de Custo por Aplicação: Saiba quanto custa cada pump", "Guia de Substituição de Ativos: Mesmo efeito com marcas mais baratas", "Checklist de Compras Mensais: Evite produtos parados na prateleira", "Tabela de Rendimento Médio por Produto: Preveja quando seu estoque vai acabar"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="p-4 rounded-xl bg-muted/50 border border-border text-sm text-muted-foreground flex items-center gap-2 hover:border-accent/50 hover:text-accent transition-all duration-300"><ArrowRight className="w-4 h-4 text-accent flex-shrink-0" /> {t}</a>
            ))}
          </div>
        </div>

        <div className="max-w-5xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-6"><BarChart3 className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Cosmético de Farmácia vs. Cosmético Profissional</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
              <thead><tr className="bg-accent/10"><th className="p-3 text-left font-semibold text-foreground">Critério</th><th className="p-3 text-left font-semibold text-foreground">Farmácia/Comum</th><th className="p-3 text-left font-semibold text-accent">Profissional (Drastikos)</th></tr></thead>
              <tbody className="divide-y divide-border">
                {[
                  ["Concentração de Ativos", "Baixa (Segurança do consumidor)", "Alta (Uso exclusivo por especialistas)"],
                  ["Tamanho da Embalagem", "Pequena (30g - 50g)", "Profissional (250g - 1kg / Litro)"],
                  ["Custo por Sessão", "Inviável para lucro", "Baixo (Centavos por pump)"],
                  ["Papel do Marketing", "Uso doméstico", "Ferramenta de Transformação Clínica"],
                ].map(([c, a, b]) => (
                  <tr key={c} className="hover:bg-muted/30"><td className="p-3 text-muted-foreground">{c}</td><td className="p-3 text-muted-foreground">{a}</td><td className="p-3 text-foreground font-medium">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <div className="flex items-center gap-2 justify-center mb-4"><Rocket className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Do Ativo ao Resultado que Encanta</h3></div>
          <p className="text-muted-foreground mb-8 leading-relaxed">Escolher as marcas certas é a base da sua reputação técnica e da lucratividade da operação.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-8 py-6 font-semibold group rounded-full">
            Kit Iniciante com melhor custo-benefício
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {["Checklist: O que não pode faltar no seu armário de cabine", "Webinar: Como reduzir custos de insumos sem perder a qualidade", "Dicas de Carreira, Gestão e Sucesso na Estética"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 border border-border text-xs text-muted-foreground hover:border-accent/50 hover:text-accent transition-all"><Bookmark className="w-3 h-3" /> {t}</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionCosmeticos;
