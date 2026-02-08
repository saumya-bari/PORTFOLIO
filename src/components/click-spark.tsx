"use client";

import React from 'react';
import { useClickSpark } from '@/hooks/use-click-spark';

const Spark = ({ size, color, style }: { size: number; color: string; style: React.CSSProperties }) => (
  <div
    className="spark"
    style={{
      background: color,
      ...style,
    }}
  />
);

export function ClickSparkProvider({ children }: { children: React.ReactNode }) {
  const sparks = useClickSpark();
  
  return (
    <>
      {children}
      {sparks.map(spark => (
        <Spark key={spark.id} {...spark} />
      ))}
    </>
  );
}
