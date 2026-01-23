"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Container } from "../ui/container";

const stats = [
  { value: 500, label: "Projects Cleaned", suffix: "+" },
  { value: 98, label: "Client Satisfaction", suffix: "%" },
  { value: 12, label: "Awards Won", suffix: "" },
  { value: 24, label: "Hour Support", suffix: "/7" },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isInView) {
      const duration = 2000; // ms
      const steps = 60;
      const stepTime = duration / steps;
      let current = 0;
      
      const timer = setInterval(() => {
        current += value / steps;
        if (current >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, stepTime);
      
      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export function Stats() {
  const container = useRef(null);

  return (
    <section className="bg-black text-white py-24 border-t border-white/10">
      <Container>
        <div ref={container} className="grid grid-cols-2 gap-y-12 gap-x-6 md:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5, ease: "easeOut" }}
              className="text-center md:text-left"
            >
              <div className="text-5xl font-bold tracking-tighter md:text-7xl mb-2">
                <Counter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-sm uppercase tracking-widest text-neutral-500">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
