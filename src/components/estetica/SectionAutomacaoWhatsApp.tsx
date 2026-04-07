import { ArrowRight, MessageSquare, Bot, Wrench, BarChart3, Rocket, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import img from "@/assets/estetica/automacao-whatsapp.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionAutomacaoWhatsApp = () => {
  const handleCTA = () => openWhatsApp("Olá! Quero um modelo de fluxo (template) para meu primeiro chatbot de estética.", "lp_estetica_automacao");

  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
            <img src={img} alt="Automação de WhatsApp" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest">
              <Bot className="w-4 h-4" /> Automação
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">
              Automação de vendas no <span className="gradient-text">WhatsApp</span> para clínicas de estética
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Automatize suas vendas para faturar enquanto está em atendimento ou descansando.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-6 max-w-5xl mx-auto mb-16">
          {[
            { title: "Nível 1: Respostas Rápidas", desc: "Saudação automática + atalhos para informações sobre protocolos, preços e preparo pré-procedimento em 1 segundo." },
            { title: "Nível 2: Chatbots de Triagem", desc: "Typebot/ManyChat qualifica o lead com perguntas automáticas antes de você abrir a conversa." },
            { title: "Nível 3: CRM + Agenda", desc: "Bot consulta agenda em tempo real, oferece horários e envia link de pagamento da taxa de avaliação." },
          ].map((item) => (
            <div key={item.title} className="p-6 rounded-2xl border border-border bg-card hover:shadow-card transition-shadow">
              <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="max-w-5xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-6"><Wrench className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Arsenal Drastikos de Ferramentas 2026</h3></div>
          <div className="grid sm:grid-cols-2 gap-4">
            {["Typebot (Open Source): Fluxos de conversa visuais e modernos", "Z-API / WPPConnect: Integre WhatsApp com qualquer software", "Zapier / Make: Conecte formulário do Instagram ao WhatsApp", "Scripts de Recuperação de Carrinho: Mensagem para quem parou no meio do agendamento"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="p-4 rounded-xl bg-muted/50 border border-border text-sm text-muted-foreground flex items-center gap-2 hover:border-accent/50 hover:text-accent transition-all duration-300"><ArrowRight className="w-4 h-4 text-accent flex-shrink-0" /> {t}</a>
            ))}
          </div>
        </div>

        <div className="max-w-5xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-6"><BarChart3 className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Atendimento Manual vs. Automação</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
              <thead><tr className="bg-accent/10"><th className="p-3 text-left font-semibold text-foreground">Critério</th><th className="p-3 text-left font-semibold text-foreground">100% Humano</th><th className="p-3 text-left font-semibold text-accent">Automação (Drastikos)</th></tr></thead>
              <tbody className="divide-y divide-border">
                {[
                  ["Tempo de Resposta", "Lento (Depende da demanda)", "Instantâneo (24h por dia)"],
                  ["Escalabilidade", "Limitada (Exige mais funcionários)", "Infinita (100 pessoas ao mesmo tempo)"],
                  ["Qualificação do Lead", "Feita durante a conversa", "Pronta antes do humano intervir"],
                  ["Taxa de Conversão", "Perde leads por demora", "Retém o lead no momento da compra"],
                ].map(([c, a, b]) => (
                  <tr key={c} className="hover:bg-muted/30"><td className="p-3 text-muted-foreground">{c}</td><td className="p-3 text-muted-foreground">{a}</td><td className="p-3 text-foreground font-medium">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <div className="flex items-center gap-2 justify-center mb-4"><Rocket className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Do Primeiro "Oi" ao Agendamento Confirmado</h3></div>
          <p className="text-muted-foreground mb-8 leading-relaxed">Enquanto o sistema qualifica leads, a Drastikos garante que sua marca seja a mais eficiente e profissional do mercado.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-8 py-6 font-semibold group rounded-full">
            Modelo de fluxo para chatbot
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {["Checklist: 5 mensagens que todo bot de clínica deve ter", "Webinar: Como vender pacotes High Ticket pelo WhatsApp", "Dicas de Carreira, Tecnologia e Sucesso na Estética"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 border border-border text-xs text-muted-foreground hover:border-accent/50 hover:text-accent transition-all"><Bookmark className="w-3 h-3" /> {t}</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionAutomacaoWhatsApp;
