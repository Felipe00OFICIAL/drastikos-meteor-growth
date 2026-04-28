import { ArrowRight, Lightbulb, Search, MapPin, Handshake, Wrench, BarChart3, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import img from "@/assets/advogados/primeiros-clientes.jpg";
import { googleSearchUrl } from "@/lib/google-search";

const SectionPrimeirosClientes = () => {
  const handleCTA = () => openWhatsApp("Olá! Sou advogado(a) e gostaria de fechar meus primeiros contratos particulares.", "lp_advogados_primeiros_clientes");

  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        {/* Header: Image LEFT, Text RIGHT */}
        <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
            <img src={img} alt="Primeiros clientes na advocacia" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest">
              <Lightbulb className="w-4 h-4" /> Prospecção
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">
              Como conseguir os primeiros clientes na <span className="gradient-text">advocacia</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Esqueça a espera passiva por indicações. Para acelerar seus primeiros honorários, foque nestes 4 pilares de prospecção de alto nível.
            </p>
          </div>
        </div>

        {/* Pilares */}
        <div className="grid grid-cols-2 gap-3 sm:gap-6 max-w-5xl mx-auto mb-16">
          {[
            { icon: Lightbulb, title: "Marketing de Conteúdo Útil", desc: "O cliente não busca um \"advogado\", ele busca a solução para um problema (ex: \"como baixar a pensão\"). Eduque para ser contratado." },
            { icon: Search, title: "Google Ads (O \"Pulo do Gato\")", desc: "O Google é o único lugar onde o cliente busca ativamente por um advogado. Esteja no topo quando ele pesquisar." },
            { icon: MapPin, title: "Google Meu Negócio", desc: "Configure seu escritório no mapa. O fator \"proximidade\" é decisivo para fechar contratos locais." },
            { icon: Handshake, title: "Networking Estratégico", desc: "Mapeie parceiros que não são concorrentes (ex: contadores para tributaristas, corretores para imobiliários)." },
          ].map((item) => (
            <div key={item.title} className="p-3 sm:p-6 rounded-xl sm:rounded-2xl border border-border bg-card hover:shadow-card transition-shadow">
              <div className="flex flex-col sm:flex-row items-start gap-2 sm:gap-4">
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-sm sm:text-base text-foreground mb-1 sm:mb-2">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Ferramentas */}
        <div className="max-w-5xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-6">
            <Wrench className="w-5 h-5 text-accent" />
            <h3 className="font-serif text-xl font-bold text-foreground">Ferramentas de Alavancagem Jurídica</h3>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {["Provimento 205/21 OAB: Guia de Publicidade Permitida", "Google Ads para Advogados: Descobrir o que os clientes buscam", "Calculadora de Honorários: Quanto cobrar na primeira consulta?", "Canva Jurídico: Templates de Posts que passam Autoridade"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="p-3 sm:p-4 rounded-xl bg-muted/50 border border-border text-xs sm:text-sm text-muted-foreground flex items-center gap-2 hover:border-accent/50 hover:text-accent transition-all duration-300">
                <ArrowRight className="w-4 h-4 text-accent flex-shrink-0" /> {t}
              </a>
            ))}
          </div>
        </div>

        {/* Tabela Comparativa */}
        <div className="max-w-5xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-6">
            <BarChart3 className="w-5 h-5 text-accent" />
            <h3 className="font-serif text-xl font-bold text-foreground">Advogado "Porta de Cadeia" vs. Autoridade Digital</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm border border-border rounded-xl overflow-hidden">
              <thead><tr className="bg-accent/10">
                <th className="p-2 sm:p-3 text-left font-semibold text-foreground">Critério</th>
                <th className="p-2 sm:p-3 text-left font-semibold text-foreground">Advocacia Reativa</th>
                <th className="p-2 sm:p-3 text-left font-semibold text-accent">Estratégia Drastikos</th>
              </tr></thead>
              <tbody className="divide-y divide-border">
                {[
                  ["Origem do Cliente", "Indicações incertas e amigos", "Busca no Google e Redes Sociais"],
                  ["Percepção de Valor", "\"O advogado baratinho\"", "\"O especialista no meu problema\""],
                  ["Honorários", "Ad exitum (só no final)", "Pro-labore + Êxito (Fluxo de Caixa)"],
                  ["Controle de Agenda", "Depende da sorte", "Previsibilidade de novos leads mensais"],
                ].map(([c, a, b]) => (
                  <tr key={c} className="hover:bg-muted/30"><td className="p-2 sm:p-3 text-muted-foreground">{c}</td><td className="p-2 sm:p-3 text-muted-foreground">{a}</td><td className="p-2 sm:p-3 text-foreground font-medium">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* CTA */}
        <div className="max-w-3xl mx-auto text-center">
          <div className="flex items-center gap-2 justify-center mb-4">
            <Rocket className="w-5 h-5 text-accent" />
            <h3 className="font-serif text-xl font-bold text-foreground">Do Diploma à Banca de Sucesso</h3>
          </div>
          <p className="text-muted-foreground mb-8 leading-relaxed">
            O mercado jurídico está saturado de advogados, mas carente de especialistas que saibam se comunicar. Enquanto você estuda o processo, a Drastikos estuda o seu cliente.
          </p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-4 sm:px-8 py-4 sm:py-6 text-xs sm:text-base font-semibold group rounded-full max-w-full whitespace-normal h-auto leading-tight">
            Quero fechar meus primeiros contratos
            <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default SectionPrimeirosClientes;
