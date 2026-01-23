"use client";

import { useRef } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import { Container } from "../ui/container";

const phrase = "We are reality builders. As a cosmic entity, we turn ideas into real digital solutions — without limits, without templates. From consulting to implementation, we craft systems that are built from needs, not from patterns.";

export function About() {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });

  const words = phrase.split(" ");

  return (
    <section id="about" ref={container} className="relative h-[300vh] bg-black text-white">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <Container>
          <p className="flex flex-wrap text-4xl font-medium leading-[1.15] md:text-6xl md:leading-[1.15] tracking-tight max-w-5xl mx-auto">
            {words.map((word, i) => {
              const start = i / words.length;
              const end = start + 1 / words.length;
              // eslint-disable-next-line react-hooks/rules-of-hooks
              const opacity = useTransform(scrollYProgress, [start, end], [0.1, 1]);
              
              return (
                <span key={i} className="mr-3 relative">
                  <span className="absolute opacity-10">{word}</span>
                  <motion.span style={{ opacity }}>{word}</motion.span>
                </span>
              );
            })}
          </p>
        </Container>
      </div>
    </section>
  );
}
