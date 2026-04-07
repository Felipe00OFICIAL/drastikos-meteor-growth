import { Leaf } from "lucide-react";

const SectionDivider = () => (
  <div className="flex items-center justify-center py-10">
    <div className="h-px w-16 bg-border" />
    <Leaf className="mx-4 w-5 h-5 text-accent" />
    <div className="h-px w-16 bg-border" />
  </div>
);

export default SectionDivider;
