"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useMousePosition } from "@/hooks/useMousePosition";

const stagger = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.3 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function BentoHero() {
  const ref = useRef<HTMLElement>(null);
  const mouse = useMousePosition();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 150]);

  return (
    <section
      ref={ref}
      id="hero"
      className="scanlines relative min-h-screen overflow-hidden px-4 pt-24 pb-16 md:px-8 lg:px-16"
    >
      {/* Animated gradient background */}
      <motion.div
        className="absolute inset-0 -z-10"
        style={{ y: bgY }}
      >
        <div className="grid-bg absolute inset-0" />
        <div
          className="absolute inset-0 opacity-40 transition-all duration-700"
          style={{
            background: `radial-gradient(800px circle at ${mouse.x}px ${mouse.y}px, rgba(255,45,149,0.07), transparent 50%)`,
          }}
        />
        <div className="absolute top-1/4 -left-32 h-96 w-96 rounded-full bg-neon-purple/5 blur-3xl" />
        <div className="absolute top-1/3 -right-32 h-96 w-96 rounded-full bg-neon-cyan/5 blur-3xl" />
      </motion.div>

      {/* Content */}
      <div className="mx-auto max-w-7xl">
        {/* Title Section */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 md:mb-16"
        >
          <div className="mb-4 flex items-center gap-3">
            <div className="h-px w-12 bg-neon-pink" />
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-neon-pink">
              Digital Designer & Visual Storyteller
            </span>
          </div>
          <h1 className="font-display text-5xl leading-[0.95] font-light tracking-tight md:text-7xl lg:text-8xl">
            <span className="block text-text-primary">Zineb</span>
            <span className="gradient-text block font-semibold">
              Anssafou
            </span>
          </h1>
          <p className="mt-6 max-w-lg font-body text-base leading-relaxed text-text-secondary md:text-lg">
            Crafting digital experiences at the intersection of
            <span className="text-neon-pink"> art</span>,
            <span className="text-neon-cyan"> code</span> &
            <span className="text-neon-purple"> storytelling</span>.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="grid auto-rows-[180px] grid-cols-2 gap-3 md:auto-rows-[200px] md:grid-cols-4 md:gap-4 lg:auto-rows-[220px]"
        >
          {/* Featured Work — Large */}
          <motion.a
            variants={fadeUp}
            href="#projects"
            data-cursor="visor"
            className="bento-item glass group relative col-span-2 row-span-2 overflow-hidden rounded-2xl"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-neon-pink/10 via-transparent to-neon-purple/10 transition-opacity duration-500 group-hover:opacity-100 opacity-50" />
            <div className="relative flex h-full flex-col justify-between p-6 md:p-8">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-neon-pink">
                  Featured Project
                </span>
                <h2 className="mt-2 font-display text-2xl font-semibold text-text-primary md:text-3xl">
                  Myo Racer
                </h2>
                <p className="mt-1 text-sm text-text-secondary">
                  Semi-realistic character design — Cyberpunk racing universe
                </p>
              </div>
              {/* Decorative layers preview */}
              <div className="relative mt-4 flex items-end gap-4">
                <div className="flex gap-2">
                  {["BG", "MID", "FG", "FX"].map((layer, i) => (
                    <motion.div
                      key={layer}
                      className="flex h-8 items-center rounded-md border border-glass-border bg-void-surface/60 px-3 font-mono text-[9px] uppercase tracking-wider text-text-muted"
                      whileHover={{
                        y: -4,
                        borderColor: "rgba(255,45,149,0.4)",
                        color: "#FF2D95",
                      }}
                      transition={{ delay: i * 0.05 }}
                    >
                      {layer}
                    </motion.div>
                  ))}
                </div>
                <motion.div
                  className="ml-auto font-mono text-xs text-neon-pink opacity-0 group-hover:opacity-100"
                  initial={false}
                  transition={{ duration: 0.3 }}
                >
                  View layers →
                </motion.div>
              </div>
            </div>
            {/* Corner decoration */}
            <div className="absolute top-4 right-4 h-3 w-3 rounded-full border border-neon-pink/40 bg-neon-pink/20 animate-neon-pulse" />
          </motion.a>

          {/* Skills Card */}
          <motion.div
            variants={fadeUp}
            data-cursor="pointer"
            className="bento-item glass group relative overflow-hidden rounded-2xl p-5 md:p-6"
          >
            <span className="font-mono text-[10px] uppercase tracking-widest text-neon-cyan">
              Core Tools
            </span>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {[
                "Procreate",
                "Figma",
                "After Effects",
                "Python",
                "React",
                "Blender",
              ].map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-glass-border bg-void-surface/40 px-2.5 py-1 font-mono text-[10px] text-text-secondary transition-colors hover:border-neon-cyan/30 hover:text-neon-cyan"
                >
                  {skill}
                </span>
              ))}
            </div>
            <div className="absolute -bottom-4 -right-4 h-24 w-24 rounded-full bg-neon-cyan/5 blur-2xl transition-opacity group-hover:opacity-100 opacity-0" />
          </motion.div>

          {/* Status Card */}
          <motion.div
            variants={fadeUp}
            className="bento-item glass group relative overflow-hidden rounded-2xl p-5 md:p-6"
          >
            <span className="font-mono text-[10px] uppercase tracking-widest text-neon-green">
              Status
            </span>
            <div className="mt-3 flex items-center gap-2">
              <div className="h-2.5 w-2.5 animate-pulse rounded-full bg-neon-green shadow-[0_0_8px_rgba(57,255,20,0.6)]" />
              <span className="text-sm text-text-primary">
                Open for opportunities
              </span>
            </div>
            <div className="mt-4 space-y-2">
              <div className="flex items-center justify-between font-mono text-[10px]">
                <span className="text-text-muted">Location</span>
                <span className="text-text-secondary">France 🇫🇷</span>
              </div>
              <div className="flex items-center justify-between font-mono text-[10px]">
                <span className="text-text-muted">Education</span>
                <span className="text-text-secondary">BUT MMI 2</span>
              </div>
              <div className="flex items-center justify-between font-mono text-[10px]">
                <span className="text-text-muted">Age</span>
                <span className="text-text-secondary">19</span>
              </div>
            </div>
          </motion.div>

          {/* Achievement Badge */}
          <motion.div
            variants={fadeUp}
            data-cursor="pointer"
            className="bento-item glass group relative overflow-hidden rounded-2xl p-5 md:p-6"
          >
            <span className="font-mono text-[10px] uppercase tracking-widest text-neon-yellow">
              Achievement
            </span>
            <div className="mt-3">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-neon-yellow/10 text-xl">
                🏆
              </div>
              <h3 className="mt-2 font-display text-sm font-semibold text-text-primary">
                Trophées NSI
              </h3>
              <p className="mt-0.5 text-xs text-text-secondary">
                Lauréate nationale — Python
              </p>
            </div>
            <div className="absolute -bottom-2 -right-2 h-20 w-20 rounded-full bg-neon-yellow/5 blur-2xl" />
          </motion.div>

          {/* Community Card */}
          <motion.a
            variants={fadeUp}
            href="#stats"
            data-cursor="pointer"
            className="bento-item glass group relative overflow-hidden rounded-2xl p-5 md:p-6"
          >
            <span className="font-mono text-[10px] uppercase tracking-widest text-neon-purple">
              Community
            </span>
            <div className="mt-3">
              <div className="font-display text-3xl font-bold text-text-primary">
                10k<span className="text-neon-purple">+</span>
              </div>
              <p className="mt-1 text-xs text-text-secondary">
                Community members managed
              </p>
            </div>
            <div className="absolute bottom-3 right-4 flex -space-x-2">
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className="h-6 w-6 rounded-full border-2 border-void-surface"
                  style={{
                    background: `linear-gradient(135deg, ${
                      ["#FF2D95", "#00F0FF", "#BD00FF", "#FFE156"][i]
                    }40, ${
                      ["#FF2D95", "#00F0FF", "#BD00FF", "#FFE156"][i]
                    }10)`,
                  }}
                />
              ))}
            </div>
          </motion.a>

          {/* Creative Quote / Vibe */}
          <motion.div
            variants={fadeUp}
            className="bento-item glass group relative col-span-2 overflow-hidden rounded-2xl p-5 md:p-6"
          >
            <div className="flex h-full flex-col justify-between">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-text-muted">
                  Creative Philosophy
                </span>
                <blockquote className="mt-3 font-display text-lg leading-snug font-light text-text-primary md:text-xl">
                  &ldquo;Every pixel is a brushstroke,
                  <br />
                  every line of code is a{" "}
                  <span className="neon-text-pink text-neon-pink">
                    creative act
                  </span>
                  .&rdquo;
                </blockquote>
              </div>
              <div className="mt-4 flex items-center gap-3">
                <div className="h-px flex-1 bg-gradient-to-r from-neon-pink/30 to-transparent" />
                <span className="font-mono text-[9px] uppercase tracking-widest text-text-muted">
                  Zineb A. — 2026
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2"
        >
          <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-text-muted">
            Scroll
          </span>
          <div className="h-8 w-px bg-gradient-to-b from-neon-pink/60 to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  );
}
