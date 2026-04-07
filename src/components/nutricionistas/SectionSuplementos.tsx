import { ArrowRight, Pill, FlaskConical, ShieldCheck, BarChart3, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import img from "@/assets/nutricionistas/suplementos.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionSuplementos = () => {
  const handleCTA = () => openWhatsApp("Olá! Quero um guia com as 10 marcas de suplementos mais confiáveis de 2026.", "lp_nutri_suplementos");

  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row-reverse items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
            <img src={img} alt="Suplementos nutricionais" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest">
              <Pill className="w-4 h-4" /> Prescrição
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">
              Como prescrever suplementos: <span className="gradient-text">Doses e Marcas</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              O segredo está na forma química: Magnésio dimalato vs. óxido, Ferro quelado vs. sulfato. Prescreva o que o corpo realmente absorve.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-5xl mx-auto mb-16">
          {[
            { icon: FlaskConical, title: "Diagnóstico de Carência", desc: "Só prescreva após anamnese e exames. 'Você está suplementando Magnésio Inositol porque o seu sono está com baixa latência'." },
            { icon: Pill, title: "Biodisponibilidade é Tudo", desc: "A forma química define a absorção. Magnésio dimalato, Ferro quelado, Zinco bisglicinato. Evite desconfortos gástricos." },
            { icon: ShieldCheck, title: "Selos de Pureza e Qualidade", desc: "Indique marcas com Creapure (creatina) ou IFOS (ômega-3). Fuja de excesso de edulcorantes artificiais e corantes." },
            { icon: FlaskConical, title: "Dosagem Estratégica", desc: "Calculada por g/kg de peso ou demanda alvo. Horário estratégico: pré/pós-treino ou ciclo circadiano." },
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
          <div className="flex items-center gap-2 mb-6"><BarChart3 className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Indicação "Vaga" vs. Prescrição Estratégica (Drastikos)</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
              <thead><tr className="bg-accent/10"><th className="p-3 text-left font-semibold text-foreground">Critério</th><th className="p-3 text-left font-semibold text-foreground">"Toma esse Whey que é bom"</th><th className="p-3 text-left font-semibold text-accent">Prescrição Técnica (Drastikos)</th></tr></thead>
              <tbody className="divide-y divide-border">
                {[
                  ["Dose", "Geral (o que diz o rótulo)", "Calculada (g/kg de peso ou demanda alvo)"],
                  ["Horário", "'Qualquer hora'", "Estratégico (Pré/Pós-treino ou Circadiano)"],
                  ["Marca", "A mais barata da farmácia", "Selecionada por laudo e pureza"],
                  ["Resultado", "Duvidoso ou Placebo", "Tangível (Exames e performance)"],
                ].map(([c, a, b]) => (
                  <tr key={c} className="hover:bg-muted/30"><td className="p-3 text-muted-foreground">{c}</td><td className="p-3 text-muted-foreground">{a}</td><td className="p-3 text-foreground font-medium">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <h3 className="text-xl font-bold text-foreground mb-4">Da Receita à Melhora Clínica</h3>
          <p className="text-muted-foreground mb-8 leading-relaxed">Prescrever com maestria é a assinatura final da sua competência.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-8 py-6 font-semibold group rounded-full">
            Guia das 10 melhores marcas 2026
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {["Como ler rótulos de suplementos", "Suplementação prática esportiva e clínica", "Dicas de Farmacologia e Sucesso na Nutrição"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 border border-border text-xs text-muted-foreground hover:border-accent/50 hover:text-accent transition-all"><Bookmark className="w-3 h-3" /> {t}</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionSuplementos;
