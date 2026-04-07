import { ArrowRight, MapPin, Users, Target, Wrench, BarChart3, Rocket, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import img from "@/assets/estetica/bairro-novo.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionBairroNovo = () => {
  const handleCTA = () => openWhatsApp("Olá! Quero uma análise de potencial de público para o meu bairro novo.", "lp_estetica_bairro");

  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row-reverse items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
            <img src={img} alt="Clínica de estética em bairro novo" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest">
              <MapPin className="w-4 h-4" /> Estratégia Local
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">
              Como atrair clientes para clínica de estética em <span className="gradient-text">bairro novo</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Dominar um bairro novo é a forma mais inteligente de crescer com baixo custo de aquisição de clientes.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-5xl mx-auto mb-16">
          {[
            { icon: MapPin, title: "Google Meu Negócio Impecável", desc: "Em bairros novos, as pessoas pesquisam 'estética perto de mim'. Aparecer no Top 3 do mapa é o seu canal de vendas nº 1." },
            { icon: Users, title: "Parcerias com o Ecossistema Local", desc: "Faça parcerias com o Salão de Beleza, a Academia e a Cafeteria do bairro. Crie um Cartão de Boas-Vindas à Vizinhança." },
            { icon: Target, title: "Tráfego Pago com Raio Restrito", desc: "Anuncie no Instagram e Facebook apenas para um raio de 2km a 5km da clínica. O foco é gerar awareness de que você está ali." },
            { icon: Users, title: "Presença em Grupos de Moradores", desc: "Ofereça conteúdo de valor e eventualmente um dia de Portas Abertas para os vizinhos conhecerem a estrutura." },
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
          <div className="flex items-center gap-2 mb-6"><Wrench className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Arsenal Drastikos de Captação Regional</h3></div>
          <div className="grid sm:grid-cols-2 gap-4">
            {["Script de Convite para Comerciantes Locais: Crie parcerias ganha-ganha", "Template de Flyer Bem-Vindo ao Bairro: Design que não vai para o lixo", "Configuração de Anúncios por CEP: Apareça apenas para quem mora perto", "Guia de Evento de Inauguração (Soft Opening): Como lotar a clínica no dia 1"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="p-4 rounded-xl bg-muted/50 border border-border text-sm text-muted-foreground flex items-center gap-2 hover:border-accent/50 hover:text-accent transition-all duration-300"><ArrowRight className="w-4 h-4 text-accent flex-shrink-0" /> {t}</a>
            ))}
          </div>
        </div>

        <div className="max-w-5xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-6"><BarChart3 className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Marketing Geral vs. Dominação de Bairro Novo</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-border rounded-xl overflow-hidden">
              <thead><tr className="bg-accent/10"><th className="p-3 text-left font-semibold text-foreground">Critério</th><th className="p-3 text-left font-semibold text-foreground">Marketing Amplo</th><th className="p-3 text-left font-semibold text-accent">Bairro Novo (Drastikos)</th></tr></thead>
              <tbody className="divide-y divide-border">
                {[
                  ["Custo por Lead", "Variável e mais caro", "Baixo (Público hiper-segmentado)"],
                  ["Fidelização", "Menor (Cliente vem de longe)", "Altíssima (Conveniência e proximidade)"],
                  ["Boca a Boca", "Lento", "Explosivo (Vizinhos conversam entre si)"],
                  ["Papel do Marketing", "Arquiteto de Marca Global", "Líder e Referência da Comunidade Local"],
                ].map(([c, a, b]) => (
                  <tr key={c} className="hover:bg-muted/30"><td className="p-3 text-muted-foreground">{c}</td><td className="p-3 text-muted-foreground">{a}</td><td className="p-3 text-foreground font-medium">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <div className="flex items-center gap-2 justify-center mb-4"><Rocket className="w-5 h-5 text-accent" /><h3 className="text-xl font-bold text-foreground">Do Terreno ao Sucesso Absoluto</h3></div>
          <p className="text-muted-foreground mb-8 leading-relaxed">Enquanto você entrega resultados estéticos impecáveis, a Drastikos trabalha para que o seu marketing seja a voz oficial da beleza na região.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-8 py-6 font-semibold group rounded-full">
            Análise de potencial do meu bairro
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {["Checklist: 5 ações para fazer antes de abrir as portas", "Webinar: Como lotar a agenda usando apenas o Google Maps", "Dicas de Carreira, Marketing e Sucesso na Estética"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 border border-border text-xs text-muted-foreground hover:border-accent/50 hover:text-accent transition-all"><Bookmark className="w-3 h-3" /> {t}</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionBairroNovo;
