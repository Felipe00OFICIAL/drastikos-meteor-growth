import parceirosCertificacoes from "@/assets/parceiros-certificacoes.png";
const CTASection = () => {
  return <section className="py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex justify-center">
          <img src={parceirosCertificacoes} alt="Parceiros - Certificações e parcerias: Google Partner e Meta Business Partner" className="w-full max-w-5xl h-auto rounded-xl shadow-none border-0" />
        </div>
      </div>
    </section>;
};
export default CTASection;