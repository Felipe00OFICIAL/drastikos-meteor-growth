import { ArrowRight, GraduationCap, DollarSign, RefreshCw, Sparkles, Wrench, BarChart3, Rocket, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import img from "@/assets/dentistas/pos-hof.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionPosHOF = () => {
  const handleCTA = () => openWhatsApp("Olá! Quero planejar minha transição para a HOF com marketing premium.", "lp_dentistas_hof");
  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0"><img src={img} alt="Harmonização Orofacial" className="w-full h-full object-cover" loading="lazy" /></div>
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest"><GraduationCap className="w-4 h-4" /> Pós-graduação</div>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">Pós-graduação em Harmonização Orofacial <span className="gradient-text">(HOF)</span></h2>
            <p className="text-muted-foreground leading-relaxed">Em 2026, a HOF deixou de ser "moda" para se tornar um pilar essencial da reabilitação oral.</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-6 max-w-5xl mx-auto mb-16">
          {[
            { icon: DollarSign, title: "Ticket Médio Elevado", desc: "Uma sessão de HOF pode faturar o equivalente a 10 restaurações simples. Alta percepção de valor." },
            { icon: RefreshCw, title: "Recorrência Garantida", desc: "Toxina botulínica e preenchedores exigem manutenção a cada 4 ou 6 meses. \"Aluguel\" positivo para seu fluxo de caixa." },
            { icon: Sparkles, title: "Diferenciação Estética", desc: "O dentista que domina a face entrega um sorriso muito mais harmônico. Você molda a \"moldura\" do rosto do paciente." },
            { icon: GraduationCap, title: "Baixo Custo de Estrutura", desc: "Para fazer HOF, não precisa de grandes equipamentos. Seu maior investimento é o conhecimento técnico e os insumos." },
          ].map((item) => (
            <div key={item.title} className="p-3 sm:p-6 rounded-xl sm:rounded-2xl border border-border bg-card hover:shadow-card transition-shadow"><div className="flex flex-col sm:flex-row items-start gap-2 sm:gap-4"><div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0"><item.icon className="w-5 h-5 text-accent" /></div><div><h3 className="font-serif font-bold text-sm sm:text-base text-foreground mb-1 sm:mb-2">{item.title}</h3><p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{item.desc}</p></div></div></div>
          ))}
        </div>
        <div className="max-w-5xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-6"><BarChart3 className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">Reabilitação vs. Harmonização Orofacial</h3></div>
          <div className="overflow-x-auto"><table className="w-full text-xs sm:text-sm border border-border rounded-xl overflow-hidden"><thead><tr className="bg-accent/10"><th className="p-2 sm:p-3 text-left font-semibold text-foreground">Critério</th><th className="p-2 sm:p-3 text-left font-semibold text-foreground">Clínica Geral</th><th className="p-2 sm:p-3 text-left font-semibold text-accent">HOF (Drastikos)</th></tr></thead><tbody className="divide-y divide-border">
            {[["Tempo de Execução","Médio a Longo (Várias sessões)","Curto (Resultados imediatos)"],["Margem de Lucro","Média (Depende de laboratório)","Alta (Focada na sua mão de obra)"],["Relacionamento","Reativo (Paciente busca pela dor)","Proativo (Paciente busca pela autoestima)"],["Papel do Marketing","Informativo","Aspiracional e de Autoridade Visual"]].map(([c,a,b])=>(<tr key={c} className="hover:bg-muted/30"><td className="p-2 sm:p-3 text-muted-foreground">{c}</td><td className="p-2 sm:p-3 text-muted-foreground">{a}</td><td className="p-2 sm:p-3 text-foreground font-medium">{b}</td></tr>))}
          </tbody></table></div>
        </div>
        <div className="max-w-3xl mx-auto text-center">
          <div className="flex items-center gap-2 justify-center mb-4"><Rocket className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">Do Mocho à Gestão da Face</h3></div>
          <p className="text-muted-foreground mb-8">A HOF é a porta de entrada para a odontologia do futuro.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-4 sm:px-8 py-4 sm:py-6 text-xs sm:text-base font-semibold group rounded-full max-w-full whitespace-normal h-auto leading-tight">Planejar minha transição para HOF<ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" /></Button>
          <div className="flex flex-wrap justify-center gap-3 mt-8">{["Guia: Como cobrar pela Consulta de Planejamento Facial"].map((t)=>(<a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 border border-border text-xs text-muted-foreground hover:border-accent/50 hover:text-accent transition-all"><Bookmark className="w-3 h-3" /> {t}</a>))}</div>
        </div>
      </div>
    </section>
  );
};
export default SectionPosHOF;
