import { ArrowRight, Users, Heart, Wrench, BarChart3, Rocket, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import img from "@/assets/estetica/influenciadoras.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionInfluenciadoras = () => {
  const handleCTA = () => openWhatsApp("Olá! Quero um modelo de contrato para fechar com minha primeira influenciadora local.", "lp_estetica_influenciadoras");

  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
            <img src={img} alt="Parcerias com influenciadoras" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest">
              <Users className="w-4 h-4" /> Parcerias Locais
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">
              Como fazer parcerias com <span className="gradient-text">influenciadoras locais</span> pequenas
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Parcerias locais são o boca a boca digital acelerado. Identifique, aborde e converta micro-influenciadoras em embaixadoras da sua clínica.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-5xl mx-auto mb-16">
          {[
            { icon: Users, title: "Seleção por Nicho", desc: "Busque a mãe influenciadora do bairro, a musa da academia local ou a empresária conectada da região. O público delas é fiel e geolocalizado." },
            { icon: Heart, title: "O Namoro antes da Proposta", desc: "Interaja primeiro: curta, comente e responda Stories de forma autêntica. Quando enviar a proposta, seu nome já será familiar." },
            { icon: Users, title: "Abordagem Profissional", desc: "Evite 'Oi, quer fazer parceria?'. Seja específica, mencione o protocolo e o público do bairro. Personalize a proposta." },
            { icon: Heart, title: "Permuta vs. Cachê", desc: "Comece com permuta para validar o fit da audiência. Para perfis com entrega alta, considere um pequeno cachê por post." },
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
          <div className="flex items-center gap-2 mb-6"><Wrench className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Arsenal Drastikos de Parcerias de Elite</h3></div>
          <div className="grid sm:grid-cols-2 gap-4">
            {["Briefing de Dia de Clínica: O que ela precisa filmar (Luz, Som, Detalhes)", "Script de Venda nos Stories: Como ela deve convidar as seguidoras", "Cupom de Desconto Exclusivo: Rastreie de onde vêm os agendamentos", "Contrato Simples de Parceria: Garanta a postagem e o uso de imagem"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="p-4 rounded-xl bg-muted/50 border border-border text-sm text-muted-foreground flex items-center gap-2 hover:border-accent/50 hover:text-accent transition-all duration-300"><ArrowRight className="w-4 h-4 text-accent flex-shrink-0" /> {t}</a>
            ))}
          </div>
        </div>

        <div className="max-w-5xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-6"><BarChart3 className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Influenciadora Vitrine vs. Embaixadora</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
              <thead><tr className="bg-accent/10"><th className="p-3 text-left font-semibold text-foreground">Critério</th><th className="p-3 text-left font-semibold text-foreground">Só posta uma vez</th><th className="p-3 text-left font-semibold text-accent">Parceria Recorrente (Drastikos)</th></tr></thead>
              <tbody className="divide-y divide-border">
                {[
                  ["Confiança", "Baixa (Parece comercial)", "Altíssima (Parece rotina real)"],
                  ["Conversão", "Pico de curiosos", "Fluxo constante de agendamentos"],
                  ["Custo", "Pago por post", "Permuta baseada em manutenção mensal"],
                  ["Papel do Marketing", "Arquiteto de Notoriedade", "Estrategista de Conversão e Vizinhança"],
                ].map(([c, a, b]) => (
                  <tr key={c} className="hover:bg-muted/30"><td className="p-3 text-muted-foreground">{c}</td><td className="p-3 text-muted-foreground">{a}</td><td className="p-3 text-foreground font-medium">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <div className="flex items-center gap-2 justify-center mb-4"><Rocket className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Da Postagem à Sala Cheia</h3></div>
          <p className="text-muted-foreground mb-8 leading-relaxed">Enquanto a influenciadora mostra os resultados do seu trabalho, a Drastikos garante que sua clínica seja o destino oficial de beleza da região.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-8 py-6 font-semibold group rounded-full">
            Modelo de contrato para influenciadora
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {["Checklist: 5 métricas para olhar antes de fechar parceria", "Webinar: Como transformar permutas em 10k de faturamento", "Dicas de Carreira, Marketing e Sucesso na Estética"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 border border-border text-xs text-muted-foreground hover:border-accent/50 hover:text-accent transition-all"><Bookmark className="w-3 h-3" /> {t}</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionInfluenciadoras;
