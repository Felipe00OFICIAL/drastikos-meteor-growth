import { ArrowRight, Gem, Eye, Camera, CreditCard, Wrench, BarChart3, Rocket, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openWhatsApp } from "@/lib/tracking";
import img from "@/assets/dentistas/protocolos-v2.png";
import { googleSearchUrl } from "@/lib/google-search";

const SectionProtocolos = () => {
  const handleCTA = () => openWhatsApp("Olá! Sou dentista e quero lotar minha agenda com protocolos e facetas.", "lp_dentistas_protocolos");

  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container mx-auto px-6 sm:px-8">
        {/* Header: Image LEFT, Text RIGHT */}
        <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto mb-16">
          <div className="lg:w-[45%] rounded-2xl overflow-hidden shadow-2xl flex-shrink-0">
            <img src={img} alt="Protocolos de implantes e facetas" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4 uppercase tracking-widest">
              <Gem className="w-4 h-4" /> Conversão de Elite
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">
              Como vender protocolos de implantes e facetas de <span className="gradient-text">resina/porcelana</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Para vender tratamentos de alto valor, sua clínica precisa abandonar a "venda de balcão" e adotar a venda consultiva.
            </p>
          </div>
        </div>

        {/* Pilares */}
        <div className="grid grid-cols-2 gap-3 sm:gap-6 max-w-5xl mx-auto mb-16">
          {[
            { icon: Eye, title: "Venda o Destino, não o Barco", desc: "O paciente de protocolo quer voltar a comer churrasco e sorrir nas fotos; o de facetas quer autoconfiança. Foque nos benefícios emocionais." },
            { icon: Gem, title: "DSD (Digital Smile Design)", desc: "Mostre o resultado antes de começar. Quando o paciente vê o simulador do novo sorriso no rosto dele, a barreira do preço desaparece." },
            { icon: Camera, title: "Autoridade Visual (Macro Fotografia)", desc: "Fotos amadoras vendem tratamentos amadores. Invista em fotografia odontológica de alta qualidade para o seu portfólio." },
            { icon: CreditCard, title: "Ancoragem de Valor e Parcelamento", desc: "Apresente o valor total como um investimento em saúde para os próximos 10-15 anos e ofereça modalidades de crédito." },
          ].map((item) => (
            <div key={item.title} className="p-3 sm:p-6 rounded-xl sm:rounded-2xl border border-border bg-card hover:shadow-card transition-shadow">
              <div className="flex flex-col sm:flex-row items-start gap-2 sm:gap-4">
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0"><item.icon className="w-5 h-5 text-accent" /></div>
                <div><h3 className="font-serif font-bold text-sm sm:text-base text-foreground mb-1 sm:mb-2">{item.title}</h3><p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{item.desc}</p></div>
              </div>
            </div>
          ))}
        </div>

        {/* Ferramentas */}
        <div className="max-w-5xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-6"><Wrench className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">Ferramentas de Atração e Venda Drastikos</h3></div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {["Google Ads Fundo de Funil: Protocolo Branemark e Lentes de Contato Dental", "Landing Page de Alta Conversão para Implantes e Estética Dental", "Script de Venda para Secretárias: qualificar lead de alto ticket WhatsApp", "Catálogo Digital de Casos Clínicos Odontológicos"].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="p-3 sm:p-4 rounded-xl bg-muted/50 border border-border text-xs sm:text-sm text-muted-foreground flex items-center gap-2 hover:border-accent/50 hover:text-accent transition-all duration-300"><ArrowRight className="w-4 h-4 text-accent flex-shrink-0" /> {t}</a>
            ))}
          </div>
        </div>

        {/* Tabela */}
        <div className="max-w-5xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-6"><BarChart3 className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">Facetas de Porcelana vs. Resina Composta</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm border border-border rounded-xl overflow-hidden">
              <thead><tr className="bg-accent/10"><th className="p-2 sm:p-3 text-left font-semibold text-foreground">Critério</th><th className="p-2 sm:p-3 text-left font-semibold text-foreground">Porcelana (Elite)</th><th className="p-2 sm:p-3 text-left font-semibold text-accent">Resina (Agilidade)</th></tr></thead>
              <tbody className="divide-y divide-border">
                {[
                  ["Público-Alvo", "Busca perfeição, brilho eterno e durabilidade", "Busca transformação rápida e custo acessível"],
                  ["Tempo de Execução", "Envolve laboratório (2 a 3 sessões)", "Execução direta em boca (Sessão única)"],
                  ["Ticket Médio", "Alto (Valor agregado e luxo)", "Médio (Ideal para volume e fluxo de caixa)"],
                  ["Estratégia Drastikos", "Branding de Exclusividade e Diferenciação", "Marketing de Oportunidade e Autoestima"],
                ].map(([c, a, b]) => (
                  <tr key={c} className="hover:bg-muted/30"><td className="p-2 sm:p-3 text-muted-foreground">{c}</td><td className="p-2 sm:p-3 text-muted-foreground">{a}</td><td className="p-2 sm:p-3 text-foreground font-medium">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* CTA */}
        <div className="max-w-3xl mx-auto text-center">
          <div className="flex items-center gap-2 justify-center mb-4"><Rocket className="w-5 h-5 text-accent" /><h3 className="font-serif text-xl font-bold text-foreground">Do Orçamento Perdido ao Planejamento Fechado</h3></div>
          <p className="text-muted-foreground mb-8 leading-relaxed">Enquanto você executa a reabilitação com maestria, a Drastikos constrói a narrativa de que o seu sorriso é o investimento mais seguro que o paciente pode fazer.</p>
          <Button size="lg" onClick={handleCTA} className="gradient-cta text-white border-0 shadow-ignition hover:shadow-glow transition-all duration-300 px-4 sm:px-8 py-4 sm:py-6 text-xs sm:text-base font-semibold group rounded-full max-w-full whitespace-normal h-auto leading-tight">
            Quero lotar minha agenda com protocolos e facetas
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {[
              "Checklist: O que não pode faltar na Primeira Consulta",
              "Guia de Ética CFO: Como postar Antes e Depois com segurança",
              "Dicas de Gestão e Lucratividade na Odonto",
            ].map((t) => (
              <a key={t} href={googleSearchUrl(t)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 border border-border text-xs text-muted-foreground hover:border-accent/50 hover:text-accent transition-all">
                <Bookmark className="w-3 h-3" /> {t}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionProtocolos;
