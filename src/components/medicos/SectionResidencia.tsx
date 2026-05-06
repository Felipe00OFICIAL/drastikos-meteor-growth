import meteoroIcon from "@/assets/meteoro-icon.png";
import { ArrowRight, ExternalLink, BookOpen, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import AnimatedSection from "./AnimatedSection";
import imgResidencia from "@/assets/medicos/residencia.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionResidencia = () => {
  const handleCTA = () => {
    openWhatsApp("Olá! Sou médico(a) e gostaria de saber mais sobre o marketing para minha carreira.", "lp_medicos_residencia");
  };

  return (
    <section className="py-12 sm:py-20 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <AnimatedSection>
          <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto mb-16">
            <div className="flex-1">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-6 uppercase tracking-widest">
                <BookOpen className="w-4 h-4" />
                Residência Médica
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 font-display font-serif">
                Edital Residência Médica <span className="gradient-text">2026</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Para garantir informações 100% seguras, consulte sempre as fontes primárias. Abaixo, os atalhos para os principais órgãos:
              </p>
            </div>
            <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl">
              <img src={imgResidencia} alt="Estudantes de medicina preparando-se para residência" loading="lazy" width={1280} height={720} className="w-full h-full object-cover" />
            </div>
          </div>
        </AnimatedSection>

        {/* Links Oficiais */}
        <AnimatedSection delay={100}>
          <div className="max-w-4xl mx-auto mb-16">
            <h3 className="text-xl font-bold text-foreground mb-6 font-display font-serif"><img src={meteoroIcon} alt="" className="inline-block w-5 h-5 mr-1 align-middle" /> Central de Editais e Fontes Oficiais</h3>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {[
                { label: "ENARE 2026", desc: "Acessar Portal do Exame Nacional", url: googleSearchUrl("ENARE 2026 Acessar Portal do Exame Nacional") },
                { label: "SUS-SP", desc: "Consultar Editais Vunesp", url: googleSearchUrl("SUS-SP Consultar Editais Vunesp") },
                { label: "SURCE", desc: "Página de Seleção Unificada", url: googleSearchUrl("SURCE Página de Seleção Unificada") },
                { label: "Diário Oficial da União", desc: "Pesquisar Retificações", url: googleSearchUrl("Diário Oficial da União Pesquisar Retificações") },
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

        {/* Checklist */}
        <AnimatedSection delay={200}>
          <div className="max-w-4xl mx-auto mb-16">
            <h3 className="text-xl font-bold text-foreground mb-6 font-display font-serif">🛠️ O Checklist de Ouro (Caminho das Pedras)</h3>
            <p className="text-muted-foreground mb-6">Antes de se inscrever, verifique estes 4 pontos cruciais no documento oficial:</p>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {[
                { num: "1", title: "Cronograma", desc: "Procure pela tabela de \"Datas Relevantes\"." },
                { num: "2", title: "Vagas", desc: "Verifique o quadro de especialidades e pré-requisitos." },
                { num: "3", title: "Taxa", desc: "Atenção ao prazo limite de pagamento (o maior erro dos candidatos)." },
                { num: "4", title: "Recursos", desc: "Descubra o prazo para contestar o gabarito (geralmente apenas 48h)." },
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

        {/* CTA Drastikos */}
        <AnimatedSection delay={300}>
          <div className="max-w-4xl mx-auto mb-16 p-4 sm:p-8 rounded-xl sm:rounded-2xl gradient-space relative overflow-hidden">
            <div className="absolute inset-0 bg-grid-dark opacity-20" />
            <div className="relative z-10">
              <h3 className="text-xl font-bold text-white mb-4 font-display font-serif">🚀 Por que a Drastikos faz isso?</h3>
              <p className="text-white/70 mb-6 leading-relaxed">
                Somos a agência de marketing digital especializada em acelerar carreiras médicas. Enquanto você foca na residência, nós cuidamos do seu posicionamento digital para que, ao se formar especialista, você já tenha uma agenda cheia.
              </p>
              <Button onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-4 sm:px-6 py-4 sm:py-5 text-xs sm:text-base font-semibold whitespace-normal h-auto leading-tight group rounded-full">
                Fale com um consultor Drastikos 💬
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </AnimatedSection>

        {/* Links Úteis */}
        <AnimatedSection delay={400}>
          <div className="max-w-4xl mx-auto">
            <h3 className="text-lg font-bold text-foreground mb-4 font-display font-serif">📌 Links Úteis (Autoatendimento)</h3>
            <div className="flex flex-wrap gap-3">
              {[
                { label: "Dúvidas sobre Isenção? Consulte o CadÚnico", url: googleSearchUrl("Dúvidas sobre Isenção? Consulte o CadÚnico") },
                { label: "Consultar CRM: Portal CFM", url: googleSearchUrl("Consultar CRM: Portal CFM") },
                { label: "Dicas de Carreira: Blog Drastikos", url: googleSearchUrl("Dicas de Carreira: Blog Drastikos") },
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

export default SectionResidencia;
