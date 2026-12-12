import trafegoPago from "@/assets/cases/case-trafego-pago.png.asset.json";
import logo from "@/assets/cases/case-logo.png.asset.json";
import midias from "@/assets/cases/case-midias.png.asset.json";
import automacao from "@/assets/cases/case-automacao.png.asset.json";

type NicheKey = "advogados" | "medicos" | "dentistas" | "nutricionistas" | "estetica";

interface Props {
  niche?: NicheKey;
}

type CaseCard = {
  n: string;
  titulo: string;
  foto: string;
  alt: string;
};

/**
 * Quatro cards fixos, na ordem definida pelo cliente:
 * Tráfego Pago, Logo, Mídias, Automação.
 * A foto preenche o card de ponta a ponta; o título fica abaixo.
 */
const caseCards: CaseCard[] = [
  {
    n: "04",
    titulo: "Automação 24h",
    foto: automacao.url,
    alt: "Fluxo de automação com agentes de IA ligando um gatilho ao resultado final",
  },
  {
    n: "01",
    titulo: "Tráfego Pago",
    foto: trafegoPago.url,
    alt: "Painel do Google Ads com 44 conversões, cliques, CPC médio e custo da campanha",
  },
  {
    n: "02",
    titulo: "Branding",
    foto: logo.url,
    alt: "Papelaria institucional da BSOF Advocacia com papel timbrado, envelopes, pasta, celular e cartões de visita",
  },
  {
    n: "03",
    titulo: "Mídias",
    foto: midias.url,
    alt: "Grade de posts de redes sociais produzidos para a TozziniFilho Advogados",
  },
];

const MarcasImpactadasSection = (_props: Props) => {
  return (
    <section aria-labelledby="marcas-impactadas" className="w-full bg-background text-foreground">
      <div className="w-full container-premium section-pad">
        <div className="max-w-container mx-auto">
          <div className="text-center max-w-container-narrow mx-auto mb-6 sm:mb-8">
            <p className="eyebrow-premium text-foreground justify-center mb-4">Cases</p>
            <h2 id="marcas-impactadas" className="text-h2 text-foreground">
              Resultados reais.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {caseCards.map((c) => (
              <article key={c.n} className="flex flex-col">
                <div className="relative w-full aspect-[4/5] overflow-hidden rounded-[16px] border border-border bg-secondary">
                  <img
                    src={c.foto}
                    alt={c.alt}
                    loading="eager"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </div>

                <h3 className="mt-4 font-mono text-[13px] font-medium uppercase tracking-[0.05em] text-foreground leading-tight">
                  {c.titulo}
                </h3>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MarcasImpactadasSection;
