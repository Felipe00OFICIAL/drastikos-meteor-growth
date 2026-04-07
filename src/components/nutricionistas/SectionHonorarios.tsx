import { ArrowRight, DollarSign, Calculator, TrendingUp, BarChart3, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import img from "@/assets/nutricionistas/honorarios.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionHonorarios = () => {
  const handleCTA = () => openWhatsApp("Olá! Quero uma análise personalizada para definir minha tabela de preços para 2026.", "lp_nutri_honorarios");

  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
            <img src={img} alt="Tabela de honorários" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest">
              <DollarSign className="w-4 h-4" /> Precificação
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">
              Tabela de honorários de referência <span className="gradient-text">FNN 2026</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Consulta clínica de R$ 220 a R$ 350, hora técnica a partir de R$ 180. Respeitar a tabela é o primeiro passo para ser respeitado pelo mercado.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-5xl mx-auto mb-16">
          {[
            { icon: DollarSign, title: "Consulta Nutricional Clínica", desc: "R$ 220 a R$ 350. Cobre anamnese, avaliação antropométrica e entrega do plano. Cobrar abaixo compromete a sustentabilidade." },
            { icon: Calculator, title: "Consultoria e Hora Técnica", desc: "A partir de R$ 180 para empresas ou serviços de alimentação. Base para cálculos de contratos mensais." },
            { icon: TrendingUp, title: "Bioimpedância como Adicional", desc: "Exames tecnológicos cobrados como adicionais à consulta ou inclusos em um ticket superior, valorizando o investimento." },
            { icon: DollarSign, title: "Acompanhamento Recorrente", desc: "A FNN orienta que acompanhamentos mensais de monitoramento devem ter cobrança recorrente, não como 'retorno gratuito'." },
          ].map((item) => (
            <div key={item.title} className="p-6 rounded-2xl border border-border bg-card hover:shadow-card transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0"><item.icon className="w-5 h-5 text-accent" /></div>
                <div><h3 className="font-bold text-foreground mb-2">{item.title}</h3><p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p></div>
              </div>
            </div>
          ))}
        </div>

        <div className="max-w-5xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-6"><BarChart3 className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">"Preço de Amigo" vs. Honorário FNN (Drastikos)</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
              <thead><tr className="bg-accent/10"><th className="p-3 text-left font-semibold text-foreground">Critério</th><th className="p-3 text-left font-semibold text-foreground">Cobrança por "Intuição"</th><th className="p-3 text-left font-semibold text-accent">Precificação FNN/Drastikos</th></tr></thead>
              <tbody className="divide-y divide-border">
                {[
                  ["Segurança Financeira", "Instável (Pode pagar para trabalhar)", "Garantida (Cobre custos e gera lucro)"],
                  ["Percepção de Valor", "Paciente vê como 'favor'", "Paciente vê como serviço profissional"],
                  ["Crescimento", "Difícil reinvestir", "Escalável para novos equipamentos e cursos"],
                  ["Papel do Marketing", "Disputa por preço baixo", "Diferenciação por Autoridade e Qualidade"],
                ].map(([c, a, b]) => (
                  <tr key={c} className="hover:bg-muted/30"><td className="p-3 text-muted-foreground">{c}</td><td className="p-3 text-muted-foreground">{a}</td><td className="p-3 text-foreground font-medium">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <h3 className="text-xl font-bold text-foreground mb-4">Do Valor de Tabela ao Sucesso Financeiro</h3>
          <p className="text-muted-foreground mb-8 leading-relaxed">A Drastikos garante que sua remuneração seja justa e crescente.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-8 py-6 font-semibold group rounded-full">
            Análise personalizada de preços 2026
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {["Tabela FNN honorários nutricionistas 2026", "Como dobrar valor consulta nutrição", "Dicas de Finanças e Sucesso na Nutrição"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 border border-border text-xs text-muted-foreground hover:border-accent/50 hover:text-accent transition-all"><Bookmark className="w-3 h-3" /> {t}</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionHonorarios;
