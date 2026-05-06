import meteoroIcon from "@/assets/meteoro-icon.png";
import imgCrm from "@/assets/medicos/crm.png";
import { ArrowRight, ExternalLink, FileCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import AnimatedSection from "./AnimatedSection";
import { googleSearchUrl } from "@/lib/google-search";

const SectionCRM = () => {
  const handleCTA = () => {
    openWhatsApp("Olá! Estou aguardando/já tenho meu CRM e quero preparar meu marketing.", "lp_medicos_crm");
  };

  return (
    <section className="py-12 sm:py-20 bg-muted/30">
      <div className="container mx-auto px-6 sm:px-8">
        <AnimatedSection>
          <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto mb-16">
            <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
              <img src={imgCrm} alt="CRM Médico - Tudo que você precisa saber" className="w-full h-auto object-cover" />
            </div>
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-6 uppercase tracking-widest">
                <FileCheck className="w-4 h-4" />
                Registro Profissional
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 font-display font-serif">
                Inscrição definitiva <span className="gradient-text">CRM [Estado]</span> documentos
              </h2>
            </div>
          </div>
        </AnimatedSection>

        {/* Checklist */}
        <AnimatedSection delay={100}>
          <div className="max-w-4xl mx-auto mb-16">
            <h3 className="text-xl font-bold text-foreground mb-6 font-display font-serif"><img src={meteoroIcon} alt="" className="inline-block w-5 h-5 mr-1 align-middle" /> Checklist Geral</h3>
            <p className="text-muted-foreground mb-6">Embora cada estado tenha pequenas variações, estes são os documentos essenciais:</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { num: "1", title: "Diploma Original", desc: "Ou Certificado de Conclusão com data de colação." },
                { num: "2", title: "RG e CPF", desc: "Não vale CNH para o primeiro registro." },
                { num: "3", title: "Título de Eleitor", desc: "Com comprovante de quitação eleitoral." },
                { num: "4", title: "Certificado de Reservista", desc: "Para médicos do sexo masculino." },
                { num: "5", title: "Comprovante de Residência", desc: "Atualizado (últimos 90 dias)." },
                { num: "6", title: "Fotos 3x4 recentes", desc: "Padrão biométrico." },
              ].map((item) => (
                <div key={item.num} className="flex gap-3 p-4 rounded-xl border border-border bg-card">
                  <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
                    <span className="text-accent font-bold text-sm">{item.num}</span>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm">{item.title}</p>
                    <p className="text-xs text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* Links por região */}
        <AnimatedSection delay={150}>
          <div className="max-w-4xl mx-auto mb-16">
            <h3 className="text-xl font-bold text-foreground mb-6 font-display font-serif">🛠️ Links Diretos por Região (Fontes Oficiais)</h3>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {[
                { label: "CRM-SP (Cremesp)", desc: "Agendamento e Pré-Inscrição", url: googleSearchUrl("CRM-SP (Cremesp) Agendamento e Pré-Inscrição") },
                { label: "CRM-RJ (Cremerj)", desc: "Portal do Médico", url: googleSearchUrl("CRM-RJ (Cremerj) Portal do Médico") },
                { label: "CRM-MG (CRMMG)", desc: "Serviços Online", url: googleSearchUrl("CRM-MG (CRMMG) Serviços Online") },
                { label: "Portal CFM", desc: "Busca de outros Estados", url: googleSearchUrl("Portal CFM Busca de outros Estados") },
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
            <h3 className="text-xl font-bold text-foreground mb-6 font-display font-serif">📊 Prazos e Taxas (O que esperar)</h3>
            <div className="overflow-x-auto rounded-xl border border-border">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-accent/10">
                    <th className="text-left p-4 font-semibold text-foreground">Etapa</th>
                    <th className="text-left p-4 font-semibold text-foreground">Prazo Estimado</th>
                    <th className="text-left p-4 font-semibold text-accent">Custo Aproximado</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  <tr className="bg-card"><td className="p-4 text-foreground">Análise Documental</td><td className="p-4 text-muted-foreground">5 a 15 dias úteis</td><td className="p-4 text-accent font-medium">Taxa de Inscrição + Carteira</td></tr>
                  <tr className="bg-card"><td className="p-4 text-foreground">Solenidade/Entrega</td><td className="p-4 text-muted-foreground">Conforme calendário regional</td><td className="p-4 text-accent font-medium">Anuidade Proporcional</td></tr>
                  <tr className="bg-card"><td className="p-4 text-foreground">Número do CRM</td><td className="p-4 text-muted-foreground">Liberado após homologação</td><td className="p-4 text-accent font-medium">Consultar Tabela</td></tr>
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
              <h3 className="text-xl font-bold text-white mb-4 font-display font-serif">🚀 Do Registro à Referência</h3>
              <p className="text-white/70 mb-6 leading-relaxed">
                Ter o número do CRM é o requisito legal. Ser a primeira escolha dos pacientes é o requisito do sucesso. Não espere meses para ser conhecido; comece seu marketing junto com o seu registro.
              </p>
              <Button onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-4 sm:px-6 py-4 sm:py-5 text-xs sm:text-base font-semibold whitespace-normal h-auto leading-tight group rounded-full">
                Prepare seu marketing com a Drastikos 💬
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
                { label: "Consulta de Situação Cadastral: Portal CFM", url: googleSearchUrl("Consulta de Situação Cadastral: Portal CFM") },
                { label: "Emissão de Certidões Ético-Profissionais", url: googleSearchUrl("Emissão de Certidões Ético-Profissionais") },
                { label: "Dicas para o Recém-Formado: Blog Drastikos", url: googleSearchUrl("Dicas para o Recém-Formado: Blog Drastikos") },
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

export default SectionCRM;
