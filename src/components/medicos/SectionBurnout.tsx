import meteoroIcon from "@/assets/meteoro-icon.png";
import { ArrowRight, ExternalLink, Battery } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import AnimatedSection from "./AnimatedSection";
import imgBurnout from "@/assets/medicos/burnout-medico.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionBurnout = () => {
  const handleCTA = () => {
    openWhatsApp("Olá! Quero um plano estratégico para reduzir minha carga horária com segurança.", "lp_medicos_burnout");
  };

  return (
    <section className="py-12 sm:py-20 bg-muted/30">
      <div className="container mx-auto px-6 sm:px-8">
        <AnimatedSection>
          <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto mb-16">
            <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
              <img src={imgBurnout} alt="Médico em momento de descanso e bem-estar" loading="lazy" width={800} height={533} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-6 uppercase tracking-widest">
                <Battery className="w-4 h-4" />
                Saúde do Médico
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 font-display font-serif">
                Burnout médico: como <span className="gradient-text">reduzir carga horária</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Sair do ciclo de 60h+ semanais exige planejamento técnico e financeiro. Recupere sua saúde e qualidade de vida.
              </p>
            </div>
          </div>
        </AnimatedSection>

        {/* Como Iniciar */}
        <AnimatedSection delay={100}>
          <div className="max-w-4xl mx-auto mb-16">
            <h3 className="text-xl font-bold text-foreground mb-6 font-display font-serif">📍 Como Iniciar a Transição</h3>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {[
                { num: "1", title: "Cálculo da Hora-Médica", desc: "Descubra quanto você ganha \"limpo\" no plantão vs. no particular. Muitas vezes, 2 consultas equivalem a 12h de plantão." },
                { num: "2", title: "Seleção de Convênios", desc: "Identifique quais convênios pagam menos e tomam mais tempo. Comece o descredenciamento gradual." },
                { num: "3", title: "Terceirização de Processos", desc: "Pare de carregar a clínica nas costas. Use softwares e automações para focar na medicina." },
                { num: "4", title: "Investimento em Autoridade", desc: "Quanto maior sua autoridade percebida, maior pode ser seu ticket médio. Trabalhe menos, mantenha o faturamento." },
              ].map((item) => (
                <div key={item.num} className="flex flex-col sm:flex-row gap-2 sm:gap-4 p-3 sm:p-4 rounded-xl border border-border bg-card">
                  <div className="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-accent/10 flex items-center justify-center">
                    <span className="text-accent font-bold">{item.num}</span>
                  </div>
                  <div>
                    <p className="text-sm sm:text-base font-semibold text-foreground">{item.title}</p>
                    <p className="text-xs sm:text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* Ferramentas */}
        <AnimatedSection delay={150}>
          <div className="max-w-4xl mx-auto mb-16">
            <h3 className="text-xl font-bold text-foreground mb-6 font-display font-serif"><img src={meteoroIcon} alt="" className="inline-block w-5 h-5 mr-1 align-middle" /> Ferramentas de Apoio e Saúde Mental</h3>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {[
                { label: "Inventário de Burnout (Maslach)", desc: "Fazer Teste de Autoavaliação", url: googleSearchUrl("Inventário de Burnout Maslach teste autoavaliação médico") },
                { label: "Guia de Saúde Mental (CFM)", desc: "Cartilha de Prevenção ao Burnout", url: googleSearchUrl("CFM guia saúde mental médico prevenção burnout cartilha") },
                { label: "Plataformas de Teleterapia para Médicos", desc: "Buscar Suporte Sigiloso", url: googleSearchUrl("Teleterapia para médicos plataformas suporte sigiloso") },
                { label: "Comunidade Médica de Gestão", desc: "Trocar Experiências sobre Transição", url: googleSearchUrl("Comunidade médica gestão transição carreira") },
              ].map((link) => (
                <a key={link.label} href={link.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-4 rounded-xl border border-border bg-card hover:border-accent/50 hover:shadow-card transition-all duration-300 group">
                  <div>
                    <p className="font-semibold text-foreground group-hover:text-accent transition-colors">{link.label}</p>
                    <p className="text-xs sm:text-sm text-muted-foreground">{link.desc}</p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-accent transition-colors flex-shrink-0" />
                </a>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* Tabela */}
        <AnimatedSection delay={200}>
          <div className="max-w-4xl mx-auto mb-16">
            <h3 className="text-xl font-bold text-foreground mb-6 font-display font-serif">📊 O Ciclo do Burnout vs. O Ciclo da Liberdade</h3>
            <div className="overflow-x-auto rounded-xl border border-border">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-accent/10">
                    <th className="text-left p-4 font-semibold text-foreground">Critério</th>
                    <th className="text-left p-4 font-semibold text-foreground">Modelo de Exaustão</th>
                    <th className="text-left p-4 font-semibold text-accent">Modelo Drastikos (Particular)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  <tr className="bg-card"><td className="p-4 text-foreground">Origem da Renda</td><td className="p-4 text-muted-foreground">80% Plantões e Convênios</td><td className="p-4 text-accent font-medium">80% Consultas Particulares</td></tr>
                  <tr className="bg-card"><td className="p-4 text-foreground">Tempo Livre</td><td className="p-4 text-muted-foreground">Inexistente (Folga é para dormir)</td><td className="p-4 text-accent font-medium">Planejado (Família e hobbys)</td></tr>
                  <tr className="bg-card"><td className="p-4 text-foreground">Relação com Paciente</td><td className="p-4 text-muted-foreground">Mecânica e Apressada</td><td className="p-4 text-accent font-medium">Humanizada e de Alta Autoridade</td></tr>
                  <tr className="bg-card"><td className="p-4 text-foreground">Saúde Mental</td><td className="p-4 text-muted-foreground">Risco alto de Burnout</td><td className="p-4 text-accent font-medium">Equilíbrio e Realização Profissional</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </AnimatedSection>

        {/* CTA */}
        <AnimatedSection delay={250}>
          <div className="max-w-4xl mx-auto mb-16 p-4 sm:p-8 rounded-xl sm:rounded-2xl gradient-space relative overflow-hidden">
            <div className="absolute inset-0 bg-grid-dark opacity-20" />
            <div className="relative z-10">
              <h3 className="text-xl font-bold text-white mb-4 font-display font-serif">🚀 Do Esgotamento à Excelência Clínica</h3>
              <p className="text-white/70 mb-6 leading-relaxed">
                O Burnout rouba a sua capacidade de ser um médico brilhante. Enquanto você foca em se recuperar, a Drastikos constrói a sua "máquina de atração de pacientes" para que o seu retorno ao consultório seja focado em prazer, lucro e saúde.
              </p>
              <Button onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-4 sm:px-6 py-4 sm:py-5 text-xs sm:text-base font-semibold whitespace-normal h-auto leading-tight group rounded-full">
                Falar com Estrategista Drastikos 💬
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </AnimatedSection>

        {/* Atalhos */}
        <AnimatedSection delay={300}>
          <div className="max-w-4xl mx-auto">
            <h3 className="text-lg font-bold text-foreground mb-4 font-display font-serif">📌 Atalhos Úteis para sua Recuperação</h3>
            <div className="flex flex-wrap gap-3">
              {[
                { label: "Podcast: Gestão de Tempo para Médicos: Ouvir Dicas", url: googleSearchUrl("Podcast gestão de tempo para médicos dicas") },
                { label: "Checklist: Como delegar na Clínica: Manual de Processos", url: googleSearchUrl("Checklist como delegar clínica médica manual processos") },
              ].map((link) => (
                <a key={link.label} href={link.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-card hover:border-accent/50 text-sm text-muted-foreground hover:text-accent transition-all duration-300">
                  {link.label} <ExternalLink className="w-3 h-3" />
                </a>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default SectionBurnout;
