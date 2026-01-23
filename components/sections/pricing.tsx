"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useMotionValue, useTransform, useSpring, useScroll } from "framer-motion";
import { Container } from "../ui/container";
import { cn } from "@/lib/utils";
import { ArrowRight, Check, Code, Cpu, Sparkles, Layers } from "lucide-react";

// --- Cosmic Particle Background Component ---
const ParticleBackground = () => {
    // Generate random stars for static positions to avoid hydration mismatch
    // Using a deterministic approach or CSS usually safer, but for this effect strictly visualization:
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {/* Gradient Orbs */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-900/10 rounded-full blur-[100px] mix-blend-screen opacity-30 animate-pulse" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-[100px] mix-blend-screen opacity-30 animate-pulse" style={{ animationDelay: "2s" }} />
            
            {/* Stars / Particles */}
            <div className="absolute inset-0" style={{ background: "radial-gradient(circle at center, transparent 0%, #000 100%)" }}></div>
        </div>
    );
};

// --- Data ---
const CATEGORIES = [
  {
    id: "web",
    title: "Web Development",
    icon: Code,
    price: "Start from Rp 100.000",
    description: "High-performance websites tailored to your brand's digital identity.",
    features: [
      "Landing Page / Portfolio",
      "Responsive Design (Mobile First)",
      "Basic SEO Optimization",
      "Fast Deployment & Hosting Guide",
      "1 Revision Round",
    ],
    note: "Final price depends on scope",
    gradient: "from-blue-500/20 to-cyan-500/5",
  },
  {
    id: "ai",
    title: "AI Engineering",
    icon: Sparkles,
    price: "Start from Rp 2.500.000",
    description: "Intelligent systems and models to automate and enhance your workflow.",
    features: [
      "Model Selection & Fine-Tuning",
      "Dataset Review & Processing",
      "Prototype Development",
      "Cloud Deployment",
      "Detailed Documentation",
    ],
    note: "Custom solutions available",
    gradient: "from-purple-500/20 to-pink-500/5",
  },
  {
    id: "iot",
    title: "IoT Solutions",
    icon: Cpu,
    price: "Start from Rp 3.000.000",
    description: "Connected hardware ecosystems for real-time monitoring and control.",
    features: [
      "Hardware Component Selection",
      "Custom Firmware Development",
      "Real-time Dashboard",
      "Data Logging & Analytics",
      "Testing & Validation",
    ],
    note: "Requires hardware procurement",
    gradient: "from-emerald-500/20 to-teal-500/5",
  },
  {
    id: "custom",
    title: "Custom Projects",
    icon: Layers,
    price: "Contact Us",
    description: "For visionary projects that defy standard categorization.",
    features: [
      "Full System Architecture",
      "Custom Scope & Consulting",
      "End-to-End Development",
      "Scalability Planning",
      "Dedicated Support Team",
    ],
    note: "We build what doesn’t exist yet",
    gradient: "from-orange-500/20 to-red-500/5",
    isCustom: true,
  },
];

export function Pricing() {
  const targetRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"]
  });

  useEffect(() => {
    const updateWidth = () => {
      if (carouselRef.current) {
        setWidth(carouselRef.current.scrollWidth - carouselRef.current.offsetWidth);
      }
    };

    // Initial calculation
    updateWidth();
    
    // Recalculate on resize
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  const x = useTransform(scrollYProgress, [0, 1], ["0px", `-${width}px`]);

  return (
    <section ref={targetRef} className="relative h-[300vh] bg-black text-white" id="pricing">
      <div className="sticky top-0 h-screen flex items-center overflow-hidden">
        <ParticleBackground />

        <Container className="relative z-10 w-full">
          {/* Header */}
          <div className="mb-12 space-y-6 max-w-3xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-2 text-sm font-medium tracking-wider text-white/50 uppercase"
            >
              <span className="w-8 h-[1px] bg-white/50"></span>
              <span>Cosmic Solutions</span>
            </motion.div>
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-medium tracking-tight"
            >
              Pricing That Starts from <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/50">
                Rp 100.000
              </span>
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-xl text-white/60 leading-relaxed"
            >
              Affordable, reliable, and scalable solutions for web, AI, IoT, and more. 
              We turn complex technologies into accessible tools.
            </motion.p>
          </div>

          {/* Horizontal Slider Area */}
          <div className="relative -mx-4 md:-mx-0">
              <div 
                  ref={carouselRef} 
                  className="overflow-hidden px-4 md:px-0"
              >
                  <motion.div 
                      style={{ x }}
                      className="flex gap-6 pb-12 w-max"
                  >
                      {CATEGORIES.map((category, index) => (
                          <PricingCard key={category.id} data={category} index={index} />
                      ))}
                  </motion.div>
              </div>
          </div>

          {/* Footer Notes */}
          <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="mt-4 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-start md:items-center text-sm text-white/40 gap-4"
          >
              <p>Prices are starting points and can change based on project complexity.</p>
              <a href="#contact" className="hover:text-white transition-colors">
                  Need a specific quote? Contact us →
              </a>
          </motion.div>

        </Container>
      </div>
    </section>
  );
}

// --- Pricing Card Component ---
function PricingCard({ data, index }: { data: typeof CATEGORIES[0]; index: number }) {
  const Icon = data.icon;
  
  return (
    <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.1, duration: 0.5 }}
        className="relative group min-w-[320px] md:min-w-[380px] h-full"
    >
        {/* Glow Effect */}
        <div 
            className={cn(
                "absolute -inset-0.5 rounded-2xl bg-gradient-to-b opacity-0 group-hover:opacity-100 transition duration-500 blur-xl",
                data.gradient
            )} 
        />
        
        {/* Card Content */}
        <div className="relative h-full flex flex-col p-8 rounded-2xl bg-[#030303] border border-white/10 backdrop-blur-xl hover:border-white/20 transition-colors duration-300">
            {/* Header */}
            <div className="mb-6 flex justify-between items-start">
                <div className="p-3 rounded-lg bg-white/5 border border-white/5 text-white">
                    <Icon size={24} />
                </div>
                {/* Visual Flair */}
                <div className="flex gap-1">
                    <div className="w-1 h-1 rounded-full bg-white/20 group-hover:bg-white/60 transition-colors" />
                    <div className="w-1 h-1 rounded-full bg-white/20 group-hover:bg-white/60 transition-colors delay-75" />
                    <div className="w-1 h-1 rounded-full bg-white/20 group-hover:bg-white/60 transition-colors delay-150" />
                </div>
            </div>

            <h3 className="text-2xl font-medium mb-2 group-hover:text-white transition-colors duration-300">
                {data.title}
            </h3>
            <p className="text-white/50 text-sm leading-relaxed mb-6 min-h-[40px]">
                {data.description}
            </p>

            <div className="my-6 pt-6 border-t border-white/5">
                <div className="text-xs text-white/40 uppercase tracking-wider font-semibold mb-1">
                    Estimated Price
                </div>
                <div className="text-2xl md:text-3xl font-medium tracking-tight text-white group-hover:scale-[1.02] origin-left transition-transform">
                    {data.price}
                </div>
                {data.note && (
                    <div className="text-xs text-white/40 mt-1 flex items-center gap-1">
                        <span className="w-2 h-[1px] bg-white/40"></span> {data.note}
                    </div>
                )}
            </div>

            {/* Features */}
            <ul className="space-y-3 mb-8 flex-1">
                {data.features.map((feature, i) => (
                    <li key={i} className="flex items-start text-sm text-white/70 group-hover:text-white/90 transition-colors">
                        <Check className="w-4 h-4 mr-3 mt-0.5 text-white/40 group-hover:text-white transition-colors" />
                        {feature}
                    </li>
                ))}
            </ul>

            {/* CTA */}
            <button className="w-full py-4 rounded-lg bg-white/5 hover:bg-white text-white hover:text-black font-medium text-sm transition-all duration-300 flex items-center justify-center gap-2 group/btn">
                {data.isCustom ? "Talk to Us" : "Choose Plan"}
                <ArrowRight className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" />
            </button>
        </div>
    </motion.div>
  );
}
