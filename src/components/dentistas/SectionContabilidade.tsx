import { ArrowRight, FileText, Calculator, Percent, DollarSign, BarChart3, Rocket, Bookmark, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import img from "@/assets/dentistas/contabilidade.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionContabilidade = () => {
  const handleCTA = () => openWhatsApp("Olá! Quero uma simulação gratuita para saber se vale a pena abrir meu CNPJ.", "lp_dentistas_contabilidade");
  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0"><img src={img} alt="Contabilidade para dentistas" className="w-full h-full object-cover" loading="lazy" /></div>
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest"><FileText className="w-4 h-4" /> Contabilidade</div>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">Contabilidade para dentistas: Carnê-Leão ou <span className="gradient-text">CNPJ</span></h2>
            <p className="text-muted-foreground leading-relaxed">A decisão depende diretamente do seu faturamento bruto mensal e das suas despesas dedutíveis.</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-6 max-w-5xl mx-auto mb-16">
          {[
            { icon: FileText, title: "Carnê-Leão (Pessoa Física)", desc: "Indicado para quem fatura até R$ 5-6 mil/mês. Vantagem do Livro Caixa, mas alíquota pode chegar a 27,5%." },
            { icon: Percent, title: "CNPJ - Simples Nacional (Fator R)", desc: "Se a folha de pagamento for 28%+ do faturamento, Anexo III com impostos a partir de 6%." },
            { icon: Calculator, title: "CNPJ - Lucro Presumido", desc: "Vantajoso acima de R$ 25.000 mensais. Carga tributária total gira em torno de 13,33% a 16,33%." },
            { icon: DollarSign, title: "Distribuição de Lucros", desc: "Após pagar impostos da empresa, o lucro pode ser transferido para conta pessoal sem Imposto de Renda." },
          ].map((item) => (
            <div key={item.title} className="p-3 sm:p-6 rounded-xl sm:rounded-2xl border border-border bg-card hover:shadow-card transition-shadow"><div className="flex flex-col sm:flex-row items-start gap-2 sm:gap-4"><div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0"><item.icon className="w-5 h-5 text-accent" /></div><div><h3 className="font-serif font-bold text-sm sm:text-base text-foreground mb-1 sm:mb-2">{item.title}</h3><p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{item.desc}</p></div></div></div>
          ))}
        </div>
        <div className="max-w-5xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-6"><Wrench className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">Ferramentas de Inteligência Contábil</h3></div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {["Calculadora Simples vs Carnê-Leão Dentista","Planilha de Livro Caixa Digital Odontológico","Guia do Fator R: Como pagar 6% de imposto legalmente","Consultoria Contábil para Dentistas"].map((t)=>(<a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="p-3 sm:p-4 rounded-xl bg-muted/50 border border-border text-xs sm:text-sm text-muted-foreground flex items-center gap-2 hover:border-accent/50 hover:text-accent transition-all duration-300"><ArrowRight className="w-4 h-4 text-accent flex-shrink-0" /> {t}</a>))}
          </div>
        </div>
        <div className="max-w-5xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-6"><BarChart3 className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">CPF (Carnê-Leão) vs. CNPJ (Simples Nacional)</h3></div>
          <div className="overflow-x-auto"><table className="w-full text-xs sm:text-sm border border-border rounded-xl overflow-hidden"><thead><tr className="bg-accent/10"><th className="p-2 sm:p-3 text-left font-semibold text-foreground">Critério</th><th className="p-2 sm:p-3 text-left font-semibold text-foreground">CPF (Carnê-Leão)</th><th className="p-2 sm:p-3 text-left font-semibold text-accent">CNPJ (Simples Nacional)</th></tr></thead><tbody className="divide-y divide-border">
            {[["Alíquota","Progressiva de 0% a 27,5%","Começa em 6% (com Fator R)"],["Deduções","Apenas despesas do Livro Caixa","Imposto sobre faturamento total"],["Complexidade","Média (Você mesmo pode lançar)","Alta (Exige contador e NFs)"],["Percepção","Profissional Liberal / Autônomo","Empresa / Clínica de Autoridade"]].map(([c,a,b])=>(<tr key={c} className="hover:bg-muted/30"><td className="p-2 sm:p-3 text-muted-foreground">{c}</td><td className="p-2 sm:p-3 text-muted-foreground">{a}</td><td className="p-2 sm:p-3 text-foreground font-medium">{b}</td></tr>))}
          </tbody></table></div>
        </div>
        <div className="max-w-3xl mx-auto text-center">
          <div className="flex items-center gap-2 justify-center mb-4"><Rocket className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">Do Faturamento que "Sobe" ao Patrimônio que "Fica"</h3></div>
          <p className="text-muted-foreground mb-8">Não trabalhe para o governo; trabalhe para o seu futuro.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-4 sm:px-8 py-4 sm:py-6 text-xs sm:text-base font-semibold group rounded-full max-w-full whitespace-normal h-auto leading-tight">Simulação gratuita CPF vs CNPJ<ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" /></Button>
          <div className="flex flex-wrap justify-center gap-3 mt-8">{["Guia: Como abrir CNPJ Odontológico em 2026","Dicas de Finanças Contabilidade e Sucesso"].map((t)=>(<a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 border border-border text-xs text-muted-foreground hover:border-accent/50 hover:text-accent transition-all"><Bookmark className="w-3 h-3" /> {t}</a>))}</div>
        </div>
      </div>
    </section>
  );
};
export default SectionContabilidade;
