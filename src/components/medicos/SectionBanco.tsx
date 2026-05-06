import meteoroIcon from "@/assets/meteoro-icon.png";
import imgBanco from "@/assets/medicos/banco.png";
import { ArrowRight, ExternalLink, Landmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import AnimatedSection from "./AnimatedSection";
import { googleSearchUrl } from "@/lib/google-search";

const SectionBanco = () => {
  const handleCTA = () => {
    openWhatsApp("Olá! Já escolhi meu banco e quero lotar a agenda. Me fale sobre o marketing Drastikos.", "lp_medicos_banco");
  };

  return (
    <section className="py-12 sm:py-20 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <AnimatedSection>
          <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto mb-16">
            <div className="flex-1">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-6 uppercase tracking-widest">
                <Landmark className="w-4 h-4" />
                Conta Jurídica
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 font-display font-serif">
                Melhor banco para <span className="gradient-text">conta jurídica médica</span>
              </h2>
            </div>
            <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl">
              <img src={imgBanco} alt="Bancos parceiros para conta jurídica médica" className="w-full h-auto object-cover" loading="lazy" />
            </div>
          </div>
        </AnimatedSection>

        {/* Pilares */}
        <AnimatedSection delay={100}>
          <div className="max-w-4xl mx-auto mb-16">
            <h3 className="text-xl font-bold text-foreground mb-6 font-display font-serif"><img src={meteoroIcon} alt="" className="inline-block w-5 h-5 mr-1 align-middle" /> O que avaliar antes de abrir</h3>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {[
                { num: "1", title: "Custo de Manutenção", desc: "Procure por contas com mensalidade zero ou pacotes revertidos em benefícios." },
                { num: "2", title: "Facilidade de Emissão de Notas", desc: "O banco integra com seu sistema de faturamento?" },
                { num: "3", title: "Linhas de Crédito", desc: "Avalie taxas para financiamento de equipamentos e montagem de consultório." },
                { num: "4", title: "Atendimento Digital", desc: "Como médico, você não tem tempo para ir à agência física." },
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

        {/* Tabela comparativa */}
        <AnimatedSection delay={200}>
          <div className="max-w-4xl mx-auto mb-16">
            <h3 className="text-xl font-bold text-foreground mb-6 font-display font-serif">📊 Comparativo Rápido: Bancos Digitais vs. Tradicionais</h3>
            <div className="overflow-x-auto rounded-xl border border-border">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-accent/10">
                    <th className="text-left p-4 font-semibold text-foreground">Instituição</th>
                    <th className="text-left p-4 font-semibold text-foreground">Vantagem Principal</th>
                    <th className="text-left p-4 font-semibold text-foreground">Ideal para</th>
                    <th className="text-left p-4 font-semibold text-accent">Link</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  <tr className="bg-card"><td className="p-4 text-foreground font-medium">Inter / Nubank</td><td className="p-4 text-muted-foreground">Taxa Zero de Manutenção</td><td className="p-4 text-muted-foreground">Recém-formados e Plantonistas</td><td className="p-4"><a href={googleSearchUrl("Inter Nubank abrir conta PJ médico")} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline inline-flex items-center gap-1">Abrir Conta <ExternalLink className="w-3 h-3" /></a></td></tr>
                  <tr className="bg-card"><td className="p-4 text-foreground font-medium">BTG Pactual</td><td className="p-4 text-muted-foreground">Gestão de Investimentos</td><td className="p-4 text-muted-foreground">Médicos com Alta Renda</td><td className="p-4"><a href={googleSearchUrl("BTG Pactual abrir conta PJ médico")} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline inline-flex items-center gap-1">Abrir Conta <ExternalLink className="w-3 h-3" /></a></td></tr>
                  <tr className="bg-card"><td className="p-4 text-foreground font-medium">Santander Select</td><td className="p-4 text-muted-foreground">Linhas de Crédito Específicas</td><td className="p-4 text-muted-foreground">Montagem de Clínicas</td><td className="p-4"><a href={googleSearchUrl("Santander Select abrir conta PJ médico")} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline inline-flex items-center gap-1">Abrir Conta <ExternalLink className="w-3 h-3" /></a></td></tr>
                  <tr className="bg-card"><td className="p-4 text-foreground font-medium">Itaú Personnalité</td><td className="p-4 text-muted-foreground">Gerente Exclusivo / Crédito</td><td className="p-4 text-muted-foreground">Quem prefere suporte humano</td><td className="p-4"><a href={googleSearchUrl("Itaú Personnalité abrir conta PJ médico")} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline inline-flex items-center gap-1">Abrir Conta <ExternalLink className="w-3 h-3" /></a></td></tr>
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
              <h3 className="text-xl font-bold text-white mb-4 font-display font-serif">🚀 Do Banco para o Investimento em Autoridade</h3>
              <p className="text-white/70 mb-6 leading-relaxed">
                Ter uma conta PJ organizada é o primeiro passo para o sucesso empresarial. O segundo é garantir que o dinheiro entre de forma constante. A Drastikos é a parceira que faz o seu CNPJ ser reconhecido e valorizado no mercado.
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
            <h3 className="text-lg font-bold text-foreground mb-4 font-display font-serif">📌 Atalhos Úteis para sua Empresa</h3>
            <div className="flex flex-wrap gap-3">
              {[
                { label: "Comparador de Taxas de Maquininha", url: googleSearchUrl("Comparador de Taxas de Maquininha") },
                { label: "Consulta de Crédito (Serasa Experian)", url: googleSearchUrl("Consulta de Crédito (Serasa Experian)") },
                { label: "Dicas de Finanças Médicas: Blog Drastikos", url: googleSearchUrl("Dicas de Finanças Médicas: Blog Drastikos") },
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

export default SectionBanco;
