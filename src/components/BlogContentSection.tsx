import { useRef, useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Menu, Check } from "lucide-react";
import SectionCTA from "@/components/SectionCTA";

import cardWebsitesAsset from "@/assets/card-websites.png.asset.json";
import cardIdentidadeAsset from "@/assets/card-identidade.png.asset.json";
import cardTrafegoAsset from "@/assets/card-trafego.png.asset.json";
import cardConteudoAsset from "@/assets/card-conteudo.png.asset.json";
import advisoryAsset from "@/assets/advisory-consulting.jpg.asset.json";
import automacoesAsset from "@/assets/automacoes-ti.jpg.asset.json";
import edicaoVideoAsset from "@/assets/edicao-video.png.asset.json";

const cardWebsites = cardWebsitesAsset.url;
const cardIdentidade = cardIdentidadeAsset.url;
const cardTrafego = cardTrafegoAsset.url;
const cardConteudo = cardConteudoAsset.url;
const advisoryImg = advisoryAsset.url;
const automacoesImg = automacoesAsset.url;
const edicaoVideoImg = edicaoVideoAsset.url;

const assetOrigin = "https://drastikos-meteor-growth.lovable.app";
const serviceImageUrl = (url: string) =>
  url.startsWith("/__l5e/assets-v1/") ? `${assetOrigin}${url}` : url;

type Post = {
  category: string;
  title: string;
  image: string;
  href: string;
  bullets: string[];
};

const posts: Post[] = [
  {
    category: "SERVIÇO",
    title: "Websites e landing pages",
    image: serviceImageUrl(cardWebsites),
    href: "#",
    bullets: [
      "Páginas profissionais desenvolvidas para apresentar o escritório com clareza, transmitir credibilidade e facilitar o contato de potenciais clientes.",
      "Uma presença que apresenta suas especialidades com clareza",
      "Transmite credibilidade desde o primeiro acesso",
      "Facilita o contato de quem procura o seu escritório",
      "Carregamento rápido em qualquer dispositivo",
      "Estrutura técnica preparada para mecanismos de busca",
      "Integração com WhatsApp e redes sociais",
    ],
  },
  {
    category: "SERVIÇO",
    title: "Branding e identidade visual",
    image: serviceImageUrl(cardIdentidade),
    href: "#",
    bullets: [
      "Uma presença visual consistente com a imagem, a experiência e o posicionamento profissional do escritório.",
      "Uma identidade consistente com a reputação da sua banca",
      "Reconhecimento imediato em todos os canais",
      "Comunicação alinhada ao seu posicionamento profissional",
      "Padrão visual aplicado em site, redes e materiais",
      "Diferenciação sustentável no mercado jurídico",
    ],
  },
  {
    category: "SERVIÇO",
    title: "SEO e presença orgânica",
    image: serviceImageUrl(cardTrafego),
    href: "#",
    bullets: [
      "Melhorias técnicas e editoriais para fortalecer a visibilidade do escritório nos mecanismos de busca ao longo do tempo.",
    ],
  },
  {
    category: "SERVIÇO",
    title: "Gestão de conteúdo",
    image: serviceImageUrl(cardConteudo),
    href: "#",
    bullets: [
      "Comunicação informativa para valorizar o conhecimento dos profissionais e manter uma presença digital coerente com a atuação jurídica.",
      "Presença consistente nos canais que importam",
      "Gera confiança antes da primeira conversa",
      "Conteúdo alinhado às normas de publicidade da advocacia",
      "Autoridade construída ao longo do tempo",
    ],
  },
  {
    category: "SERVIÇO",
    title: "Consultoria estratégica",
    image: serviceImageUrl(advisoryImg),
    href: "#",
    bullets: [
      "Planejamento, análise de indicadores e orientação para integrar as iniciativas digitais aos objetivos do escritório.",
      "Mapear gargalos e eliminar desperdícios",
      "Organizar processos e padronizar operações",
      "Decidir com base em indicadores, não em intuição",
      "Reduzir custos operacionais",
      "Apoiar a adoção de tecnologia de forma segura",
      "Estruturar um crescimento sustentável",
      "Acompanhar indicadores que realmente importam",
    ],
  },
  {
    category: "SERVIÇO",
    title: "Automação e CRM",
    image: serviceImageUrl(automacoesImg),
    href: "#",
    bullets: [
      "Soluções para organizar informações, apoiar o atendimento inicial, acompanhar oportunidades e reduzir atividades administrativas repetitivas.",
      "Reduzir tarefas repetitivas do time",
      "Responder mais rápido a quem procura o escritório",
      "Diminuir falhas operacionais",
      "Integrar sistemas e equipes",
      "Acompanhar oportunidades sem perder contatos",
      "Escalar a operação com segurança",
    ],
  },
  {
    category: "SERVIÇO",
    title: "Edição de Vídeo",
    image: serviceImageUrl(edicaoVideoImg),
    href: "#",
    bullets: [
      "Vídeos que reforçam a imagem profissional do escritório",
      "Comunicação clara nos primeiros segundos",
      "Cortes, ritmo e legendas com padrão profissional",
      "Aproveitamento de gravações que você já tem",
      "Presença consistente em vídeo nos seus canais",
      "Pós-produção cuidada por especialistas",
    ],
  },
];

const BlogContentSection = () => {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const scrollByCards = (dir: 1 | -1) => {
    const s = scrollerRef.current;
    if (!s) return;
    const card = s.querySelector<HTMLElement>("[data-card]");
    const step = card ? card.offsetWidth + 24 : 320;
    s.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  // drag-to-scroll
  useEffect(() => {
    const s = scrollerRef.current;
    if (!s) return;
    let isDown = false;
    let startX = 0;
    let scrollLeft = 0;
    const down = (e: PointerEvent) => {
      isDown = true;
      startX = e.pageX - s.offsetLeft;
      scrollLeft = s.scrollLeft;
      s.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!isDown) return;
      const x = e.pageX - s.offsetLeft;
      s.scrollLeft = scrollLeft - (x - startX);
    };
    const up = () => {
      isDown = false;
    };
    s.addEventListener("pointerdown", down);
    s.addEventListener("pointermove", move);
    s.addEventListener("pointerup", up);
    s.addEventListener("pointerleave", up);
    return () => {
      s.removeEventListener("pointerdown", down);
      s.removeEventListener("pointermove", move);
      s.removeEventListener("pointerup", up);
      s.removeEventListener("pointerleave", up);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-black"
      aria-label="Serviços"
    >
      {/* Left light half with diagonal wedge */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 w-[52%] bg-[hsl(0_0%_97%)]"
        style={{ clipPath: "polygon(0 0, 100% 0, calc(100% - 90px) 100%, 0 100%)" }}
      />
      {/* Subtle dot pattern on the light side */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 w-[52%] opacity-60"
        style={{
          clipPath: "polygon(0 0, 100% 0, calc(100% - 90px) 100%, 0 100%)",
          backgroundImage:
            "radial-gradient(hsl(0 0% 0% / 0.08) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      />

      <div className="relative container-premium max-w-container section-pad grid grid-cols-12 gap-6">
        {/* LEFT CONTENT */}
        <div className="col-span-12 lg:col-span-4 min-w-0 flex flex-col justify-center pr-0 lg:pr-8">
          <div className="flex items-center gap-3 mb-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-black text-white">
              <Menu size={20} strokeWidth={2.5} />
            </span>
            <span className="eyebrow-premium text-gold-stripe font-semibold">
              Um ecossistema de soluções
            </span>
          </div>

          <h2 className="font-heading text-h2 font-bold text-gold-stripe lg:text-black">
            O tráfego atrai atenção. A estrutura do seu escritório precisa estar preparada.
          </h2>

          <p className="mt-5 text-gold-stripe lg:!bg-none lg:!bg-clip-border lg:!text-neutral-600 text-lead max-w-md">
            Uma estratégia eficiente de aquisição não depende exclusivamente dos anúncios.
            Sites, posicionamento, atendimento e tecnologia podem contribuir diretamente para a
            experiência de quem chega ao seu escritório. Por isso, a Drastikos oferece soluções
            complementares que podem ser integradas à estratégia principal conforme a necessidade
            de cada projeto.
          </p>

        </div>

        {/* RIGHT CAROUSEL */}
        <div className="col-span-12 lg:col-span-8 min-w-0 relative">
          {/* Nav arrows */}
          <div className="flex justify-end gap-3 mb-6">
            <button
              onClick={() => scrollByCards(-1)}
              aria-label="Anterior"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-primary/70 text-white/90 transition-all hover:bg-primary hover:border-primary"
            >
              <ArrowLeft size={20} />
            </button>
            <button
              onClick={() => scrollByCards(1)}
              aria-label="Próximo"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-primary/70 text-white/90 transition-all hover:bg-primary hover:border-primary"
            >
              <ArrowRight size={20} />
            </button>
          </div>

          <div
            ref={scrollerRef}
            className="flex min-w-0 gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth cursor-grab active:cursor-grabbing"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            <style>{`
              [data-blog-scroller]::-webkit-scrollbar { display: none; }
            `}</style>
            {posts.map((p, i) => (
              <article
                key={i}
                data-card
                className={`snap-start shrink-0 w-[92%] sm:w-[72%] lg:w-[52%] xl:w-[44%] bg-white rounded-t-xl overflow-hidden shadow-md transition-all duration-500 ${
                  visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                } hover:-translate-y-1 hover:shadow-xl`}
                style={{ transitionDelay: `${visible ? i * 80 : 0}ms` }}
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-neutral-100">
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    draggable={false}
                  />
                </div>
                <div className="card-pad">
                  <h3 className="font-heading text-card-title font-bold text-black mb-2">
                    {p.title}
                  </h3>
                  <ul className="space-y-2 mb-1">
                    {p.bullets.map((b, bi) => (
                      <li
                        key={bi}
                        className="flex gap-2 text-body text-neutral-700"
                      >
                        <Check
                          size={16}
                          className="mt-1 shrink-0 text-primary"
                          strokeWidth={3}
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-8 text-center text-lead font-semibold text-gold-stripe lg:!bg-none lg:!bg-clip-border lg:!text-neutral-800">
            Cada solução tem uma função. Todas devem fazer sentido dentro da estratégia do escritório.
          </p>
          <SectionCTA
            label="Conhecer todas as soluções"
            message="Olá! Vi os serviços da Drastikos e quero conversar sobre o marketing digital do meu escritório."
            trackLabel="cta_servicos"
            variant="dark"
          />
        </div>
      </div>
    </section>
  );
};


export default BlogContentSection;
