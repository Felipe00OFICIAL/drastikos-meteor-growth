import { ArrowRight, Users, FileCheck, Hash, Target, BarChart3, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import img from "@/assets/nutricionistas/marketing-influencia.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionMarketingInfluencia = () => {
  const handleCTA = () => openWhatsApp("Olá! Quero identificar os influenciadores ideais para o meu nicho de nutrição.", "lp_nutri_influencia");

  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row-reverse items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
            <img src={img} alt="Marketing de influência" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest">
              <Users className="w-4 h-4" /> Influência
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">
              Marketing de influência para nutricionistas <span className="gradient-text">(Regras atualizadas)</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Resolução CFN nº 702/2021: sem "antes e depois" via terceiros, #Publi obrigatória e prescrição pública proibida. Micro-influenciadores de nicho são o caminho.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-5xl mx-auto mb-16">
          {[
            { icon: FileCheck, title: "Proibição do Antes e Depois", desc: "Mesmo via influenciador, fotos comparativas de corpo são proibidas. Foco na melhora de saúde, performance e bem-estar." },
            { icon: Hash, title: "#Publi Obrigatória", desc: "Toda parceria com troca de valores/serviços deve ser claramente identificada. Transparência é pilar da ética." },
            { icon: Users, title: "Não Prescrição Pública", desc: "Influenciador nunca deve divulgar doses de suplementos. Narrativa: 'O nutricionista ajustou para as minhas necessidades'." },
            { icon: Target, title: "Micro-influenciadores de Nicho", desc: "10 micro-influenciadores locais (atletas de crossfit, mães empreendedoras) trazem mais pacientes que um influenciador gigante." },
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
          <div className="flex items-center gap-2 mb-6"><BarChart3 className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Conteúdo Próprio vs. Marketing de Influência</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
              <thead><tr className="bg-accent/10"><th className="p-3 text-left font-semibold text-foreground">Critério</th><th className="p-3 text-left font-semibold text-foreground">Produção Interna</th><th className="p-3 text-left font-semibold text-accent">Parceria com Influenciador</th></tr></thead>
              <tbody className="divide-y divide-border">
                {[
                  ["Velocidade de Alcance", "Orgânica e Gradual", "Imediata e Explosiva"],
                  ["Custo", "Tempo e Criatividade", "Investimento Financeiro ou Permuta"],
                  ["Confiança", "Construída pelo seu saber", "Emprestada da relação influenciador-seguidor"],
                  ["Papel do Marketing", "Arquiteto de Autoridade", "Estrategista de Expansão"],
                ].map(([c, a, b]) => (
                  <tr key={c} className="hover:bg-muted/30"><td className="p-3 text-muted-foreground">{c}</td><td className="p-3 text-muted-foreground">{a}</td><td className="p-3 text-foreground font-medium">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <h3 className="text-xl font-bold text-foreground mb-4">Da Indicação à Agenda Lotada</h3>
          <p className="text-muted-foreground mb-8 leading-relaxed">Marketing de influência é combustível de alta octanagem para seu crescimento.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-8 py-6 font-semibold group rounded-full">
            Identificar influenciadores do meu nicho
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {["O que influenciador deve postar dia da consulta", "Fechar parcerias sucesso sem investir dinheiro", "Dicas de Marketing e Sucesso na Nutrição"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 border border-border text-xs text-muted-foreground hover:border-accent/50 hover:text-accent transition-all"><Bookmark className="w-3 h-3" /> {t}</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionMarketingInfluencia;
