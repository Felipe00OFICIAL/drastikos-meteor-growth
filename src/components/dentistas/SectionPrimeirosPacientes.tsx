import { ArrowRight, MapPin, Handshake, Video, Megaphone, Wrench, BarChart3, Rocket, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import img from "@/assets/dentistas/primeiros-pacientes-v2.png";
import { googleSearchUrl } from "@/lib/google-search";

const SectionPrimeirosPacientes = () => {
  const handleCTA = () => openWhatsApp("Olá! Sou dentista iniciante e quero acelerar o preenchimento da minha agenda.", "lp_dentistas_primeiros");

  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        {/* Text LEFT, Image RIGHT */}
        <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest">
              <MapPin className="w-4 h-4" /> Início de Carreira
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">
              Como conseguir pacientes no início da <span className="gradient-text">carreira</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">Para quem está começando, o foco deve ser em Gerar Confiança e Alcance Rápido.</p>
          </div>
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
            <img src={img} alt="Dentista iniciante conseguindo primeiros pacientes" className="w-full h-full object-cover" loading="lazy" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-6 max-w-5xl mx-auto mb-16">
          {[
            { icon: MapPin, title: "Google Meu Negócio (Obrigatório)", desc: "Cadastre seu consultório. Peça avaliações para cada paciente. Quem não tem 5 estrelas no Google Maps não existe." },
            { icon: Handshake, title: "Marketing de Comunidade e Parcerias", desc: "Vá a farmácias, estúdios de Pilates e academias vizinhas. O \"boca a boca\" físico é o motor mais rápido para o iniciante." },
            { icon: Video, title: "Produção de Conteúdo \"Bastidores\"", desc: "Mostre sua rotina, biossegurança e cuidado com o paciente. A humanização quebra a barreira do medo." },
            { icon: Megaphone, title: "Tráfego Pago Local", desc: "Com R$ 10 a R$ 20 por dia, apareça para todas as pessoas em um raio de 5km da sua clínica." },
          ].map((item) => (
            <div key={item.title} className="p-3 sm:p-6 rounded-xl sm:rounded-2xl border border-border bg-card hover:shadow-card transition-shadow">
              <div className="flex flex-col sm:flex-row items-start gap-2 sm:gap-4">
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0"><item.icon className="w-5 h-5 text-accent" /></div>
                <div><h3 className="font-serif font-bold text-sm sm:text-base text-foreground mb-1 sm:mb-2">{item.title}</h3><p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{item.desc}</p></div>
              </div>
            </div>
          ))}
        </div>

        <div className="max-w-5xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-6"><Wrench className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">Ferramentas de Lançamento de Carreira</h3></div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {["Página de Captura Direta WhatsApp para Dentistas", "Google Ads Express: Dentista perto de mim", "Template de Cartão de Visita Digital NFC", "Scripts de Primeiro Atendimento Odontológico"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="p-3 sm:p-4 rounded-xl bg-muted/50 border border-border text-xs sm:text-sm text-muted-foreground flex items-center gap-2 hover:border-accent/50 hover:text-accent transition-all duration-300"><ArrowRight className="w-4 h-4 text-accent flex-shrink-0" /> {t}</a>
            ))}
          </div>
        </div>

        <div className="max-w-5xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-6"><BarChart3 className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">Estratégia de "Espera" vs. Estratégia Drastikos</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm border border-border rounded-xl overflow-hidden">
              <thead><tr className="bg-accent/10"><th className="p-2 sm:p-3 text-left font-semibold text-foreground">Critério</th><th className="p-2 sm:p-3 text-left font-semibold text-foreground">Esperar Indicação</th><th className="p-2 sm:p-3 text-left font-semibold text-accent">Modelo Drastikos (Ativo)</th></tr></thead>
              <tbody className="divide-y divide-border">
                {[
                  ["Tempo de Agenda Cheia", "2 a 3 anos (Lento e incerto)", "3 a 6 meses (Acelerado e controlado)"],
                  ["Custo de Aquisição", "Gratuito, mas demorado", "Baixo investimento em anúncios locais"],
                  ["Posicionamento", "\"Mais um dentista na cidade\"", "\"O especialista atencioso da região\""],
                  ["Controle de Receita", "Depende da sorte e de terceiros", "Você decide quantos leads quer atrair"],
                ].map(([c, a, b]) => (
                  <tr key={c} className="hover:bg-muted/30"><td className="p-2 sm:p-3 text-muted-foreground">{c}</td><td className="p-2 sm:p-3 text-muted-foreground">{a}</td><td className="p-2 sm:p-3 text-foreground font-medium">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <div className="flex items-center gap-2 justify-center mb-4"><Rocket className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">Do Diploma na Mão à Agenda Lotada</h3></div>
          <p className="text-muted-foreground mb-8 leading-relaxed">O início da carreira é a fase de maior energia. A Drastikos constrói sua vitrine digital e física.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-4 sm:px-8 py-4 sm:py-6 text-xs sm:text-base font-semibold group rounded-full max-w-full whitespace-normal h-auto leading-tight">
            Acelerar minha agenda particular
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {["Checklist: O que postar na primeira semana do consultório", "Guia: Como abordar parceiros locais para indicações", "Dicas de Carreira Marketing e Sucesso"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 border border-border text-xs text-muted-foreground hover:border-accent/50 hover:text-accent transition-all"><Bookmark className="w-3 h-3" /> {t}</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionPrimeirosPacientes;
