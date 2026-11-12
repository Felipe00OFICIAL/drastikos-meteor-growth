import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { findServicePage, servicePages } from "@/data/service-pages";

const SITE_URL = "https://lp.drastikos.com.br";

/**
 * Estrutura única das páginas comerciais de serviço (Etapa 5, seção 5).
 *
 * A espinha dorsal é a mesma para todos os serviços — é a estrutura pedida no
 * brief — mas o texto de cada página vem de `src/data/service-pages.ts` e é
 * escrito para uma intenção comercial própria.
 */
const ServicePageLayout = ({ slug }: { slug: string }) => {
  const page = findServicePage(slug);
  if (!page) return null;

  const related = page.related
    .map((r) => servicePages.find((p) => p.slug === r))
    .filter(Boolean);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page.h1,
    description: page.metaDescription,
    serviceType: page.keyword,
    url: `${SITE_URL}${page.slug}`,
    provider: {
      "@type": "Organization",
      name: "Drastikos",
      url: `${SITE_URL}/`,
      telephone: "+5511965439284",
      email: "contato@drastikos.com.br",
    },
    areaServed: { "@type": "Country", name: "Brasil" },
    audience: {
      "@type": "BusinessAudience",
      name: "Escritórios de advocacia e advogados",
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: "Marketing jurídico",
        item: `${SITE_URL}/marketing-juridico`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: page.eyebrow,
        item: `${SITE_URL}${page.slug}`,
      },
    ],
  };

  const Block = ({
    title,
    children,
    tone = "light",
  }: {
    title: string;
    children: React.ReactNode;
    tone?: "light" | "muted";
  }) => (
    <section
      className={tone === "muted" ? "bg-muted section-pad" : "bg-background section-pad"}
    >
      <div className="container-premium max-w-container">
        <h2 className="text-h2 font-bold text-foreground">{title}</h2>
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );

  const List = ({ items }: { items: string[] }) => (
    <ul className="grid gap-4 sm:grid-cols-2">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-start gap-3 rounded-xl border border-border bg-card card-pad"
        >
          <Check size={18} strokeWidth={3} className="mt-1 shrink-0 text-accent" />
          <span className="text-body text-foreground/90">{item}</span>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title={page.metaTitle}
        description={page.metaDescription}
        path={page.slug}
        jsonLd={[serviceSchema, breadcrumbSchema]}
      />
      <div className="relative z-10">
        <Header />
        <main>
          {/* 01 — Título e explicação do serviço */}
          <section className="bg-muted section-pad">
            <div className="container-premium max-w-container">
              <nav aria-label="Você está em" className="mb-6">
                <ol className="flex flex-wrap items-center gap-2 text-aux text-muted-foreground">
                  <li>
                    <Link to="/" className="hover:text-foreground">
                      Início
                    </Link>
                  </li>
                  <li aria-hidden>›</li>
                  <li>
                    <Link to="/marketing-juridico" className="hover:text-foreground">
                      Marketing jurídico
                    </Link>
                  </li>
                  <li aria-hidden>›</li>
                  <li className="text-foreground">{page.eyebrow}</li>
                </ol>
              </nav>

              <p className="eyebrow-premium text-accent mb-4">{page.eyebrow}</p>
              <h1 className="text-h1 font-bold text-foreground max-w-3xl">
                {page.h1}
              </h1>

              <div className="mt-6 max-w-2xl space-y-4">
                {page.intro.split("\n\n").map((paragraph) => (
                  <p key={paragraph} className="text-lead text-muted-foreground">
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href={`https://wa.me/5511965439284?text=${encodeURIComponent(
                    `Olá! Quero conversar sobre ${page.h1.toLowerCase()}.`,
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-4 text-btn font-semibold uppercase tracking-[0.14em] text-white transition-opacity hover:opacity-90"
                >
                  Solicitar diagnóstico estratégico
                  <ArrowRight size={18} strokeWidth={2.5} aria-hidden />
                </a>
                <Link
                  to="/#formulario"
                  className="inline-flex items-center gap-2 text-body font-semibold text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
                >
                  Preencher o formulário de qualificação
                </Link>
              </div>
            </div>
          </section>

          {/* 02 — Para quem é indicado */}
          <Block title="Para quem este serviço é indicado">
            <List items={page.paraQuem} />
          </Block>

          {/* 03 — Problemas que procura resolver */}
          <Block title="Problemas que este serviço procura resolver" tone="muted">
            <List items={page.problemas} />
          </Block>

          {/* 04 — Benefícios potenciais */}
          <Block title="Benefícios potenciais">
            <List items={page.beneficios} />
          </Block>

          {/* 05 — Entregáveis reais */}
          <Block title="O que é entregue" tone="muted">
            <ol className="grid gap-4 sm:grid-cols-2">
              {page.entregaveis.map((item, i) => (
                <li
                  key={item}
                  className="rounded-xl border border-border bg-card card-pad"
                >
                  <span className="text-2xl font-bold text-gold-stripe leading-none">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="mt-3 text-body text-foreground/90">{item}</p>
                </li>
              ))}
            </ol>
          </Block>

          {/* 06 — Metodologia */}
          <Block title="Como funciona a metodologia">
            <ol className="space-y-6">
              {page.metodologia.map((step, i) => (
                <li
                  key={step.title}
                  className="grid gap-3 sm:grid-cols-[auto_1fr] sm:gap-6 border-b border-border pb-6 last:border-0"
                >
                  <span className="text-3xl font-bold text-gold-stripe leading-none">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-card-title font-bold text-foreground">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-body text-muted-foreground max-w-prose">
                      {step.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </Block>

          {/* 07 — Evidências */}
          <Block title="Evidências e cases relacionados" tone="muted">
            <p className="text-body text-muted-foreground max-w-prose">
              {page.evidencia}
            </p>
            <p className="mt-4 text-aux text-muted-foreground max-w-prose">
              Os projetos em andamento da Drastikos reúnem site, tráfego pago,
              branding, conteúdo e automação para escritórios e profissionais do
              direito. Os indicadores de cada projeto são acompanhados caso a
              caso, e os detalhes são apresentados na conversa comercial.
            </p>
            <div className="mt-6">
              <Link
                to="/#cases"
                className="inline-flex items-center gap-2 text-body font-semibold text-accent underline-offset-4 hover:underline"
              >
                Ver os projetos publicados
                <ArrowRight size={16} strokeWidth={2.5} aria-hidden />
              </Link>
            </div>
          </Block>

          {/* 08 — Como avaliar resultados */}
          <Block title="Como avaliar os resultados deste serviço">
            <List items={page.avaliar} />
          </Block>

          {/* 09 — Limitações */}
          <Block title="Limitações que explicitamos antes de contratar" tone="muted">
            <ul className="space-y-3 max-w-prose">
              {page.limitacoes.map((item) => (
                <li key={item} className="flex items-start gap-3 text-body text-muted-foreground">
                  <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </Block>

          {/* 10 — Perguntas frequentes */}
          <Block title="Perguntas frequentes">
            <div className="max-w-prose space-y-3">
              {page.faq.map((item) => (
                <details
                  key={item.q}
                  className="group rounded-xl border border-border bg-card card-pad"
                >
                  <summary className="cursor-pointer list-none text-body font-semibold text-foreground">
                    {item.q}
                  </summary>
                  <p className="mt-3 text-body text-muted-foreground">{item.a}</p>
                </details>
              ))}
            </div>
          </Block>

          {/* 11 — CTA comercial */}
          <section className="bg-foreground section-pad">
            <div className="container-premium max-w-container text-center">
              <h2 className="text-h2 font-bold text-white">
                Pronto para conversar sobre o seu escritório?
              </h2>
              <p className="mt-4 mx-auto max-w-xl text-lead text-white/80">
                Comece pelo diagnóstico: entendemos o momento do escritório e
                apresentamos o que faz sentido para a sua especialidade.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <a
                  href={`https://wa.me/5511965439284?text=${encodeURIComponent(
                    "Olá! Quero solicitar um diagnóstico estratégico para o meu escritório.",
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-4 text-btn font-semibold uppercase tracking-[0.14em] text-white transition-opacity hover:opacity-90"
                >
                  Solicitar diagnóstico estratégico
                </a>
                <Link
                  to="/#formulario"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-4 text-btn font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-white/10"
                >
                  Formulário de qualificação
                </Link>
              </div>
            </div>
          </section>

          {/* 12 — Serviços relacionados (links internos contextuais) */}
          <section className="bg-background section-pad">
            <div className="container-premium max-w-container">
              <h2 className="text-h3 font-bold text-foreground">
                Outros serviços que costumam trabalhar juntos
              </h2>
              <ul className="mt-8 grid gap-4 sm:grid-cols-3">
                {related.map(
                  (r) =>
                    r && (
                      <li key={r.slug}>
                        <Link
                          to={r.slug}
                          className="block h-full rounded-xl border border-border bg-card card-pad transition-colors hover:border-accent/60"
                        >
                          <span className="eyebrow-premium text-accent">{r.eyebrow}</span>
                          <span className="mt-3 block text-card-title font-bold text-foreground">
                            {r.h1.replace(/:.*/, "")}
                          </span>
                          <span className="mt-2 block text-aux text-muted-foreground">
                            {r.metaDescription.slice(0, 96)}…
                          </span>
                        </Link>
                      </li>
                    ),
                )}
              </ul>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default ServicePageLayout;
