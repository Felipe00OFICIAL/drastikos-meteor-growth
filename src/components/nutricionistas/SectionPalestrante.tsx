import { ArrowRight, Mic, Camera, Users, Presentation, BarChart3, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import img from "@/assets/nutricionistas/palestrante.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionPalestrante = () => {
  const handleCTA = () => openWhatsApp("Olá! Quero estruturar o tema e o roteiro da minha primeira palestra de impacto.", "lp_nutri_palestrante");

  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row-reverse items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
            <img src={img} alt="Palestrante nutrição" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest">
              <Mic className="w-4 h-4" /> Autoridade
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">
              Como ser palestrante e <span className="gradient-text">autoridade no nicho</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Palestra Assinatura, Speaker Reel e networking com curadores de congressos. As pessoas lembram de como se sentiram.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-5xl mx-auto mb-16">
          {[
            { icon: Presentation, title: "Palestra Assinatura", desc: "Um tema específico: 'A Neurobiologia do Emagrecimento Sustentável'. Tese clara que desafia o senso comum." },
            { icon: Camera, title: "Media Kit do Palestrante", desc: "Speaker Reel (1-2 min), fotos profissionais em ação e PDF com temas, público-alvo e bio de autoridade." },
            { icon: Users, title: "Networking com Organizadores", desc: "Esteja presente nos eventos antes de ser chamado. Nutrição Brasil, Ganepão e eventos de biohacking." },
            { icon: Mic, title: "Oratória e Showmanship", desc: "Domine uso do corpo, pausas dramáticas e storytelling. As pessoas lembram de como se sentiram." },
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
          <div className="flex items-center gap-2 mb-6"><BarChart3 className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Nutricionista de Consultório vs. Palestrante</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
              <thead><tr className="bg-accent/10"><th className="p-3 text-left font-semibold text-foreground">Critério</th><th className="p-3 text-left font-semibold text-foreground">Foco no 1 a 1</th><th className="p-3 text-left font-semibold text-accent">Foco em Palestras</th></tr></thead>
              <tbody className="divide-y divide-border">
                {[
                  ["Alcance", "10 a 15 pessoas por dia", "Centenas ou milhares por hora"],
                  ["Valor da Hora", "Honorário de consulta", "Cachê de R$ 3k a R$ 20k+"],
                  ["Esforço de Venda", "Ativo (Capta um a um)", "Passivo (O palco atrai os clientes)"],
                  ["Papel do Marketing", "Arquiteto de Carreira", "Líder de Opinião"],
                ].map(([c, a, b]) => (
                  <tr key={c} className="hover:bg-muted/30"><td className="p-3 text-muted-foreground">{c}</td><td className="p-3 text-muted-foreground">{a}</td><td className="p-3 text-foreground font-medium">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <h3 className="text-xl font-bold text-foreground mb-4">Do Silêncio ao Aplauso de Pé</h3>
          <p className="text-muted-foreground mb-8 leading-relaxed">Ser palestrante é a forma mais rápida de se tornar inesquecível no nicho.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-8 py-6 font-semibold group rounded-full">
            Estruturar minha primeira palestra
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {["O que não pode faltar no Speaker Reel", "Conseguir primeiro convite para palestrar", "Dicas de Oratória e Sucesso na Nutrição"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 border border-border text-xs text-muted-foreground hover:border-accent/50 hover:text-accent transition-all"><Bookmark className="w-3 h-3" /> {t}</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionPalestrante;
