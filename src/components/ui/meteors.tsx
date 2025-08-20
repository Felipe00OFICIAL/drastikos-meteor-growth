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
            "animate-meteor-effect absolute h-1 w-1 rounded-[9999px] bg-slate-600 shadow-[0_0_0_1px_#475569] rotate-[225deg] z-50",
            "before:content-[''] before:absolute before:top-1/2 before:transform before:-translate-y-[50%] before:w-[50px] before:h-[1px] before:bg-gradient-to-r before:from-slate-600 before:to-transparent",
            className
          )}
          style={{
            top: Math.floor(Math.random() * 200) - 100 + "px",
            left: Math.floor(Math.random() * 80) + 10 + "%",
            animationDelay: Math.random() * (0.8 - 0.2) + 0.2 + "s",
            animationDuration: Math.floor(Math.random() * (8 - 3) + 3) + "s",
          }}
        ></span>
      ))}
    </>
  );
};