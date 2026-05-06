import meteoroIcon from "@/assets/meteoro-icon.png";
import { ArrowRight, ExternalLink, Stethoscope } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import AnimatedSection from "./AnimatedSection";
import imgPlantao from "@/assets/medicos/plantao.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionPlantao = () => {
  const handleCTA = () => {
    openWhatsApp("Olá! Quero parar de depender apenas de plantões. Me fale sobre o Método Drastikos.", "lp_medicos_plantao");
  };

  return (
    <section className="py-12 sm:py-20 bg-muted/30">
      <div className="container mx-auto px-6 sm:px-8">
        <AnimatedSection>
          <div className="flex flex-col lg:flex-row-reverse items-center gap-12 max-w-6xl mx-auto mb-16">
            <div className="flex-1">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-6 uppercase tracking-widest">
                <Stethoscope className="w-4 h-4" />
                Plantão Médico
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 font-display font-serif">
                Vagas de plantão médico <span className="gradient-text">[Cidade/Estado]</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Não espere a vaga chegar no WhatsApp. Vá direto na fonte dos principais gestores e plataformas da região.
              </p>
            </div>
            <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl">
              <img src={imgPlantao} alt="Médico verificando escala de plantão" loading="lazy" width={1280} height={720} className="w-full h-full object-cover" />
            </div>
          </div>
        </AnimatedSection>

        {/* Links */}
        <AnimatedSection delay={100}>
          <div className="max-w-4xl mx-auto mb-16">
            <h3 className="text-xl font-bold text-foreground mb-6 font-display font-serif"><img src={meteoroIcon} alt="" className="inline-block w-5 h-5 mr-1 align-middle" /> Onde estão as melhores oportunidades?</h3>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {[
                { label: "Escalas do Estado/Município", desc: "Portal da Secretaria de Saúde", url: googleSearchUrl("Escalas do Estado/Município Portal da Secretaria de Saúde") },
                { label: "Plataformas de Gestão (Sclique/Plandok)", desc: "Verificar Escalas Abertas", url: googleSearchUrl("Plataformas de Gestão (Sclique/Plandok) Verificar Escalas Abertas") },
                { label: "Vagas em Hospitais Privados", desc: "Página de Recrutamento", url: googleSearchUrl("Vagas em Hospitais Privados Página de Recrutamento") },
                { label: "LinkedIn Health", desc: "Vagas de Plantão na sua cidade", url: googleSearchUrl("LinkedIn Health Vagas de Plantão na sua cidade") },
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
            <h3 className="text-xl font-bold text-foreground mb-6 font-display font-serif">🛠️ Como conseguir os melhores plantões</h3>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {[
                { num: "1", title: "Documentação em Nuvem", desc: "Tenha PDF do CRM, Diploma e Comprovante de Residência salvos no celular." },
                { num: "2", title: "Agregadores Gratuitos", desc: "Utilize sites como Vagas Médicas ou Plantão Extra filtrando por seu Estado." },
                { num: "3", title: "Networking Estratégico", desc: "Priorize grupos de Telegram (mais organizados que WhatsApp)." },
                { num: "4", title: "PJ em Dia", desc: "Tenha os dados da sua empresa (CNPJ) à mão; a maioria das vagas exige nota fiscal." },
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

        {/* CTA */}
        <AnimatedSection delay={300}>
          <div className="max-w-4xl mx-auto mb-16 p-4 sm:p-8 rounded-xl sm:rounded-2xl gradient-space relative overflow-hidden">
            <div className="absolute inset-0 bg-grid-dark opacity-20" />
            <div className="relative z-10">
              <h3 className="text-xl font-bold text-white mb-4 font-display font-serif">🚀 Do Plantão ao Consultório Próprio</h3>
              <p className="text-white/70 mb-6 leading-relaxed">
                Muitos médicos usam os plantões para financiar o início de suas clínicas. A Drastikos é especialista em fazer essa transição: enquanto você garante o caixa no plantão, nós construímos sua autoridade digital para atrair pacientes particulares.
              </p>
              <Button onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-4 sm:px-6 py-4 sm:py-5 text-xs sm:text-base font-semibold whitespace-normal h-auto leading-tight group rounded-full">
                Conheça o Método Drastikos de Atração de Pacientes 💬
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
                { label: "Cálculo de Impostos (PJ vs PF): Simulador para Médicos", url: googleSearchUrl("Cálculo de Impostos (PJ vs PF): Simulador para Médicos") },
                { label: "Consulta de CRM Ativo: Portal CFM", url: googleSearchUrl("Consulta de CRM Ativo: Portal CFM") },
                { label: "Dicas de Gestão de Carreira: Instagram Drastikos", url: googleSearchUrl("Dicas de Gestão de Carreira: Instagram Drastikos") },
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

export default SectionPlantao;
