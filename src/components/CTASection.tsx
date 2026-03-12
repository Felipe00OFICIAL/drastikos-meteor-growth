import parceirosCertificacoes from "@/assets/parceiros-certificacoes.png";
import OptimizedImage from "@/components/OptimizedImage";

interface CTASectionProps {
  className?: string;
}

const CTASection = ({ className }: CTASectionProps) => {
  return (
    <section className={className || "py-16 sm:py-24"}>
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex-row flex items-center justify-center gap-0 px-0 py-[10px] border-0 border-primary-foreground">
          <OptimizedImage
            src={parceirosCertificacoes}
            alt="Parceiros - Certificações e parcerias: Google Partner e Meta Business Partner"
            placeholderColor="transparent"
            className="w-full max-w-2xl h-auto rounded-xl shadow-none border-0 my-0 py-0"
            containerClassName="w-full flex justify-center" />
          
        </div>
      </div>
    </section>);

};

export default CTASection;