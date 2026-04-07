import { ArrowRight, GraduationCap, Dumbbell, Stethoscope, BarChart3, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import img from "@/assets/nutricionistas/pos-graduacao.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionPosGraduacao = () => {
  const handleCTA = () => openWhatsApp("Olá! Estou em dúvida entre Nutrição Esportiva ou Clínica. Podem me ajudar?", "lp_nutri_pos");

  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row-reverse items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
            <img src={img} alt="Pós-graduação nutrição" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest">
              <GraduationCap className="w-4 h-4" /> Especialização
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">
              Pós-graduação em <span className="gradient-text">Nutrição Esportiva ou Clínica</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              VP Centro de Nutrição Funcional, IPGS, GANEP ou USP/Unifesp. Busque cursos com prática clínica e networking com grandes nomes.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-5xl mx-auto mb-16">
          {[
            { icon: Dumbbell, title: "Nutrição Esportiva", desc: "Atletas, musculação e estética. Fisiologia do exercício, suplementação avançada e periodização. Pacientes que investem alto." },
            { icon: Stethoscope, title: "Nutrição Clínica", desc: "Fisiopatologia, exames complexos e doenças crônicas. Público amplo e fidelização altíssima como consultor de saúde da família." },
            { icon: GraduationCap, title: "Corpo Docente Ativo", desc: "Professores que atendem em consultório, não apenas teóricos. Módulo de interpretação bioquímica é essencial." },
            { icon: GraduationCap, title: "Networking de Alto Nível", desc: "Grupos de alunos que geram indicações mútuas. Prática baseada em evidências, sem modismos sem comprovação." },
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
          <div className="flex items-center gap-2 mb-6"><BarChart3 className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Nutrição "Geral" vs. Nutricionista Especialista</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
              <thead><tr className="bg-accent/10"><th className="p-3 text-left font-semibold text-foreground">Critério</th><th className="p-3 text-left font-semibold text-foreground">Generalista</th><th className="p-3 text-left font-semibold text-accent">Especialista (Drastikos)</th></tr></thead>
              <tbody className="divide-y divide-border">
                {[
                  ["Valor da Consulta", "R$ 150 - R$ 250", "Ticket Premium (R$ 400 - R$ 800+)"],
                  ["Público-Alvo", "Qualquer pessoa (Difícil de atrair)", "Nicho Específico (Fácil de anunciar)"],
                  ["Autoridade", "Baixa (Mais um no mercado)", "Alta (Referência no assunto)"],
                  ["Papel do Marketing", "Disputa por indicação comum", "Diferenciação por Especialidade"],
                ].map(([c, a, b]) => (
                  <tr key={c} className="hover:bg-muted/30"><td className="p-3 text-muted-foreground">{c}</td><td className="p-3 text-muted-foreground">{a}</td><td className="p-3 text-foreground font-medium">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <h3 className="text-xl font-bold text-foreground mb-4">Do Título Acadêmico à Autoridade de Mercado</h3>
          <p className="text-muted-foreground mb-8 leading-relaxed">Uma pós-graduação transforma conhecimento em lucro e autoridade.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-8 py-6 font-semibold group rounded-full">
            Qual pós-graduação escolher?
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {["Como escolher pós-graduação nutrição 2026", "Transição carreira nutrição esportiva", "Dicas de Ciência e Sucesso na Nutrição"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 border border-border text-xs text-muted-foreground hover:border-accent/50 hover:text-accent transition-all"><Bookmark className="w-3 h-3" /> {t}</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionPosGraduacao;
