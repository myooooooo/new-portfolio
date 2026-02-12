"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { label: "Works", href: "#projects" },
  { label: "Stats", href: "#stats" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Top Bar */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 right-0 left-0 z-[100] flex items-center justify-between px-6 py-5 md:px-10"
      >
        {/* Logo */}
        <a
          href="#"
          data-cursor="pointer"
          className="group relative font-display text-xl font-extrabold tracking-tight"
        >
          <span className="text-text-primary transition-colors group-hover:text-neon-pink">
            zineb
          </span>
          <span className="text-neon-pink transition-colors group-hover:text-neon-cyan">
            .
          </span>
          <span className="ml-1 font-mono text-xs font-normal text-text-muted">
            v2.0
          </span>
          <motion.div
            className="absolute -bottom-1 left-0 h-0.5 rounded-full bg-gradient-to-r from-neon-pink to-neon-purple"
            initial={{ width: 0 }}
            whileHover={{ width: "100%" }}
            transition={{ duration: 0.3 }}
          />
        </a>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              data-cursor="pointer"
              className="group relative px-5 py-2.5 font-mono text-sm uppercase tracking-widest text-text-secondary transition-colors hover:text-text-primary"
            >
              <span className="relative z-10">{item.label}</span>
              <motion.div
                className="absolute inset-0 rounded-xl bg-neon-pink/5"
                initial={{ scale: 0, opacity: 0 }}
                whileHover={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
            </a>
          ))}
          <div className="ml-5 h-5 w-px bg-glass-border" />
          <div className="ml-4 flex items-center gap-2.5 rounded-2xl border border-neon-green/20 bg-neon-green/5 px-4 py-2">
            <div className="h-2 w-2 animate-pulse rounded-full bg-neon-green shadow-[0_0_8px_rgba(57,255,20,0.6)]" />
            <span className="font-mono text-xs uppercase tracking-wider text-neon-green">
              Available
            </span>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          data-cursor="pointer"
          onClick={() => setIsOpen(!isOpen)}
          className="relative z-[110] flex h-12 w-12 flex-col items-center justify-center gap-2 md:hidden"
        >
          <motion.div
            animate={isOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
            className="h-0.5 w-7 rounded-full bg-text-primary"
          />
          <motion.div
            animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
            className="h-0.5 w-5 rounded-full bg-neon-pink"
          />
          <motion.div
            animate={isOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
            className="h-0.5 w-7 rounded-full bg-text-primary"
          />
        </button>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[105] flex flex-col items-center justify-center bg-void/95 backdrop-blur-2xl"
          >
            {navItems.map((item, i) => (
              <motion.a
                key={item.label}
                href={item.href}
                data-cursor="pointer"
                onClick={() => setIsOpen(false)}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -40 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="py-5 font-display text-5xl font-bold text-text-primary transition-colors hover:text-neon-pink"
              >
                {item.label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
