import meteoroIcon from "@/assets/meteoro-icon.png";
import { ArrowRight, ExternalLink, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import AnimatedSection from "./AnimatedSection";
import imgPacientes from "@/assets/medicos/pacientes-particulares.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionPacientesParticulares = () => {
  const handleCTA = () => {
    openWhatsApp("Olá! Quero parar de depender de convênios e lotar minha agenda particular.", "lp_medicos_pacientes_particulares");
  };

  return (
    <section className="py-12 sm:py-20 bg-muted/30">
      <div className="container mx-auto px-6 sm:px-8">
        <AnimatedSection>
          <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto mb-16">
            <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
              <img src={imgPacientes} alt="Médico atendendo paciente particular" loading="lazy" width={800} height={533} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-6 uppercase tracking-widest">
                <Target className="w-4 h-4" />
                Pacientes Particulares
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 font-display font-serif">
                Como atrair <span className="gradient-text">pacientes particulares</span> para o consultório
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Para atrair o paciente que valoriza sua consulta e paga o preço justo, você precisa dominar os fundamentos certos.
              </p>
            </div>
          </div>
        </AnimatedSection>

        {/* 4 Pilares */}
        <AnimatedSection delay={100}>
          <div className="max-w-4xl mx-auto mb-16">
            <h3 className="text-xl font-bold text-foreground mb-6 font-display font-serif">📍 Os 4 Pilares da Atração</h3>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {[
                { num: "1", title: "Posicionamento de Especialista", desc: "Pare de falar para \"todo mundo\". Quem fala para todos não é referência para ninguém." },
                { num: "2", title: "Presença no Google (Fundo de Funil)", desc: "O paciente que busca \"Endocrinologista em [Sua Cidade]\" já decidiu agendar. Você precisa estar lá." },
                { num: "3", title: "Autoridade no Instagram (Meio de Funil)", desc: "Onde o paciente te \"valida\". Ele vê seus vídeos, entende sua didática e cria confiança antes da consulta." },
                { num: "4", title: "Experiência do Paciente (Offline)", desc: "O marketing traz o paciente uma vez; o atendimento impecável o faz indicar outros dez." },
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
            <h3 className="text-xl font-bold text-foreground mb-6 font-display font-serif"><img src={meteoroIcon} alt="" className="inline-block w-5 h-5 mr-1 align-middle" /> Ferramentas de Crescimento Drastikos</h3>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {[
                { label: "Google Meu Negócio", desc: "Ajustar sua Localização", url: googleSearchUrl("Google Meu Negócio para médicos ajustar localização") },
                { label: "Análise de Perfil Ético", desc: "O que o CODAME permite?", url: googleSearchUrl("CODAME CFM publicidade médica o que pode") },
                { label: "Calculadora de Ticket Médio", desc: "Quanto cobrar na consulta?", url: googleSearchUrl("Calculadora de ticket médio consulta médica particular") },
                { label: "Benchmarking de Mercado", desc: "Ver Cases de Sucesso Drastikos", url: googleSearchUrl("Cases de sucesso marketing médico Drastikos") },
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
            <h3 className="text-xl font-bold text-foreground mb-6 font-display font-serif">📊 Particular vs. Convênio: O Impacto no seu Estilo de Vida</h3>
            <div className="overflow-x-auto rounded-xl border border-border">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-accent/10">
                    <th className="text-left p-4 font-semibold text-foreground">Critério</th>
                    <th className="text-left p-4 font-semibold text-foreground">Atendimento por Convênio</th>
                    <th className="text-left p-4 font-semibold text-accent">Atendimento Particular</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  <tr className="bg-card"><td className="p-4 text-foreground">Tempo de Consulta</td><td className="p-4 text-muted-foreground">10 a 15 minutos (Correria)</td><td className="p-4 text-accent font-medium">45 a 90 minutos (Qualidade)</td></tr>
                  <tr className="bg-card"><td className="p-4 text-foreground">Remuneração</td><td className="p-4 text-muted-foreground">Baixa e com glosas/atrasos</td><td className="p-4 text-accent font-medium">Imediata e com valor justo</td></tr>
                  <tr className="bg-card"><td className="p-4 text-foreground">Volume de Pacientes</td><td className="p-4 text-muted-foreground">Alto (Gera burnout)</td><td className="p-4 text-accent font-medium">Estratégico (Gera autoridade)</td></tr>
                  <tr className="bg-card"><td className="p-4 text-foreground">Marketing</td><td className="p-4 text-muted-foreground">Depende da lista do plano</td><td className="p-4 text-accent font-medium">Você é o dono da sua demanda</td></tr>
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
              <h3 className="text-xl font-bold text-white mb-4 font-display font-serif">🚀 Do Consultório Vazio à Agenda Particular Cheia</h3>
              <p className="text-white/70 mb-6 leading-relaxed">
                O marketing médico não é sobre "likes", é sobre agendamentos. Enquanto outros tentam a sorte com dancinhas, os clientes Drastikos utilizam estratégias sólidas de anúncios e branding para dominar o mercado local.
              </p>
              <Button onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-4 sm:px-6 py-4 sm:py-5 text-xs sm:text-base font-semibold whitespace-normal h-auto leading-tight group rounded-full">
                Falar com Especialista via WhatsApp 💬
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </AnimatedSection>

        {/* Atalhos */}
        <AnimatedSection delay={300}>
          <div className="max-w-4xl mx-auto">
            <h3 className="text-lg font-bold text-foreground mb-4 font-display font-serif">📌 Links para a sua Liberdade</h3>
            <div className="flex flex-wrap gap-3">
              {[
                { label: "Guia: Como sair dos Convênios: Passo a passo", url: googleSearchUrl("Como sair dos convênios médicos passo a passo jurídico") },
                { label: "Script de Atendimento para Secretárias", url: googleSearchUrl("Script de atendimento secretária consultório médico") },
                { label: "Dicas de Marketing Médico: Instagram Drastikos", url: googleSearchUrl("Drastikos marketing médico Instagram dicas") },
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

export default SectionPacientesParticulares;
