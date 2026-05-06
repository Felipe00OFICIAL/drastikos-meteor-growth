import meteoroIcon from "@/assets/meteoro-icon.png";
import { ArrowRight, ExternalLink, Monitor } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import AnimatedSection from "./AnimatedSection";
import imgSoftware from "@/assets/medicos/software-gestao.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionSoftwareGestao = () => {
  const handleCTA = () => {
    openWhatsApp("Olá! Quero integrar meu marketing com minha gestão clínica.", "lp_medicos_software_gestao");
  };

  return (
    <section className="py-12 sm:py-20 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <AnimatedSection>
          <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto mb-16">
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-6 uppercase tracking-widest">
                <Monitor className="w-4 h-4" />
                Software de Gestão
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 font-display font-serif">
                Software de gestão de clínica com <span className="gradient-text">prontuário eletrônico</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Não escolha apenas pelo preço. Para uma gestão profissional, seu software precisa dos pilares certos.
              </p>
            </div>
            <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
              <img src={imgSoftware} alt="Software de gestão clínica" loading="lazy" width={800} height={533} className="w-full h-full object-cover" />
            </div>
          </div>
        </AnimatedSection>

        {/* O que um PEP deve ter */}
        <AnimatedSection delay={100}>
          <div className="max-w-4xl mx-auto mb-16">
            <h3 className="text-xl font-bold text-foreground mb-6 font-display font-serif">📍 O que um PEP deve ter</h3>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {[
                { num: "1", title: "Certificação Digital", desc: "Suporte para assinatura ICP-Brasil (validade jurídica total)." },
                { num: "2", title: "Segurança de Dados (LGPD)", desc: "Criptografia de ponta a ponta e armazenamento em nuvem segura." },
                { num: "3", title: "Agenda Inteligente", desc: "Confirmação automática via WhatsApp para reduzir o no-show." },
                { num: "4", title: "Integração de Marketing", desc: "Possibilidade de extrair relatórios para entender de onde vêm seus pacientes." },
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

        {/* Comparativo */}
        <AnimatedSection delay={150}>
          <div className="max-w-4xl mx-auto mb-16">
            <h3 className="text-xl font-bold text-foreground mb-6 font-display font-serif"><img src={meteoroIcon} alt="" className="inline-block w-5 h-5 mr-1 align-middle" /> Comparativo das Plataformas Líderes</h3>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {[
                { label: "iClinic (Afya)", desc: "Foco em usabilidade e design intuitivo. Ideal para consultórios individuais.", url: googleSearchUrl("iClinic software médico conhecer planos") },
                { label: "Doctoralia Brasil", desc: "Gestão completa + Marketplace de agendamento líder no mundo.", url: googleSearchUrl("Doctoralia Brasil planos gestão médica") },
                { label: "Amplimed", desc: "Fortíssimo em gestão financeira e faturamento de convênios (TISS/TUSS).", url: googleSearchUrl("Amplimed software gestão clínica médica") },
                { label: "Feegow", desc: "Extremamente robusto para clínicas com múltiplas unidades.", url: googleSearchUrl("Feegow software gestão clínica") },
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
            <h3 className="text-xl font-bold text-foreground mb-6 font-display font-serif">📊 Por que o Software afeta seu Marketing?</h3>
            <div className="overflow-x-auto rounded-xl border border-border">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-accent/10">
                    <th className="text-left p-4 font-semibold text-foreground">Recurso do Software</th>
                    <th className="text-left p-4 font-semibold text-foreground">Impacto no Faturamento</th>
                    <th className="text-left p-4 font-semibold text-accent">Como a Drastikos ajuda?</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  <tr className="bg-card"><td className="p-4 text-foreground">Relatórios de Origem</td><td className="p-4 text-muted-foreground">Identifica qual anúncio traz lucro</td><td className="p-4 text-accent font-medium">Analisamos os dados para otimizar seus anúncios</td></tr>
                  <tr className="bg-card"><td className="p-4 text-foreground">Lembretes de Retorno</td><td className="p-4 text-muted-foreground">Fideliza e traz o paciente de volta</td><td className="p-4 text-accent font-medium">Criamos réguas de relacionamento automáticas</td></tr>
                  <tr className="bg-card"><td className="p-4 text-foreground">Prontuário Rápido</td><td className="p-4 text-muted-foreground">Sobra tempo para atenção ao paciente</td><td className="p-4 text-accent font-medium">O paciente sai encantado e te indica no Google</td></tr>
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
              <h3 className="text-xl font-bold text-white mb-4 font-display font-serif">🚀 Da Gestão Amadora ao Consultório de Alta Performance</h3>
              <p className="text-white/70 mb-6 leading-relaxed">
                Um software de gestão não serve apenas para "anotar nomes". Ele é a base de dados que a Drastikos usa para escalar seu consultório. Enquanto você atende com um PEP de ponta, nós usamos a inteligência dos dados para trazer mais pacientes particulares.
              </p>
              <Button onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-4 sm:px-6 py-4 sm:py-5 text-xs sm:text-base font-semibold whitespace-normal h-auto leading-tight group rounded-full">
                Falar com Especialista Drastikos 💬
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </AnimatedSection>

        {/* Atalhos */}
        <AnimatedSection delay={300}>
          <div className="max-w-4xl mx-auto">
            <h3 className="text-lg font-bold text-foreground mb-4 font-display font-serif">📌 Atalhos Úteis para sua Digitalização</h3>
            <div className="flex flex-wrap gap-3">
              {[
                { label: "Validar Assinatura Digital: Portal ITI", url: googleSearchUrl("Portal ITI validar assinatura digital") },
                { label: "Resolução CFM sobre Telemedicina: Ler Regras", url: googleSearchUrl("Resolução CFM telemedicina regras") },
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

export default SectionSoftwareGestao;
