import comparativoImg from "@/assets/comparativo.jpg";

const ComparisonSection = ({ className = "bg-background" }: { className?: string }) => {
  return (
    <section className={`py-6 sm:py-12 ${className}`}>
      <div className="container mx-auto px-3 sm:px-6">
        <div className="text-center mb-4 sm:mb-8">
          <span className="inline-block px-3 py-1 sm:px-4 sm:py-2 rounded-full bg-foreground/10 text-foreground text-[0.65rem] sm:text-sm font-medium mb-2 sm:mb-4">
            Compare
          </span>
          <h2 className="text-xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-2 font-display flex flex-wrap items-baseline justify-center gap-x-2">
            <span>Por que escolher a</span>
            <span className="text-accent">Drastikos</span>
          </h2>
        </div>
        <div className="max-w-6xl mx-auto">
          <img
            src={comparativoImg}
            alt="Comparativo Drastikos vs mercado tradicional: investimento, prazo, satisfação, suporte e estratégia"
            loading="lazy"
            className="w-full h-auto rounded-lg sm:rounded-xl shadow-lg block"
          />
        </div>
      </div>
    </section>
  );
};

export default ComparisonSection;
