
"use client";

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { useScroll, useTransform } from 'framer-motion';
import type { ProjectCard } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type HeroSectionProps = {
  projects: ProjectCard[];
};

const TOTAL_FRAMES = 192;

const getFrameSrc = (template: string, frame: number): string => {
  if (!template) return '';
  // Ensure frame is within bounds
  const frameNumber = Math.max(0, Math.min(frame, TOTAL_FRAMES - 1));
  const paddedFrame = String(Math.round(frameNumber)).padStart(3, '0');
  return template.replace('{frame}', paddedFrame);
}

export function HeroSection({ projects }: HeroSectionProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ["start start", "end end"]
  });

  const [currentFrame, setCurrentFrame] = useState(0);
  
  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, TOTAL_FRAMES - 1]);
  
  useEffect(() => {
    const unsubscribe = frameIndex.onChange((latest) => {
        // Round to nearest integer and ensure it's within bounds
        const frame = Math.round(latest);
        if (frame >= 0 && frame < TOTAL_FRAMES) {
            setCurrentFrame(frame);
        }
    });
    return () => unsubscribe();
  }, [frameIndex]);

  const currentProject = projects[0];
  if (!currentProject) {
    return null; // or some fallback UI
  }

  const imageInfo = PlaceHolderImages.find(p => p.id === currentProject.image.id);
  const imageUrlTemplate = imageInfo?.imageUrl || '';
  const currentImageUrl = getFrameSrc(imageUrlTemplate, currentFrame);

  return (
    <div ref={scrollRef} className="relative h-[300vh]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {imageUrlTemplate && currentImageUrl && (
            <Image
                src={currentImageUrl}
                alt={currentProject.title}
                fill
                priority
                unoptimized // Important for frame sequences
                className="object-cover"
                data-ai-hint={imageInfo?.imageHint}
            />
        )}
        <div className="absolute inset-0 bg-black/70" />
        
        <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative z-10 flex flex-col items-center p-4 text-white md:p-8">
                <h1 className="shiny-text text-3xl font-bold leading-tight text-center md:text-5xl">{currentProject.title}</h1>
                <p className="mt-4 max-w-2xl text-lg text-center text-white/80 md:text-xl">{currentProject.description}</p>
                <div className="mt-8 flex flex-wrap justify-center gap-2">
                    {currentProject.tags.map(tag => (
                    <div key={tag} className="rounded-full bg-white/10 px-3 py-1 text-sm text-white">
                        {tag}
                    </div>
                    ))}
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
