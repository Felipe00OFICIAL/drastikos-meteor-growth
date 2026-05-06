import meteoroIcon from "@/assets/meteoro-icon.png";
import { ArrowRight, ExternalLink, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import AnimatedSection from "./AnimatedSection";
import imgInstagram from "@/assets/medicos/autoridade-instagram.png";
import { googleSearchUrl } from "@/lib/google-search";

const SectionAutoridadeInstagram = () => {
  const handleCTA = () => {
    openWhatsApp("Olá! Quero transformar meu Instagram em uma máquina de agendamentos.", "lp_medicos_autoridade_instagram");
  };

  return (
    <section className="py-12 sm:py-20 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <AnimatedSection>
          <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto mb-16">
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-6 uppercase tracking-widest">
                <Instagram className="w-4 h-4" />
                Autoridade Digital
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 font-display font-serif">
                Como ser autoridade no <span className="gradient-text">Instagram/TikTok</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Para um médico ser respeitado nas redes e converter seguidores em pacientes, ele precisa de estratégia, não de dancinhas.
              </p>
            </div>
            <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
              <img src={imgInstagram} alt="Médico criando conteúdo para redes sociais" loading="lazy" width={800} height={533} className="w-full h-full object-cover" />
            </div>
          </div>
        </AnimatedSection>

        {/* 3 Pilares */}
        <AnimatedSection delay={100}>
          <div className="max-w-4xl mx-auto mb-16">
            <h3 className="text-xl font-bold text-foreground mb-6 font-display font-serif">📍 Os 3 Pilares da Autoridade</h3>
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                { num: "1", title: "Diferenciação (Nicho)", desc: "Pare de ser \"mais um clínico\". Seja o especialista que resolve o problema X para o público Y." },
                { num: "2", title: "Conteúdo de Valor", desc: "Ensine algo que o paciente possa aplicar hoje. Quem ensina, vira autoridade; quem só vende, vira SPAM." },
                { num: "3", title: "Consistência e Humanização", desc: "As pessoas se conectam com o CRM, mas agendam com o ser humano. Mostre os bastidores." },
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
            <h3 className="text-xl font-bold text-foreground mb-6 font-display font-serif"><img src={meteoroIcon} alt="" className="inline-block w-5 h-5 mr-1 align-middle" /> Ferramentas de Produção Drastikos</h3>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {[
                { label: "Manual do CODAME/CFM", desc: "O que pode e o que não pode", url: googleSearchUrl("CODAME CFM publicidade médica manual regras") },
                { label: "CapCut & InShot", desc: "Melhores Apps para Edição Rápida", url: googleSearchUrl("CapCut InShot melhores apps edição vídeo médico") },
                { label: "Banco de Temas Médicos", desc: "Ideias que engajam sem ferir a ética", url: googleSearchUrl("Ideias conteúdo médico Instagram ético") },
                { label: "Análise de Engajamento", desc: "Verifique a saúde do seu perfil", url: googleSearchUrl("Análise engajamento Instagram médico perfil") },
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
            <h3 className="text-xl font-bold text-foreground mb-6 font-display font-serif">📊 Instagram vs. TikTok: Onde focar?</h3>
            <div className="overflow-x-auto rounded-xl border border-border">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-accent/10">
                    <th className="text-left p-4 font-semibold text-foreground">Plataforma</th>
                    <th className="text-left p-4 font-semibold text-foreground">Perfil de Público</th>
                    <th className="text-left p-4 font-semibold text-accent">Objetivo Principal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  <tr className="bg-card"><td className="p-4 text-foreground">Instagram</td><td className="p-4 text-muted-foreground">Público 25-50 anos (Decisores)</td><td className="p-4 text-accent font-medium">Relacionamento e Validação</td></tr>
                  <tr className="bg-card"><td className="p-4 text-foreground">TikTok</td><td className="p-4 text-muted-foreground">Público Jovem e Viral</td><td className="p-4 text-accent font-medium">Alcance rápido e Visibilidade</td></tr>
                  <tr className="bg-card"><td className="p-4 text-foreground">YouTube Shorts</td><td className="p-4 text-muted-foreground">Busca por Intenção</td><td className="p-4 text-accent font-medium">Autoridade Técnica Profunda</td></tr>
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
              <h3 className="text-xl font-bold text-white mb-4 font-display font-serif">🚀 Do "Médico Blogueiro" à Autoridade Médica</h3>
              <p className="text-white/70 mb-6 leading-relaxed">
                O mercado está cheio de "médicos blogueiros" que divertem, mas não vendem. A Drastikos cria Autoridades Médicas que educam e lotam agendas. Enquanto você foca na medicina, nós cuidamos da narrativa, da estética e da estratégia.
              </p>
              <Button onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-4 sm:px-6 py-4 sm:py-5 text-xs sm:text-base font-semibold whitespace-normal h-auto leading-tight group rounded-full">
                Falar com Estrategista via WhatsApp 💬
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </AnimatedSection>

        {/* Atalhos */}
        <AnimatedSection delay={300}>
          <div className="max-w-4xl mx-auto">
            <h3 className="text-lg font-bold text-foreground mb-4 font-display font-serif">📌 Links para o Próximo Nível</h3>
            <div className="flex flex-wrap gap-3">
              {[
                { label: "Guia: Como Gravar Vídeos sem Vergonha: Checklist de Oratória", url: googleSearchUrl("Como gravar vídeos sem vergonha checklist oratória médico") },
                { label: "Equipamentos Básicos para Médicos: Microfone e Luz ideal", url: googleSearchUrl("Equipamentos básicos gravar vídeo médico microfone luz") },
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

export default SectionAutoridadeInstagram;
