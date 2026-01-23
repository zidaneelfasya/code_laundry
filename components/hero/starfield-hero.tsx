"use client";

import React, { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface Star {
  x: number;
  y: number;
  z: number;
  pz: number; // Previous Z position to draw trails
}

interface StarfieldProps {
  className?: string;
  starCount?: number;
  speedFactor?: number; // Base speed
  backgroundColor?: string;
  starColor?: string;
}

export function StarfieldHero({
  className,
  starCount = 1000,
  speedFactor = 0.05,
  backgroundColor = "black",
  starColor = "#ffffff",
}: StarfieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  
  // Use refs for animation values to avoid re-renders
  const scrollRef = useRef({
    scrollY: 0,
    progress: 0, // 0 to 1 based on viewport height
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    const content = contentRef.current;
    
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let cx = 0;
    let cy = 0;

    // Initialize stars
    const stars: Star[] = [];
    
    const initStars = () => {
      stars.length = 0;
      for (let i = 0; i < starCount; i++) {
        stars.push({
          x: Math.random() * 2000 - 1000,
          y: Math.random() * 2000 - 1000,
          z: Math.random() * 1000,
          pz: Math.random() * 1000 
        });
      }
    };

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      
      const dpr = window.devicePixelRatio || 1;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      
      ctx.scale(dpr, dpr);
      
      cx = width / 2;
      cy = height / 2;
    };

    // Scroll Handler
    const handleScroll = () => {
      const y = window.scrollY;
      const h = window.innerHeight;
      
      scrollRef.current.scrollY = y;
      scrollRef.current.progress = Math.min(Math.max(y / h, 0), 1.2); 
      
      if (content) {
        const p = scrollRef.current.progress;
        
        // Phase Logic for content
        let opacity = 1;
        let scale = 1;
        let yOffset = y * 0.4; 

        if (p > 0.3 && p <= 0.7) {
            // Phase 2: Subtle scale up
            const phaseP = (p - 0.3) / 0.4; 
            scale = 1 + phaseP * 0.1;
        } else if (p > 0.7) {
            // Phase 3: Warp out
            const phaseP = (p - 0.7) / 0.3; 
            scale = 1.1 + phaseP * 1.5; 
            opacity = 1 - phaseP * 1.5; 
        }
        
        content.style.transform = `translate3d(0, ${yOffset}px, 0) scale(${scale})`;
        content.style.opacity = Math.max(0, opacity).toString();
      }
    };

    handleResize();
    initStars();
    
    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleScroll, { passive: true });
    
    handleScroll();

    let animationFrameId: number;
    let currentSpeed = speedFactor;
    let targetSpeed = speedFactor;

    const render = () => {
      const p = scrollRef.current.progress;
      
      // --- PHASE LOGIC ---
      if (p < 0.1) {
          targetSpeed = speedFactor; 
      } else if (p < 0.6) {
          const t = (p - 0.1) / 0.5;
          targetSpeed = speedFactor + t * 2.0;
      } else {
           const t = Math.min((p - 0.6) / 0.4, 1); 
           targetSpeed = 2.0 + (t * t * t) * 48.0; 
      }

      currentSpeed += (targetSpeed - currentSpeed) * 0.1;

      // Optimize: Stop drawing if fully faded out
      if (p > 1.1) {
          ctx.clearRect(0, 0, width, height); 
      } else {
        
        ctx.fillStyle = backgroundColor;
        // Trail fade effect (optional) - Solid fill is faster and cleaner for this style
        ctx.fillRect(0, 0, width, height);

        ctx.fillStyle = starColor;
        ctx.strokeStyle = starColor;

        stars.forEach((star) => {
            star.z -= currentSpeed;

            if (star.z <= 0) {
            star.z = 1000;
            star.x = Math.random() * 2000 - 1000;
            star.y = Math.random() * 2000 - 1000;
            star.pz = 1000 + currentSpeed; 
            }

            const depth = star.z;
            const scale = 500; 
            
            const x2d = (star.x / depth) * scale + cx;
            const y2d = (star.y / depth) * scale + cy;

            if (x2d > -100 && x2d < width + 100 && y2d > -100 && y2d < height + 100) {
                
                const sizeBase = (1 - depth / 1000) * 3;
                let size = sizeBase;
                if (currentSpeed > 5) size *= 0.5;

                if (currentSpeed > 2) { 
                    const dx = x2d - cx;
                    const dy = y2d - cy;
                    const dist = Math.sqrt(dx*dx + dy*dy);
                    
                    const streakScale = Math.min(currentSpeed * 0.5, 40); 
                    const length = streakScale * (dist * 0.01);
                    
                    if (dist > 1) {
                        const tailX = x2d - (dx / dist) * length;
                        const tailY = y2d - (dy / dist) * length;

                        ctx.beginPath();
                        ctx.lineWidth = size;
                        ctx.lineCap = "round";
                        ctx.globalAlpha = Math.min(1, (1 - depth/1000) + 0.2);
                        
                        ctx.moveTo(x2d, y2d);
                        ctx.lineTo(tailX, tailY);
                        ctx.stroke();
                    }
                } else {
                    ctx.beginPath();
                    ctx.globalAlpha = 1 - depth/1000;
                    ctx.arc(x2d, y2d, size * 0.8, 0, Math.PI * 2);
                    ctx.fill();
                }
            }
        });
        
        ctx.globalAlpha = 1.0; 
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [starCount, speedFactor, backgroundColor, starColor]);

  return (
    <div ref={containerRef} className={cn("relative h-screen w-full bg-black", className)}>
      
      <canvas
        ref={canvasRef}
        className="fixed inset-0 z-0 h-full w-full block pointer-events-none"
      />
      
      <div 
        ref={contentRef}
        className="relative z-10 flex h-full w-full flex-col items-center justify-center p-4 text-center will-change-transform"
      >
        <div className="space-y-8 animate-in fade-in zoom-in duration-1000 slide-in-from-bottom-10">
            <h1 className="text-4xl font-bold tracking-tighter text-white sm:text-6xl md:text-8xl lg:text-9xl">
             <span className="block bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent">
               HYPERSPACE
             </span>
            </h1>
            <p className="mx-auto max-w-[600px] text-zinc-400 md:text-xl lg:text-2xl font-light tracking-wide">
              The next generation of digital experiences.
              <br/>
              Built for speed, designed for impact.
            </p>
            
            <div className="flex justify-center gap-4 pt-4">
              <Button 
                size="lg" 
                variant="outline" 
                className="rounded-full border-zinc-800 bg-black/50 text-white hover:bg-white hover:text-black backdrop-blur-sm transition-all duration-300"
              >
                Start Engine
              </Button>
              <Button 
                size="lg" 
                className="rounded-full bg-white text-black hover:bg-zinc-200 transition-all duration-300"
              >
                Experience Now
              </Button>
            </div>
        </div>
      </div>
      
      <div className="fixed inset-0 z-[1] pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,black_100%)] opacity-80" />
    </div>
  );
}
