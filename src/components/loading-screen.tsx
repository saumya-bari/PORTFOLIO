"use client";

import { useState } from 'react';
import { Progress } from '@/components/ui/progress';
import { portfolioData } from '@/lib/data';
import { ImagePreloader } from './image-preloader';
import { cn } from '@/lib/utils';

type LoadingScreenProps = {
  initialImageUrls: string[];
  onLoaded: () => void;
};

export function LoadingScreen({ initialImageUrls, onLoaded }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  const handleComplete = () => {
    setProgress(100);
    setTimeout(() => {
      setIsComplete(true);
      onLoaded();
    }, 500);
  };

  return (
    <>
      <ImagePreloader
        imageUrls={initialImageUrls}
        onProgress={setProgress}
        onComplete={handleComplete}
      />
      <div
        className={cn(
          'fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background transition-opacity duration-500',
          isComplete ? 'opacity-0 pointer-events-none' : 'opacity-100'
        )}
      >
        <div className="w-full max-w-sm p-4 text-center">
          <h1 className="text-3xl font-bold tracking-wider text-primary">{portfolioData.name}</h1>
          <div className="mt-8 space-y-2">
            <Progress value={progress} className="h-2" />
            <p className="text-sm text-muted-foreground">Loading {progress}%</p>
          </div>
        </div>
      </div>
    </>
  );
}
