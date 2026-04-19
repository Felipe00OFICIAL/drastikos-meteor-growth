import React, { useState } from "react";
import { Check } from "lucide-react";

interface AccordionItemData {
  id: number;
  title: string;
  description?: string;
  imageUrl: string;
  imageClassName?: string;
}

interface AccordionItemProps {
  item: AccordionItemData;
  isActive: boolean;
  onMouseEnter: () => void;
}

const AccordionItem: React.FC<AccordionItemProps> = ({ item, isActive, onMouseEnter }) => {
  return (
    <div
      className={`relative h-[225px] md:h-[450px] rounded-2xl overflow-hidden cursor-pointer transition-all duration-700 ease-in-out flex-shrink-0 ${
        isActive ? "w-[200px] md:w-[400px]" : "w-[40px] md:w-[60px]"
      }`}
      onMouseEnter={onMouseEnter}
      onClick={onMouseEnter}
    >
      <img
        src={item.imageUrl}
        alt={item.title}
        className={`absolute inset-0 w-full h-full object-cover ${item.imageClassName ?? ""}`}
        loading="lazy"
        onError={(e) => {
          const target = e.target as HTMLImageElement;
          target.onerror = null;
          target.src = "https://placehold.co/400x450/0a0a0a/ffffff?text=Image";
        }}
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Caption Text */}
      <span
        className={`absolute text-white text-lg font-display font-semibold whitespace-nowrap transition-all duration-300 ease-in-out drop-shadow-lg ${
          isActive
            ? "bottom-6 left-1/2 -translate-x-1/2 rotate-0"
            : "bottom-24 left-1/2 -translate-x-1/2 rotate-90"
        }`}
      >
        {item.title}
      </span>
    </div>
  );
};

interface InteractiveImageAccordionProps {
  items: AccordionItemData[];
  defaultActiveIndex?: number;
}

export const InteractiveImageAccordion: React.FC<InteractiveImageAccordionProps> = ({
  items,
  defaultActiveIndex = 0,
}) => {
  const [activeIndex, setActiveIndex] = useState(defaultActiveIndex);
  const activeItem = items[activeIndex];

  return (
    <div className="w-full">
      <div className="flex flex-row items-center justify-center gap-4 overflow-x-auto p-4 w-full">
        {items.map((item, index) => (
          <AccordionItem
            key={item.id}
            item={item}
            isActive={activeIndex === index}
            onMouseEnter={() => setActiveIndex(index)}
          />
        ))}
      </div>

      {/* Description list — outside the cards */}
      {activeItem?.description && (
        <div
          key={activeItem.id}
          className="max-w-2xl mx-auto mt-8 px-4 animate-fade-in"
        >
          <h3 className="text-xl sm:text-2xl font-display font-bold text-foreground mb-4 text-center">
            {activeItem.title}
          </h3>
          <ul className="space-y-3">
            {activeItem.description
              .split(/[.,]\s+/)
              .map((part) => part.trim().replace(/\.$/, ""))
              .filter(Boolean)
              .map((part, i) => (
                <li key={i} className="flex items-start gap-3 text-foreground/90">
                  <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-base sm:text-lg leading-relaxed">{part}</span>
                </li>
              ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default InteractiveImageAccordion;
