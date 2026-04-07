import { ArrowRight, ShieldCheck, FileText, Wrench, BarChart3, Rocket, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import img from "@/assets/estetica/anvisa.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionAnvisa = () => {
  const handleCTA = () => openWhatsApp("Olá! Quero um modelo de PGRSS simplificado para minha clínica de estética.", "lp_estetica_anvisa");

  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row-reverse items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
            <img src={img} alt="Normas ANVISA para clínicas" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest">
              <ShieldCheck className="w-4 h-4" /> Conformidade
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">
              Normas da Vigilância Sanitária <span className="gradient-text">(ANVISA)</span> para clínicas de estética
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Estar em dia com a ANVISA é o alicerce de qualquer clínica de estética próspera e escalável.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-5xl mx-auto mb-16">
          {[
            { icon: ShieldCheck, title: "Infraestrutura da Sala", desc: "Lavatório exclusivo, piso liso impermeável e lavável. Evite papéis de parede ou carpetes nas áreas técnicas." },
            { icon: FileText, title: "Gerenciamento de Resíduos (PGRSS)", desc: "Plano de descarte correto de pérfuro-cortantes e lixo infectante, com contrato de coleta especializada." },
            { icon: ShieldCheck, title: "Esterilização com Autoclave", desc: "Obrigatória para extratores, pinças e itens reutilizáveis. Estufas não são mais aceitas pela vigilância em 2026." },
            { icon: FileText, title: "Dossiê de Equipamentos e Produtos", desc: "Todos os aparelhos e cosméticos devem ter registro ativo na ANVISA com manuais e certificados de calibração." },
          ].map((item) => (
            <div key={item.title} className="p-6 rounded-2xl border border-border bg-card hover:shadow-card transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0"><item.icon className="w-5 h-5 text-accent" /></div>
                <div><h3 className="font-bold text-foreground mb-2">{item.title}</h3><p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p></div>
              </div>
            </div>
          ))}
        </div>

        <div className="max-w-5xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-6"><Wrench className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Arsenal de Conformidade Drastikos</h3></div>
          <div className="grid sm:grid-cols-2 gap-4">
            {["Modelo de POPs (Procedimentos Operacionais Padrão)", "Check-list de Higienização de Cabine entre cada paciente", "Controle de Validade de Insumos: Evite multas por produtos vencidos", "Guia de Rotulagem para Fracionados: Como identificar produtos em cubetas"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="p-4 rounded-xl bg-muted/50 border border-border text-sm text-muted-foreground flex items-center gap-2 hover:border-accent/50 hover:text-accent transition-all duration-300"><ArrowRight className="w-4 h-4 text-accent flex-shrink-0" /> {t}</a>
            ))}
          </div>
        </div>

        <div className="max-w-5xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-6"><BarChart3 className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Clínica Improvisada vs. Padrão ANVISA</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
              <thead><tr className="bg-accent/10"><th className="p-3 text-left font-semibold text-foreground">Critério</th><th className="p-3 text-left font-semibold text-foreground">Sem Registro</th><th className="p-3 text-left font-semibold text-accent">Legalizada (Drastikos)</th></tr></thead>
              <tbody className="divide-y divide-border">
                {[
                  ["Risco Jurídico", "Alto (Processos e Interdição)", "Nulo (Segurança Jurídica Total)"],
                  ["Confiança do Cliente", "Baixa (Sensação de amadorismo)", "Altíssima (Percepção de ambiente seguro)"],
                  ["Durabilidade", "Vive com medo da fiscalização", "Escalável e pronta para expansão/franquia"],
                  ["Papel do Marketing", "Arquiteto de Fachada", "Estrategista de Saúde Certificado"],
                ].map(([c, a, b]) => (
                  <tr key={c} className="hover:bg-muted/30"><td className="p-3 text-muted-foreground">{c}</td><td className="p-3 text-muted-foreground">{a}</td><td className="p-3 text-foreground font-medium">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <div className="flex items-center gap-2 justify-center mb-4"><Rocket className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Da Regularização ao Sucesso Sustentável</h3></div>
          <p className="text-muted-foreground mb-8 leading-relaxed">Enquanto você opera com segurança e ética, a Drastikos garante que sua base administrativa seja sólida e profissional.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-8 py-6 font-semibold group rounded-full">
            Modelo de PGRSS simplificado
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {["Check-list: Visita da Vigilância Sanitária 2026", "Webinar: Como montar sua clínica dentro das normas com baixo custo", "Dicas de Carreira, Gestão e Sucesso na Estética"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 border border-border text-xs text-muted-foreground hover:border-accent/50 hover:text-accent transition-all"><Bookmark className="w-3 h-3" /> {t}</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionAnvisa;
