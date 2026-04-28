import { ArrowRight, Building2, Award, FileText, BookOpen, Wrench, BarChart3, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import { googleSearchUrl } from "@/lib/google-search";
import img from "@/assets/advogados/sucessao.png";

const SectionSucessao = () => {
  const handleCTA = () => openWhatsApp("Olá! Quero planejar a perenidade do meu escritório.", "lp_advogados_sucessao");
  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row-reverse items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="flex-1 text-center lg:text-right">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest"><Building2 className="w-4 h-4"/> Sucessão</div>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">Sucessão em escritório de <span className="gradient-text">advocacia</span></h2>
            <p className="text-muted-foreground leading-relaxed">A sucessão jurídica é um processo de governança que exige planejamento.</p>
          </div>
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
            <img src={img} alt="Sucessão em escritório de advocacia" className="w-full h-full object-cover" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-6 max-w-5xl mx-auto mb-16">
          {[{icon:Building2,title:"Institucionalização da Marca",desc:"O marketing deve focar na \"Banca X\", não no \"Dr. Fundador\". Transfira a autoridade para a estrutura."},{icon:Award,title:"Plano de Carreira",desc:"Regras claras de como um associado se torna sócio de capital. Retenção de talentos."},{icon:FileText,title:"Acordo Buy-Sell",desc:"Prevê saída de sócios, valuation e critérios de sucessão em caso de morte ou aposentadoria."},{icon:BookOpen,title:"Gestão do Conhecimento",desc:"Repositório digital de teses e carteira de clientes para que o capital intelectual não saia com o fundador."}].map(i=>(
            <div key={i.title} className="p-3 sm:p-6 rounded-xl sm:rounded-2xl border border-border bg-card hover:shadow-card transition-shadow"><div className="flex flex-col sm:flex-row items-start gap-2 sm:gap-4"><div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0"><i.icon className="w-4 h-4 sm:w-5 sm:h-5 text-accent"/></div><div><h3 className="font-serif font-bold text-sm sm:text-base text-foreground mb-1 sm:mb-2">{i.title}</h3><p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{i.desc}</p></div></div></div>
          ))}
        </div>
        <div className="max-w-5xl mx-auto mb-16"><div className="flex items-center gap-2 mb-6"><Wrench className="w-5 h-5 text-accent"/><h3 className="font-serif text-xl font-bold text-foreground">Ferramentas de Governança</h3></div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">{["Modelos de Acordo de Quotistas","Software de CRM: Histórico de relacionamentos","Consultoria de Valuation Jurídico","Guia Drastikos de Branding Institucional"].map(t=>(<a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="p-3 sm:p-4 rounded-xl bg-muted/50 border border-border text-xs sm:text-sm text-muted-foreground flex items-center gap-2 hover:border-accent/50 hover:text-accent transition-all duration-300"><ArrowRight className="w-4 h-4 text-accent flex-shrink-0"/> {t}</a>))}</div>
        </div>
        <div className="max-w-5xl mx-auto mb-16"><div className="flex items-center gap-2 mb-6"><BarChart3 className="w-5 h-5 text-accent"/><h3 className="font-serif text-xl font-bold text-foreground">Centralizado vs. Institucionalizado</h3></div>
          <div className="overflow-x-auto"><table className="w-full text-xs sm:text-sm border border-border rounded-xl overflow-hidden"><thead><tr className="bg-accent/10"><th className="p-2 sm:p-3 text-left font-semibold text-foreground">Critério</th><th className="p-2 sm:p-3 text-left font-semibold text-foreground">Centralizado (Risco)</th><th className="p-2 sm:p-3 text-left font-semibold text-accent">Institucionalizado</th></tr></thead><tbody className="divide-y divide-border">{[["Dependência","Se o fundador parar, faturamento cai","Estrutura opera de forma autônoma"],["Clientes","Baseada apenas no networking","Marca, SEO e autoridade digital"],["Valor de Venda","Baixo (O valor é a pessoa)","Alto (O valor é o sistema)"],["Sucessão","Traumática e conflituosa","Planejada e meritocrática"]].map(([c,a,b])=>(<tr key={c} className="hover:bg-muted/30"><td className="p-2 sm:p-3 text-muted-foreground">{c}</td><td className="p-2 sm:p-3 text-muted-foreground">{a}</td><td className="p-2 sm:p-3 text-foreground font-medium">{b}</td></tr>))}</tbody></table></div>
        </div>
        <div className="max-w-3xl mx-auto text-center">
          <div className="flex items-center gap-2 justify-center mb-4"><Rocket className="w-5 h-5 text-accent"/><h3 className="font-serif text-xl font-bold text-foreground">Do Nome Próprio à Instituição</h3></div>
          <p className="text-muted-foreground mb-8">Um grande advogado ganha causas; um grande gestor constrói instituições.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-4 sm:px-8 py-4 sm:py-6 text-xs sm:text-base font-semibold group rounded-full max-w-full whitespace-normal h-auto leading-tight">Planejar a perenidade do escritório<ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0 group-hover:translate-x-1 transition-transform"/></Button>
        </div>
      </div>
    </section>
  );
};
export default SectionSucessao;
