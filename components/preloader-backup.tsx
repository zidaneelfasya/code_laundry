"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSequence } from "./sequence-context";

export function Preloader({ onComplete }: { onComplete: () => void }) {
  const { progress, loaded } = useSequence();
  const [phase, setPhase] = useState<'loading' | 'welcome' | 'transition' | 'complete'>('loading');

  // Phase Control
  useEffect(() => {
     if (loaded && phase === 'loading') {
        // Delay slightly to ensure 100% is registered visually before switching to welcome
        setTimeout(() => setPhase('welcome'), 500); 
     }
  }, [loaded, phase]);

  useEffect(() => {
    if (phase === 'welcome') {
      // Hold "Welcome" for 1.5 seconds, then trigger transition
      setTimeout(() => setPhase('transition'), 1500);
    }
  }, [phase]);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {phase !== 'complete' && (
        <div className="fixed inset-0 z-[5000] pointer-events-none font-[var(--font-outfit)]">
            
            {/* WELCOME Text Layer - Centered */}
            <AnimatePresence>
              {phase === 'welcome' && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 flex items-center justify-center z-[40]"
                >
                   <h1 className="text-4xl md:text-7xl font-bold tracking-tighter text-white uppercase drop-shadow-2xl">
                      Welcome
                   </h1>
                </motion.div>
              )}
            </AnimatePresence>

            {/* The Cinematic Mask (Also serves as Progress Bar) */}
            <motion.div 
               initial={{ 
                  height: "20vh", 
                  width: "2px", 
                  background: "transparent",
                  x: "-50%",
                  y: "-50%",
                  left: "50%",
                  top: "50%"
               }}
               animate={
                  phase === 'transition' 
                  ? {
                     height: ["20vh", "100vh", "100vh"],
                     width: ["2px", "2px", "100vw"],
                    }
                  : { 
                     height: "20vh", 
                     width: "2px"
                    }
               }
               transition={
                  phase === 'transition'
                  ? {
                     duration: 1.5,
                     times: [0, 0.4, 1],
                     ease: [0.83, 0, 0.17, 1] 
                    }
                  : { type: "tween", ease: "linear", duration: 0.1 }
               }
               onAnimationComplete={() => {
                  if (phase === 'transition') {
                     setPhase('complete');
                  }
               }}
               style={{ 
                  boxShadow: "0 0 0 250vmax black", 
                  overflow: "hidden"
               }}
               className="absolute z-[20] flex flex-col justify-end"
            >
               {/* Track Background (Neutral 400 with opacity) */}
               <motion.div 
                  className="absolute inset-0 bg-neutral-400 opacity-20"
                  animate={{ opacity: phase === 'transition' ? 0 : 0.2 }}
               />
               
               {/* Progress Fill (White) */}
               <motion.div 
                  className="w-full bg-white relative z-10"
                  initial={{ height: "0%" }}
                  animate={{ 
                     height: `${progress}%`,
                     opacity: phase === 'transition' ? 0 : 1
                  }}
                  transition={{ ease: "linear", duration: 0.1 }}
               />
            </motion.div>

            {/* UI Layer (Counter & Text) - Fades out for Welcome */}
            <motion.div 
               initial={{ opacity: 1 }}
               animate={{ opacity: phase === 'loading' ? 1 : 0 }}
               transition={{ duration: 0.5 }}
               className="absolute inset-0 z-[30] p-10 md:p-14 flex flex-col justify-between"
            >
               <div className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">
                  System Boot
               </div>

               <div className="overflow-hidden">
                  <span className="text-[12vw] md:text-[8vw] font-bold leading-none tracking-tighter text-white block">
                     {progress}%
                  </span>
               </div>
            </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
