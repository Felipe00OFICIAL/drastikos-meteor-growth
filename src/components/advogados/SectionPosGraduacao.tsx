import { ArrowRight, GraduationCap, Calculator, Users, Award, Wrench, BarChart3, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import { googleSearchUrl } from "@/lib/google-search";
import img from "@/assets/advogados/pos-graduacao.png";

const SectionPosGraduacao = () => {
  const handleCTA = () => openWhatsApp("Olá! Quero transformar meu título de pós em uma agenda lotada.", "lp_advogados_pos");

  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest">
              <GraduationCap className="w-4 h-4" /> Especialização
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">
              Pós-graduação em Direito <span className="gradient-text">Previdenciário/Trabalhista</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">Nestas áreas, a teoria muda rápido. Para não investir em um curso desatualizado, verifique estes pontos.</p>
          </div>
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
            <img src={img} alt="Pós-graduação em Direito" className="w-full h-full object-cover" loading="lazy" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-6 max-w-5xl mx-auto mb-16">
          {[
            { icon: Calculator, title: "Foco em Cálculos", desc: "Uma pós sem prática de cálculos (RMI, liquidação) é apenas teórica. Priorize cursos que ensinam mão na massa." },
            { icon: Users, title: "Corpo Docente Atualizado", desc: "Verifique se os professores são atuantes ou magistrados que vivenciam as reformas na prática." },
            { icon: Award, title: "MEC vs. RQE", desc: "A Pós te dá título acadêmico, mas a autoridade prática vem da sua atuação e do marketing estratégico." },
            { icon: Users, title: "Networking Regional", desc: "Seus colegas de pós podem ser seus maiores parceiros no futuro." },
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
          <div className="flex items-center gap-2 mb-6"><Wrench className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">Instituições de Referência</h3></div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {["EBRADI: Pós-graduações com Grandes Nomes", "ESA: Cursos de Especialização da OAB", "PUC: Especializações Presenciais e Remotas", "Consulta e-MEC: Verificar validade do curso"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="p-3 sm:p-4 rounded-xl bg-muted/50 border border-border text-xs sm:text-sm text-muted-foreground flex items-center gap-2 hover:border-accent/50 hover:text-accent transition-all duration-300"><ArrowRight className="w-4 h-4 text-accent flex-shrink-0" /> {t}</a>
            ))}
          </div>
        </div>

        <div className="max-w-5xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-6"><BarChart3 className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">Trabalhista vs. Previdenciário: Foco do Marketing</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm border border-border rounded-xl overflow-hidden">
              <thead><tr className="bg-accent/10"><th className="p-2 sm:p-3 text-left font-semibold text-foreground">Área</th><th className="p-2 sm:p-3 text-left font-semibold text-foreground">Perfil do Cliente</th><th className="p-2 sm:p-3 text-left font-semibold text-accent">Estratégia Drastikos</th></tr></thead>
              <tbody className="divide-y divide-border">
                {[["Trabalhista", "Reclamante ou Reclamada", "Google Ads focado em rescisão e verbas"], ["Previdenciário", "Segurado (Aposentadoria/Auxílio)", "Branding de confiança e tráfego local"], ["Vantagem", "Alta rotatividade de processos", "Ticket médio alto e honorários vitalícios"]].map(([c, a, b]) => (
                  <tr key={c} className="hover:bg-muted/30"><td className="p-2 sm:p-3 text-muted-foreground">{c}</td><td className="p-2 sm:p-3 text-muted-foreground">{a}</td><td className="p-2 sm:p-3 text-foreground font-medium">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <div className="flex items-center gap-2 justify-center mb-4"><Rocket className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">Da Especialização à Referência</h3></div>
          <p className="text-muted-foreground mb-8 leading-relaxed">Enquanto você se torna o melhor técnico, a Drastikos garante que você seja o advogado mais visto e desejado.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-4 sm:px-8 py-4 sm:py-6 text-xs sm:text-base font-semibold group rounded-full max-w-full whitespace-normal h-auto leading-tight">
            Transformar meu título em agenda lotada
            <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default SectionPosGraduacao;
