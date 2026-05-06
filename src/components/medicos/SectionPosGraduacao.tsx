import meteoroIcon from "@/assets/meteoro-icon.png";
import imgSeloMec from "@/assets/medicos/selo-mec.webp";
import { ArrowRight, ExternalLink, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import AnimatedSection from "./AnimatedSection";
import { googleSearchUrl } from "@/lib/google-search";

const SectionPosGraduacao = () => {
  const handleCTA = () => {
    openWhatsApp("Olá! Quero transformar meu novo título em agenda cheia. Me fale sobre o marketing Drastikos.", "lp_medicos_posgrad");
  };

  return (
    <section className="py-12 sm:py-20 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <AnimatedSection>
          <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto mb-16">
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-6 uppercase tracking-widest">
                <Award className="w-4 h-4" />
                Educação Continuada
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 font-display font-serif">
                Pós-graduação médica reconhecida pelo <span className="gradient-text">MEC</span>
              </h2>
            </div>
            <div className="lg:w-[35%] flex-shrink-0">
              <img src={imgSeloMec} alt="Selo Pós-Graduação Reconhecida pelo MEC" className="w-full max-w-[280px] mx-auto h-auto object-contain" />
            </div>
          </div>
        </AnimatedSection>

        {/* Passo a passo */}
        <AnimatedSection delay={100}>
          <div className="max-w-4xl mx-auto mb-16">
            <h3 className="text-xl font-bold text-foreground mb-6 font-display font-serif"><img src={meteoroIcon} alt="" className="inline-block w-5 h-5 mr-1 align-middle" /> Como Consultar</h3>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {[
                { num: "1", title: "Portal e-MEC", desc: "A única fonte oficial do Ministério da Educação." },
                { num: "2", title: "Consulta por Instituição", desc: "Digite o nome da faculdade (mantenedora) e não apenas o nome do curso." },
                { num: "3", title: "Situação do Curso", desc: "Verifique se o status é \"Em atividade\" e se a nota é satisfatória." },
                { num: "4", title: "Diferença Vital", desc: "\"Reconhecida pelo MEC\" (Lato Sensu) é diferente de \"Título de Especialista\" (RQE via AMB/Residência)." },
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

        {/* Links */}
        <AnimatedSection delay={150}>
          <div className="max-w-4xl mx-auto mb-16">
            <h3 className="text-xl font-bold text-foreground mb-6 font-display font-serif">🛠️ Links e Ferramentas de Verificação</h3>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {[
                { label: "Consulta e-MEC", desc: "Verificar Cadastro da Instituição", url: googleSearchUrl("Consulta e-MEC Verificar Cadastro da Instituição") },
                { label: "Plataforma Sucupira (CAPES)", desc: "Consultar Mestrados e Doutorados", url: googleSearchUrl("Plataforma Sucupira (CAPES) Consultar Mestrados e Doutorados") },
                { label: "AMB - Títulos de Especialista", desc: "Regras para Prova de Título", url: googleSearchUrl("AMB - Títulos de Especialista Regras para Prova de Título") },
                { label: "CNE - Resoluções", desc: "Regras de Pós-graduação para Médicos", url: googleSearchUrl("CNE - Resoluções Regras de Pós-graduação para Médicos") },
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
            <h3 className="text-xl font-bold text-foreground mb-6 font-display font-serif">📊 Pós-graduação vs. Residência Médica</h3>
            <div className="overflow-x-auto rounded-xl border border-border">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-accent/10">
                    <th className="text-left p-4 font-semibold text-foreground">Critério</th>
                    <th className="text-left p-4 font-semibold text-foreground">Pós-graduação (MEC)</th>
                    <th className="text-left p-4 font-semibold text-accent">Residência Médica</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  <tr className="bg-card"><td className="p-4 text-foreground">Foco</td><td className="p-4 text-muted-foreground">Teórico-Prático (Acadêmico)</td><td className="p-4 text-accent font-medium">Prático-Imersivo (Serviço)</td></tr>
                  <tr className="bg-card"><td className="p-4 text-foreground">Gera RQE?</td><td className="p-4 text-muted-foreground">Não direto (Precisa de prova AMB)</td><td className="p-4 text-accent font-medium">Sim (Automático)</td></tr>
                  <tr className="bg-card"><td className="p-4 text-foreground">Carga Horária</td><td className="p-4 text-muted-foreground">Mínimo 360 horas</td><td className="p-4 text-accent font-medium">60 horas semanais</td></tr>
                  <tr className="bg-card"><td className="p-4 text-foreground">Ideal para</td><td className="p-4 text-muted-foreground">Atualização e Prova de Título</td><td className="p-4 text-accent font-medium">Obtenção de Título de Especialista</td></tr>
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
              <h3 className="text-xl font-bold text-white mb-4 font-display font-serif">🚀 Do Certificado ao Reconhecimento do Paciente</h3>
              <p className="text-white/70 mb-6 leading-relaxed">
                O MEC reconhece seu diploma, mas a Drastikos faz o mercado reconhecer sua expertise. Enquanto você estuda para ser o melhor, nós cuidamos para que seu público saiba que você é a escolha mais segura e qualificada.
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
                { label: "Lista de Especialidades Reconhecidas: Resolução CFM/AMB", url: googleSearchUrl("Lista de Especialidades Reconhecidas: Resolução CFM/AMB") },
                { label: "Validação de Diplomas Estrangeiros: Portal Carolina Bori", url: googleSearchUrl("Validação de Diplomas Estrangeiros: Portal Carolina Bori") },
                { label: "Dicas de Carreira Acadêmica: Blog Drastikos", url: googleSearchUrl("Dicas de Carreira Acadêmica: Blog Drastikos") },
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

export default SectionPosGraduacao;
