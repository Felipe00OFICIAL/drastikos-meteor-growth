import { ArrowRight, DollarSign, Wrench, BarChart3, Rocket, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import img from "@/assets/estetica/tabela-precos.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionTabelaPrecos = () => {
  const handleCTA = () => openWhatsApp("Olá! Quero uma simulação de precificação para minha clínica de estética.", "lp_estetica_precos");

  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
            <img src={img} alt="Tabela de preços estética" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest">
              <DollarSign className="w-4 h-4" /> Preços 2026
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">
              Tabela de preços de estética corporal e facial <span className="gradient-text">2026</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Valores de referência para clínicas de médio porte. Para clínicas de luxo ou capitais como SP, os valores costumam ser 30% a 50% superiores.
            </p>
          </div>
        </div>

        {/* Facial */}
        <div className="max-w-5xl mx-auto mb-10">
          <h3 className="text-xl font-bold text-foreground mb-4">1. Estética Facial</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
              <thead><tr className="bg-accent/10"><th className="p-3 text-left font-semibold text-foreground">Procedimento</th><th className="p-3 text-left font-semibold text-foreground">Valor/Sessão</th><th className="p-3 text-left font-semibold text-accent">Observação Drastikos</th></tr></thead>
              <tbody className="divide-y divide-border">
                {[
                  ["Limpeza de Pele Profunda", "R$ 180 - R$ 280", "O \"abre alas\" da clínica. Foco em experiência."],
                  ["Peeling Químico / Diamante", "R$ 220 - R$ 450", "Ótima margem de lucro (baixo custo de insumo)."],
                  ["Radiofrequência Facial", "R$ 250 - R$ 450", "Foco em flacidez. Venda sempre em pacotes."],
                  ["Microagulhamento (Drug Delivery)", "R$ 450 - R$ 850", "Valor varia conforme os ativos (Séruns) usados."],
                ].map(([c, a, b]) => (
                  <tr key={c} className="hover:bg-muted/30"><td className="p-3 text-muted-foreground">{c}</td><td className="p-3 text-muted-foreground">{a}</td><td className="p-3 text-foreground font-medium">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Corporal */}
        <div className="max-w-5xl mx-auto mb-16">
          <h3 className="text-xl font-bold text-foreground mb-4">2. Estética Corporal</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
              <thead><tr className="bg-accent/10"><th className="p-3 text-left font-semibold text-foreground">Procedimento</th><th className="p-3 text-left font-semibold text-foreground">Valor/Sessão</th><th className="p-3 text-left font-semibold text-accent">Observação Drastikos</th></tr></thead>
              <tbody className="divide-y divide-border">
                {[
                  ["Drenagem Linfática Manual", "R$ 130 - R$ 220", "Essencial para pós-operatório e retenção."],
                  ["Ultrassom de Alta Potência", "R$ 180 - R$ 320", "Heccus/Manthus. Excelente para gordura local."],
                  ["Criolipólise (por área)", "R$ 350 - R$ 700", "Tecnologia de alto impacto. Avalie o custo da manta."],
                  ["Massagem Modeladora / Redutora", "R$ 150 - R$ 250", "Alta demanda em bairros residenciais."],
                ].map(([c, a, b]) => (
                  <tr key={c} className="hover:bg-muted/30"><td className="p-3 text-muted-foreground">{c}</td><td className="p-3 text-muted-foreground">{a}</td><td className="p-3 text-foreground font-medium">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="max-w-5xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-6"><Wrench className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Estratégias de Venda Drastikos (Up-selling)</h3></div>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { title: "Combos e Pacotes (LTV)", desc: "Crie o 'Protocolo Firmador' com 8 sessões e 15% de desconto." },
              { title: "Taxa de Avaliação", desc: "Cobre R$ 100-150 e reverta em desconto no fechamento. Filtra curiosos." },
              { title: "Clube de Estética", desc: "Assinatura mensal para limpezas de pele e drenagens regulares." },
            ].map((item) => (
              <div key={item.title} className="p-5 rounded-xl border border-border bg-card">
                <h4 className="font-bold text-foreground mb-2 text-sm">{item.title}</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="max-w-5xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-6"><BarChart3 className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Preço Baratinho vs. Precificação de Autoridade</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
              <thead><tr className="bg-accent/10"><th className="p-3 text-left font-semibold text-foreground">Critério</th><th className="p-3 text-left font-semibold text-foreground">Preço Baixo</th><th className="p-3 text-left font-semibold text-accent">Valor (Drastikos)</th></tr></thead>
              <tbody className="divide-y divide-border">
                {[
                  ["Público", "Busca o menor preço (Infiel)", "Busca resultado e segurança (Fiel)"],
                  ["Equipamentos", "Manutenção atrasada / Linha popular", "Tecnologia de Ponta / Manutenção em dia"],
                  ["Margem de Lucro", "Sufocada pelo custo fixo", "Saudável (Permite reinvestimento)"],
                  ["Papel do Marketing", "Arquiteto de Promoções", "Estrategista de Marca e Desejo"],
                ].map(([c, a, b]) => (
                  <tr key={c} className="hover:bg-muted/30"><td className="p-3 text-muted-foreground">{c}</td><td className="p-3 text-muted-foreground">{a}</td><td className="p-3 text-foreground font-medium">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <div className="flex items-center gap-2 justify-center mb-4"><Rocket className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Do Preço Justo ao Sucesso Consolidado</h3></div>
          <p className="text-muted-foreground mb-8 leading-relaxed">Saber cobrar é o que separa a esteticista talentosa da empresária de sucesso.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-8 py-6 font-semibold group rounded-full">
            Simulação de precificação personalizada
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {["Checklist: Como reajustar seus preços em 2026 sem perder clientes", "Webinar: 3 formas de aumentar seu ticket médio hoje", "Dicas de Carreira, Finanças e Sucesso na Estética"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 border border-border text-xs text-muted-foreground hover:border-accent/50 hover:text-accent transition-all"><Bookmark className="w-3 h-3" /> {t}</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionTabelaPrecos;
