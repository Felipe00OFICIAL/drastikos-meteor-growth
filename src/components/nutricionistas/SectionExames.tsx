import { ArrowRight, TestTube, Droplets, Activity, Heart, BarChart3, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import img from "@/assets/nutricionistas/exames.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionExames = () => {
  const handleCTA = () => openWhatsApp("Olá! Quero um modelo de guia de solicitação de exames pronto para usar.", "lp_nutri_exames");

  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
            <img src={img} alt="Exames laboratoriais" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest">
              <TestTube className="w-4 h-4" /> Exames
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">
              Exames laboratoriais: <span className="gradient-text">O que o nutricionista pode solicitar</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Sua autonomia é ampla para monitorar o estado nutricional. Do perfil glicêmico aos micronutrientes, é aqui que você justifica sua suplementação.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-5xl mx-auto mb-16">
          {[
            { icon: Droplets, title: "Perfil Metabólico e Glicêmico", desc: "Glicemia de jejum, HbA1c, Insulina e HOMA-IR. Essencial para ajustar a carga glicêmica em pacientes com resistência à insulina." },
            { icon: Heart, title: "Perfil Lipídico Completo", desc: "Colesterol Total, LDL, HDL, Triglicerídeos e Apolipoproteínas. Crucial para saúde cardiovascular e manejo de gorduras." },
            { icon: TestTube, title: "Micronutrientes e Estoques", desc: "Vitamina D, B12, Ácido Fólico, Magnésio, Zinco e Perfil de Ferro (Ferritina, Ferro Sérico, Transferrina)." },
            { icon: Activity, title: "Função Renal, Hepática e Inflamação", desc: "Creatinina, Ureia, TGO, TGP, GGT e PCR Ultrassensível. Importante para atletas ou dietas de alta densidade proteica." },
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
          <div className="flex items-center gap-2 mb-6"><BarChart3 className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">"Nutri de Cardápio" vs. "Nutri de Metabolismo"</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
              <thead><tr className="bg-accent/10"><th className="p-3 text-left font-semibold text-foreground">Critério</th><th className="p-3 text-left font-semibold text-foreground">Baseia-se no peso/altura</th><th className="p-3 text-left font-semibold text-accent">Baseia-se em Exames (Drastikos)</th></tr></thead>
              <tbody className="divide-y divide-border">
                {[
                  ["Precisão", "Baixa (Tentativa e erro)", "Alta (Dados biológicos reais)"],
                  ["Suplementação", "Genérica (Multivitamínicos)", "Personalizada (Doses baseadas na carência)"],
                  ["Adesão do Paciente", "Moderada", "Alta (Vê a 'prova' da melhora)"],
                  ["Papel do Marketing", "Nutricionista Geral", "Estrategista Metabólico de Alta Performance"],
                ].map(([c, a, b]) => (
                  <tr key={c} className="hover:bg-muted/30"><td className="p-3 text-muted-foreground">{c}</td><td className="p-3 text-muted-foreground">{a}</td><td className="p-3 text-foreground font-medium">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <h3 className="text-xl font-bold text-foreground mb-4">Do Laudo ao Resultado Transformador</h3>
          <p className="text-muted-foreground mb-8 leading-relaxed">Solicitar exames é o divisor de águas entre o amadorismo e a excelência clínica.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-8 py-6 font-semibold group rounded-full">
            Modelo de guia de solicitação de exames
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {["15 exames básicos primeira consulta nutrição", "Interpretar exames ótica nutrição", "Dicas de Bioquímica e Sucesso na Nutrição"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 border border-border text-xs text-muted-foreground hover:border-accent/50 hover:text-accent transition-all"><Bookmark className="w-3 h-3" /> {t}</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionExames;
