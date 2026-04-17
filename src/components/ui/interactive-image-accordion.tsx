import React, { useState } from "react";

interface AccordionItemData {
  id: number;
  title: string;
  description?: string;
  imageUrl: string;
}

interface AccordionItemProps {
  item: AccordionItemData;
  isActive: boolean;
  onMouseEnter: () => void;
}

const AccordionItem: React.FC<AccordionItemProps> = ({ item, isActive, onMouseEnter }) => {
  return (
    <div
      className={`relative h-[400px] sm:h-[450px] rounded-2xl overflow-hidden cursor-pointer transition-[flex-grow] duration-700 ease-in-out ${
        isActive ? "flex-grow-[7]" : "flex-grow"
      }`}
      style={{ flexBasis: 0 }}
      onMouseEnter={onMouseEnter}
      onClick={onMouseEnter}
    >
      <img
        src={item.imageUrl}
        alt={item.title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-in-out"
        loading="lazy"
        onError={(e) => {
          const target = e.target as HTMLImageElement;
          target.onerror = null;
          target.src = "https://placehold.co/600x800/0a0a0a/ffffff?text=Image";
        }}
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/40 to-transparent" />

      {/* Caption */}
      <div
        className={`absolute inset-0 flex flex-col justify-end p-6 transition-opacity duration-500 ${
          isActive ? "opacity-100" : "opacity-90"
        }`}
      >
        <h3
          className={`font-display font-bold text-white drop-shadow-lg transition-all duration-500 ${
            isActive ? "text-2xl sm:text-3xl mb-3" : "text-base sm:text-lg [writing-mode:vertical-rl] rotate-180 origin-bottom-left absolute bottom-6 left-6 mb-0"
          }`}
        >
          {item.title}
        </h3>
        {isActive && item.description && (
          <p className="text-sm sm:text-base text-white/90 leading-relaxed max-w-md animate-fade-in">
            {item.description}
          </p>
        )}
      </div>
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

  return (
    <div className="flex flex-col md:flex-row gap-3 w-full">
      {items.map((item, index) => (
        <AccordionItem
          key={item.id}
          item={item}
          isActive={activeIndex === index}
          onMouseEnter={() => setActiveIndex(index)}
        />
      ))}
    </div>
  );
};

export default InteractiveImageAccordion;
