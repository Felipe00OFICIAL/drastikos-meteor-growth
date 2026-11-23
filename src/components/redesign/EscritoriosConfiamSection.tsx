const logos = import.meta.glob("@/assets/clientes/*.png", { eager: true, import: "default" }) as Record<string, string>;

const nomes: Record<string, string> = {
  "almeida-rocha": "Almeida & Rocha Advocacia",
  marques: "Marques Advogados",
  "fontes-barros": "Fontes & Barros Advocacia",
  pereira: "Pereira & Associados",
  bsc: "BSC Advocacia",
  calheiros: "Calheiros Advocacia",
  "durso-barros": "D'Urso e Barros Advogados Criminalistas",
  "inacio-ramos": "Inácio Ramos Advocacia",
  queiroz: "Queiroz Advocacia",
  "tozzini-filho": "Tozzini Filho Advogados",
};

const items = Object.keys(nomes).map((slug) => ({
  slug,
  nome: nomes[slug],
  src: Object.entries(logos).find(([p]) => p.endsWith(`/${slug}.png`))?.[1] ?? "",
}));

const EscritoriosConfiamSection = () => (
  <section className="bg-background py-16 sm:py-20" aria-labelledby="escritorios-confiam-title">
    <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
      <h2 id="escritorios-confiam-title" className="mx-auto max-w-4xl text-center font-heading text-2xl sm:text-3xl lg:text-4xl uppercase leading-tight text-foreground">
        Escritórios que confiam na Agência Drastikos - Agência de Marketing Digital e Tráfego Pago.
      </h2>
    </div>
    <div className="logo-marquee mt-10 sm:mt-12 overflow-hidden">
      <ul className="logo-marquee-track flex w-max items-center gap-8 sm:gap-12 py-2">
        {[...items, ...items].map((l, i) => (
          <li key={`${l.slug}-${i}`} aria-hidden={i >= items.length} className="shrink-0">
            <img src={l.src} alt={i < items.length ? l.nome : ""} width={240} height={240} loading="lazy"
              className="logo-marquee-item h-20 w-20 sm:h-28 sm:w-28 rounded-full" />
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default EscritoriosConfiamSection;
