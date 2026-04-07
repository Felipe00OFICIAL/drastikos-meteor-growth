import { ArrowRight, BadgeCheck, FileText, Calendar, BarChart3, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import img from "@/assets/nutricionistas/crn.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionCRN = () => {
  const handleCTA = () => openWhatsApp("Olá! Preciso de ajuda para encontrar o portal do CRN da minha região.", "lp_nutri_crn");

  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
            <img src={img} alt="Inscrição no CRN" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest">
              <BadgeCheck className="w-4 h-4" /> Registro Profissional
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">
              Inscrição no CRN: <span className="gradient-text">Documentos e anuidade</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Processo 100% digital. Anuidade de R$ 450 a R$ 550 com 50% de desconto para recém-formados nos primeiros 90 dias.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-5xl mx-auto mb-16">
          {[
            { icon: FileText, title: "Provisória vs. Definitiva", desc: "Sem diploma físico? Solicite a Inscrição Provisória com Certificado de Conclusão. Vale 24 meses enquanto aguarda o diploma." },
            { icon: FileText, title: "Documentação Obrigatória", desc: "Diploma ou Certificado, Histórico Escolar, RG, CPF, Título de Eleitor, Certificado de Reservista e foto 3x4 digitalizada." },
            { icon: Calendar, title: "Anuidade 2026", desc: "R$ 450 a R$ 550/ano. Bônus: 50% de desconto na primeira anuidade se inscrito em até 90 dias após colação de grau." },
            { icon: BadgeCheck, title: "Resolução 599 (Publicidade)", desc: "O que pode e o que não pode no Instagram. Guia de ética e publicidade para nutricionistas atualizado." },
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
          <div className="flex items-center gap-2 mb-6"><BarChart3 className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">"Atuar sem Registro" vs. Nutricionista Habilitado</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
              <thead><tr className="bg-accent/10"><th className="p-3 text-left font-semibold text-foreground">Critério</th><th className="p-3 text-left font-semibold text-foreground">Exercício sem CRN</th><th className="p-3 text-left font-semibold text-accent">Nutricionista Registrado</th></tr></thead>
              <tbody className="divide-y divide-border">
                {[
                  ["Legalidade", "Exercício Ilegal da Profissão", "Habilitação Plena e Legal"],
                  ["Prescrição", "Sem validade / Risco de denúncia", "Assinatura com fé pública"],
                  ["Credibilidade", "Baixa / Medo de exposição", "Alta / Autoridade e Segurança"],
                  ["Papel do Marketing", "Arquiteto de Dicas (Vulnerável)", "Estrategista de Saúde Reconhecido"],
                ].map(([c, a, b]) => (
                  <tr key={c} className="hover:bg-muted/30"><td className="p-3 text-muted-foreground">{c}</td><td className="p-3 text-muted-foreground">{a}</td><td className="p-3 text-foreground font-medium">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <h3 className="text-xl font-bold text-foreground mb-4">Do Diploma ao Registro Ativo</h3>
          <p className="text-muted-foreground mb-8 leading-relaxed">O CRN é o seu passaporte para o mercado de trabalho real.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-8 py-6 font-semibold group rounded-full">
            Encontrar o portal do meu CRN
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {["Portal transparência CFN CRN taxas", "Código de Ética Nutricionista PDF", "Dicas de Carreira e Sucesso na Nutrição"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 border border-border text-xs text-muted-foreground hover:border-accent/50 hover:text-accent transition-all"><Bookmark className="w-3 h-3" /> {t}</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionCRN;
