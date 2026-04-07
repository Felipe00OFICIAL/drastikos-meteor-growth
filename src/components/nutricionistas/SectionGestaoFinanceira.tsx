import { ArrowRight, Wallet, PieChart, CreditCard, Building, BarChart3, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import img from "@/assets/nutricionistas/gestao-financeira.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionGestaoFinanceira = () => {
  const handleCTA = () => openWhatsApp("Olá! Quero realizar um diagnóstico do Ponto de Equilíbrio da minha clínica de nutrição.", "lp_nutri_gestao");

  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
            <img src={img} alt="Gestão financeira clínica" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest">
              <Wallet className="w-4 h-4" /> Gestão Financeira
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">
              Gestão financeira para clínicas <span className="gradient-text">com equipe</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Rateio de custos, modelos de remuneração (fixo + comissão), recorrência no cartão e separação PF vs. PJ.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-5xl mx-auto mb-16">
          {[
            { icon: PieChart, title: "Break-even e Rateio", desc: "Saiba quanto custa a hora da sala. Cada nutricionista deve gerar no mínimo 3x o seu custo hora para operação saudável." },
            { icon: Wallet, title: "Fixo + Comissão (Modelo Drastikos)", desc: "Fixo base + comissão por atendimento/plano. Alinha interesse do profissional ao da clínica: quanto mais encanta, mais ganha." },
            { icon: CreditCard, title: "Recorrência no Cartão", desc: "Planos Trimestrais/Semestrais com pagamento antecipado ou recorrência. Estabiliza fluxo de caixa." },
            { icon: Building, title: "Separação PF vs. PJ", desc: "Lucro da clínica ≠ seu salário. Defina Pró-labore e deixe o lucro para reinvestimento em marketing e tecnologia." },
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
          <div className="flex items-center gap-2 mb-6"><BarChart3 className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Autônomo vs. Clínica com Equipe</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
              <thead><tr className="bg-accent/10"><th className="p-3 text-left font-semibold text-foreground">Critério</th><th className="p-3 text-left font-semibold text-foreground">Atendimento Solo</th><th className="p-3 text-left font-semibold text-accent">Gestão de Clínica (Equipe)</th></tr></thead>
              <tbody className="divide-y divide-border">
                {[
                  ["Escalabilidade", "Limitada às suas horas", "Ilimitada (Várias agendas)"],
                  ["Risco Operacional", "Se você para, a renda para", "Diluído entre profissionais"],
                  ["Complexidade", "Baixa", "Alta (Exige liderança e processos)"],
                  ["Papel do Marketing", "Arquiteto de Carreira", "Estrategista de Negócios"],
                ].map(([c, a, b]) => (
                  <tr key={c} className="hover:bg-muted/30"><td className="p-3 text-muted-foreground">{c}</td><td className="p-3 text-muted-foreground">{a}</td><td className="p-3 text-foreground font-medium">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <h3 className="text-xl font-bold text-foreground mb-4">Da Operação ao Patrimônio Consolidado</h3>
          <p className="text-muted-foreground mb-8 leading-relaxed">Gerir uma clínica com equipe é o caminho para a liberdade geográfica e financeira.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-8 py-6 font-semibold group rounded-full">
            Diagnóstico do Ponto de Equilíbrio
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {["Rotina financeira semanal clínicas nutrição", "Aumentar lucro clínica 30% sem contratar", "Dicas de Finanças e Sucesso na Nutrição"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 border border-border text-xs text-muted-foreground hover:border-accent/50 hover:text-accent transition-all"><Bookmark className="w-3 h-3" /> {t}</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionGestaoFinanceira;
