"use client";

import { useState } from "react";
import { Navbar } from "@/components/navbar";
import { Preloader } from "@/components/preloader";
import { StarfieldHero } from "@/components/hero/starfield-hero";
import { About } from "@/components/sections/about";
import { Stats } from "@/components/sections/stats";
import { Pricing } from "@/components/sections/pricing";
import { Contact } from "@/components/sections/contact";
import { Testimonials } from "@/components/sections/testimonials";
import { Footer } from "@/components/sections/footer";
import { ScrollSequence } from "@/components/scroll-sequence";
import { SequenceProvider } from "@/components/sequence-context";

export default function Home() {
  const [isPreloaded, setIsPreloaded] = useState(false);

  return (
    <SequenceProvider>
      <Preloader onComplete={() => setIsPreloaded(true)} />
      
      <main className="bg-black min-h-screen w-full">
        <Navbar />
        
        <ScrollSequence />
        <div className="relative z-10 -mt-[100vh]">
          <About />
          <Stats />
          <Pricing />
          <Contact />
          <Testimonials />
          <Footer />
        </div>
      </main>
    </SequenceProvider>
  );
}

