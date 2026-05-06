import meteoroIcon from "@/assets/meteoro-icon.png";
import { ArrowRight, ExternalLink, Scale } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import AnimatedSection from "./AnimatedSection";
import imgDireito from "@/assets/medicos/direito-medico.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionDireitoMedico = () => {
  const handleCTA = () => {
    openWhatsApp("Olá! Estou enfrentando uma crise de imagem e preciso de suporte.", "lp_medicos_direito_medico");
  };

  return (
    <section className="py-12 sm:py-20 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <AnimatedSection>
          <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto mb-16">
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-6 uppercase tracking-widest">
                <Scale className="w-4 h-4" />
                Direito Médico
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 font-display font-serif">
                Direito Médico: defesa em <span className="gradient-text">processos ético-profissionais</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Não responda por impulso. Siga o protocolo de segurança jurídica imediatamente ao receber uma notificação.
              </p>
            </div>
            <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
              <img src={imgDireito} alt="Direito médico e defesa profissional" loading="lazy" width={800} height={533} className="w-full h-full object-cover" />
            </div>
          </div>
        </AnimatedSection>

        {/* O que fazer */}
        <AnimatedSection delay={100}>
          <div className="max-w-4xl mx-auto mb-16">
            <h3 className="text-xl font-bold text-foreground mb-6 font-display font-serif">📍 O que fazer ao receber uma notificação</h3>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {[
                { num: "1", title: "Mantenha o Sigilo", desc: "Não discuta o caso em grupos de WhatsApp ou redes sociais; isso pode ser usado contra você." },
                { num: "2", title: "Cópia Integral do Prontuário", desc: "É sua principal peça de defesa. Certifique-se de que está completo e legível." },
                { num: "3", title: "Prazo de Defesa Prévia", desc: "Geralmente você tem 15 dias para apresentar sua versão. Perder esse prazo pode levar à revelia." },
                { num: "4", title: "Advogado Especialista", desc: "O Direito Médico tem ritos próprios. Um advogado generalista pode não conhecer as nuances do CPEP." },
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

        {/* Fontes */}
        <AnimatedSection delay={150}>
          <div className="max-w-4xl mx-auto mb-16">
            <h3 className="text-xl font-bold text-foreground mb-6 font-display font-serif"><img src={meteoroIcon} alt="" className="inline-block w-5 h-5 mr-1 align-middle" /> Fontes Oficiais e Consultas Rápidas</h3>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {[
                { label: "Código de Processo Ético (CPEP)", desc: "Ler Regras do Julgamento", url: googleSearchUrl("Código de Processo Ético Profissional CPEP CFM") },
                { label: "Código de Ética Médica (CEM)", desc: "Rever Artigos e Infrações", url: googleSearchUrl("Código de Ética Médica CEM artigos infrações") },
                { label: "Consulta de Jurisprudência Ética", desc: "Decisões do CFM", url: googleSearchUrl("Jurisprudência ética médica decisões CFM") },
                { label: "Busca de Advogados Especialistas", desc: "Portal da OAB (Direito à Saúde)", url: googleSearchUrl("OAB busca advogados especialistas direito médico saúde") },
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
            <h3 className="text-xl font-bold text-foreground mb-6 font-display font-serif">📊 As Etapas de um Processo no CRM</h3>
            <div className="overflow-x-auto rounded-xl border border-border">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-accent/10">
                    <th className="text-left p-4 font-semibold text-foreground">Fase</th>
                    <th className="text-left p-4 font-semibold text-foreground">O que acontece?</th>
                    <th className="text-left p-4 font-semibold text-accent">Nível de Risco</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  <tr className="bg-card"><td className="p-4 text-foreground">Sindicância</td><td className="p-4 text-muted-foreground">Investigação inicial para ver se há indícios de erro</td><td className="p-4 text-accent font-medium">Inicial (Pode ser arquivado)</td></tr>
                  <tr className="bg-card"><td className="p-4 text-foreground">Processo Ético (PEP)</td><td className="p-4 text-muted-foreground">Julgamento formal e produção de provas</td><td className="p-4 text-accent font-medium">Alto (Pode gerar punição)</td></tr>
                  <tr className="bg-card"><td className="p-4 text-foreground">Julgamento</td><td className="p-4 text-muted-foreground">Conselho decide pela absolvição ou sanção</td><td className="p-4 text-accent font-medium">Decisivo</td></tr>
                  <tr className="bg-card"><td className="p-4 text-foreground">Recurso ao CFM</td><td className="p-4 text-muted-foreground">Instância máxima em Brasília</td><td className="p-4 text-accent font-medium">Última Chance</td></tr>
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
              <h3 className="text-xl font-bold text-white mb-4 font-display font-serif">🚀 Do Tribunal à Recuperação da Autoridade</h3>
              <p className="text-white/70 mb-6 leading-relaxed">
                Um processo não define sua carreira, mas a forma como você lida com ele, sim. Enquanto seus advogados cuidam da defesa jurídica, a Drastikos blinda sua presença digital.
              </p>
              <Button onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-4 sm:px-6 py-4 sm:py-5 text-xs sm:text-base font-semibold whitespace-normal h-auto leading-tight group rounded-full">
                Falar com Consultor Drastikos em Sigilo 💬
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </AnimatedSection>

        {/* Atalhos */}
        <AnimatedSection delay={300}>
          <div className="max-w-4xl mx-auto">
            <h3 className="text-lg font-bold text-foreground mb-4 font-display font-serif">📌 Atalhos Úteis para sua Defesa</h3>
            <div className="flex flex-wrap gap-3">
              {[
                { label: "Penas Disciplinares: Quais são as 5 sanções possíveis?", url: googleSearchUrl("Penas disciplinares CRM 5 sanções possíveis médico") },
                { label: "Checklist: Prontuário de Defesa: O que não pode faltar", url: googleSearchUrl("Checklist prontuário de defesa médico o que não pode faltar") },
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

export default SectionDireitoMedico;
