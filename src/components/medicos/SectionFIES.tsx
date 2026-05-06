import meteoroIcon from "@/assets/meteoro-icon.png";
import imgFies from "@/assets/medicos/fies.png";
import { ArrowRight, ExternalLink, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import AnimatedSection from "./AnimatedSection";
import { googleSearchUrl } from "@/lib/google-search";

const SectionFIES = () => {
  const handleCTA = () => {
    openWhatsApp("Olá! Quero um plano de marketing para pagar meu FIES com consultório. Me fale mais.", "lp_medicos_fies");
  };

  return (
    <section className="py-12 sm:py-20 bg-muted/30">
      <div className="container mx-auto px-6 sm:px-8">
        <AnimatedSection>
          <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto mb-16">
            <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl">
              <img src={imgFies} alt="FIES Medicina" loading="lazy" width={1280} height={720} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-6 uppercase tracking-widest">
                <GraduationCap className="w-4 h-4" />
                FIES Medicina
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 font-display font-serif">
                Cálculo de parcelas <span className="gradient-text">FIES Medicina</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Não faça contas de cabeça. Use os canais oficiais para entender o impacto das taxas de juros e o tempo de carência.
              </p>
            </div>
          </div>
        </AnimatedSection>

        {/* Links oficiais */}
        <AnimatedSection delay={100}>
          <div className="max-w-4xl mx-auto mb-16">
            <h3 className="text-xl font-bold text-foreground mb-6 font-display font-serif"><img src={meteoroIcon} alt="" className="inline-block w-5 h-5 mr-1 align-middle" /> Simuladores e Regras</h3>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {[
                { label: "Simulador Oficial (SisFIES)", desc: "Cálculo de Saldo Devedor", url: googleSearchUrl("Simulador Oficial (SisFIES) Cálculo de Saldo Devedor") },
                { label: "App FIES Caixa", desc: "Gerenciar Boletos e Parcelas", url: googleSearchUrl("App FIES Caixa Gerenciar Boletos e Parcelas") },
                { label: "Abatimento FIES (Saúde)", desc: "Regras para Médicos do SUS/ESF", url: googleSearchUrl("Abatimento FIES (Saúde) Regras para Médicos do SUS/ESF") },
                { label: "Renegociação de Dívida", desc: "Portal do FNDE", url: googleSearchUrl("Renegociação de Dívida Portal do FNDE") },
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

        {/* Fatos Cruciais */}
        <AnimatedSection delay={200}>
          <div className="max-w-4xl mx-auto mb-16">
            <h3 className="text-xl font-bold text-foreground mb-6 font-display font-serif">🛠️ Fatos Cruciais sobre o FIES Medicina</h3>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {[
                { num: "1", title: "Período de Carência", desc: "O prazo que você tem antes de começar a pagar as parcelas reais." },
                { num: "2", title: "Amortização", desc: "Como o valor é diluído ao longo dos anos (geralmente 3x o tempo de curso)." },
                { num: "3", title: "Abatimento de 1%", desc: "Médicos em Atenção Básica ou áreas prioritárias podem abater parte da dívida mensalmente." },
                { num: "4", title: "Seguro FIES", desc: "O valor mensal obrigatório que muitos esquecem de somar ao custo total." },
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

        {/* Tabela simulação */}
        <AnimatedSection delay={250}>
          <div className="max-w-4xl mx-auto mb-16">
            <h3 className="text-xl font-bold text-foreground mb-6 font-display font-serif">📊 Simulação Estimada (Exemplo Prático)</h3>
            <p className="text-sm text-muted-foreground mb-4">Valores médios baseados em mensalidades de R$ 8.000 a R$ 11.000.</p>
            <div className="overflow-x-auto rounded-xl border border-border">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-accent/10">
                    <th className="text-left p-4 font-semibold text-foreground">Fase do Contrato</th>
                    <th className="text-left p-4 font-semibold text-foreground">O que você paga?</th>
                    <th className="text-left p-4 font-semibold text-accent">Impacto Financeiro</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  <tr className="bg-card"><td className="p-4 text-foreground">Durante o Curso</td><td className="p-4 text-muted-foreground">Taxas trimestrais + Seguro</td><td className="p-4 text-accent font-medium">Baixo (Manutenção)</td></tr>
                  <tr className="bg-card"><td className="p-4 text-foreground">Carência</td><td className="p-4 text-muted-foreground">Parcela reduzida</td><td className="p-4 text-accent font-medium">Moderado</td></tr>
                  <tr className="bg-card"><td className="p-4 text-foreground">Amortização</td><td className="p-4 text-muted-foreground">Parcela cheia (Saldo / Prazo)</td><td className="p-4 text-accent font-medium">Alto (Foco em Faturamento)</td></tr>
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
              <h3 className="text-xl font-bold text-white mb-4 font-display font-serif">🚀 Transforme sua Dívida em Lucro</h3>
              <p className="text-white/70 mb-6 leading-relaxed">
                Muitos médicos recém-formados ficam presos aos plantões apenas para pagar o FIES. Na Drastikos, criamos sua presença digital para que você migre para o atendimento particular em tempo recorde.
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
            <h3 className="text-lg font-bold text-foreground mb-4 font-display font-serif">📌 Atalhos para sua Liberdade</h3>
            <div className="flex flex-wrap gap-3">
              {[
                { label: "Dúvidas sobre o Edital FIES: FAQ Oficial", url: googleSearchUrl("Dúvidas sobre o Edital FIES: FAQ Oficial") },
                { label: "Médicos pelo Brasil (Abatimento): Consultar Vagas", url: googleSearchUrl("Médicos pelo Brasil (Abatimento): Consultar Vagas") },
                { label: "Gestão Financeira para Médicos: Blog Drastikos", url: googleSearchUrl("Gestão Financeira para Médicos: Blog Drastikos") },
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

export default SectionFIES;
