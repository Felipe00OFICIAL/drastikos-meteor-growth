const StatsSection = () => {
  const stats = [
    { value: "9K+", label: "Projetos Realizados" },
    { value: "+ R$400 Mil", label: "Orçamento Economizado" },
    { value: "98%", label: "Satisfação" }
  ];

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="text-center p-8 gradient-card rounded-2xl shadow-elegant hover:shadow-glow transition-all duration-300"
            >
              <div className="text-4xl md:text-5xl font-bold gradient-hero bg-clip-text text-transparent mb-4">
                {stat.value}
              </div>
              <p className="text-lg text-muted-foreground font-medium">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;