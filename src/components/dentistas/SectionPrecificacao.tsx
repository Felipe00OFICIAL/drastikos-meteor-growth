import { ArrowRight, Calculator, Clock, Percent, CreditCard, Wrench, BarChart3, Rocket, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import img from "@/assets/dentistas/precificacao.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionPrecificacao = () => {
  const handleCTA = () => openWhatsApp("Olá! Quero uma análise completa da lucratividade dos meus procedimentos.", "lp_dentistas_precificacao");

  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        {/* Image LEFT, Text RIGHT */}
        <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
            <img src={img} alt="Precificação procedimentos odontológicos" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest">
              <Calculator className="w-4 h-4" /> Precificação
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">
              Cálculo de precificação de procedimentos <span className="gradient-text">odontológicos</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">Para chegar ao valor final de um procedimento, você deve somar 4 pilares essenciais.</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-6 max-w-5xl mx-auto mb-16">
          {[
            { icon: Clock, title: "Custo de Hora-Clínica (Fixo)", desc: "Quanto custa sua estrutura aberta (aluguel, secretária, luz, softwares) dividida pelas horas disponíveis. Seu \"custo de existência\"." },
            { icon: Calculator, title: "Custos Variáveis (Insumos)", desc: "Tudo o que você gasta especificamente naquele procedimento (resina, luvas, sugador, anestésico). Adicione 10% para desperdícios." },
            { icon: Percent, title: "Honorários do Dentista", desc: "Quanto você (ou seu parceiro) recebe pelo trabalho técnico. Não confunda o lucro da clínica com o seu salário." },
            { icon: CreditCard, title: "Impostos e Taxas de Cartão", desc: "Considere a mordida do Leão e as taxas de parcelamento. Se o paciente parcela em 12x, esse custo deve estar no preço." },
          ].map((item) => (
            <div key={item.title} className="p-3 sm:p-6 rounded-xl sm:rounded-2xl border border-border bg-card hover:shadow-card transition-shadow">
              <div className="flex flex-col sm:flex-row items-start gap-2 sm:gap-4">
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0"><item.icon className="w-5 h-5 text-accent" /></div>
                <div><h3 className="font-serif font-bold text-sm sm:text-base text-foreground mb-1 sm:mb-2">{item.title}</h3><p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{item.desc}</p></div>
              </div>
            </div>
          ))}
        </div>

        <div className="max-w-5xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-6"><Wrench className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">Ferramentas de Inteligência Financeira</h3></div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {["Calculadora de Hora-Clínica Odontológica", "Planilha de Formação de Preços Procedimentos Odontológicos", "Simulador de Antecipação de Cartão Taxas", "Análise de Markup ideal por especialidade odontológica"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="p-3 sm:p-4 rounded-xl bg-muted/50 border border-border text-xs sm:text-sm text-muted-foreground flex items-center gap-2 hover:border-accent/50 hover:text-accent transition-all duration-300"><ArrowRight className="w-4 h-4 text-accent flex-shrink-0" /> {t}</a>
            ))}
          </div>
        </div>

        <div className="max-w-5xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-6"><BarChart3 className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">"Preço de Mercado" vs. Precificação Estratégica</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm border border-border rounded-xl overflow-hidden">
              <thead><tr className="bg-accent/10"><th className="p-2 sm:p-3 text-left font-semibold text-foreground">Critério</th><th className="p-2 sm:p-3 text-left font-semibold text-foreground">Tabela Média</th><th className="p-2 sm:p-3 text-left font-semibold text-accent">Precificação por Valor e Custo</th></tr></thead>
              <tbody className="divide-y divide-border">
                {[
                  ["Lucratividade", "Incerta (Pode estar no prejuízo)", "Garantida e calculada por item"],
                  ["Público", "Atrai quem busca o mais barato", "Atrai quem valoriza a qualidade"],
                  ["Sustentabilidade", "Risco alto em crises de insumos", "Resiliente e ajustável conforme o custo"],
                  ["Marketing", "Focado em \"Promoção\"", "Focado em Diferenciação e Tecnologia"],
                ].map(([c, a, b]) => (
                  <tr key={c} className="hover:bg-muted/30"><td className="p-2 sm:p-3 text-muted-foreground">{c}</td><td className="p-2 sm:p-3 text-muted-foreground">{a}</td><td className="p-2 sm:p-3 text-foreground font-medium">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <div className="flex items-center gap-2 justify-center mb-4"><Rocket className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">Do Faturamento que "Empata" ao Lucro Real</h3></div>
          <p className="text-muted-foreground mb-8 leading-relaxed">Faturar muito não é o mesmo que lucrar muito. A Drastikos trabalha para que sua precificação seja o motor do crescimento.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-4 sm:px-8 py-4 sm:py-6 text-xs sm:text-base font-semibold group rounded-full max-w-full whitespace-normal h-auto leading-tight">
            Analisar a lucratividade dos meus procedimentos
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {["Checklist: Custos Invisíveis do Consultório", "Guia: Como reajustar preços sem perder pacientes", "Dicas de Finanças Gestão e Sucesso"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 border border-border text-xs text-muted-foreground hover:border-accent/50 hover:text-accent transition-all"><Bookmark className="w-3 h-3" /> {t}</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionPrecificacao;
