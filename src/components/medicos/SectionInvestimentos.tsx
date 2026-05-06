import meteoroIcon from "@/assets/meteoro-icon.png";
import { ArrowRight, ExternalLink, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import AnimatedSection from "./AnimatedSection";
import imgInvestimentos from "@/assets/medicos/investimentos-medicos.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionInvestimentos = () => {
  const handleCTA = () => {
    openWhatsApp("Olá! Quero aumentar minha margem de lucro para investir mais.", "lp_medicos_investimentos");
  };

  return (
    <section className="py-12 sm:py-20 bg-muted/30">
      <div className="container mx-auto px-6 sm:px-8">
        <AnimatedSection>
          <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto mb-16">
            <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
              <img src={imgInvestimentos} alt="Investimentos e planejamento financeiro" loading="lazy" width={800} height={533} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-6 uppercase tracking-widest">
                <TrendingUp className="w-4 h-4" />
                Investimentos Médicos
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 font-display font-serif">
                Investimentos para médicos <span className="gradient-text">(Aposentadoria/Holdings)</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Não basta ganhar bem; é preciso proteger o que é seu. Entenda os pilares da estruturação patrimonial médica.
              </p>
            </div>
          </div>
        </AnimatedSection>

        {/* Pilares */}
        <AnimatedSection delay={100}>
          <div className="max-w-4xl mx-auto mb-16">
            <h3 className="text-xl font-bold text-foreground mb-6 font-display font-serif">📍 Blindagem e Rentabilidade</h3>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {[
                { num: "1", title: "Previdência Privada (PGBL vs. VGBL)", desc: "Otimização fiscal para quem declara no modelo completo (dedução de até 12%)." },
                { num: "2", title: "Holding Patrimonial", desc: "Proteção dos seus bens contra riscos civis e facilitação da sucessão familiar." },
                { num: "3", title: "Investimentos Geradores de Renda", desc: "FIIs e Ações de dividendos para criar um \"salário\" que não dependa da sua hora clínica." },
                { num: "4", title: "Offshore e Diversificação", desc: "Proteção em moeda forte (Dólar/Euro) para blindar seu patrimônio." },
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
            <h3 className="text-xl font-bold text-foreground mb-6 font-display font-serif"><img src={meteoroIcon} alt="" className="inline-block w-5 h-5 mr-1 align-middle" /> Onde Estudar e Consultar</h3>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {[
                { label: "Simulador de Aposentadoria (INSS)", desc: "Consultar Tempo e Teto", url: googleSearchUrl("Simulador aposentadoria INSS consultar tempo teto") },
                { label: "Planejamento Sucessório (IBDFAM)", desc: "Entenda as Regras de Holding", url: googleSearchUrl("IBDFAM planejamento sucessório holding patrimonial") },
                { label: "Comparador de Fundos (CVM)", desc: "Analise Taxas e Riscos", url: googleSearchUrl("CVM comparador de fundos analise taxas riscos") },
                { label: "Calculadora de Independência Financeira", desc: "Acesse a Ferramenta", url: googleSearchUrl("Calculadora independência financeira médicos") },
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
            <h3 className="text-xl font-bold text-foreground mb-6 font-display font-serif">📊 Médico Autônomo vs. Médico Investidor</h3>
            <div className="overflow-x-auto rounded-xl border border-border">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-accent/10">
                    <th className="text-left p-4 font-semibold text-foreground">Fase da Carreira</th>
                    <th className="text-left p-4 font-semibold text-foreground">Foco Principal</th>
                    <th className="text-left p-4 font-semibold text-accent">Papel da Drastikos</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  <tr className="bg-card"><td className="p-4 text-foreground">Residência/Início</td><td className="p-4 text-muted-foreground">Quitação de Dívidas (FIES)</td><td className="p-4 text-accent font-medium">Criar sua primeira autoridade digital</td></tr>
                  <tr className="bg-card"><td className="p-4 text-foreground">Consolidação</td><td className="p-4 text-muted-foreground">Aumento de Pro-labore</td><td className="p-4 text-accent font-medium">Escalar pacientes particulares (Lucro)</td></tr>
                  <tr className="bg-card"><td className="p-4 text-foreground">Pico de Carreira</td><td className="p-4 text-muted-foreground">Blindagem via Holding</td><td className="p-4 text-accent font-medium">Branding de luxo e ticket alto</td></tr>
                  <tr className="bg-card"><td className="p-4 text-foreground">Liberdade</td><td className="p-4 text-muted-foreground">Viver de Renda / Mentorias</td><td className="p-4 text-accent font-medium">Transição de marca pessoal para ativos</td></tr>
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
              <h3 className="text-xl font-bold text-white mb-4 font-display font-serif">🚀 Do Plantão Exaustivo à Renda Passiva</h3>
              <p className="text-white/70 mb-6 leading-relaxed">
                O marketing médico inteligente é o que financia sua aposentadoria antecipada. Enquanto você cuida do seu portfólio de investimentos, a Drastikos cuida do seu portfólio de pacientes.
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
            <h3 className="text-lg font-bold text-foreground mb-4 font-display font-serif">📌 Atalhos Úteis</h3>
            <div className="flex flex-wrap gap-3">
              {[
                { label: "Tributação para Clínicas (Lucro Presumido): O que vale a pena?", url: googleSearchUrl("Tributação clínica médica lucro presumido vale a pena") },
                { label: "Livro: Finanças para Médicos: Indicação de Leitura", url: googleSearchUrl("Livro finanças para médicos indicação leitura") },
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

export default SectionInvestimentos;
