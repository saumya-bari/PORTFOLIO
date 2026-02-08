"use client";

import { cn } from "@/lib/utils";
import React from "react";

export const Particles = ({
  className,
  quantity = 100,
  staticity = 50,
  ease = 50,
}: {
  className?: string;
  quantity?: number;
  staticity?: number;
  ease?: number;
}) => {
  const [particles, setParticles] = React.useState<
    {
      x: number;
      y: number;
      s: number; // size
      d: number; // duration
      o: number; // opacity
    }[]
  >([]);

  React.useEffect(() => {
    const newParticles = Array.from({ length: quantity }, () => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      s: Math.random() * 1.5 + 0.5,
      d: Math.random() * ease + staticity,
      o: Math.random() * 0.5 + 0.2,
    }));
    setParticles(newParticles);
  }, [quantity, staticity, ease]);

  return (
    <div
      className={cn(
        "absolute inset-0 z-0 overflow-hidden pointer-events-none",
        className
      )}
    >
      {particles.map((p, i) => (
        <div
          key={i}
          className="particle"
          style={
            {
              "--x": p.x,
              "--y": p.y,
              "--s": p.s,
              "--d": `${p.d}s`,
              "--o": p.o,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
};
