import { ArrowRight, Sparkles, Wrench, BarChart3, Rocket, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import img from "@/assets/estetica/bioestimuladores.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionBioestimuladores = () => {
  const handleCTA = () => openWhatsApp("Olá! Quero uma comparação de preços e marcas dos novos bioestimuladores de 2026.", "lp_estetica_bioestimuladores");

  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
            <img src={img} alt="Bioestimuladores de colágeno" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest">
              <Sparkles className="w-4 h-4" /> Tendências 2026
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">
              Novidades em bioestimuladores de colágeno e <span className="gradient-text">injetáveis</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Dominar os novos bioestimuladores é o que define o profissional que cobrará os maiores tickets em 2026.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-5xl mx-auto mb-16">
          {[
            { title: "Exossomos e PDRN", desc: "Maior revolução de 2026. DNA do salmão para reparo tecidual profundo. Não é apenas colágeno — é regeneração celular." },
            { title: "Híbridos de Nova Geração", desc: "HA + Hidroxiapatita de Cálcio em vetores de tração para efeito lifting sem cirurgia (HArmonyCa e afins)." },
            { title: "Bioestimulação Corporal", desc: "Sculptra (PLLA) e Radiesse para tightening de glúteos e abdômen pós-parto ou pós-emagrecimento rápido." },
            { title: "Skinboosters de Liberação Prolongada", desc: "HA de baixíssima densidade que mantém hidratação dérmica por até 9 meses com uma única aplicação." },
          ].map((item) => (
            <div key={item.title} className="p-6 rounded-2xl border border-border bg-card hover:shadow-card transition-shadow">
              <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="max-w-5xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-6"><Wrench className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Arsenal Drastikos de Injetáveis Avançados</h3></div>
          <div className="grid sm:grid-cols-2 gap-4">
            {["Guia de Vetores de Tração 2026: Onde aplicar para o lifting natural", "Calculadora de Diluição de Bioestimuladores: Maximize rendimento e lucro", "Termo de Consentimento para Exossomos: Segurança jurídica para novas tecnologias", "Protocolo de Manejo de Intercorrências: O que fazer em nódulos ou edema"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="p-4 rounded-xl bg-muted/50 border border-border text-sm text-muted-foreground flex items-center gap-2 hover:border-accent/50 hover:text-accent transition-all duration-300"><ArrowRight className="w-4 h-4 text-accent flex-shrink-0" /> {t}</a>
            ))}
          </div>
        </div>

        <div className="max-w-5xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-6"><BarChart3 className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Harmonização Tradicional vs. Bioarquitetura 2026</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
              <thead><tr className="bg-accent/10"><th className="p-3 text-left font-semibold text-foreground">Critério</th><th className="p-3 text-left font-semibold text-foreground">Tradicional</th><th className="p-3 text-left font-semibold text-accent">Bioarquitetura (Drastikos)</th></tr></thead>
              <tbody className="divide-y divide-border">
                {[
                  ["Objetivo", "Volumizar e mudar formas", "Estimular Colágeno e Reestruturar"],
                  ["Material Principal", "HA de alta densidade", "Bioestimuladores, PDRN e Exossomos"],
                  ["Visual Final", "Pillow Face (Rosto inchado)", "Naturalidade e Qualidade de Pele"],
                  ["Frequência", "Reaplicação por perda de volume", "Manutenção da Saúde Celular Anual"],
                ].map(([c, a, b]) => (
                  <tr key={c} className="hover:bg-muted/30"><td className="p-3 text-muted-foreground">{c}</td><td className="p-3 text-muted-foreground">{a}</td><td className="p-3 text-foreground font-medium">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <div className="flex items-center gap-2 justify-center mb-4"><Rocket className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Do Furo à Transformação Genética</h3></div>
          <p className="text-muted-foreground mb-8 leading-relaxed">Enquanto você aprimora retroinjeções e vetores estratégicos, a Drastikos garante que sua marca seja referência em rejuvenescimento elegante.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-8 py-6 font-semibold group rounded-full">
            Comparação de preços e marcas 2026
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {["Checklist: Materiais para sala de injetáveis padrão ouro", "Webinar: Como introduzir Exossomos no seu faturamento mensal", "Dicas de Carreira, Ciência e Sucesso na Estética"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 border border-border text-xs text-muted-foreground hover:border-accent/50 hover:text-accent transition-all"><Bookmark className="w-3 h-3" /> {t}</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionBioestimuladores;
