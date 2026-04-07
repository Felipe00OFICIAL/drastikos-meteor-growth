import { ArrowRight, Unlink, Search, Megaphone, ArrowUpRight, BarChart3, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import img from "@/assets/nutricionistas/independencia.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionIndependencia = () => {
  const handleCTA = () => openWhatsApp("Olá! Quero criar minha primeira campanha de tráfego para atrair pacientes diretamente.", "lp_nutri_independencia");

  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row-reverse items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
            <img src={img} alt="Independência profissional" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest">
              <Unlink className="w-4 h-4" /> Independência
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">
              Como sair da dependência de <span className="gradient-text">parcerias com médicos</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Construa autoridade digital, crie um método próprio e inverta a parceria: torne-se tão grande que você indica para os médicos.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-5xl mx-auto mb-16">
          {[
            { icon: Search, title: "Autoridade Digital (SEO)", desc: "Se o paciente sente uma dor, busca no Google ou Instagram. Se te encontra e você explica a solução, vira a primeira opção." },
            { icon: ArrowUpRight, title: "Método Próprio", desc: "Pare de vender 'dieta'. Venda o seu Protocolo. 'Método Detox 360' ou 'Protocolo Hipertrofia Real'. O paciente busca o método." },
            { icon: Megaphone, title: "Tráfego Pago DTC", desc: "'Cansado de dietas que não funcionam? Conheça meu acompanhamento.' Paciente direto no WhatsApp, sem intermediários." },
            { icon: Unlink, title: "Inversão da Parceria", desc: "Solicite exames, identifique patologias e encaminhe para médicos. Inverta a hierarquia de autoridade." },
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
          <div className="flex items-center gap-2 mb-6"><BarChart3 className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Nutricionista "Indicado" vs. "Desejado"</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
              <thead><tr className="bg-accent/10"><th className="p-3 text-left font-semibold text-foreground">Critério</th><th className="p-3 text-left font-semibold text-foreground">Dependente de Médico</th><th className="p-3 text-left font-semibold text-accent">Independente (Drastikos)</th></tr></thead>
              <tbody className="divide-y divide-border">
                {[
                  ["Origem do Paciente", "Indicação externa (Incerta)", "Marketing Próprio (Controlável)"],
                  ["Poder de Negociação", "Baixo (Vem pelo médico)", "Alto (Vem pela sua marca)"],
                  ["Estabilidade", "Risco alto (Parceria acaba)", "Segurança (Fluxo constante)"],
                  ["Papel do Marketing", "Relacionamento B2B", "Autoridade B2C"],
                ].map(([c, a, b]) => (
                  <tr key={c} className="hover:bg-muted/30"><td className="p-3 text-muted-foreground">{c}</td><td className="p-3 text-muted-foreground">{a}</td><td className="p-3 text-foreground font-medium">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <h3 className="text-xl font-bold text-foreground mb-4">Do "Encaminhamento" ao Reconhecimento</h3>
          <p className="text-muted-foreground mb-8 leading-relaxed">Sair da dependência é o primeiro passo para a verdadeira liberdade profissional.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-8 py-6 font-semibold group rounded-full">
            Criar minha campanha de tráfego direto
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {["Auditar fontes de pacientes nutrição", "Lotar agenda sem depender de ninguém", "Dicas de Marketing e Sucesso na Nutrição"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 border border-border text-xs text-muted-foreground hover:border-accent/50 hover:text-accent transition-all"><Bookmark className="w-3 h-3" /> {t}</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionIndependencia;
