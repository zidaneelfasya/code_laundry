"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { clsx } from "clsx";
import Link from "next/link";
import { Container } from "./ui/container";
import Image from "next/image";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#process", label: "Process" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-40 py-6 mix-blend-difference">
        <Container className="flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold tracking-tighter text-white">
                          <Image src="/logo-navbar.png" alt="Cosmic Code Studio Logo" width={144} height={144} />

          </Link>
          <button
            onClick={() => setIsOpen(true)}
            className="text-sm font-medium uppercase tracking-widest text-white hover:opacity-75 relative group"
          >
            Menu
             <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white transition-all group-hover:w-full"></span>
          </button>
        </Container>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-50 flex flex-col bg-black text-white"
          >
            <div className="absolute top-6 right-0 left-0">
               <Container className="flex justify-end">
                  <button
                     onClick={() => setIsOpen(false)}
                     className="text-sm font-medium uppercase tracking-widest text-white hover:opacity-75"
                  >
                     Close
                  </button>
               </Container>
            </div>
            
            <div className="flex h-full flex-col items-center justify-center space-y-8">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 50, opacity: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-6xl font-bold tracking-tighter hover:text-neutral-500 transition-colors md:text-8xl"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </div>
            
            <div className="absolute bottom-10 left-0 right-0 text-center text-sm text-neutral-500">
               &copy; 2026 CosmixcLabs.
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
