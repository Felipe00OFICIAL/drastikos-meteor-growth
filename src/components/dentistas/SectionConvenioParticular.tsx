import { ArrowRight, Sparkles, Target, MessageSquare, RefreshCw, Wrench, BarChart3, Rocket, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import img from "@/assets/dentistas/convenio-particular.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionConvenioParticular = () => {
  const handleCTA = () => openWhatsApp("Olá! Quero migrar do convênio para o atendimento particular com estratégia.", "lp_dentistas_convenio");

  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        {/* Text LEFT, Image RIGHT */}
        <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest">
              <RefreshCw className="w-4 h-4" /> Transição
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">
              Como migrar do convênio para o atendimento <span className="gradient-text">particular</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">Você não "desliga" o convênio de um dia para o outro; você constrói a base particular primeiro.</p>
          </div>
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
            <img src={img} alt="Clínica odontológica particular premium" className="w-full h-full object-cover" loading="lazy" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-6 max-w-5xl mx-auto mb-16">
          {[
            { icon: Sparkles, title: "Diferenciação de Valor (O \"Uau\")", desc: "O paciente particular paga pela experiência. Invista em mimos, pontualidade britânica, tecnologia e um ambiente premium." },
            { icon: Target, title: "Especialização e Nicho", desc: "Foque o marketing particular em áreas de alto ticket (Implantes, Estética, Ortodontia Digital) onde a percepção de valor é maior." },
            { icon: MessageSquare, title: "Comunicando a Mudança", desc: "Não diga \"não atendo mais\". Diga \"agora focamos em um modelo personalizado e exclusivo\". Ofereça o recibo para reembolso." },
            { icon: RefreshCw, title: "O Poder do Reembolso", desc: "Em 2026, educar o paciente sobre o reembolso assistido é a chave. Ele continua usando o benefício mas você recebe o valor particular." },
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
          <div className="flex items-center gap-2 mb-6"><Wrench className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">Ferramentas de Reposicionamento Drastikos</h3></div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {["Calculadora de Lucratividade Particular vs Convênio Odontológico", "Guia de Reembolso para Pacientes Odontológicos WhatsApp", "Script de Conversão Secretária: clínica agora é particular", "Análise de Persona de Alto Ticket Odontológico"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="p-3 sm:p-4 rounded-xl bg-muted/50 border border-border text-xs sm:text-sm text-muted-foreground flex items-center gap-2 hover:border-accent/50 hover:text-accent transition-all duration-300"><ArrowRight className="w-4 h-4 text-accent flex-shrink-0" /> {t}</a>
            ))}
          </div>
        </div>

        <div className="max-w-5xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-6"><BarChart3 className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">Modelo de Volume (Convênio) vs. Modelo de Valor (Particular)</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm border border-border rounded-xl overflow-hidden">
              <thead><tr className="bg-accent/10"><th className="p-2 sm:p-3 text-left font-semibold text-foreground">Critério</th><th className="p-2 sm:p-3 text-left font-semibold text-foreground">Convênio</th><th className="p-2 sm:p-3 text-left font-semibold text-accent">Particular (Drastikos)</th></tr></thead>
              <tbody className="divide-y divide-border">
                {[
                  ["Tempo por Paciente", "15 a 20 minutos (Pressa)", "60 a 90 minutos (Atenção e Cuidado)"],
                  ["Margem de Lucro", "Baixa (Depende de escala extrema)", "Alta (Focada em ticket médio elevado)"],
                  ["Materiais e Tecnologia", "Limitados pelo custo da guia", "O que há de melhor para o resultado"],
                  ["Papel do Marketing", "Quase nulo (O convênio \"manda\" o lead)", "Vital (Constrói o desejo e a autoridade)"],
                ].map(([c, a, b]) => (
                  <tr key={c} className="hover:bg-muted/30"><td className="p-2 sm:p-3 text-muted-foreground">{c}</td><td className="p-2 sm:p-3 text-muted-foreground">{a}</td><td className="p-2 sm:p-3 text-foreground font-medium">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <div className="flex items-center gap-2 justify-center mb-4"><Rocket className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">Da Escravidão das Guias à Liberdade da Agenda</h3></div>
          <p className="text-muted-foreground mb-8 leading-relaxed">Sair do convênio é o ato de coragem que define o futuro da sua clínica.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-4 sm:px-8 py-4 sm:py-6 text-xs sm:text-base font-semibold group rounded-full max-w-full whitespace-normal h-auto leading-tight">
            Desligar os convênios e lotar minha agenda
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {["Checklist: O que mudar na clínica para o público High-Ticket", "Webinar: Como vender planos de tratamento sem convênio", "Dicas de Posicionamento e Marketing Digital"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 border border-border text-xs text-muted-foreground hover:border-accent/50 hover:text-accent transition-all"><Bookmark className="w-3 h-3" /> {t}</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionConvenioParticular;
