import { ArrowRight, AlertTriangle, ShieldCheck, RotateCcw, BookOpen, Wrench, BarChart3, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import img from "@/assets/advogados/dano-moral.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionDanoMoral = () => {
  const handleCTA = () => openWhatsApp("Olá! Quero lotar minha pauta com casos de negativação indevida.", "lp_advogados_dano_moral");

  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest">
              <AlertTriangle className="w-4 h-4" /> Consumidor
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">
              Dano moral negativação indevida <span className="gradient-text">modelo</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">Para uma petição que garanta a liminar e o dano moral, não esqueça destes 4 pilares.</p>
          </div>
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
            <img src={img} alt="Dano moral negativação indevida" className="w-full h-full object-cover" loading="lazy" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-6 max-w-5xl mx-auto mb-16">
          {[
            { icon: ShieldCheck, title: "Dano Moral In Re Ipsa", desc: "Jurisprudência do STJ dispensa a prova do sofrimento; o fato da negativação injusta já gera o dever de indenizar." },
            { icon: AlertTriangle, title: "Tutela de Urgência", desc: "Peça a baixa imediata nos órgãos de proteção ao crédito sob pena de multa diária (astreintes)." },
            { icon: RotateCcw, title: "Inversão do Ônus da Prova", desc: "Art. 6º, VIII do CDC. Cabe à empresa provar que a dívida existe e é legítima." },
            { icon: BookOpen, title: "Súmula 385 do STJ", desc: "Se o cliente já tiver outras negativações legítimas, perde o direito ao dano moral." },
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
          <div className="flex items-center gap-2 mb-6"><Wrench className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">Modelos e Ferramentas de Apoio</h3></div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {["Consulta Serasa/SPC: Extrato do Consumidor", "Jurisprudência STJ: Decisões sobre Dano Moral", "Consumidor.gov: Provar tentativa de solução amigável", "Calculadora de Indenização: Média dos Tribunais"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="p-3 sm:p-4 rounded-xl bg-muted/50 border border-border text-xs sm:text-sm text-muted-foreground flex items-center gap-2 hover:border-accent/50 hover:text-accent transition-all duration-300"><ArrowRight className="w-4 h-4 text-accent flex-shrink-0" /> {t}</a>
            ))}
          </div>
        </div>

        <div className="max-w-5xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-6"><BarChart3 className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">"Advogado do Nome Sujo" vs. Especialista</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm border border-border rounded-xl overflow-hidden">
              <thead><tr className="bg-accent/10"><th className="p-2 sm:p-3 text-left font-semibold text-foreground">Critério</th><th className="p-2 sm:p-3 text-left font-semibold text-foreground">Volume (Panfletagem)</th><th className="p-2 sm:p-3 text-left font-semibold text-accent">Estratégia Drastikos</th></tr></thead>
              <tbody className="divide-y divide-border">
                {[["Atração de Cliente", "Espera o cliente aparecer", "Google Ads focado em 'Nome sujo indevidamente'"], ["Ticket Médio", "Aceita qualquer caso", "Filtra casos de alto potencial"], ["Atendimento", "Manual e demorado", "Landing Page com triagem automática"], ["Percepção", "\"Aquele que limpa o nome\"", "\"O especialista que protege seu crédito\""]].map(([c, a, b]) => (
                  <tr key={c} className="hover:bg-muted/30"><td className="p-2 sm:p-3 text-muted-foreground">{c}</td><td className="p-2 sm:p-3 text-muted-foreground">{a}</td><td className="p-2 sm:p-3 text-foreground font-medium">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <div className="flex items-center gap-2 justify-center mb-4"><Rocket className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">Do Nome Sujo à Indenização Paga</h3></div>
          <p className="text-muted-foreground mb-8 leading-relaxed">Quando um consumidor descobrir que foi negativado injustamente, o seu escritório será a primeira solução no celular.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-4 sm:px-8 py-4 sm:py-6 text-xs sm:text-base font-semibold group rounded-full max-w-full whitespace-normal h-auto leading-tight">
            Lotar minha pauta com casos de negativação
            <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default SectionDanoMoral;
