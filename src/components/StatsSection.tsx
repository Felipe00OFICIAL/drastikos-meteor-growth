
const StatsSection = () => {
  const stats = [
    {
      value: "9K+",
      label: "Projetos Realizados"
    }, 
    {
      value: "+ R$400 Mil",
      label: "Orçamento Economizado"
    }, 
    {
      value: "98%",
      label: "Satisfação"
    }
  ];

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-slate-50">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {stats.map((stat, index) => (
            <div 
              key={index} 
              className="text-center p-6 sm:p-8 gradient-card rounded-2xl shadow-elegant hover:shadow-glow transition-all duration-300"
            >
              <div className="text-3xl sm:text-4xl lg:text-5xl font-bold gradient-hero bg-clip-text text-transparent mb-4">
                {stat.value}
              </div>
              <p className="text-base sm:text-lg text-muted-foreground font-medium leading-relaxed">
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
