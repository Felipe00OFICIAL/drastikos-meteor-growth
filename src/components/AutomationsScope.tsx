import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import type { LucideIcon } from "lucide-react";

export interface AutomationItem {
  Icon: LucideIcon;
  title: string;
  text: string;
}

interface AutomationsScopeProps {
  items: AutomationItem[];
}

const AutomationsScope = ({ items }: AutomationsScopeProps) => {
  return (
    <div className="max-w-4xl mx-auto mb-16 sm:mb-24">
      <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-10">
        <span className="inline-block text-[10px] sm:text-xs font-semibold uppercase tracking-[0.25em] text-accent mb-3">
          Escopo
        </span>
        <h3 className="text-[22px] sm:text-3xl lg:text-4xl font-bold text-foreground leading-tight">
          O que automatizamos
        </h3>
      </div>

      <Accordion type="single" collapsible className="w-full">
        {items.map((item, i) => (
          <AccordionItem key={item.title} value={`auto-${i}`} className="border-border">
            <AccordionTrigger className="text-left text-[13px] sm:text-base lg:text-lg font-semibold text-foreground hover:no-underline py-3 sm:py-4">
              <span className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0">
                  <item.Icon className="w-4 h-4 text-accent" strokeWidth={1.75} />
                </span>
                {item.title}
              </span>
            </AccordionTrigger>
            <AccordionContent className="text-[12px] sm:text-base text-muted-foreground leading-relaxed pl-11">
              {item.text}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
};

export default AutomationsScope;
