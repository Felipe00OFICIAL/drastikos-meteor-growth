import meteoroIcon from "@/assets/meteoro-icon.png";
import imgSeguro from "@/assets/medicos/seguro.png";
import { ArrowRight, ExternalLink, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import AnimatedSection from "./AnimatedSection";
import { googleSearchUrl } from "@/lib/google-search";

const SectionSeguro = () => {
  const handleCTA = () => {
    openWhatsApp("Olá! Quero crescer com segurança e ética. Me fale sobre o Método Drastikos de Branding Médico.", "lp_medicos_seguro");
  };

  return (
    <section className="py-12 sm:py-20 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <AnimatedSection>
          <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto mb-16">
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-6 uppercase tracking-widest">
                <Shield className="w-4 h-4" />
                Segurança Profissional
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 font-display font-serif">
                Seguro de responsabilidade civil para <span className="gradient-text">recém-formados</span>
              </h2>
            </div>
            <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl">
              <img src={imgSeguro} alt="Seguro de responsabilidade civil profissional" className="w-full h-auto object-cover" />
            </div>
          </div>
        </AnimatedSection>

        {/* Pilares */}
        <AnimatedSection delay={100}>
          <div className="max-w-4xl mx-auto mb-16">
            <h3 className="text-xl font-bold text-foreground mb-6 font-display font-serif"><img src={meteoroIcon} alt="" className="inline-block w-5 h-5 mr-1 align-middle" /> O que você precisa saber</h3>
            <p className="text-muted-foreground mb-6">Antes de contratar qualquer apólice, verifique se o seguro cobre estes 4 pilares essenciais:</p>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {[
                { num: "1", title: "Custos de Defesa", desc: "O seguro paga os advogados ou apenas a indenização final? Priorize quem paga a defesa." },
                { num: "2", title: "Retroatividade", desc: "A cobertura vale para fatos ocorridos antes da contratação, mas processados depois?" },
                { num: "3", title: "Extensão de Cobertura", desc: "O seguro cobre você em todos os hospitais e plantões ou apenas em um local específico?" },
                { num: "4", title: "Chefe de Equipe", desc: "Se você for preceptor ou chefe de plantão, sua apólice cobre atos dos seus subordinados?" },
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

        {/* Onde cotar */}
        <AnimatedSection delay={150}>
          <div className="max-w-4xl mx-auto mb-16">
            <h3 className="text-xl font-bold text-foreground mb-6 font-display font-serif">🛠️ Onde Cotar e Pesquisar (Fontes Seguras)</h3>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {[
                { label: "Corretoras Especializadas (Anadem/Aproseg)", desc: "Comparar Planos", url: googleSearchUrl("Corretoras Especializadas (Anadem/Aproseg) Comparar Planos") },
                { label: "Seguradoras de Referência (Unimed/Porto)", desc: "Ver Coberturas Médicas", url: googleSearchUrl("Seguradoras de Referência (Unimed/Porto) Ver Coberturas Médicas") },
                { label: "Sociedades de Especialidade", desc: "Verifique Convênios com seu Conselho", url: googleSearchUrl("Sociedades de Especialidade Verifique Convênios com seu Conselho") },
                { label: "Direito Médico", desc: "Consultar Jurisprudências Recentes", url: googleSearchUrl("Direito Médico Consultar Jurisprudências Recentes") },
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
            <h3 className="text-xl font-bold text-foreground mb-6 font-display font-serif">📊 Comparativo: Seguro Individual vs. Defesa Jurídica</h3>
            <div className="overflow-x-auto rounded-xl border border-border">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-accent/10">
                    <th className="text-left p-4 font-semibold text-foreground">Critério</th>
                    <th className="text-left p-4 font-semibold text-foreground">Seguro de Responsabilidade</th>
                    <th className="text-left p-4 font-semibold text-accent">Sociedade de Defesa</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  <tr className="bg-card"><td className="p-4 text-foreground">Foco</td><td className="p-4 text-muted-foreground">Indenizações em dinheiro</td><td className="p-4 text-accent font-medium">Defesa jurídica e blindagem</td></tr>
                  <tr className="bg-card"><td className="p-4 text-foreground">Custo</td><td className="p-4 text-muted-foreground">Variável conforme especialidade</td><td className="p-4 text-accent font-medium">Mensalidade fixa</td></tr>
                  <tr className="bg-card"><td className="p-4 text-foreground">Advogados</td><td className="p-4 text-muted-foreground">Indicados pela seguradora</td><td className="p-4 text-accent font-medium">Especialistas em Direito Médico</td></tr>
                  <tr className="bg-card"><td className="p-4 text-foreground">Ideal para</td><td className="p-4 text-muted-foreground">Cirurgiões e Especialidades de Risco</td><td className="p-4 text-accent font-medium">Recém-formados em Plantão</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </AnimatedSection>

        {/* CTA */}
        <AnimatedSection delay={300}>
          <div className="max-w-4xl mx-auto mb-16 p-4 sm:p-8 rounded-xl sm:rounded-2xl gradient-space relative overflow-hidden">
            <div className="absolute inset-0 bg-grid-dark opacity-20" />
            <div className="relative z-10">
              <h3 className="text-xl font-bold text-white mb-4 font-display font-serif">🚀 Do Medo à Autoridade</h3>
              <p className="text-white/70 mb-6 leading-relaxed">
                Trabalhar com medo de processos trava sua carreira. Ter um seguro te dá paz no plantão; ter a Drastikos te dá segurança para crescer. Enquanto você blinda seu CRM juridicamente, nós blindamos sua carreira com marketing sério, ético e focado.
              </p>
              <Button onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-4 sm:px-6 py-4 sm:py-5 text-xs sm:text-base font-semibold whitespace-normal h-auto leading-tight group rounded-full">
                Conheça o Método Drastikos de Branding Médico 💬
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </AnimatedSection>

        {/* Atalhos */}
        <AnimatedSection delay={400}>
          <div className="max-w-4xl mx-auto">
            <h3 className="text-lg font-bold text-foreground mb-4 font-display font-serif">📌 Atalhos Úteis para sua Segurança</h3>
            <div className="flex flex-wrap gap-3">
              {[
                { label: "Código de Ética Médica (Atualizado): Portal CFM", url: googleSearchUrl("Código de Ética Médica (Atualizado): Portal CFM") },
                { label: "Checklist: Termo de Consentimento", url: googleSearchUrl("Checklist: Termo de Consentimento") },
                { label: "Dicas de Prevenção de Erro Médico: Instagram Drastikos", url: googleSearchUrl("Dicas de Prevenção de Erro Médico: Instagram Drastikos") },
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

export default SectionSeguro;
