"use client";

import { useEffect } from 'react';

type ImagePreloaderProps = {
  imageUrls: string[];
  onProgress: (progress: number) => void;
  onComplete: () => void;
};

export function ImagePreloader({ imageUrls, onProgress, onComplete }: ImagePreloaderProps) {
  useEffect(() => {
    if (!imageUrls || imageUrls.length === 0) {
      onComplete();
      return;
    }

    let loadedCount = 0;
    const totalImages = imageUrls.length;

    const handleImageLoad = () => {
      loadedCount++;
      const progress = Math.round((loadedCount / totalImages) * 100);
      onProgress(progress);
      if (loadedCount === totalImages) {
        onComplete();
      }
    };
    
    imageUrls.forEach((url) => {
      const img = new Image();
      img.src = url;
      img.onload = handleImageLoad;
      img.onerror = handleImageLoad; // Count errors as loaded to not block the UI
    });
  }, [imageUrls, onProgress, onComplete]);

  return null;
}
