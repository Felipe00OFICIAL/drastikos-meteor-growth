import { ArrowRight, Users, DollarSign, Wrench, BarChart3, Rocket, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import img from "@/assets/estetica/comissao.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionComissao = () => {
  const handleCTA = () => openWhatsApp("Olá! Quero uma simulação de porcentagem de comissão baseada no meu faturamento atual.", "lp_estetica_comissao");

  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row-reverse items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
            <img src={img} alt="Gestão de comissão esteticistas" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest">
              <Users className="w-4 h-4" /> Gestão de Equipe
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">
              Gestão de comissão para <span className="gradient-text">esteticistas funcionárias</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Uma equipe bem comissionada é o maior exército de vendas que sua clínica pode ter.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-6 max-w-5xl mx-auto mb-16">
          {[
            { title: "Comissão Escalonada", desc: "Até R$ 10k = 5%; R$ 10k-20k = 8%; acima de R$ 20k = 10%. Estimula a funcionária a correr atrás de agendamentos." },
            { title: "Mão de Obra vs. Produtos", desc: "Subtraia o custo de descartáveis e ativos antes de aplicar a comissão. Não pague porcentagem sobre seu custo." },
            { title: "Bônus por Pacotes", desc: "Ofereça +2% para fechamentos de protocolos High Ticket. Garante fluxo de caixa por meses." },
          ].map((item) => (
            <div key={item.title} className="p-6 rounded-2xl border border-border bg-card hover:shadow-card transition-shadow">
              <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="max-w-5xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-6"><Wrench className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Arsenal de Gestão Financeira Drastikos</h3></div>
          <div className="grid sm:grid-cols-2 gap-4">
            {["Planilha de Fechamento de Comissões: Automatize o cálculo por profissional", "Dashboard de Performance Individual: Quem é a sua Top Seller?", "Calculadora de Custo de Reposição: Saiba quanto sobra após pagar a equipe", "Modelo de Acordo de Premiação por Metas: Segurança jurídica para bônus"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="p-4 rounded-xl bg-muted/50 border border-border text-sm text-muted-foreground flex items-center gap-2 hover:border-accent/50 hover:text-accent transition-all duration-300"><ArrowRight className="w-4 h-4 text-accent flex-shrink-0" /> {t}</a>
            ))}
          </div>
        </div>

        <div className="max-w-5xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-6"><BarChart3 className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Salário Fixo vs. Fixo + Comissão</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
              <thead><tr className="bg-accent/10"><th className="p-3 text-left font-semibold text-foreground">Critério</th><th className="p-3 text-left font-semibold text-foreground">Fixo (Acomodação)</th><th className="p-3 text-left font-semibold text-accent">Fixo + Comissão (Drastikos)</th></tr></thead>
              <tbody className="divide-y divide-border">
                {[
                  ["Atitude", "Reativa (Espera o cliente)", "Proativa (Oferece upgrades)"],
                  ["Ticket Médio", "Baixo (Faz apenas o solicitado)", "Alto (Vende protocolo completo)"],
                  ["Custo para a Clínica", "Risco alto em meses baixos", "Variável (Acompanha a receita)"],
                  ["Fidelização", "Baixa", "Alta (Ela sabe que o cliente é o bônus)"],
                ].map(([c, a, b]) => (
                  <tr key={c} className="hover:bg-muted/30"><td className="p-3 text-muted-foreground">{c}</td><td className="p-3 text-muted-foreground">{a}</td><td className="p-3 text-foreground font-medium">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <div className="flex items-center gap-2 justify-center mb-4"><Rocket className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Da Gestão ao Time de Elite</h3></div>
          <p className="text-muted-foreground mb-8 leading-relaxed">Enquanto suas esteticistas encantam pacientes, a Drastikos garante que sua estrutura financeira seja sólida e lucrativa.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-8 py-6 font-semibold group rounded-full">
            Simulação de comissão personalizada
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {["Checklist: Como comunicar mudanças na comissão sem conflitos", "Webinar: 3 erros fatais ao pagar comissão na estética", "Dicas de Carreira, Gestão e Sucesso na Estética"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 border border-border text-xs text-muted-foreground hover:border-accent/50 hover:text-accent transition-all"><Bookmark className="w-3 h-3" /> {t}</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionComissao;
