import { cn } from "@/lib/utils";
import React from "react";

export const Meteors = ({
  number,
  className,
}: {
  number?: number;
  className?: string;
}) => {
  const meteors = new Array(number || 20).fill(true);
  return (
    <>
      {meteors.map((el, idx) => (
        <span
          key={"meteor" + idx}
          className={cn(
            "animate-meteor-effect absolute h-2 w-2 rounded-full bg-blue-400 shadow-lg z-50 opacity-80",
            "before:content-[''] before:absolute before:top-1/2 before:left-1/2 before:transform before:-translate-y-1/2 before:-translate-x-1/2 before:w-[60px] before:h-[2px] before:bg-gradient-to-r before:from-blue-400 before:to-transparent before:rotate-45",
            className
          )}
          style={{
            top: (Math.random() * -200) + "px",
            left: (Math.random() * 100) + "%",
            animationDelay: (Math.random() * 3) + "s",
            animationDuration: (Math.random() * 3 + 2) + "s",
          }}
        ></span>
      ))}
    </>
  );
};