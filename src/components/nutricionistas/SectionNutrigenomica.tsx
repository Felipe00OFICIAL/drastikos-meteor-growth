import { ArrowRight, Dna, Microscope, FlaskConical, BarChart3, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import img from "@/assets/nutricionistas/nutrigenomica.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionNutrigenomica = () => {
  const handleCTA = () => openWhatsApp("Olá! Quero uma lista comparativa dos melhores exames de nutrigenética disponíveis no Brasil em 2026.", "lp_nutri_genomica");

  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
            <img src={img} alt="Nutrição genômica" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest">
              <Dna className="w-4 h-4" /> Genômica
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">
              Nutrição Genômica e <span className="gradient-text">Nutrigenética</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              A fronteira final da nutrição personalizada: entenda como variações genéticas (SNPs) influenciam a resposta aos nutrientes.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-5xl mx-auto mb-16">
          {[
            { icon: Dna, title: "Nutrigenética (O DNA na Dieta)", desc: "Variações genéticas que influenciam a resposta aos nutrientes. Gene FTO e metabolismo de cafeína, por exemplo." },
            { icon: Microscope, title: "Nutrigenômica (A Dieta no DNA)", desc: "Como curcumina, resveratrol e outros bioativos modulam a expressão gênica. 'Silencie' genes de inflamação." },
            { icon: GraduationCapIcon, title: "Cursos de Formação", desc: "VP Centro de Nutrição Funcional, Sociedade Brasileira de Genética, USP e Unifesp. Foco na interpretação de laudos." },
            { icon: FlaskConical, title: "Exames e Parceiros", desc: "Conectgene, Genera, DNAfit. Painéis genéticos focados em emagrecimento, intolerâncias e deficiências nutricionais." },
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
          <div className="flex items-center gap-2 mb-6"><BarChart3 className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Nutrição "Tradicional" vs. Nutrição Genômica</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
              <thead><tr className="bg-accent/10"><th className="p-3 text-left font-semibold text-foreground">Critério</th><th className="p-3 text-left font-semibold text-foreground">Baseada em Tabelas</th><th className="p-3 text-left font-semibold text-accent">Baseada no Código Genético</th></tr></thead>
              <tbody className="divide-y divide-border">
                {[
                  ["Precisão", "Estimada (Tentativa e erro)", "Cirúrgica (Individualidade Biológica)"],
                  ["Suplementação", "Baseada em sintomas", "Baseada em polimorfismos e carências reais"],
                  ["Fidelização", "Comum", "Altíssima (Plano é único)"],
                  ["Valor da Consulta", "Ticket Padrão", "Ticket de Luxo / High Ticket"],
                ].map(([c, a, b]) => (
                  <tr key={c} className="hover:bg-muted/30"><td className="p-3 text-muted-foreground">{c}</td><td className="p-3 text-muted-foreground">{a}</td><td className="p-3 text-foreground font-medium">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <h3 className="text-xl font-bold text-foreground mb-4">Do SNP ao Resultado Vitalício</h3>
          <p className="text-muted-foreground mb-8 leading-relaxed">Dominar a genética é a fronteira final da nutrição personalizada.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-8 py-6 font-semibold group rounded-full">
            Lista de exames de nutrigenética 2026
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {["5 polimorfismos essenciais nutrigenética", "Faturar mais integrando genética consultório", "Dicas de Ciência e Sucesso na Nutrição"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 border border-border text-xs text-muted-foreground hover:border-accent/50 hover:text-accent transition-all"><Bookmark className="w-3 h-3" /> {t}</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const GraduationCapIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/></svg>
);

export default SectionNutrigenomica;
