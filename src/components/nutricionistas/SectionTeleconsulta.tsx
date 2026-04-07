import { ArrowRight, Video, Shield, Globe, FileText, BarChart3, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import img from "@/assets/nutricionistas/teleconsulta.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionTeleconsulta = () => {
  const handleCTA = () => openWhatsApp("Olá! Preciso de um modelo de Termo de Consentimento (TCLE) para consultas online.", "lp_nutri_teleconsulta");

  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row-reverse items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
            <img src={img} alt="Teleconsulta nutrição" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest">
              <Video className="w-4 h-4" /> Atendimento Online
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">
              Atendimento online: <span className="gradient-text">Regras e melhores plataformas</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Resolução 666 do CFN: cadastro e-Nutricionista, consentimento esclarecido e criptografia de ponta a ponta. Liberdade com responsabilidade.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-5xl mx-auto mb-16">
          {[
            { icon: FileText, title: "Cadastro e-Nutricionista", desc: "Antes da primeira consulta online, cadastre-se no sistema e-Nutricionista. Rápido e gratuito." },
            { icon: Shield, title: "TCLE Obrigatório", desc: "Obtenha anuência do paciente via Termo de Consentimento Livre e Esclarecido enviado por link ou assinatura digital." },
            { icon: Globe, title: "Plataformas Recomendadas", desc: "Dietbox/WebDiet (teleconsulta integrada ao prontuário), Google Meet Premium (criptografado) ou WhatsApp Business API." },
            { icon: Video, title: "Limitação Antropométrica", desc: "Sem pesar o paciente, ensine-o a aferir medidas básicas. O foco migra da balança para sinais clínicos e comportamento." },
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
          <div className="flex items-center gap-2 mb-6"><BarChart3 className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Consulta Presencial vs. Consulta Online (Drastikos)</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
              <thead><tr className="bg-accent/10"><th className="p-3 text-left font-semibold text-foreground">Critério</th><th className="p-3 text-left font-semibold text-foreground">Consultório Físico</th><th className="p-3 text-left font-semibold text-accent">Telenutrição (Drastikos)</th></tr></thead>
              <tbody className="divide-y divide-border">
                {[
                  ["Alcance", "Regional (Bairro/Cidade)", "Global (Onde houver internet)"],
                  ["Custo Fixo", "Alto (Aluguel, luz, recepção)", "Baixo (Software e luz)"],
                  ["Avaliação", "Bioimpedância e Dobras", "Exames, Sinais Clínicos e Fotos"],
                  ["Percepção", "Autoridade pela estrutura", "Autoridade pelo conteúdo"],
                ].map(([c, a, b]) => (
                  <tr key={c} className="hover:bg-muted/30"><td className="p-3 text-muted-foreground">{c}</td><td className="p-3 text-muted-foreground">{a}</td><td className="p-3 text-foreground font-medium">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <h3 className="text-xl font-bold text-foreground mb-4">Do Wi-Fi ao Resultado Clínico</h3>
          <p className="text-muted-foreground mb-8 leading-relaxed">O atendimento online é a sua porta para liberdade de tempo e espaço.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-8 py-6 font-semibold group rounded-full">
            Modelo de TCLE para consultas online
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {["Equipamentos para teleconsulta nutrição", "Como coletar medidas paciente à distância", "Dicas de Tecnologia e Sucesso na Nutrição"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 border border-border text-xs text-muted-foreground hover:border-accent/50 hover:text-accent transition-all"><Bookmark className="w-3 h-3" /> {t}</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionTeleconsulta;
