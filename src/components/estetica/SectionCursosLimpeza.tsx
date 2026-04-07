import { ArrowRight, GraduationCap, Beaker, Wrench, BarChart3, Rocket, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import img from "@/assets/estetica/cursos-limpeza.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionCursosLimpeza = () => {
  const handleCTA = () => openWhatsApp("Olá! Quero uma lista de cursos de limpeza de pele e peelings com inscrições abertas para 2026.", "lp_estetica_cursos");

  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
            <img src={img} alt="Cursos de limpeza de pele" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest">
              <GraduationCap className="w-4 h-4" /> Formação
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">
              Cursos de limpeza de pele profunda e <span className="gradient-text">peelings químicos</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Domine a renovação celular com formações que vão além do básico: tecnologia, ácidos avançados e protocolos premium.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-5xl mx-auto mb-16">
          {[
            { icon: GraduationCap, title: "Limpeza de Pele com Tecnologia", desc: "Extração ultrassônica, fototerapia (LED), alta frequência e diagnóstico preciso de Milium vs Acne." },
            { icon: Beaker, title: "Peelings Químicos Avançados", desc: "Peelings de verão, gerenciamento de intercorrências, peelings combinados e home care estratégico." },
            { icon: GraduationCap, title: "IPUPO e Nepuga", desc: "Instituições de referência nacional para pós-graduação em cosmetologia e peelings avançados." },
            { icon: Beaker, title: "Cursos das Marcas e EAD", desc: "Adcos, Bioage e plataformas como Estética Experts oferecem atualizações constantes sobre ativos e lançamentos." },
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
          <div className="flex items-center gap-2 mb-6"><BarChart3 className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Curso Baratinho vs. Especialização Drastikos</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
              <thead><tr className="bg-accent/10"><th className="p-3 text-left font-semibold text-foreground">Critério</th><th className="p-3 text-left font-semibold text-foreground">Youtube / Grátis</th><th className="p-3 text-left font-semibold text-accent">Especialização (Drastikos)</th></tr></thead>
              <tbody className="divide-y divide-border">
                {[
                  ["Segurança Clínica", "Baixa (Risco de manchas e queimaduras)", "Altíssima (Domínio total da fisiologia)"],
                  ["Ticket Médio", "Limpeza de R$ 80,00", "Limpeza Premium de R$ 250,00+"],
                  ["Retenção", "Paciente não volta (Pele machucada)", "Paciente fiel (Pele renovada e luminosa)"],
                  ["Papel do Marketing", "Arquiteto de Promoções", "Estrategista de Rejuvenescimento Facial"],
                ].map(([c, a, b]) => (
                  <tr key={c} className="hover:bg-muted/30"><td className="p-3 text-muted-foreground">{c}</td><td className="p-3 text-muted-foreground">{a}</td><td className="p-3 text-foreground font-medium">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <div className="flex items-center gap-2 justify-center mb-4"><Rocket className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Do Certificado ao Resultado Inquestionável</h3></div>
          <p className="text-muted-foreground mb-8 leading-relaxed">Dominar a renovação celular é a base da estética de alto padrão e dos maiores tickets do mercado.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-8 py-6 font-semibold group rounded-full">
            Lista de cursos com inscrições abertas
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {["Checklist: Materiais básicos para sua primeira aula prática", "Webinar: Como os peelings podem triplicar seu faturamento no inverno", "Dicas de Carreira, Ciência e Sucesso na Estética"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 border border-border text-xs text-muted-foreground hover:border-accent/50 hover:text-accent transition-all"><Bookmark className="w-3 h-3" /> {t}</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionCursosLimpeza;
