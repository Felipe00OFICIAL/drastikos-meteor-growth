import meteoroIcon from "@/assets/meteoro-icon.png";
import { ArrowRight, ExternalLink, ClipboardList } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import AnimatedSection from "./AnimatedSection";
import imgPrescricao from "@/assets/medicos/prescricao.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionPrescricao = () => {
  const handleCTA = () => {
    openWhatsApp("Olá! Quero que minha identidade visual acompanhe o nível da minha medicina.", "lp_medicos_prescricao");
  };

  return (
    <section className="py-12 sm:py-20 bg-muted/30">
      <div className="container mx-auto px-6 sm:px-8">
        <AnimatedSection>
          <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto mb-16">
            <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
              <img src={imgPrescricao} alt="Médico escrevendo prescrição" loading="lazy" width={1280} height={720} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-6 uppercase tracking-widest">
                <ClipboardList className="w-4 h-4" />
                Prescrição Médica
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 font-display font-serif">
                Como prescrever <span className="gradient-text">Medicamento/Dosagem</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Não confie apenas na memória. Utilize as bases de dados atualizadas para garantir a segurança do paciente.
              </p>
            </div>
          </div>
        </AnimatedSection>

        {/* Fontes de consulta */}
        <AnimatedSection delay={100}>
          <div className="max-w-4xl mx-auto mb-16">
            <h3 className="text-xl font-bold text-foreground mb-6 font-display font-serif"><img src={meteoroIcon} alt="" className="inline-block w-5 h-5 mr-1 align-middle" /> Fontes de Consulta Rápida</h3>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {[
                { label: "Bulário Eletrônico da ANVISA", desc: "Consulta Oficial de Bulas", url: googleSearchUrl("Bulário Eletrônico da ANVISA Consulta Oficial de Bulas") },
                { label: "Dicionário de Especialidades Farmacêuticas (DEF)", desc: "Guia de Medicamentos", url: googleSearchUrl("Dicionário de Especialidades Farmacêuticas (DEF) Guia de Medicamentos") },
                { label: "Calculadoras de Dose (Pediátrica/Renal)", desc: "Acesso Rápido", url: googleSearchUrl("Calculadoras de Dose (Pediátrica/Renal) Acesso Rápido") },
                { label: "Interações Medicamentosas", desc: "Checar Combinações no Medscape", url: googleSearchUrl("Interações Medicamentosas Checar Combinações no Medscape") },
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

        {/* Checklist */}
        <AnimatedSection delay={200}>
          <div className="max-w-4xl mx-auto mb-16">
            <h3 className="text-xl font-bold text-foreground mb-6 font-display font-serif">🛠️ Checklist para uma Prescrição Impecável</h3>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {[
                { num: "1", title: "Identificação do Paciente", desc: "Nome completo e, se possível, CPF ou data de nascimento." },
                { num: "2", title: "Posologia Clara", desc: "Evite siglas confusas; escreva por extenso se a dose for crítica (ex: UI, mcg)." },
                { num: "3", title: "Duração do Tratamento", desc: "Especifique o tempo total ou a quantidade de caixas para evitar interrupções." },
                { num: "4", title: "Via de Administração", desc: "Deixe claro se é VO, IM, IV, SC ou Tópico (especialmente em pediatria)." },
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

        {/* Tabela */}
        <AnimatedSection delay={250}>
          <div className="max-w-4xl mx-auto mb-16">
            <h3 className="text-xl font-bold text-foreground mb-6 font-display font-serif">📊 Tipos de Receita e Validades (Brasil)</h3>
            <div className="overflow-x-auto rounded-xl border border-border">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-accent/10">
                    <th className="text-left p-4 font-semibold text-foreground">Tipo de Receituário</th>
                    <th className="text-left p-4 font-semibold text-foreground">Cor / Modelo</th>
                    <th className="text-left p-4 font-semibold text-accent">Validade Comum</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  <tr className="bg-card"><td className="p-4 text-foreground">Simples</td><td className="p-4 text-muted-foreground">Branco</td><td className="p-4 text-accent font-medium">30 a 180 dias</td></tr>
                  <tr className="bg-card"><td className="p-4 text-foreground">Controle Especial (C1)</td><td className="p-4 text-muted-foreground">Branco (2 vias)</td><td className="p-4 text-accent font-medium">30 dias</td></tr>
                  <tr className="bg-card"><td className="p-4 text-foreground">Notificação A (Amarela)</td><td className="p-4 text-muted-foreground">Amarela (Papel oficial)</td><td className="p-4 text-accent font-medium">30 dias</td></tr>
                  <tr className="bg-card"><td className="p-4 text-foreground">Notificação B (Azul)</td><td className="p-4 text-muted-foreground">Azul (Papel oficial)</td><td className="p-4 text-accent font-medium">30 dias</td></tr>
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
              <h3 className="text-xl font-bold text-white mb-4 font-display font-serif">🚀 Da Conduta ao Encantamento</h3>
              <p className="text-white/70 mb-6 leading-relaxed">
                Uma prescrição bem feita evita erros; uma prescrição bem apresentada encanta o paciente. Enquanto você garante a dose certa, a Drastikos garante que sua apresentação visual reforce que você é um médico de alto nível.
              </p>
              <Button onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-4 sm:px-6 py-4 sm:py-5 text-xs sm:text-base font-semibold whitespace-normal h-auto leading-tight group rounded-full">
                Fale com um estrategista Drastikos 💬
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </AnimatedSection>

        {/* Atalhos */}
        <AnimatedSection delay={400}>
          <div className="max-w-4xl mx-auto">
            <h3 className="text-lg font-bold text-foreground mb-4 font-display font-serif">📌 Atalhos Úteis</h3>
            <div className="flex flex-wrap gap-3">
              {[
                { label: "Relação Nacional de Medicamentos (RENAME): Consultar SUS", url: googleSearchUrl("Relação Nacional de Medicamentos (RENAME): Consultar SUS") },
                { label: "Padrão de Receita Digital (ITI): Validar Assinatura Digital", url: googleSearchUrl("Padrão de Receita Digital (ITI): Validar Assinatura Digital") },
                { label: "Dicas de Comunicação com o Paciente: Blog Drastikos", url: googleSearchUrl("Dicas de Comunicação com o Paciente: Blog Drastikos") },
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

export default SectionPrescricao;
