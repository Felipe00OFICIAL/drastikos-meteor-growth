import { ArrowRight, ClipboardList, Heart, Brain, Utensils, BarChart3, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import img from "@/assets/nutricionistas/anamnese.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionAnamnese = () => {
  const handleCTA = () => openWhatsApp("Olá! Quero um modelo de anamnese nutricional focado em emagrecimento ou hipertrofia.", "lp_nutri_anamnese");

  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row-reverse items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
            <img src={img} alt="Anamnese nutricional" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest">
              <ClipboardList className="w-4 h-4" /> Primeira Consulta
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">
              Modelo de anamnese nutricional para <span className="gradient-text">primeira consulta</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Uma anamnese bem-feita é 50% do caminho para a adesão do paciente. Vá além do peso e das calorias.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-5xl mx-auto mb-16">
          {[
            { icon: Heart, title: "Objetivos e Expectativas", desc: "Vá além do 'emagrecer'. Pergunte: 'O que você não consegue fazer hoje?'. Entenda se a motivação é estética, saúde ou emocional." },
            { icon: Brain, title: "Histórico Clínico e Metabólico", desc: "Queda de cabelo, unhas fracas, qualidade do sono, funcionamento intestinal. Cruze com exames laboratoriais." },
            { icon: ClipboardList, title: "Comportamento e Estilo de Vida", desc: "Rotina de trabalho, estresse, quem cozinha em casa e relação com a comida (fome emocional, beliscos noturnos)." },
            { icon: Utensils, title: "Recordatório 24h vs. Frequência", desc: "Entenda o padrão atual para propor mudanças graduais. Ninguém sustenta uma dieta que ignora 100% da cultura alimentar." },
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
          <div className="flex items-center gap-2 mb-6"><BarChart3 className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Anamnese "Checklist" vs. Anamnese Estratégica (Drastikos)</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
              <thead><tr className="bg-accent/10"><th className="p-3 text-left font-semibold text-foreground">Critério</th><th className="p-3 text-left font-semibold text-foreground">Modelo Tradicional</th><th className="p-3 text-left font-semibold text-accent">Anamnese Drastikos</th></tr></thead>
              <tbody className="divide-y divide-border">
                {[
                  ["Foco", "Apenas no peso e calorias", "No comportamento e sinais clínicos"],
                  ["Conexão", "Transacional (Fria)", "Empática (Gera confiança imediata)"],
                  ["Resultado", "Dieta padrão de gaveta", "Planejamento 100% individualizado"],
                  ["Percepção de Valor", "Paciente acha 'caro'", "Paciente entende como investimento"],
                ].map(([c, a, b]) => (
                  <tr key={c} className="hover:bg-muted/30"><td className="p-3 text-muted-foreground">{c}</td><td className="p-3 text-muted-foreground">{a}</td><td className="p-3 text-foreground font-medium">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <h3 className="text-xl font-bold text-foreground mb-4">Da Coleta de Dados ao Plano de Sucesso</h3>
          <p className="text-muted-foreground mb-8 leading-relaxed">Enquanto você analisa os dados e monta a estratégia nutricional, a Drastikos garante que o seu processo de atendimento seja impecável.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-8 py-6 font-semibold group rounded-full">
            Quero um modelo de anamnese
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {["Itens que não podem faltar na anamnese nutricional", "Como conduzir primeira consulta online nutrição", "Dicas de Carreira e Sucesso na Nutrição"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 border border-border text-xs text-muted-foreground hover:border-accent/50 hover:text-accent transition-all"><Bookmark className="w-3 h-3" /> {t}</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionAnamnese;
