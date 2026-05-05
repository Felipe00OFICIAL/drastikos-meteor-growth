import { ArrowRight, Receipt, Percent, FileCheck, DollarSign, Wrench, BarChart3, Rocket, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import img from "@/assets/dentistas/planejamento-tributario.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionPlanejamentoTributario = () => {
  const handleCTA = () => openWhatsApp("Olá! Quero reduzir os impostos da minha clínica de forma legal e estratégica.", "lp_dentistas_tributario");

  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        {/* Text LEFT, Image RIGHT */}
        <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest">
              <Receipt className="w-4 h-4" /> Tributário
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">
              Planejamento tributário para clínicas <span className="gradient-text">Lucro Presumido</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">No Lucro Presumido, o grande segredo para clínicas odontológicas é a Equiparação Hospitalar.</p>
          </div>
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
            <img src={img} alt="Planejamento tributário clínica odontológica" className="w-full h-full object-cover" loading="lazy" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-6 max-w-5xl mx-auto mb-16">
          {[
            { icon: Percent, title: "A Regra Geral", desc: "Normalmente, a base de cálculo para o IRPJ em serviços é de 32%. Um peso enorme sobre o faturamento bruto." },
            { icon: Receipt, title: "Benefício da Equiparação", desc: "Se a clínica realiza procedimentos cirúrgicos, é possível reduzir para 8% (IRPJ) e 12% (CSLL)." },
            { icon: FileCheck, title: "Requisitos Pró-Sociedade", desc: "A clínica deve ser uma Sociedade Empresária (LTDA), adequada à ANVISA e com alvará sanitário atualizado." },
            { icon: DollarSign, title: "Distribuição de Lucros Isenta", desc: "Após o pagamento dos impostos da PJ, distribua o lucro aos sócios de forma isenta." },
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
          <div className="flex items-center gap-2 mb-6"><Wrench className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">Ferramentas de Auditoria e Simulação</h3></div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {["Calculadora Simples vs Lucro Presumido Dentista", "Checklist de Equiparação Hospitalar Clínica Odontológica", "Simulador de Economia Tributária para Dentistas", "Planejamento de Fluxo de Caixa Impostos Trimestrais"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="p-3 sm:p-4 rounded-xl bg-muted/50 border border-border text-xs sm:text-sm text-muted-foreground flex items-center gap-2 hover:border-accent/50 hover:text-accent transition-all duration-300"><ArrowRight className="w-4 h-4 text-accent flex-shrink-0" /> {t}</a>
            ))}
          </div>
        </div>

        <div className="max-w-5xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-6"><BarChart3 className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">Simples Nacional vs. Lucro Presumido (Equiparado)</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm border border-border rounded-xl overflow-hidden">
              <thead><tr className="bg-accent/10"><th className="p-2 sm:p-3 text-left font-semibold text-foreground">Critério</th><th className="p-2 sm:p-3 text-left font-semibold text-foreground">Simples Nacional</th><th className="p-2 sm:p-3 text-left font-semibold text-accent">Lucro Presumido (Equiparado)</th></tr></thead>
              <tbody className="divide-y divide-border">
                {[
                  ["Alíquota Inicial", "6% a 15,5% (Depende do Fator R)", "Aprox. 5,93% + ISS (Após redução)"],
                  ["Teto de Faturamento", "Até R$ 4,8 milhões/ano", "Até R$ 78 milhões/ano"],
                  ["Complexidade", "Baixa (Guia única)", "Alta (Exige contabilidade rigorosa)"],
                  ["Vantagem Drastikos", "Ideal para início de carreira", "Essencial para clínicas que buscam escala"],
                ].map(([c, a, b]) => (
                  <tr key={c} className="hover:bg-muted/30"><td className="p-2 sm:p-3 text-muted-foreground">{c}</td><td className="p-2 sm:p-3 text-muted-foreground">{a}</td><td className="p-2 sm:p-3 text-foreground font-medium">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <div className="flex items-center gap-2 justify-center mb-4"><Rocket className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">Do Faturamento Bruto ao Lucro Líquido de Ouro</h3></div>
          <p className="text-muted-foreground mb-8 leading-relaxed">A gestão tributária é o que define a sua verdadeira riqueza.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-4 sm:px-8 py-4 sm:py-6 text-xs sm:text-base font-semibold group rounded-full max-w-full whitespace-normal h-auto leading-tight">
            Reduzir impostos da minha clínica
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {["Guia: Documentos para Equiparação Hospitalar", "Webinar: Transição Tributária 2026 para a Saúde", "Dicas de Gestão Impostos e Lucro"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 border border-border text-xs text-muted-foreground hover:border-accent/50 hover:text-accent transition-all"><Bookmark className="w-3 h-3" /> {t}</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionPlanejamentoTributario;
