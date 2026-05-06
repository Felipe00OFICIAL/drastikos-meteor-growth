import meteoroIcon from "@/assets/meteoro-icon.png";
import { ArrowRight, ExternalLink, Cpu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import AnimatedSection from "./AnimatedSection";
import imgIA from "@/assets/medicos/ia-medicina.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionIAMedicina = () => {
  const handleCTA = () => {
    openWhatsApp("Olá! Quero usar Inteligência Artificial para atrair mais pacientes.", "lp_medicos_ia_medicina");
  };

  return (
    <section className="py-12 sm:py-20 bg-muted/30">
      <div className="container mx-auto px-6 sm:px-8">
        <AnimatedSection>
          <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto mb-16">
            <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
              <img src={imgIA} alt="Inteligência Artificial na Medicina" loading="lazy" width={800} height={533} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-6 uppercase tracking-widest">
                <Cpu className="w-4 h-4" />
                IA na Medicina
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 font-display font-serif">
                Curso de atualização em <span className="gradient-text">IA na Medicina</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Para não perder tempo com ferramentas genéricas, foque nos pilares da IA Médica que realmente importam.
              </p>
            </div>
          </div>
        </AnimatedSection>

        {/* O que aprender */}
        <AnimatedSection delay={100}>
          <div className="max-w-4xl mx-auto mb-16">
            <h3 className="text-xl font-bold text-foreground mb-6 font-display font-serif">📍 O que um Médico deve aprender</h3>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {[
                { num: "1", title: "IA Generativa na Prática Clínica", desc: "Como usar LLMs (como Gemini e ChatGPT) para suporte à decisão e resumos de prontuários." },
                { num: "2", title: "IA em Diagnóstico por Imagem", desc: "Entenda como algoritmos auxiliam na triagem de exames e detecção precoce." },
                { num: "3", title: "Prompt Engineering para Médicos", desc: "Como \"falar\" com a IA para obter respostas técnicas precisas e seguras." },
                { num: "4", title: "Ética e LGPD na Era da IA", desc: "Onde os dados do paciente podem (e onde NÃO podem) ser processados por IAs." },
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

        {/* Onde Estudar */}
        <AnimatedSection delay={150}>
          <div className="max-w-4xl mx-auto mb-16">
            <h3 className="text-xl font-bold text-foreground mb-6 font-display font-serif"><img src={meteoroIcon} alt="" className="inline-block w-5 h-5 mr-1 align-middle" /> Onde Estudar (Fontes de Referência)</h3>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {[
                { label: "Einstein Educação (Israelita)", desc: "Pós e Cursos de IA na Saúde", url: googleSearchUrl("Einstein educação IA na saúde pós-graduação") },
                { label: "PUC / FGV (Educação Executiva)", desc: "Cursos de Tecnologia e Gestão em Saúde", url: googleSearchUrl("PUC FGV cursos tecnologia gestão saúde") },
                { label: "Coursera / Stanford (Global)", desc: "AI in Healthcare (Inglês)", url: googleSearchUrl("Coursera Stanford AI in Healthcare course") },
                { label: "Webinares do CFM/AMB", desc: "Debates sobre Regulamentação da IA", url: googleSearchUrl("CFM AMB webinares regulamentação IA medicina") },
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
            <h3 className="text-xl font-bold text-foreground mb-6 font-display font-serif">📊 IA no Consultório: Antes vs. Depois</h3>
            <div className="overflow-x-auto rounded-xl border border-border">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-accent/10">
                    <th className="text-left p-4 font-semibold text-foreground">Tarefa</th>
                    <th className="text-left p-4 font-semibold text-foreground">Modelo Tradicional</th>
                    <th className="text-left p-4 font-semibold text-accent">Com Auxílio de IA</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  <tr className="bg-card"><td className="p-4 text-foreground">Pesquisa de Literatura</td><td className="p-4 text-muted-foreground">Horas no PubMed</td><td className="p-4 text-accent font-medium">Segundos com IAs de Curadoria</td></tr>
                  <tr className="bg-card"><td className="p-4 text-foreground">Escrita de Prontuário</td><td className="p-4 text-muted-foreground">Digitação Manual Intensa</td><td className="p-4 text-accent font-medium">Transcrição e Resumo Inteligente</td></tr>
                  <tr className="bg-card"><td className="p-4 text-foreground">Análise de Dados</td><td className="p-4 text-muted-foreground">Difícil Cruzar Padrões</td><td className="p-4 text-accent font-medium">Predição de Riscos em Tempo Real</td></tr>
                  <tr className="bg-card"><td className="p-4 text-foreground">Marketing Médico</td><td className="p-4 text-muted-foreground">Conteúdo Genérico</td><td className="p-4 text-accent font-medium">Personalização em Escala (Drastikos)</td></tr>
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
              <h3 className="text-xl font-bold text-white mb-4 font-display font-serif">🚀 Do Consultório Analógico à Referência Digital</h3>
              <p className="text-white/70 mb-6 leading-relaxed">
                O médico atualizado em IA transmite muito mais confiança e modernidade. Enquanto você implementa IAs na sua prática clínica, a Drastikos implementa IA no seu funil de vendas, garantindo que você seja visto como o profissional de vanguarda que realmente é.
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
                { label: "Top 10 Ferramentas de IA para Médicos: Ver Lista Curada", url: googleSearchUrl("Top 10 ferramentas de IA para médicos lista") },
                { label: "Diretrizes da OMS sobre IA na Saúde: Ler Documento", url: googleSearchUrl("OMS diretrizes IA na saúde documento oficial") },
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

export default SectionIAMedicina;
