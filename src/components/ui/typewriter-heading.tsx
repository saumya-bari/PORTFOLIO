"use client";

import { cn } from "@/lib/utils";
import { useInView } from "framer-motion";
import { useRef } from "react";

export function TypewriterHeading({ text, className }: { text: string, className?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const steps = text.length;
  const duration = steps * 0.1; // Adjust speed here

  return (
    <div ref={ref} className="h-12 flex justify-center items-center">
        {isInView ? (
            <h2
                className={cn(
                    "typewriter-active text-3xl md:text-4xl font-bold",
                    className
                )}
                style={{ '--steps': steps, '--duration': `${duration}s` } as React.CSSProperties}
            >
                {text}
            </h2>
        ) : (
            <h2 className={cn("text-3xl md:text-4xl font-bold opacity-0", className)}>{text}</h2>
        )}
    </div>
  )
}
