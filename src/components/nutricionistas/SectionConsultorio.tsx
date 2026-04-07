import { ArrowRight, Building, Wifi, Activity, Smartphone, Wrench, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import img from "@/assets/nutricionistas/consultorio-setup.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionConsultorio = () => {
  const handleCTA = () => openWhatsApp("Olá! Sou nutricionista e quero montar meu consultório do zero com estratégia de marketing.", "lp_nutri_consultorio");

  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
            <img src={img} alt="Consultório de nutrição" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest">
              <Building className="w-4 h-4" /> Estruturação
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">
              Como montar um consultório de nutrição <span className="gradient-text">do zero</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Eficiência e acolhimento são as chaves para o nutricionista que começa em 2026. Do local à tecnologia, cada decisão conta.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-5xl mx-auto mb-16">
          {[
            { icon: Wifi, title: "Local vs. Atendimento Híbrido", desc: "Avalie se seu público é local ou global. Um consultório enxuto integrado a teleconsulta robusta é o modelo mais seguro em 2026." },
            { icon: Building, title: "Regularização e ANVISA", desc: "Alvará sanitário, pia para lavagem de mãos, piso lavável e registro no CRN devem estar no radar desde o dia 1." },
            { icon: Activity, title: "Equipamentos de Impacto", desc: "Bioimpedância de qualidade ou domínio da antropometria gera confiança. A tecnologia tangibiliza o resultado invisível." },
            { icon: Smartphone, title: "Ecossistema Digital", desc: "Softwares como Dietbox ou WebDiet com app para o paciente aumentam a adesão e mantêm sua marca presente 24h." },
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
          <div className="flex items-center gap-2 mb-6"><Wrench className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Nutricionista "Amador" vs. Consultório Drastikos</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
              <thead><tr className="bg-accent/10"><th className="p-3 text-left font-semibold text-foreground">Critério</th><th className="p-3 text-left font-semibold text-foreground">Modelo Tradicional</th><th className="p-3 text-left font-semibold text-accent">Consultório Drastikos</th></tr></thead>
              <tbody className="divide-y divide-border">
                {[
                  ["Atração de Clientes", "Espera indicação de conhecidos", "Anúncios focados em dores específicas"],
                  ["Acompanhamento", "Entrega o plano e 'boa sorte'", "Suporte via App e monitoramento diário"],
                  ["Ambiente", "Sala fria e impessoal", "Espaço que comunica o seu nicho"],
                  ["Primeiro Paciente", "Demora meses", "Agenda preenchida via funil de marketing"],
                ].map(([c, a, b]) => (
                  <tr key={c} className="hover:bg-muted/30"><td className="p-3 text-muted-foreground">{c}</td><td className="p-3 text-muted-foreground">{a}</td><td className="p-3 text-foreground font-medium">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <h3 className="text-xl font-bold text-foreground mb-4">Do Zero ao Consultório Lotado</h3>
          <p className="text-muted-foreground mb-8 leading-relaxed">O primeiro consultório é o laboratório do seu sucesso. A Drastikos garante que sua estrutura física e digital seja um reflexo da sua competência.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-8 py-6 font-semibold group rounded-full">
            Quero atrair meus primeiros 10 pacientes
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {["Normas da ANVISA para Consultórios de Nutrição", "Como precificar consulta nutricional", "Dicas de Carreira e Sucesso na Nutrição"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 border border-border text-xs text-muted-foreground hover:border-accent/50 hover:text-accent transition-all"><Bookmark className="w-3 h-3" /> {t}</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionConsultorio;
