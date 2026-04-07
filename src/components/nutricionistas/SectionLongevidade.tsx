import { ArrowRight, Timer, Zap, ShieldCheck, Dna, BarChart3, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import img from "@/assets/nutricionistas/longevidade.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionLongevidade = () => {
  const handleCTA = () => openWhatsApp("Olá! Quero um protocolo base de suplementação em longevidade para pacientes acima de 40 anos.", "lp_nutri_longevidade");

  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
            <img src={img} alt="Longevidade e anti-aging" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest">
              <Timer className="w-4 h-4" /> Longevidade
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">
              Suplementação avançada em <span className="gradient-text">longevidade e anti-aging</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              NMN, PQQ, Ubiquinol, Berberina, Fisetina e metilação. Foque nos Hallmarks do envelhecimento para prescrever com precisão.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-5xl mx-auto mb-16">
          {[
            { icon: Dna, title: "Moduladores de NAD+", desc: "NMN ou Ribosídeo de Nicotinamida + ativadores de sirtuínas (Resveratrol, Quercetina). Reparação do DNA e eficiência energética." },
            { icon: Zap, title: "Otimização Mitocondrial", desc: "PQQ, Coenzima Q10 (Ubiquinol) e L-Carnitina para biogênese mitocondrial e redução do estresse oxidativo." },
            { icon: ShieldCheck, title: "Controle de Glicação", desc: "Carnosina e Berberina para evitar glicação de proteínas. Senolíticos naturais como Fisetina para eliminar 'células zumbis'." },
            { icon: Dna, title: "Saúde do Epigenoma", desc: "Metilfolato, Metilcobalamina (B12) e TMG para manter genes de 'juventude' ativos e de inflamação silenciados." },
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
          <div className="flex items-center gap-2 mb-6"><BarChart3 className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Nutrição "Estética" vs. Nutrição de Longevidade</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
              <thead><tr className="bg-accent/10"><th className="p-3 text-left font-semibold text-foreground">Critério</th><th className="p-3 text-left font-semibold text-foreground">Foco na Aparência</th><th className="p-3 text-left font-semibold text-accent">Foco no Healthspan (Drastikos)</th></tr></thead>
              <tbody className="divide-y divide-border">
                {[
                  ["Objetivo", "Perda de gordura / Músculo", "Proteção Celular e Reparo de DNA"],
                  ["Investimento", "Baixo a Médio", "Alto (Suplementos de Alta Tecnologia)"],
                  ["Fidelização", "Curto Prazo (Projeto Verão)", "Vitalícia (Projeto Vida)"],
                  ["Papel do Marketing", "Nutricionista de Estética", "Estrategista em Longevidade"],
                ].map(([c, a, b]) => (
                  <tr key={c} className="hover:bg-muted/30"><td className="p-3 text-muted-foreground">{c}</td><td className="p-3 text-muted-foreground">{a}</td><td className="p-3 text-foreground font-medium">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <h3 className="text-xl font-bold text-foreground mb-4">Do Nível Celular ao Legado de Saúde</h3>
          <p className="text-muted-foreground mb-8 leading-relaxed">Prescrever para longevidade é a forma mais nobre da nutrição.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-8 py-6 font-semibold group rounded-full">
            Protocolo base de longevidade 40+
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {["5 suplementos essenciais anti-aging", "Montar consulta longevidade R$ 1000", "Dicas de Ciência e Sucesso na Nutrição"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 border border-border text-xs text-muted-foreground hover:border-accent/50 hover:text-accent transition-all"><Bookmark className="w-3 h-3" /> {t}</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionLongevidade;
