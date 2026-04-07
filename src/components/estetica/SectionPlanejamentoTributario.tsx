import { ArrowRight, Calculator, Wrench, BarChart3, Rocket, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import img from "@/assets/estetica/planejamento-tributario.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionPlanejamentoTributario = () => {
  const handleCTA = () => openWhatsApp("Olá! Quero uma simulação comparativa Simples vs Lucro Presumido para minha clínica de estética.", "lp_estetica_tributario");

  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row-reverse items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
            <img src={img} alt="Planejamento tributário" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest">
              <Calculator className="w-4 h-4" /> Tributário
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">
              Planejamento tributário: Quando sair do Simples para o <span className="gradient-text">Lucro Presumido</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Para clínicas de estética, o ponto de inflexão geralmente ocorre quando o faturamento ultrapassa R$ 25k-30k mensais.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-5xl mx-auto mb-16">
          {[
            { icon: Calculator, title: "Faturamento acima de R$ 25k-30k/mês", desc: "No Simples (Anexo V) você começa pagando 15,5%. No Presumido, a carga fica em torno de 13,33% a 16,33% e permanece estável." },
            { icon: Calculator, title: "Impossibilidade do Fator R", desc: "Se sua folha é menor que 28% do faturamento, você cai no Anexo V (caro). Lucro Presumido torna-se mais barato imediatamente." },
            { icon: Calculator, title: "Equipe Terceirizada (Parceiros)", desc: "Com muitos profissionais parceiros (Lei do Salão-Parceiro), o Lucro Presumido protege melhor a margem do dono." },
            { icon: Calculator, title: "Estabilidade da Alíquota", desc: "No Simples, a alíquota sobe com o faturamento (pode chegar a 19%+). No Presumido, permanece fixa." },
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
          <div className="flex items-center gap-2 mb-6"><Wrench className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Arsenal Tributário Drastikos</h3></div>
          <div className="grid sm:grid-cols-2 gap-4">
            {["Simulador Simples vs Lucro Presumido: Compare cenários em minutos", "Guia do Fator R: Como calcular e otimizar sua folha", "Calendário de Obrigações Fiscais: Nunca perca um prazo", "Rede de Contadores Especializados em Estética"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="p-4 rounded-xl bg-muted/50 border border-border text-sm text-muted-foreground flex items-center gap-2 hover:border-accent/50 hover:text-accent transition-all duration-300"><ArrowRight className="w-4 h-4 text-accent flex-shrink-0" /> {t}</a>
            ))}
          </div>
        </div>

        <div className="max-w-5xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-6"><BarChart3 className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Simples Nacional vs. Lucro Presumido</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
              <thead><tr className="bg-accent/10"><th className="p-3 text-left font-semibold text-foreground">Critério</th><th className="p-3 text-left font-semibold text-foreground">Simples (Anexo V)</th><th className="p-3 text-left font-semibold text-accent">Lucro Presumido (Drastikos)</th></tr></thead>
              <tbody className="divide-y divide-border">
                {[
                  ["Alíquota Inicial", "15,5% (Pode chegar a 19%+)", "13,33% a 16,33% (Estável)"],
                  ["Comportamento", "Sobe com faturamento", "Permanece fixa"],
                  ["Folha de Pagamento", "Precisa de 28% para Anexo III", "Não interfere na alíquota"],
                  ["Complexidade", "Simples de gerir", "Exige contador especializado"],
                ].map(([c, a, b]) => (
                  <tr key={c} className="hover:bg-muted/30"><td className="p-3 text-muted-foreground">{c}</td><td className="p-3 text-muted-foreground">{a}</td><td className="p-3 text-foreground font-medium">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <div className="flex items-center gap-2 justify-center mb-4"><Rocket className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Da Economia ao Crescimento Sustentável</h3></div>
          <p className="text-muted-foreground mb-8 leading-relaxed">Enquanto você foca nos seus procedimentos, a Drastikos garante que sua carga tributária seja otimizada ao máximo.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-8 py-6 font-semibold group rounded-full">
            Simulação Simples vs Lucro Presumido
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {["Checklist: Documentos para trocar de regime tributário", "Webinar: Como reduzir impostos legalmente na estética", "Dicas de Carreira, Finanças e Sucesso na Estética"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 border border-border text-xs text-muted-foreground hover:border-accent/50 hover:text-accent transition-all"><Bookmark className="w-3 h-3" /> {t}</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionPlanejamentoTributario;
