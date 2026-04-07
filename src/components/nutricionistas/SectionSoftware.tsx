import { ArrowRight, Monitor, Zap, Bell, BookOpen, BarChart3, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import img from "@/assets/nutricionistas/software.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionSoftware = () => {
  const handleCTA = () => openWhatsApp("Olá! Quero uma planilha comparativa de preços e recursos Dietbox vs WebDiet atualizada 2026.", "lp_nutri_software");

  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
            <img src={img} alt="Software de nutrição" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest">
              <Monitor className="w-4 h-4" /> Tecnologia
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">
              Melhor software de nutrição <span className="gradient-text">custo-benefício</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Dietbox vs WebDiet: ambos são excelentes, mas atendem a estilos de trabalho diferentes. Avalie o aplicativo do paciente.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-5xl mx-auto mb-16">
          {[
            { icon: Monitor, title: "WebDiet (Marketing e Visual)", desc: "Interface impecável, banco de dados riquíssimo e lâminas técnicas. Design premium no app do paciente e ferramentas de marketing integradas." },
            { icon: Monitor, title: "Dietbox (Praticidade)", desc: "Robusto e intuitivo. Melhor fluxo de agendamento e chat interno. Curva de aprendizado rápida e suporte presente." },
            { icon: Zap, title: "Cálculo Automático de Macros", desc: "Precisão total em segundos. Chat e notificações push mantêm o paciente motivado 24h por dia." },
            { icon: Bell, title: "Teleconsulta Integrada", desc: "Atenda o mundo todo sem sair do software. Banco de receitas customizável agrega valor com o seu toque pessoal." },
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
          <div className="flex items-center gap-2 mb-6"><BarChart3 className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Software de "Gaveta" vs. Gestão Estratégica (Drastikos)</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
              <thead><tr className="bg-accent/10"><th className="p-3 text-left font-semibold text-foreground">Critério</th><th className="p-3 text-left font-semibold text-foreground">Planilhas Grátis</th><th className="p-3 text-left font-semibold text-accent">Software Assinado (Drastikos)</th></tr></thead>
              <tbody className="divide-y divide-border">
                {[
                  ["Tempo de Prescrição", "Lento (Cálculos manuais e erros)", "Ultra Rápido (Modelos automáticos)"],
                  ["Percepção de Valor", "Amadorismo / Falta de suporte", "Autoridade / Tecnologia de Ponta"],
                  ["Adesão do Paciente", "Baixa (Perde o papel/esquece)", "Alta (Notificações e metas no celular)"],
                  ["Papel do Marketing", "Nutricionista 'Tradicional'", "Nutricionista Digital e Conectado"],
                ].map(([c, a, b]) => (
                  <tr key={c} className="hover:bg-muted/30"><td className="p-3 text-muted-foreground">{c}</td><td className="p-3 text-muted-foreground">{a}</td><td className="p-3 text-foreground font-medium">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <h3 className="text-xl font-bold text-foreground mb-4">Do Cadastro à Próxima Consulta</h3>
          <p className="text-muted-foreground mb-8 leading-relaxed">O software certo libera seu tempo para cuidar de pessoas, não de números.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-8 py-6 font-semibold group rounded-full">
            Planilha comparativa Dietbox vs WebDiet
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {["Como migrar dados entre softwares de nutrição", "WebDiet Dietbox lotar agenda", "Dicas de Tecnologia e Sucesso na Nutrição"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 border border-border text-xs text-muted-foreground hover:border-accent/50 hover:text-accent transition-all"><Bookmark className="w-3 h-3" /> {t}</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionSoftware;
