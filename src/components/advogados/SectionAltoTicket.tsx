import { ArrowRight, Crown, Target, Sparkles, UserCheck, Wrench, BarChart3, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import img from "@/assets/advogados/alto-ticket.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionAltoTicket = () => {
  const handleCTA = () => openWhatsApp("Olá! Quero transitar para atendimento particular de alto ticket.", "lp_advogados_alto_ticket");

  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest">
              <Crown className="w-4 h-4" /> Alto Ticket
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">
              Como atrair clientes de <span className="gradient-text">alto ticket</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">Atrair o cliente particular de alto poder aquisitivo exige uma mudança radical de posicionamento.</p>
          </div>
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
            <img src={img} alt="Clientes de alto ticket" className="w-full h-full object-cover" loading="lazy" />
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-6 max-w-5xl mx-auto mb-16">
          {[
            { icon: Target, title: "Especialização Extrema", desc: "O advogado \"faz-tudo\" é commodity. O especialista em um problema complexo é uma joia rara." },
            { icon: Sparkles, title: "Autoridade Visual e Narrativa", desc: "Seu Instagram e site devem transparecer o rigor técnico que seu cliente frequenta." },
            { icon: UserCheck, title: "Experiência Concierge", desc: "O cliente de alto ticket compra tempo, conveniência e acesso. Atendimento impecável e personalizado." },
          ].map((item) => (
            <div key={item.title} className="p-3 sm:p-6 rounded-xl sm:rounded-2xl border border-border bg-card hover:shadow-card transition-shadow text-center">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mx-auto mb-4"><item.icon className="w-6 h-6 text-accent" /></div>
              <h3 className="font-serif font-bold text-sm sm:text-base text-foreground mb-1 sm:mb-2">{item.title}</h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="max-w-5xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-6"><Wrench className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">Ferramentas de Posicionamento Drastikos</h3></div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {["Google Ads: Palavras-Chave de Intenção", "Branding de Luxo: Identidade Visual Minimalista", "Análise de Funil de Elite: Qualificar o lead", "Script de Venda Consultiva: Valor antes do preço"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="p-3 sm:p-4 rounded-xl bg-muted/50 border border-border text-xs sm:text-sm text-muted-foreground flex items-center gap-2 hover:border-accent/50 hover:text-accent transition-all duration-300"><ArrowRight className="w-4 h-4 text-accent flex-shrink-0" /> {t}</a>
            ))}
          </div>
        </div>

        <div className="max-w-5xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-6"><BarChart3 className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">Volume de Massa vs. Alto Ticket</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm border border-border rounded-xl overflow-hidden">
              <thead><tr className="bg-accent/10"><th className="p-2 sm:p-3 text-left font-semibold text-foreground">Critério</th><th className="p-2 sm:p-3 text-left font-semibold text-foreground">Massa</th><th className="p-2 sm:p-3 text-left font-semibold text-accent">Elite (Particular)</th></tr></thead>
              <tbody className="divide-y divide-border">
                {[["Público", "Busca o mais barato", "Busca o melhor resultado"], ["Tempo", "Escravo da agenda", "Dono da agenda"], ["Marketing", "Focado em dicas genéricas", "Focado em Insights Estratégicos"], ["Margem de Lucro", "Baixa (Gera cansaço)", "Alta (Gera liberdade)"]].map(([c, a, b]) => (
                  <tr key={c} className="hover:bg-muted/30"><td className="p-2 sm:p-3 text-muted-foreground">{c}</td><td className="p-2 sm:p-3 text-muted-foreground">{a}</td><td className="p-2 sm:p-3 text-foreground font-medium">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <div className="flex items-center gap-2 justify-center mb-4"><Rocket className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">Do Faturamento Estagnado à Liberdade</h3></div>
          <p className="text-muted-foreground mb-8 leading-relaxed">O segredo não é trabalhar mais, é ser melhor remunerado por cada hora. A Drastikos constrói a narrativa de autoridade.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-4 sm:px-8 py-4 sm:py-6 text-xs sm:text-base font-semibold group rounded-full max-w-full whitespace-normal h-auto leading-tight">
            Transitar para alto ticket particular
            <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default SectionAltoTicket;
