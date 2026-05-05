import { ArrowRight, Pill, Shield, FileCheck, Smartphone, BarChart3, Rocket, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import img from "@/assets/dentistas/prescricao.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionPrescricao = () => {
  const handleCTA = () => openWhatsApp("Olá! Quero otimizar meus protocolos de prescrição e automação de receitas.", "lp_dentistas_prescricao");
  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest"><Pill className="w-4 h-4" /> Prescrição</div>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">Como prescrever antibióticos e analgésicos na <span className="gradient-text">odontologia</span></h2>
            <p className="text-muted-foreground leading-relaxed">A prescrição deve ser baseada na evidência científica e no perfil sistêmico do paciente.</p>
          </div>
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0"><img src={img} alt="Prescrição odontológica" className="w-full h-full object-cover" loading="lazy" /></div>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-6 max-w-5xl mx-auto mb-16">
          {[
            { icon: Pill, title: "Analgesia Escalonada", desc: "Para dores leves a moderadas, Dipirona ou Paracetamol. Em procedimentos invasivos, AINEs por curto período." },
            { icon: Shield, title: "Antibioticoterapia Seletiva", desc: "Não prescreva por rotina. Amoxicilina 500mg é a primeira escolha. Em abscessos, associação com Clavulanato." },
            { icon: FileCheck, title: "Profilaxia Antibiótica", desc: "Essencial para pacientes com risco de endocardite. Protocolo padrão de 2g de Amoxicilina 1 hora antes." },
            { icon: Smartphone, title: "Prescrição Digital em 2026", desc: "Utilize assinaturas digitais ICP-Brasil. Receitas digitais evitam erros e ficam arquivadas automaticamente." },
          ].map((item) => (
            <div key={item.title} className="p-3 sm:p-6 rounded-xl sm:rounded-2xl border border-border bg-card hover:shadow-card transition-shadow"><div className="flex flex-col sm:flex-row items-start gap-2 sm:gap-4"><div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0"><item.icon className="w-5 h-5 text-accent" /></div><div><h3 className="font-serif font-bold text-sm sm:text-base text-foreground mb-1 sm:mb-2">{item.title}</h3><p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{item.desc}</p></div></div></div>
          ))}
        </div>
        <div className="max-w-5xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-6"><BarChart3 className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">Uso Racional vs. Uso Indiscriminado</h3></div>
          <div className="overflow-x-auto"><table className="w-full text-xs sm:text-sm border border-border rounded-xl overflow-hidden"><thead><tr className="bg-accent/10"><th className="p-2 sm:p-3 text-left font-semibold text-foreground">Critério</th><th className="p-2 sm:p-3 text-left font-semibold text-foreground">Baseada em Sintomas</th><th className="p-2 sm:p-3 text-left font-semibold text-accent">Prescrição Estratégica</th></tr></thead><tbody className="divide-y divide-border">
            {[["Resistência Bacteriana","Risco de superbactérias","Uso focado e pelo tempo necessário"],["Recuperação","Lenta e dolorosa","Rápida, com controle antecipado"],["Risco de Alergias","Alto por falta de anamnese","Baixo por protocolos de substituição"],["Percepção de Valor","\"O doutor passou qualquer coisa\"","\"Plano de medicação personalizado\""]].map(([c,a,b])=>(<tr key={c} className="hover:bg-muted/30"><td className="p-2 sm:p-3 text-muted-foreground">{c}</td><td className="p-2 sm:p-3 text-muted-foreground">{a}</td><td className="p-2 sm:p-3 text-foreground font-medium">{b}</td></tr>))}
          </tbody></table></div>
        </div>
        <div className="max-w-3xl mx-auto text-center">
          <div className="flex items-center gap-2 justify-center mb-4"><Rocket className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">Da Cadeira à Farmácia: Credibilidade em cada Linha</h3></div>
          <p className="text-muted-foreground mb-8">Uma prescrição bem feita é o ponto final de um atendimento de excelência.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-4 sm:px-8 py-4 sm:py-6 text-xs sm:text-base font-semibold group rounded-full max-w-full whitespace-normal h-auto leading-tight">Otimizar meus protocolos de prescrição<ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" /></Button>
          <div className="flex flex-wrap justify-center gap-3 mt-8">{["Guia: Prescrição para Gestantes e Lactantes","Calculadora de Doses Pediátricas Odontológica","Guia de Interações Medicamentosas Anestésicos"].map((t)=>(<a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 border border-border text-xs text-muted-foreground hover:border-accent/50 hover:text-accent transition-all"><Bookmark className="w-3 h-3" /> {t}</a>))}</div>
        </div>
      </div>
    </section>
  );
};
export default SectionPrescricao;
