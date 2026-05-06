import meteoroIcon from "@/assets/meteoro-icon.png";
import { ArrowRight, ExternalLink, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import AnimatedSection from "./AnimatedSection";
import imgApps from "@/assets/medicos/apps.png";
import { googleSearchUrl } from "@/lib/google-search";

const SectionWhitebook = () => {
  const handleCTA = () => {
    openWhatsApp("Olá! Quero que meu conhecimento clínico seja visto por milhares de pacientes.", "lp_medicos_whitebook");
  };

  return (
    <section className="py-12 sm:py-20 bg-muted/30">
      <div className="container mx-auto px-6 sm:px-8">
        <AnimatedSection>
          <div className="flex flex-col lg:flex-row-reverse items-center gap-12 max-w-6xl mx-auto mb-16">
            <div className="flex-1">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-6 uppercase tracking-widest">
                <Smartphone className="w-4 h-4" />
                Apps Médicos
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 font-display font-serif">
                <span className="gradient-text">Whitebook</span> vs Medscape
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Não perca tempo testando tudo. Veja o que cada plataforma entrega de melhor.
              </p>
            </div>
            <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl">
              <img src={imgApps} alt="Médico usando aplicativo de referência médica" loading="lazy" width={1280} height={720} className="w-full h-full object-cover" />
            </div>
          </div>
        </AnimatedSection>

        {/* Comparativo rápido */}
        <AnimatedSection delay={100}>
          <div className="max-w-4xl mx-auto mb-16">
            <h3 className="text-xl font-bold text-foreground mb-6 font-display font-serif"><img src={meteoroIcon} alt="" className="inline-block w-5 h-5 mr-1 align-middle" /> Comparativo Rápido</h3>
            <div className="grid grid-cols-2 gap-3 sm:gap-6">
              <div className="p-2 sm:p-3 sm:p-6 rounded-xl sm:rounded-2xl border border-border bg-card">
                <h4 className="text-lg font-bold text-foreground mb-2">Whitebook (Afya)</h4>
                <p className="text-sm text-muted-foreground mb-4">O favorito dos brasileiros. Conteúdo 100% em português, com foco em condutas baseadas no SUS e calculadoras específicas.</p>
                <a href={googleSearchUrl("Whitebook Web Afya")} target="_blank" rel="noopener noreferrer" className="text-accent text-sm font-medium hover:underline inline-flex items-center gap-1">Acessar Whitebook Web <ExternalLink className="w-3 h-3" /></a>
              </div>
              <div className="p-2 sm:p-3 sm:p-6 rounded-xl sm:rounded-2xl border border-border bg-card">
                <h4 className="text-lg font-bold text-foreground mb-2">Medscape</h4>
                <p className="text-sm text-muted-foreground mb-4">A referência global. Gratuito, em inglês, com atualizações mais rápidas e artigos científicos de alto impacto.</p>
                <a href={googleSearchUrl("Medscape Global")} target="_blank" rel="noopener noreferrer" className="text-accent text-sm font-medium hover:underline inline-flex items-center gap-1">Acessar Medscape Global <ExternalLink className="w-3 h-3" /></a>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Fatos */}
        <AnimatedSection delay={150}>
          <div className="max-w-4xl mx-auto mb-16">
            <h3 className="text-xl font-bold text-foreground mb-6 font-display font-serif">🛠️ Fatos Cruciais para sua Decisão</h3>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {[
                { num: "1", title: "Idioma", desc: "O Medscape exige inglês fluente. O Whitebook é otimizado para o português médico." },
                { num: "2", title: "Offline", desc: "O Whitebook permite baixar a base de dados (essencial para hospitais sem sinal)." },
                { num: "3", title: "Prescrição", desc: "O Whitebook já vem com modelos de receitas prontos (posologia de nomes comerciais do Brasil)." },
                { num: "4", title: "Custo", desc: "Medscape é 100% grátis. Whitebook tem versão free limitada e assinatura Premium." },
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
        <AnimatedSection delay={200}>
          <div className="max-w-4xl mx-auto mb-16">
            <h3 className="text-xl font-bold text-foreground mb-6 font-display font-serif">📊 Tabela de Comparação Direta</h3>
            <div className="overflow-x-auto rounded-xl border border-border">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-accent/10">
                    <th className="text-left p-4 font-semibold text-foreground">Recurso</th>
                    <th className="text-left p-4 font-semibold text-foreground">Whitebook</th>
                    <th className="text-left p-4 font-semibold text-accent">Medscape</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  <tr className="bg-card"><td className="p-4 text-foreground">Idioma</td><td className="p-4 text-muted-foreground">Português (Brasil)</td><td className="p-4 text-muted-foreground">Inglês</td></tr>
                  <tr className="bg-card"><td className="p-4 text-foreground">Condutas SUS</td><td className="p-4 text-accent font-medium">Sim (Completo)</td><td className="p-4 text-muted-foreground">Não (Foco Internacional)</td></tr>
                  <tr className="bg-card"><td className="p-4 text-foreground">Calculadoras</td><td className="p-4 text-muted-foreground">Centenas (em PT-BR)</td><td className="p-4 text-muted-foreground">Completas (em Inglês)</td></tr>
                  <tr className="bg-card"><td className="p-4 text-foreground">Preço</td><td className="p-4 text-muted-foreground">Grátis / Premium</td><td className="p-4 text-accent font-medium">Grátis</td></tr>
                  <tr className="bg-card"><td className="p-4 text-foreground">Atualização</td><td className="p-4 text-muted-foreground">Diária</td><td className="p-4 text-accent font-medium">Tempo Real (Global)</td></tr>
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
              <h3 className="text-xl font-bold text-white mb-4 font-display font-serif">🚀 Da Conduta ao Reconhecimento</h3>
              <p className="text-white/70 mb-6 leading-relaxed">
                Ter as melhores ferramentas de bolso te torna um médico seguro. Ter a Drastikos ao seu lado te torna um médico reconhecido. Enquanto você usa o Whitebook para salvar vidas, nós usamos o marketing para salvar o seu tempo.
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
                { label: "Calculadora de Dose Pediátrica: Acesso Rápido", url: googleSearchUrl("Calculadora de Dose Pediátrica: Acesso Rápido") },
                { label: "Interações Medicamentosas: Consultar no Medscape", url: googleSearchUrl("Interações Medicamentosas: Consultar no Medscape") },
                { label: "Dicas de Produtividade Médica: Instagram Drastikos", url: googleSearchUrl("Dicas de Produtividade Médica: Instagram Drastikos") },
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

export default SectionWhitebook;
