import { Scale } from "lucide-react";

const SectionDivider = () => (
  <div className="container mx-auto px-6 sm:px-8 py-2">
    <div className="flex items-center gap-4">
      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
      <Scale className="w-4 h-4 text-accent/20" />
      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
    </div>
  </div>
);

export default SectionDivider;
