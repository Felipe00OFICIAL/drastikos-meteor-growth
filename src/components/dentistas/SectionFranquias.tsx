import { ArrowRight, Building, Users, TrendingUp, Target, Wrench, BarChart3, Rocket, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import img from "@/assets/dentistas/franquias.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionFranquias = () => {
  const handleCTA = () => openWhatsApp("Olá! Estou pensando em abrir ou trabalhar numa franquia odontológica.", "lp_dentistas_franquias");
  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest"><Building className="w-4 h-4" /> Franquias</div>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">Melhores franquias odontológicas para <span className="gradient-text">trabalhar</span></h2>
            <p className="text-muted-foreground leading-relaxed">Para o dentista, estas 4 redes destacam-se pela solidez e modelo de negócio em 2026.</p>
          </div>
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0"><img src={img} alt="Franquias odontológicas" className="w-full h-full object-cover" loading="lazy" /></div>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-6 max-w-5xl mx-auto mb-16">
          {[
            { icon: Building, title: "OdontoCompany", desc: "A maior rede do mundo. Ideal para quem busca volume e diversidade de casos. Marketing agressivo garante agenda cheia." },
            { icon: Users, title: "Sorridents", desc: "Focada em democratizar o acesso à odontologia de qualidade. Suporte ao profissional e estrutura de centros de saúde." },
            { icon: TrendingUp, title: "Orthodontic", desc: "Referência em Ortodontia de alta rotatividade. Tecnologia de ponta para gestão e fidelização de pacientes." },
            { icon: Target, title: "Oral Sin", desc: "Referência em Implantes e Protocolos. Ticket médio elevado dentro de um modelo de franquia com vendas consultivas." },
          ].map((item) => (
            <div key={item.title} className="p-3 sm:p-6 rounded-xl sm:rounded-2xl border border-border bg-card hover:shadow-card transition-shadow"><div className="flex flex-col sm:flex-row items-start gap-2 sm:gap-4"><div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0"><item.icon className="w-5 h-5 text-accent" /></div><div><h3 className="font-serif font-bold text-sm sm:text-base text-foreground mb-1 sm:mb-2">{item.title}</h3><p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{item.desc}</p></div></div></div>
          ))}
        </div>
        <div className="max-w-5xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-6"><BarChart3 className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">Consultório Próprio vs. Modelo de Franquia</h3></div>
          <div className="overflow-x-auto"><table className="w-full text-xs sm:text-sm border border-border rounded-xl overflow-hidden"><thead><tr className="bg-accent/10"><th className="p-2 sm:p-3 text-left font-semibold text-foreground">Critério</th><th className="p-2 sm:p-3 text-left font-semibold text-foreground">Consultório Solo</th><th className="p-2 sm:p-3 text-left font-semibold text-accent">Franquia (Rede)</th></tr></thead><tbody className="divide-y divide-border">
            {[["Atração de Pacientes","Depende do seu marketing direto","Fluxo garantido pela marca nacional"],["Autonomia Clínica","Total (Você decide tudo)","Segue protocolos e padrões da rede"],["Custo de Montagem","Alto e sem padrão definido","Investimento guiado e otimizado"],["Foco do Dentista","Gestor, Marketer e Clínico","Foco maior na Execução e Vendas"]].map(([c,a,b])=>(<tr key={c} className="hover:bg-muted/30"><td className="p-2 sm:p-3 text-muted-foreground">{c}</td><td className="p-2 sm:p-3 text-muted-foreground">{a}</td><td className="p-2 sm:p-3 text-foreground font-medium">{b}</td></tr>))}
          </tbody></table></div>
        </div>
        <div className="max-w-3xl mx-auto text-center">
          <div className="flex items-center gap-2 justify-center mb-4"><Rocket className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">Da Operação ao Sucesso na Rede</h3></div>
          <p className="text-muted-foreground mb-8">Trabalhar numa franquia é um acelerador de carreira.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-4 sm:px-8 py-4 sm:py-6 text-xs sm:text-base font-semibold group rounded-full max-w-full whitespace-normal h-auto leading-tight">Consultoria sobre franquias odontológicas<ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" /></Button>
          <div className="flex flex-wrap justify-center gap-3 mt-8">{["Checklist: O que perguntar antes de assinar com uma franquia","Comparativo: Royalties e Taxas das Maiores Redes"].map((t)=>(<a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 border border-border text-xs text-muted-foreground hover:border-accent/50 hover:text-accent transition-all"><Bookmark className="w-3 h-3" /> {t}</a>))}</div>
        </div>
      </div>
    </section>
  );
};
export default SectionFranquias;
