"use client";

import { motion } from "framer-motion";
import { Container } from "../ui/container";
import { ArrowRight, MessageCircle } from "lucide-react";

export function Contact() {
  return (
    <section className="relative py-32 md:py-48 bg-black text-white overflow-hidden" id="contact">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/5 via-black to-black pointer-events-none" />
      
      <Container className="relative z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl space-y-8"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium uppercase tracking-wider text-white/60 mb-4">
             <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
             Open for Commissions
          </div>

          <h2 className="text-5xl md:text-7xl font-medium tracking-tight leading-[1.1]">
            Ready to <span className="text-white/50">materialize</span><br /> 
            your vision?
          </h2>
          
          <p className="text-xl text-white/60 leading-relaxed max-w-2xl mx-auto">
            Whether it's a complex system architecture or a new digital identity, 
            we engineer solutions that exist beyond the ordinary.
          </p>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="pt-8"
          >
            <a
              href="https://wa.me/6282235594074"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-4 px-16 py-5 bg-white text-black rounded-full text-xl font-medium tracking-wide hover:bg-white/90 transition-all duration-300"
            >
              
              <span>Contact Us</span>
              {/* <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" /> */}
              
              {/* Glow effect behind button */}
              <div className="absolute -inset-2 bg-white/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </a>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
