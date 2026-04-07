import { ArrowRight, Gem, Crown, Wrench, BarChart3, Rocket, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import img from "@/assets/estetica/high-ticket.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionHighTicket = () => {
  const handleCTA = () => openWhatsApp("Olá! Quero desenhar o escopo e a precificação do meu primeiro protocolo de 90 dias.", "lp_estetica_highticket");

  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
            <img src={img} alt="Protocolo de emagrecimento high ticket" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest">
              <Gem className="w-4 h-4" /> High Ticket
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">
              Como vender protocolos de emagrecimento de <span className="gradient-text">alto valor</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Vender High Ticket é o passaporte para trabalhar menos e faturar mais com pacientes que valorizam o seu trabalho.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-5xl mx-auto mb-16">
          {[
            { icon: Gem, title: "Promessa de Transformação Total", desc: "Pare de vender sessões. Venda o 'Protocolo 90 Dias'. O foco é o resultado final: -12kg ou redução de 3 manequins." },
            { icon: Crown, title: "Multimodalidade", desc: "Combine Nutrição de Precisão, Tecnologia Estética (Lavieen, Criofrequência) e Suplementação In & Out." },
            { icon: Gem, title: "Acompanhamento Concierge", desc: "Suporte prioritário via WhatsApp, reuniões quinzenais e concierge de saúde para lembrar suplementação e horários." },
            { icon: Crown, title: "Escassez por Diagnóstico", desc: "Sessão de Diagnóstico de R$ 300 (reversível no fechamento) para avaliar perfil e comprometimento. Inverte a lógica de venda." },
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
          <div className="flex items-center gap-2 mb-6"><Wrench className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Arsenal Drastikos de Vendas de Alto Impacto</h3></div>
          <div className="grid sm:grid-cols-2 gap-4">
            {["Script de Sessão Estratégica: Do diagnóstico ao fechamento", "Apresentação Visual (Deck de Luxo): Material que justifica o investimento", "Calculadora de ROI de Saúde: Custo de continuar acima do peso", "Dashboard de Evolução Digital: Gráficos de InBody e exames integrados"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="p-4 rounded-xl bg-muted/50 border border-border text-sm text-muted-foreground flex items-center gap-2 hover:border-accent/50 hover:text-accent transition-all duration-300"><ArrowRight className="w-4 h-4 text-accent flex-shrink-0" /> {t}</a>
            ))}
          </div>
        </div>

        <div className="max-w-5xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-6"><BarChart3 className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Sessões Avulsas vs. Protocolo High Ticket</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
              <thead><tr className="bg-accent/10"><th className="p-3 text-left font-semibold text-foreground">Critério</th><th className="p-3 text-left font-semibold text-foreground">Sessões Avulsas</th><th className="p-3 text-left font-semibold text-accent">High Ticket (Drastikos)</th></tr></thead>
              <tbody className="divide-y divide-border">
                {[
                  ["Foco do Cliente", "Preço por hora / Desconto", "Resultado Final e Tempo de Entrega"],
                  ["Previsibilidade", "Baixa (Agenda instável)", "Alta (Contratos de 3 a 6 meses pagos à vista)"],
                  ["Adesão", "Média (Desiste fácil)", "Altíssima (Investimento gera compromisso)"],
                  ["Papel do Marketing", "Operário da Saúde", "Mentor e Estrategista de Performance"],
                ].map(([c, a, b]) => (
                  <tr key={c} className="hover:bg-muted/30"><td className="p-3 text-muted-foreground">{c}</td><td className="p-3 text-muted-foreground">{a}</td><td className="p-3 text-foreground font-medium">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <div className="flex items-center gap-2 justify-center mb-4"><Rocket className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Da Operação à Mentoria de Resultados</h3></div>
          <p className="text-muted-foreground mb-8 leading-relaxed">Enquanto você guia clientes selecionados rumo à melhor forma, a Drastikos garante que sua marca seja o padrão ouro do emagrecimento moderno.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-8 py-6 font-semibold group rounded-full">
            Desenhar meu protocolo de 90 dias
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {["Checklist: Itens obrigatórios para um protocolo de R$ 5k+", "Webinar: Como vender para o público de luxo em bairros novos", "Dicas de Carreira, Finanças e Sucesso"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 border border-border text-xs text-muted-foreground hover:border-accent/50 hover:text-accent transition-all"><Bookmark className="w-3 h-3" /> {t}</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionHighTicket;
