import { useState } from "react";
import { TextScramble } from "@/components/ui/text-scramble";

type Props = {
  children: string;
  className?: string;
  as?: React.ElementType;
};

export function ScrambleHover({ children, className, as = "span" }: Props) {
  const [trigger, setTrigger] = useState(false);
  return (
    <span
      onMouseEnter={() => setTrigger(true)}
      className="inline-block"
    >
      <TextScramble
        as={as}
        className={className}
        trigger={trigger}
        onScrambleComplete={() => setTrigger(false)}
        duration={0.5}
        speed={0.03}
      >
        {children}
      </TextScramble>
    </span>
  );
}
