import { ArrowRight, Receipt, PiggyBank, Building, Landmark, Wrench, BarChart3, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import img from "@/assets/advogados/planejamento-tributario.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionPlanejamentoTributario = () => {
  const handleCTA = () => openWhatsApp("Olá! Quero aumentar minha margem de lucro com marketing e gestão eficiente.", "lp_advogados_tributario");

  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
            <img src={img} alt="Planejamento tributário" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest">
              <Receipt className="w-4 h-4" /> Tributação
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">
              Planejamento tributário para <span className="gradient-text">escritórios</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">Não pague mais do que o necessário. O planejamento tributário jurídico moderno baseia-se nestes 4 pilares.</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-6 max-w-5xl mx-auto mb-16">
          {[
            { icon: Receipt, title: "Simples vs. Presumido", desc: "Para a maioria dos escritórios iniciantes e médios, o Simples Nacional (Anexo IV) é imbatível, começando em 4,5%." },
            { icon: PiggyBank, title: "Distribuição de Lucros", desc: "Diferencie Pró-labore (tributado) dos Dividendos (isentos de IR). Maior fonte de economia." },
            { icon: Building, title: "Sociedade Unipessoal (SUA)", desc: "Saia do CPF (até 27,5% de IR) e formalize seu CNPJ para alíquotas reduzidas." },
            { icon: Landmark, title: "ISS Fixo", desc: "Verifique se sua prefeitura permite ISS por valor fixo anual por profissional." },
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
          <div className="flex items-center gap-2 mb-6"><Wrench className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">Ferramentas Tributárias</h3></div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {["Calculadora Simples Nacional: Simular Alíquota", "Estatuto da Advocacia: Regras de Sociedades", "Simulador PF vs. PJ: Quanto você economiza", "Modelos de Livro Caixa e Gestão"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="p-3 sm:p-4 rounded-xl bg-muted/50 border border-border text-xs sm:text-sm text-muted-foreground flex items-center gap-2 hover:border-accent/50 hover:text-accent transition-all duration-300"><ArrowRight className="w-4 h-4 text-accent flex-shrink-0" /> {t}</a>
            ))}
          </div>
        </div>

        <div className="max-w-5xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-6"><BarChart3 className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">Autônomo vs. Sociedade de Advogados</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm border border-border rounded-xl overflow-hidden">
              <thead><tr className="bg-accent/10"><th className="p-2 sm:p-3 text-left font-semibold text-foreground">Critério</th><th className="p-2 sm:p-3 text-left font-semibold text-foreground">PF (CPF)</th><th className="p-2 sm:p-3 text-left font-semibold text-accent">PJ (CNPJ)</th></tr></thead>
              <tbody className="divide-y divide-border">
                {[["Carga Tributária", "Até 27,5%", "A partir de 4,5%"], ["Contribuição Previdenciária", "20% sobre rendimento", "11% sobre o Pró-labore"], ["Emissão de Notas", "Recibo de Profissional Liberal", "Nota Fiscal Eletrônica"], ["Percepção de Mercado", "Profissional Individual", "Instituição/Banca"]].map(([c, a, b]) => (
                  <tr key={c} className="hover:bg-muted/30"><td className="p-2 sm:p-3 text-muted-foreground">{c}</td><td className="p-2 sm:p-3 text-muted-foreground">{a}</td><td className="p-2 sm:p-3 text-foreground font-medium">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <div className="flex items-center gap-2 justify-center mb-4"><Rocket className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">Do Faturamento Bruto ao Lucro Real</h3></div>
          <p className="text-muted-foreground mb-8 leading-relaxed">Enquanto você cuida do planejamento tributário, a Drastikos cuida do planejamento de mercado.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-4 sm:px-8 py-4 sm:py-6 text-xs sm:text-base font-semibold group rounded-full max-w-full whitespace-normal h-auto leading-tight">
            Aumentar minha margem de lucro
            <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default SectionPlanejamentoTributario;
