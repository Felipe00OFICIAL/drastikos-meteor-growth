import { ArrowRight, Crown, MessageSquare, Gift, Lock, BarChart3, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import img from "@/assets/nutricionistas/high-ticket.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionHighTicket = () => {
  const handleCTA = () => openWhatsApp("Olá! Quero desenhar o escopo e preço do meu primeiro programa High Ticket de nutrição.", "lp_nutri_highticket");

  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
            <img src={img} alt="High Ticket nutrição" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest">
              <Crown className="w-4 h-4" /> High Ticket
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">
              Como criar um programa de acompanhamento <span className="gradient-text">High Ticket</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              De R$ 2.000 a R$ 8.000 por 3 a 6 meses. Venda o resultado final, não a consulta. O paciente compra o destino, não a viagem.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-5xl mx-auto mb-16">
          {[
            { icon: Crown, title: "Promessa Inabalável", desc: "'Protocolo de Remissão da Resistência à Insulina' ou 'Definição Máxima para Atletas Amadores'. Quanto mais específico, maior o valor." },
            { icon: MessageSquare, title: "Acesso e Proximidade", desc: "Suporte via WhatsApp direto, check-ins quinzenais de 15 min e ajustes dinâmicos na dieta. O paciente paga para não ter dúvidas." },
            { icon: Gift, title: "Entregáveis Exclusivos", desc: "Guia de Suplementação, Lista de Compras Gourmet, vídeos sobre mentalidade e parcerias com Personal Trainers e Chefs." },
            { icon: Lock, title: "Escassez por Diagnóstico", desc: "Sessão Estratégica de R$ 300 (filtro) para avaliar comprometimento. É o paciente que precisa provar que merece estar." },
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
          <div className="flex items-center gap-2 mb-6"><BarChart3 className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Consulta Isolada vs. Programa High Ticket</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
              <thead><tr className="bg-accent/10"><th className="p-3 text-left font-semibold text-foreground">Critério</th><th className="p-3 text-left font-semibold text-foreground">Venda de Consultas</th><th className="p-3 text-left font-semibold text-accent">Programa High Ticket (Drastikos)</th></tr></thead>
              <tbody className="divide-y divide-border">
                {[
                  ["Foco do Paciente", "Preço e 'Folha de Dieta'", "Resultado e Experiência Completa"],
                  ["Previsibilidade", "Baixa (Depende de novos agendamentos)", "Alta (Contratos de 3 a 6 meses à vista)"],
                  ["Adesão ao Plano", "Baixa (Some após 30 dias)", "Altíssima (Monitoramento constante)"],
                  ["Papel do Marketing", "Nutricionista 'Operário'", "Mentor de Saúde e Performance"],
                ].map(([c, a, b]) => (
                  <tr key={c} className="hover:bg-muted/30"><td className="p-3 text-muted-foreground">{c}</td><td className="p-3 text-muted-foreground">{a}</td><td className="p-3 text-foreground font-medium">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <h3 className="text-xl font-bold text-foreground mb-4">Da Prescrição à Mentoria de Elite</h3>
          <p className="text-muted-foreground mb-8 leading-relaxed">High Ticket é o passaporte para trabalhar menos e faturar mais com pacientes que valorizam seu trabalho.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-8 py-6 font-semibold group rounded-full">
            Desenhar meu primeiro programa High Ticket
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {["Itens para pacote premium nutrição", "Vender planos 5k sem muitos seguidores", "Dicas de Finanças e Sucesso na Nutrição"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 border border-border text-xs text-muted-foreground hover:border-accent/50 hover:text-accent transition-all"><Bookmark className="w-3 h-3" /> {t}</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionHighTicket;
