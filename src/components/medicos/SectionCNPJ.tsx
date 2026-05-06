import meteoroIcon from "@/assets/meteoro-icon.png";
import { ArrowRight, ExternalLink, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import AnimatedSection from "./AnimatedSection";
import imgCnpj from "@/assets/medicos/cnpj.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionCNPJ = () => {
  const handleCTA = () => {
    openWhatsApp("Olá! Já abri meu CNPJ e quero lotar a agenda. Me fale sobre o marketing Drastikos.", "lp_medicos_cnpj");
  };

  return (
    <section className="py-12 sm:py-20 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <AnimatedSection>
          <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto mb-16">
            <div className="flex-1">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-6 uppercase tracking-widest">
                <Building2 className="w-4 h-4" />
                Pejotização Médica
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 font-display font-serif">
                Como abrir <span className="gradient-text">CNPJ médico</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Não tente fazer sozinho. Siga este fluxo para evitar bitributação ou multas desnecessárias.
              </p>
            </div>
            <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl">
              <img src={imgCnpj} alt="Escritório médico com documentos empresariais" loading="lazy" width={1280} height={720} className="w-full h-full object-cover" />
            </div>
          </div>
        </AnimatedSection>

        {/* Passo a passo */}
        <AnimatedSection delay={100}>
          <div className="max-w-4xl mx-auto mb-16">
            <h3 className="text-xl font-bold text-foreground mb-6 font-display font-serif"><img src={meteoroIcon} alt="" className="inline-block w-5 h-5 mr-1 align-middle" /> Passo a Passo Inicial</h3>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {[
                { num: "1", title: "Escolha da Natureza Jurídica", desc: "Geralmente SLU (Sociedade Limitada Unipessoal) para quem não tem sócios." },
                { num: "2", title: "CNAE Correto", desc: "Utilize o código 8630-5/03 (Atividade Médica Restrita a Consultas) ou similares." },
                { num: "3", title: "Regime Tributário", desc: "Na maioria dos casos, Simples Nacional com Fator R (para pagar 6% em vez de 15,5%)." },
                { num: "4", title: "Registro no CRM", desc: "Sua empresa (PJ) também precisa de registro no Conselho Regional de Medicina." },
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

        {/* Links e ferramentas */}
        <AnimatedSection delay={150}>
          <div className="max-w-4xl mx-auto mb-16">
            <h3 className="text-xl font-bold text-foreground mb-6 font-display font-serif">🛠️ Links e Ferramentas Essenciais</h3>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {[
                { label: "Viabilidade de Nome/Local", desc: "Redesim", url: googleSearchUrl("Viabilidade de Nome/Local Redesim") },
                { label: "Emissão de Nota Fiscal (NFS-e)", desc: "Portal Nacional da Nota Fiscal", url: googleSearchUrl("Emissão de Nota Fiscal (NFS-e) Portal Nacional da Nota Fiscal") },
                { label: "Consulta de Simples Nacional", desc: "Portal do Empreendedor", url: googleSearchUrl("Consulta de Simples Nacional Portal do Empreendedor") },
                { label: "Registro de Empresa no CRM", desc: "Portal de Serviços CRM-SP/BR", url: googleSearchUrl("Registro de Empresa no CRM Portal de Serviços CRM-SP/BR") },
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

        {/* Tabela comparativa */}
        <AnimatedSection delay={200}>
          <div className="max-w-4xl mx-auto mb-16">
            <h3 className="text-xl font-bold text-foreground mb-6 font-display font-serif">📊 Comparativo Rápido: PF vs. PJ</h3>
            <div className="overflow-x-auto rounded-xl border border-border">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-accent/10">
                    <th className="text-left p-4 font-semibold text-foreground">Critério</th>
                    <th className="text-left p-4 font-semibold text-foreground">Autônomo (PF)</th>
                    <th className="text-left p-4 font-semibold text-accent">Empresa (PJ)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  <tr className="bg-card"><td className="p-4 text-foreground">Imposto de Renda</td><td className="p-4 text-muted-foreground">Até 27,5%</td><td className="p-4 text-accent font-medium">A partir de 6%</td></tr>
                  <tr className="bg-card"><td className="p-4 text-foreground">INSS</td><td className="p-4 text-muted-foreground">20% (limitado ao teto)</td><td className="p-4 text-accent font-medium">11% sobre Pro-labore</td></tr>
                  <tr className="bg-card"><td className="p-4 text-foreground">Credibilidade</td><td className="p-4 text-muted-foreground">Baixa em grandes hospitais</td><td className="p-4 text-accent font-medium">Alta (Exigido para plantões)</td></tr>
                  <tr className="bg-card"><td className="p-4 text-foreground">Burocracia</td><td className="p-4 text-muted-foreground">Carne-Leão Mensal</td><td className="p-4 text-accent font-medium">Contabilidade Especializada</td></tr>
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
              <h3 className="text-xl font-bold text-white mb-4 font-display font-serif">🚀 Do CNPJ ao Consultório Digital</h3>
              <p className="text-white/70 mb-6 leading-relaxed">
                Abrir o CNPJ é o início da sua empresa. O próximo passo é garantir que essa empresa tenha clientes. Enquanto seu contador cuida dos impostos, a Drastikos cuida do seu posicionamento de marca.
              </p>
              <Button onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-4 sm:px-6 py-4 sm:py-5 text-xs sm:text-base font-semibold whitespace-normal h-auto leading-tight group rounded-full">
                Fale com um estrategista Drastikos 💬
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </AnimatedSection>

        {/* Links de apoio */}
        <AnimatedSection delay={400}>
          <div className="max-w-4xl mx-auto">
            <h3 className="text-lg font-bold text-foreground mb-4 font-display font-serif">📌 Links de Apoio (Autoatendimento)</h3>
            <div className="flex flex-wrap gap-3">
              {[
                { label: "Certificado Digital (e-CPF/e-CNPJ): Onde emitir seu token", url: googleSearchUrl("Certificado Digital (e-CPF/e-CNPJ): Onde emitir seu token") },
                { label: "Abertura Grátis: Plataforma de Contabilidade Online", url: googleSearchUrl("Abertura Grátis: Plataforma de Contabilidade Online") },
                { label: "Dicas de Gestão de Gastos: Blog Drastikos", url: googleSearchUrl("Dicas de Gestão de Gastos: Blog Drastikos") },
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

export default SectionCNPJ;
