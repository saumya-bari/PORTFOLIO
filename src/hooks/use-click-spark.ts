"use client";

import React from 'react';

const random = (min: number, max: number) => Math.random() * (min - max) + max;
const sample = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
const PARTICLE_COLORS = ['#FFFFFF'];

type Spark = {
  id: string;
  createdAt: number;
  size: number;
  color: string;
  style: React.CSSProperties;
};

export const useClickSpark = () => {
  const [sparks, setSparks] = React.useState<Spark[]>([]);

  const createSpark = React.useCallback((e: MouseEvent) => {
    const { clientX, clientY } = e;

    const newSparks = Array.from({ length: random(15, 25) }, (): Spark => {
      const size = random(2, 7);
      const angle = random(0, 360);
      const distance = random(30, 90);
      const tx = distance * Math.cos(angle * Math.PI / 180);
      const ty = distance * Math.sin(angle * Math.PI / 180);

      return {
        id: `spark-${Math.random()}`,
        createdAt: Date.now(),
        size,
        color: sample(PARTICLE_COLORS),
        style: {
          top: `${clientY}px`,
          left: `${clientX}px`,
          '--tx': `${tx}px`,
          '--ty': `${ty}px`,
        },
      };
    });

    setSparks(prev => [...prev, ...newSparks]);
  }, []);

  React.useEffect(() => {
    window.addEventListener('click', createSpark);
    return () => window.removeEventListener('click', createSpark);
  }, [createSpark]);

  // Cleanup
  React.useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      setSparks(prev => prev.filter(spark => now - spark.createdAt < 700));
    }, 700);
    return () => clearInterval(interval);
  }, []);

  return sparks;
};
