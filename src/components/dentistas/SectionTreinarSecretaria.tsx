import { ArrowRight, HeadphonesIcon, Clock, MessageCircle, CalendarCheck, Wrench, BarChart3, Rocket, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import img from "@/assets/dentistas/treinar-secretaria.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionTreinarSecretaria = () => {
  const handleCTA = () => openWhatsApp("Olá! Quero transformar minha secretária em uma máquina de fechar orçamentos.", "lp_dentistas_secretaria");

  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        {/* Image LEFT, Text RIGHT */}
        <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
            <img src={img} alt="Secretária treinada para vendas odontológicas" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest">
              <HeadphonesIcon className="w-4 h-4" /> Vendas
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">
              Como treinar secretária para vender tratamentos de <span className="gradient-text">alto valor</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">Vender protocolos e facetas exige que a secretária saia do modo "informativo" e entre no modo "consultivo".</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-6 max-w-5xl mx-auto mb-16">
          {[
            { icon: Clock, title: "A Regra dos 5 Minutos (Agilidade)", desc: "Em 2026, quem responde primeiro, ganha o paciente. Leads de alto valor têm pressa. O atendimento deve ser quase instantâneo." },
            { icon: MessageCircle, title: "Troca de Preço por Valor", desc: "A resposta nunca deve ser apenas o número. Ela deve ancorar o valor: \"O Dr. é especialista em reabilitações complexas...\"" },
            { icon: HeadphonesIcon, title: "Investigação de Necessidade (Spin Selling)", desc: "Treine-a para fazer perguntas antes de dar respostas. \"Há quanto tempo você busca essa transformação?\"" },
            { icon: CalendarCheck, title: "Agendamento com Compromisso", desc: "Evite o \"Vou ver e te aviso\". Ofereça duas opções de horários e ressalte a exclusividade da agenda." },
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
          <div className="flex items-center gap-2 mb-6"><Wrench className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">Ferramentas de Performance para a Recepção</h3></div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {["Scripts de Contorno de Objeções: como lidar com 'tá caro'", "CRM de Vendas Pipedrive RD Station para Dentistas", "WhatsApp Business API: Automações que humanizam o primeiro contato", "Manual de Etiqueta e Postura para Recepção Odontológica"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="p-3 sm:p-4 rounded-xl bg-muted/50 border border-border text-xs sm:text-sm text-muted-foreground flex items-center gap-2 hover:border-accent/50 hover:text-accent transition-all duration-300"><ArrowRight className="w-4 h-4 text-accent flex-shrink-0" /> {t}</a>
            ))}
          </div>
        </div>

        <div className="max-w-5xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-6"><BarChart3 className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">Recepcionista "Anotadora" vs. Gerente de Vendas</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm border border-border rounded-xl overflow-hidden">
              <thead><tr className="bg-accent/10"><th className="p-2 sm:p-3 text-left font-semibold text-foreground">Critério</th><th className="p-2 sm:p-3 text-left font-semibold text-foreground">Recepcionista Tradicional</th><th className="p-2 sm:p-3 text-left font-semibold text-accent">Gerente de Vendas Drastikos</th></tr></thead>
              <tbody className="divide-y divide-border">
                {[
                  ["Foco no WhatsApp", "Responde apenas o que foi perguntado", "Conduz a conversa para o agendamento"],
                  ["Lidando com Preço", "Passa o valor e espera decidir", "Explica o diferencial antes do investimento"],
                  ["Follow-up", "Não faz. Espera ligar de volta", "Acompanhamento ativo de orçamentos abertos"],
                  ["Impacto no Lucro", "É um custo fixo para a clínica", "É a maior geradora de receita"],
                ].map(([c, a, b]) => (
                  <tr key={c} className="hover:bg-muted/30"><td className="p-2 sm:p-3 text-muted-foreground">{c}</td><td className="p-2 sm:p-3 text-muted-foreground">{a}</td><td className="p-2 sm:p-3 text-foreground font-medium">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <div className="flex items-center gap-2 justify-center mb-4"><Rocket className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">Da Recepção ao Fechamento de Ouro</h3></div>
          <p className="text-muted-foreground mb-8 leading-relaxed">Uma secretária bem treinada é o braço direito do dentista de sucesso.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-4 sm:px-8 py-4 sm:py-6 text-xs sm:text-base font-semibold group rounded-full max-w-full whitespace-normal h-auto leading-tight">
            Transformar minha secretária em vendedora de elite
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {["Checklist: Auditoria de Atendimento no WhatsApp", "Guia: Como bonificar sua equipe por metas batidas", "Dicas de Liderança e Gestão Odontológica"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 border border-border text-xs text-muted-foreground hover:border-accent/50 hover:text-accent transition-all"><Bookmark className="w-3 h-3" /> {t}</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionTreinarSecretaria;
