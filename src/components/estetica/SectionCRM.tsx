import { ArrowRight, RefreshCw, MessageSquare, Wrench, BarChart3, Rocket, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import img from "@/assets/estetica/crm.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionCRM = () => {
  const handleCTA = () => openWhatsApp("Olá! Quero ajuda para configurar meu primeiro fluxo de mensagens automáticas de CRM.", "lp_estetica_crm");

  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row-reverse items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
            <img src={img} alt="CRM para estética" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest">
              <RefreshCw className="w-4 h-4" /> Retenção
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">
              CRM para estética: Como recuperar <span className="gradient-text">clientes que sumiram</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Um CRM bem alimentado é o seguro desemprego de qualquer esteticista. Recupere clientes inativos com estratégia.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-5xl mx-auto mb-16">
          {[
            { icon: RefreshCw, title: "Segmentação por Tempo", desc: "30 dias: lembrete de manutenção. 60 dias: oferta de novo protocolo. 90+ dias: campanha 'Sentimos sua falta' com benefício exclusivo." },
            { icon: MessageSquare, title: "Abordagem Não-Vendedora", desc: "Personalização total: 'Notei que faz 3 meses que cuidamos da sua pele com o Lavieen. Como está o viço hoje?'" },
            { icon: RefreshCw, title: "Gatilho da Novidade", desc: "Dispare novidades apenas para quem já fez algo similar. Se fez corporal, avise sobre o novo ultrassom." },
            { icon: MessageSquare, title: "Automação de Aniversário", desc: "Não mande apenas 'Parabéns'. Mande um presente real: máscara de hidratação cortesia ao agendar no mês." },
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
          <div className="flex items-center gap-2 mb-6"><Wrench className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Softwares Recomendados 2026</h3></div>
          <div className="grid sm:grid-cols-2 gap-4">
            {["Trinks / Avec: Marketing inteligente que detecta clientes sumidos", "ClinicCorp: Controle de planos de tratamento e CRM de vendas", "Z-API + Google Sheets: Solução personalizada via WhatsApp automático", "Bitrix24 (Gratuito): CRM robusto para equipe de vendas"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="p-4 rounded-xl bg-muted/50 border border-border text-sm text-muted-foreground flex items-center gap-2 hover:border-accent/50 hover:text-accent transition-all duration-300"><ArrowRight className="w-4 h-4 text-accent flex-shrink-0" /> {t}</a>
            ))}
          </div>
        </div>

        <div className="max-w-5xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-6"><BarChart3 className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Aquisição vs. Retenção via CRM</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
              <thead><tr className="bg-accent/10"><th className="p-3 text-left font-semibold text-foreground">Critério</th><th className="p-3 text-left font-semibold text-foreground">Novos Clientes</th><th className="p-3 text-left font-semibold text-accent">CRM (Drastikos)</th></tr></thead>
              <tbody className="divide-y divide-border">
                {[
                  ["Custo (CAC)", "Alto (Pagamento de Anúncios)", "Quase Zero (Base própria)"],
                  ["Confiança", "Precisa ser construída do zero", "Já existe (Conhece seu trabalho)"],
                  ["Tempo de Fechamento", "Mais lento (Muitas dúvidas)", "Rápido (Direto ao agendamento)"],
                  ["Papel do Marketing", "Arquiteto de Visibilidade", "Estrategista de Fidelização e LTV"],
                ].map(([c, a, b]) => (
                  <tr key={c} className="hover:bg-muted/30"><td className="p-3 text-muted-foreground">{c}</td><td className="p-3 text-muted-foreground">{a}</td><td className="p-3 text-foreground font-medium">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <div className="flex items-center gap-2 justify-center mb-4"><Rocket className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Do Banco de Dados à Agenda Lotada</h3></div>
          <p className="text-muted-foreground mb-8 leading-relaxed">Enquanto você entrega resultados na cabine, a Drastikos garante que sua comunicação pós-venda seja impecável.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-8 py-6 font-semibold group rounded-full">
            Configurar fluxo de mensagens automáticas
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {["Checklist: O que perguntar ao cliente no pós-venda (24h depois)", "Webinar: Como vender novos pacotes para quem já é cliente", "Dicas de Carreira, Tecnologia e Sucesso na Estética"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 border border-border text-xs text-muted-foreground hover:border-accent/50 hover:text-accent transition-all"><Bookmark className="w-3 h-3" /> {t}</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionCRM;
