"use client";

import React, { createContext, useContext, useEffect, useState, ReactNode } from "react";

const FRAME_COUNT = 540;

interface SequenceContextType {
  progress: number;
  images: HTMLImageElement[];
  loaded: boolean;
}

const SequenceContext = createContext<SequenceContextType>({
  progress: 0,
  images: [],
  loaded: false,
});

export function SequenceProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState(0);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let imagesLoaded = 0;
    const loadedImages: HTMLImageElement[] = [];
    const promises: Promise<void>[] = [];

    // Pre-allocate array
    for (let i = 0; i < FRAME_COUNT; i++) {
        loadedImages.push(null as any);
    }

    const preloadImage = (index: number) => {
      return new Promise<void>((resolve) => {
        const img = new Image();
        const paddedIndex = String(index).padStart(3, "0");
        img.src = `/sequence/ezgif-frame-${paddedIndex}.jpg`;
        
        const onComplete = () => {
          imagesLoaded++;
          setProgress(Math.round((imagesLoaded / FRAME_COUNT) * 100));
          loadedImages[index - 1] = img; // 1-based index to 0-based array
          resolve();

          if (imagesLoaded === FRAME_COUNT) {
             setImages(loadedImages);
             setLoaded(true);
          }
        };

        img.onload = onComplete;
        img.onerror = onComplete; // Keep going even if error
      });
    };

    // Load in parallel
    for (let i = 1; i <= FRAME_COUNT; i++) {
       promises.push(preloadImage(i));
    }
  }, []);

  return (
    <SequenceContext.Provider value={{ progress, images, loaded }}>
      {children}
    </SequenceContext.Provider>
  );
}

export const useSequence = () => useContext(SequenceContext);
