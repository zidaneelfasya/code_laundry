"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "../ui/container";

const testimonials = [
  {
    quote: "Cosmicx Labs transformed our legacy nightmare into a dream stack. Pure wizardry.",
    author: "Bambang",
    role: "CEO, Ayam Goreng Co",
  },
  {
    quote: "The attention to detail and engineering quality is unmatched in the industry.",
    author: "Ikram Sawit",
    role: "Founder, Sawit Besar Inc",
  },
  {
    quote: "Elegant solutions to complex problems. Highly recommended for scaling teams.",
    author: "Azhar Najiban",
    role: "VP Engineering, Physics lecture",
  },
];

export function Testimonials() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="bg-neutral-900 py-32 text-white overflow-hidden">
      <Container>
        <div className="relative h-[400px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="absolute text-center max-w-4xl"
            >
              <p className="text-3xl md:text-5xl font-light leading-tight tracking-tight mb-8">
                &ldquo;{testimonials[current].quote}&rdquo;
              </p>
              <div>
                <div className="text-xl font-medium">{testimonials[current].author}</div>
                <div className="text-neutral-500">{testimonials[current].role}</div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        
        <div className="flex justify-center gap-4 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-1 rounded-full transition-all duration-300 ${
                i === current ? "w-8 bg-white" : "w-1 bg-white/20"
              }`}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
