"use client";

import { useRef, useEffect, useState } from "react";
import { useScroll, useTransform, motion, useMotionValueEvent } from "framer-motion";
import { cn } from "@/lib/utils";
import { useSequence } from "./sequence-context";

const FRAME_COUNT = 540;

export function ScrollSequence() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { images, loaded } = useSequence();

  // Scroll progress for the container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Map scroll (0-0.75) to frame index (0-539) - Animation finishes at 75% of scroll
  const currentIndex = useTransform(scrollYProgress, [0, 0.75], [1, FRAME_COUNT]);
  
  // Draw loop
  const render = (index: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || !images.length) return;

    const img = images[index - 1]; // arrays are 0-based
    if (!img) return;

    // Cover-fit logic
    const parent = canvas.parentElement;
    if (!parent) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const imageRatio = img.width / img.height;
    const canvasRatio = canvas.width / canvas.height;
    
    let renderWidth, renderHeight, offsetX, offsetY;

    if (canvasRatio > imageRatio) {
      renderWidth = canvas.width;
      renderHeight = renderWidth / imageRatio;
      offsetX = 0;
      offsetY = (canvas.height - renderHeight) / 2;
    } else {
      renderHeight = canvas.height;
      renderWidth = renderHeight * imageRatio;
      offsetY = 0;
      offsetX = (canvas.width - renderWidth) / 2;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    // Fill black background just in case
    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, offsetX, offsetY, renderWidth, renderHeight);
  };

  useMotionValueEvent(currentIndex, "change", (latest) => {
    if (!loaded) return;
    const frameIndex = Math.min(Math.max(Math.floor(latest), 1), FRAME_COUNT);
    requestAnimationFrame(() => render(frameIndex));
  });

  // Initial render when loaded
  useEffect(() => {
    if (loaded) render(1);
  }, [loaded]);

  // 1. Group 1: Cosmicx Labs + Build Beyond Limits (0% - 25%)
  const opacity1 = useTransform(scrollYProgress, [0, 0.10, 0.15, 0.20], [1, 1, 1, 0]);
  const scale1 = useTransform(scrollYProgress, [0.3, 0.20], [0.95, 1.05]);
  const y1 = useTransform(scrollYProgress, [0.3, 0.20], [0, -30]);

  // 2. Group 2: Beyond the Known + Beyond Complexity (35% - 60%)
  const opacity2 = useTransform(scrollYProgress, [0.25, 0.30, 0.35, 0.45], [0, 1, 1, 0]);
  const scale2 = useTransform(scrollYProgress, [0.25, 0.45], [1.1, 0.95]); // Drift back

  // 3. Group 3: We Engineer the Impossible (75% - 95%)
  const opacity3 = useTransform(scrollYProgress, [0.55, 0.62, 0.8, 0.95], [0, 1, 1, 0]);
  const scale3 = useTransform(scrollYProgress, [0.55, 0.95], [0.95, 2]);

  // Blur transition at the end (starts at 85% to 100%)
  const canvasBlur = useTransform(scrollYProgress, [0.25, 0.85, 1], ["blur(0px)", "blur(8px)", "blur(20px)"]);

  return (
    <div ref={containerRef} className="relative h-[500vh] bg-black font-[var(--font-outfit)]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <motion.canvas 
          ref={canvasRef} 
          className="absolute inset-0 h-full w-full object-cover" 
          style={{ filter: canvasBlur }}
        />
        
        {/* Cinematic Overlays */}
        <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center">
          
          {/* Group 1: Brand + Tagline */}
          <motion.div 
            style={{ opacity: opacity1, scale: scale1, y: y1 }} 
            className="absolute text-center z-10 flex flex-col items-center gap-6"
          >
             <h1 className="text-5xl md:text-8xl font-bold tracking-[0.2em] text-[#EDEDED] uppercase drop-shadow-2xl">
               Cosmic Code Studio
             </h1>
             <h2 className="text-2xl md:text-5xl font-light tracking-[0.1em] text-[#CCCCCC] uppercase">
               Build Beyond Limits
             </h2>
          </motion.div>

          {/* Group 2: Beyond Statements */}
          <motion.div 
            style={{ opacity: opacity2, scale: scale2 }} 
            className="absolute text-center z-10 flex flex-col items-center gap-6"
          >
             <h2 className="text-3xl md:text-6xl font-medium tracking-[0.15em] text-[#CCCCCC] uppercase blur-[0.5px]">
               Beyond the Known
             </h2>
             <h2 className="text-4xl md:text-7xl font-bold tracking-[0.05em] text-[#EDEDED] uppercase mix-blend-overlay">
               Beyond Complexity
             </h2>
          </motion.div>

          {/* Group 3: Final Statement */}
          <motion.div 
            style={{ opacity: opacity3, scale: scale3 }} 
            className="absolute text-center z-10"
          >
             <h2 className="text-4xl md:text-7xl font-bold tracking-[0.05em] text-[#EDEDED] uppercase">
               We Engineer<br />
               <span className="text-white font-light">The Impossible</span>
             </h2>
          </motion.div>
          
        </div>
      </div>
    </div>
  );
}
