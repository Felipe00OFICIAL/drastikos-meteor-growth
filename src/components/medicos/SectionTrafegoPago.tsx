import meteoroIcon from "@/assets/meteoro-icon.png";
import { ArrowRight, ExternalLink, Megaphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import AnimatedSection from "./AnimatedSection";
import imgTrafego from "@/assets/medicos/trafego-pago.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionTrafegoPago = () => {
  const handleCTA = () => {
    openWhatsApp("Olá! Quero uma máquina de atração de pacientes particulares.", "lp_medicos_trafego_pago");
  };

  return (
    <section className="py-12 sm:py-20 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <AnimatedSection>
          <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto mb-16">
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-6 uppercase tracking-widest">
                <Megaphone className="w-4 h-4" />
                Tráfego Pago
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 font-display font-serif">
                Gestão de <span className="gradient-text">tráfego pago</span> para médicos
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Para atrair pacientes particulares sem ferir as normas do CFM/CODAME, focamos em estratégias éticas e eficazes.
              </p>
            </div>
            <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
              <img src={imgTrafego} alt="Gestão de tráfego pago e marketing digital" loading="lazy" width={800} height={533} className="w-full h-full object-cover" />
            </div>
          </div>
        </AnimatedSection>

        {/* Como funciona */}
        <AnimatedSection delay={100}>
          <div className="max-w-4xl mx-auto mb-16">
            <h3 className="text-xl font-bold text-foreground mb-6 font-display font-serif">📍 Como funciona o Tráfego Ético</h3>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {[
                { num: "1", title: "Google Ads (Intenção)", desc: "Apareça no topo quando o paciente digitar \"Especialista em [Sua Área]\" no Google." },
                { num: "2", title: "Meta Ads (Atenção)", desc: "Use Instagram e Facebook para construir desejo e autoridade com o público ideal." },
                { num: "3", title: "Landing Pages de Conversão", desc: "Páginas rápidas e focadas em levar o paciente direto para o seu WhatsApp." },
                { num: "4", title: "Remarketing Ético", desc: "Relembre o paciente que visitou seu site sobre a importância da prevenção." },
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
            <h3 className="text-xl font-bold text-foreground mb-6 font-display font-serif"><img src={meteoroIcon} alt="" className="inline-block w-5 h-5 mr-1 align-middle" /> Ferramentas que Utilizamos na Drastikos</h3>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {[
                { label: "Google Keyword Planner", desc: "Descobrir o que os pacientes buscam", url: googleSearchUrl("Google Keyword Planner palavras-chave médicos") },
                { label: "Meta Ads Manager", desc: "Gestão Profissional de Anúncios", url: googleSearchUrl("Meta Ads Manager gestão anúncios médico") },
                { label: "Google Meu Negócio", desc: "Apareça no Mapa da sua Cidade", url: googleSearchUrl("Google Meu Negócio médico aparecer mapa cidade") },
                { label: "Dashboard de Resultados", desc: "Acompanhe seus Agendamentos em Tempo Real", url: googleSearchUrl("Dashboard resultados marketing médico agendamentos") },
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
            <h3 className="text-xl font-bold text-foreground mb-6 font-display font-serif">📊 "Impulsionar" vs. Gestão Profissional Drastikos</h3>
            <div className="overflow-x-auto rounded-xl border border-border">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-accent/10">
                    <th className="text-left p-4 font-semibold text-foreground">Critério</th>
                    <th className="text-left p-4 font-semibold text-foreground">Botão "Impulsionar"</th>
                    <th className="text-left p-4 font-semibold text-accent">Gestão Drastikos</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  <tr className="bg-card"><td className="p-4 text-foreground">Público</td><td className="p-4 text-muted-foreground">Genérico e sem filtro real</td><td className="p-4 text-accent font-medium">Segmentado por dor, renda e comportamento</td></tr>
                  <tr className="bg-card"><td className="p-4 text-foreground">Objetivo</td><td className="p-4 text-muted-foreground">Likes e Comentários (Vaidade)</td><td className="p-4 text-accent font-medium">Agendamentos e Cliques no WhatsApp</td></tr>
                  <tr className="bg-card"><td className="p-4 text-foreground">Análise</td><td className="p-4 text-muted-foreground">Quase inexistente</td><td className="p-4 text-accent font-medium">Relatórios semanais de ROI</td></tr>
                  <tr className="bg-card"><td className="p-4 text-foreground">Estratégia</td><td className="p-4 text-muted-foreground">Amadora</td><td className="p-4 text-accent font-medium">Funil de Vendas Completo</td></tr>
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
              <h3 className="text-xl font-bold text-white mb-4 font-display font-serif">🚀 Do Investimento ao Retorno em Consultas</h3>
              <p className="text-white/70 mb-6 leading-relaxed">
                Anunciar no Google e Instagram sem estratégia é uma aposta; com a Drastikos, é um investimento previsível. Nossa inteligência de dados trabalha 24h por dia para garantir que o seu telefone não pare de tocar.
              </p>
              <Button onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-4 sm:px-6 py-4 sm:py-5 text-xs sm:text-base font-semibold whitespace-normal h-auto leading-tight group rounded-full">
                Falar com Estrategista de Tráfego 💬
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </AnimatedSection>

        {/* Atalhos */}
        <AnimatedSection delay={300}>
          <div className="max-w-4xl mx-auto">
            <h3 className="text-lg font-bold text-foreground mb-4 font-display font-serif">📌 Atalhos Úteis para o seu Crescimento</h3>
            <div className="flex flex-wrap gap-3">
              {[
                { label: "Políticas de Publicidade Médica (Google): O que é proibido", url: googleSearchUrl("Google políticas publicidade médica o que é proibido") },
                { label: "Calculadora de Orçamento de Anúncios: Quanto investir?", url: googleSearchUrl("Calculadora orçamento anúncios Google Ads médico quanto investir") },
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

export default SectionTrafegoPago;
