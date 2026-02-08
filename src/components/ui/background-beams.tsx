"use client";

import { cn } from "@/lib/utils";
import React from "react";

export const BackgroundBeams = ({
  className,
}: {
  className?: string;
}) => {
  return (
    <div
      className={cn(
        "absolute top-0 left-0 w-full h-full -z-10",
        className
      )}
    >
      <div className="absolute inset-0 h-full w-full bg-background [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>
      <div className="absolute inset-x-0 top-0 h-px w-1/2 mx-auto animate-beam-1 bg-gradient-to-r from-transparent via-primary to-transparent" />
      <div className="absolute inset-x-0 top-0 h-px w-1/4 mx-auto animate-beam-2 bg-gradient-to-r from-transparent via-primary to-transparent" />
      <div className="absolute inset-x-0 top-0 h-px w-1/2 mx-auto animate-beam-3 bg-gradient-to-r from-transparent via-accent to-transparent" />
      <div className="absolute inset-x-0 top-0 h-px w-1/4 mx-auto animate-beam-4 bg-gradient-to-r from-transparent via-accent to-transparent" />
      
      <div className="absolute inset-x-0 h-[2px] w-1/2 mx-auto -top-1 animate-beam-5 bg-gradient-to-r from-transparent via-primary to-transparent" />

      <div className="absolute top-1/2 left-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 animate-glow rounded-full bg-primary/20 blur-3xl" />
    </div>
  );
};
