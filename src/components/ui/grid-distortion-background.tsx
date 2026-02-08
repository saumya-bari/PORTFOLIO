'use client';

import { useEffect, useRef } from 'react';

export function GridDistortionBackground() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const handleMouseMove = (e: MouseEvent) => {
      const dots = Array.from(grid.children) as HTMLDivElement[];
      dots.forEach((dot) => {
        const rect = dot.getBoundingClientRect();
        const dx = e.clientX - rect.left - rect.width / 2;
        const dy = e.clientY - rect.top - rect.height / 2;
        const distance = Math.sqrt(dx * dx + dy * dy);

        const maxDistance = 150;
        if (distance < maxDistance) {
          const scale = 1 + (1 - distance / maxDistance) * 2;
          const opacity = 0.2 + (1 - distance / maxDistance) * 0.8;
          dot.style.transform = `scale(${scale})`;
          dot.style.backgroundColor = `hsl(var(--primary) / ${opacity})`;
        } else {
          dot.style.transform = 'scale(1)';
          dot.style.backgroundColor = 'hsl(var(--foreground) / 0.2)';
        }
      });
    };
    
    const handleMouseLeave = () => {
        const dots = Array.from(grid.children) as HTMLDivElement[];
        dots.forEach((dot) => {
            dot.style.transform = 'scale(1)';
            dot.style.backgroundColor = 'hsl(var(--foreground) / 0.2)';
        });
    };

    const container = grid.parentElement;
    if(container) {
        container.addEventListener('mousemove', handleMouseMove);
        container.addEventListener('mouseleave', handleMouseLeave);
    }
    
    return () => {
      if(container) {
          container.removeEventListener('mousemove', handleMouseMove);
          container.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, []);

  return (
    <div
      ref={gridRef}
      className="grid-distortion-background"
      style={{ '--grid-cols': 20, '--grid-rows': 20 } as React.CSSProperties}
    >
      {Array.from({ length: 400 }).map((_, i) => (
        <div key={i} className="grid-dot" />
      ))}
    </div>
  );
}
