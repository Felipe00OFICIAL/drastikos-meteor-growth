import meteoroIcon from "@/assets/meteoro-icon.png";
import { ArrowRight, ExternalLink, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import AnimatedSection from "./AnimatedSection";
import imgFidelizacao from "@/assets/medicos/fidelizacao-pacientes.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionFidelizacao = () => {
  const handleCTA = () => {
    openWhatsApp("Olá! Quero criar uma jornada de encantamento no meu consultório.", "lp_medicos_fidelizacao");
  };

  return (
    <section className="py-12 sm:py-20 bg-muted/30">
      <div className="container mx-auto px-6 sm:px-8">
        <AnimatedSection>
          <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto mb-16">
            <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
              <img src={imgFidelizacao} alt="Médico fidelizando paciente no pós-consulta" loading="lazy" width={800} height={533} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-6 uppercase tracking-widest">
                <Heart className="w-4 h-4" />
                Fidelização
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 font-display font-serif">
                Fidelização de pacientes no <span className="gradient-text">pós-consulta</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Não deixe o paciente "esquecer" de você. Estruture sua clínica para ser inesquecível.
              </p>
            </div>
          </div>
        </AnimatedSection>

        {/* 4 Pilares */}
        <AnimatedSection delay={100}>
          <div className="max-w-4xl mx-auto mb-16">
            <h3 className="text-xl font-bold text-foreground mb-6 font-display font-serif">📍 Os 4 Pilares da Retenção</h3>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {[
                { num: "1", title: "Follow-up Ativo", desc: "Uma mensagem de cuidado 48h após a consulta gera 80% mais conexão." },
                { num: "2", title: "Lembretes de Retorno e Exames", desc: "Use seu software de gestão para avisar quando o check-up anual está próximo." },
                { num: "3", title: "Conteúdo Educativo Exclusivo", desc: "Envie vídeos ou PDFs rápidos sobre a patologia do paciente." },
                { num: "4", title: "Pesquisa de Satisfação (NPS)", desc: "Descubra o que o paciente amou e o que odiou antes que ele reclame no Google." },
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
            <h3 className="text-xl font-bold text-foreground mb-6 font-display font-serif"><img src={meteoroIcon} alt="" className="inline-block w-5 h-5 mr-1 align-middle" /> Ferramentas para Automatizar seu Cuidado</h3>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {[
                { label: "WhatsApp Business API", desc: "Automatize Mensagens de Boas-vindas", url: googleSearchUrl("WhatsApp Business API automatizar mensagens boas vindas") },
                { label: "Typeform / Google Forms", desc: "Criar Pesquisa de Satisfação", url: googleSearchUrl("Typeform Google Forms pesquisa satisfação paciente") },
                { label: "Mailchimp / RD Station", desc: "E-mails de Datas Comemorativas e Saúde", url: googleSearchUrl("Mailchimp RD Station email marketing médico") },
                { label: "Canva para Médicos", desc: "Criar Orientações de Alta Visuais", url: googleSearchUrl("Canva para médicos orientações visuais alta") },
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
            <h3 className="text-xl font-bold text-foreground mb-6 font-display font-serif">📊 Paciente de "Uma Vez" vs. Paciente Fiel</h3>
            <div className="overflow-x-auto rounded-xl border border-border">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-accent/10">
                    <th className="text-left p-4 font-semibold text-foreground">Critério</th>
                    <th className="text-left p-4 font-semibold text-foreground">Paciente Transacional</th>
                    <th className="text-left p-4 font-semibold text-accent">Paciente Fiel (Fã)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  <tr className="bg-card"><td className="p-4 text-foreground">Custo de Aquisição (CAC)</td><td className="p-4 text-muted-foreground">Alto (Investimento em anúncios)</td><td className="p-4 text-accent font-medium">Zero (Ele já está na sua base)</td></tr>
                  <tr className="bg-card"><td className="p-4 text-foreground">Ticket Médio</td><td className="p-4 text-muted-foreground">Apenas o valor da consulta</td><td className="p-4 text-accent font-medium">Realiza procedimentos e exames extras</td></tr>
                  <tr className="bg-card"><td className="p-4 text-foreground">Poder de Indicação</td><td className="p-4 text-muted-foreground">Baixo</td><td className="p-4 text-accent font-medium">Seu maior canal de marketing gratuito</td></tr>
                  <tr className="bg-card"><td className="p-4 text-foreground">Relação</td><td className="p-4 text-muted-foreground">Baseada em preço/conveniência</td><td className="p-4 text-accent font-medium">Baseada em confiança e autoridade</td></tr>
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
              <h3 className="text-xl font-bold text-white mb-4 font-display font-serif">🚀 Do Atendimento à Comunidade de Pacientes</h3>
              <p className="text-white/70 mb-6 leading-relaxed">
                Um consultório de sucesso é aquele que tem "fila de espera" formada por indicações. Enquanto você foca no diagnóstico, a Drastikos constrói a esteira de relacionamento que garante que seu paciente se sinta cuidado 365 dias por ano.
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
            <h3 className="text-lg font-bold text-foreground mb-4 font-display font-serif">📌 Atalhos Úteis para sua Clínica</h3>
            <div className="flex flex-wrap gap-3">
              {[
                { label: "Checklist: Recepção Nota 10: O que o paciente avalia", url: googleSearchUrl("Checklist recepção nota 10 consultório médico paciente avalia") },
                { label: "Guia: Como pedir Avaliação no Google", url: googleSearchUrl("Como pedir avaliação Google consultório médico prova social") },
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

export default SectionFidelizacao;
