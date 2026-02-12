"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useMousePosition } from "@/hooks/useMousePosition";

const stagger = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.4 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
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
      className="scanlines section-glow-pink relative min-h-screen overflow-hidden px-5 pt-28 pb-20 md:px-10 lg:px-20"
    >
      {/* Multi-layer background */}
      <motion.div className="absolute inset-0 -z-10" style={{ y: bgY }}>
        <div className="grid-bg absolute inset-0" />
        {/* Mouse-reactive glow */}
        <div
          className="absolute inset-0 opacity-50 transition-all duration-500"
          style={{
            background: `radial-gradient(900px circle at ${mouse.x}px ${mouse.y}px, rgba(255,45,149,0.1), transparent 50%)`,
          }}
        />
        {/* Ambient orbs */}
        <div className="absolute top-[10%] -left-40 h-[500px] w-[500px] rounded-full bg-neon-purple/8 blur-[120px]" />
        <div className="absolute top-[30%] -right-40 h-[500px] w-[500px] rounded-full bg-neon-cyan/6 blur-[120px]" />
        <div className="absolute bottom-[10%] left-1/3 h-[400px] w-[400px] rounded-full bg-neon-pink/6 blur-[100px]" />
      </motion.div>

      {/* Content */}
      <div className="mx-auto max-w-7xl">
        {/* Title Section — MASSIVE */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 md:mb-20"
        >
          <div className="mb-6 flex items-center gap-4">
            <div className="h-px w-16 bg-gradient-to-r from-neon-pink to-transparent" />
            <span className="font-mono text-sm uppercase tracking-[0.3em] text-neon-pink">
              Digital Designer & Visual Storyteller
            </span>
          </div>

          <h1 className="font-display leading-[0.9] tracking-tight">
            <span className="block text-7xl font-bold text-text-primary md:text-8xl lg:text-[9rem]">
              Zineb
            </span>
            <span className="gradient-text neon-text-pink block text-7xl font-extrabold md:text-8xl lg:text-[9rem]">
              Anssafou
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-relaxed text-text-secondary md:text-xl">
            Crafting digital experiences at the intersection of
            <span className="font-semibold text-neon-pink"> art</span>,
            <span className="font-semibold text-neon-cyan"> code</span> &
            <span className="font-semibold text-neon-purple"> storytelling</span>.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="grid auto-rows-[200px] grid-cols-2 gap-4 md:auto-rows-[220px] md:grid-cols-4 md:gap-5 lg:auto-rows-[240px]"
        >
          {/* Featured Work — Large */}
          <motion.a
            variants={fadeUp}
            href="#projects"
            data-cursor="visor"
            className="bento-item glass group relative col-span-2 row-span-2 overflow-hidden"
          >
            {/* Inner glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-neon-pink/12 via-transparent to-neon-purple/12 opacity-60 transition-opacity duration-500 group-hover:opacity-100" />
            <div className="relative flex h-full flex-col justify-between p-7 md:p-9">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-neon-pink">
                  Featured Project
                </span>
                <h2 className="mt-3 font-display text-3xl font-bold text-text-primary md:text-4xl lg:text-5xl">
                  Myo Racer
                </h2>
                <p className="mt-2 text-base text-text-secondary">
                  Semi-realistic character design — Cyberpunk racing universe
                </p>
              </div>
              {/* Layer chips */}
              <div className="mt-6 flex items-end justify-between">
                <div className="flex gap-2">
                  {["BG", "MID", "FG", "FX"].map((layer, i) => (
                    <motion.div
                      key={layer}
                      className="flex h-9 items-center rounded-xl border border-glass-border bg-void-surface/50 px-4 font-mono text-xs uppercase tracking-wider text-text-muted"
                      whileHover={{
                        y: -6,
                        borderColor: "rgba(255,45,149,0.4)",
                        color: "#FF2D95",
                      }}
                      transition={{ delay: i * 0.05 }}
                    >
                      {layer}
                    </motion.div>
                  ))}
                </div>
                <span className="font-mono text-sm text-neon-pink opacity-0 transition-opacity group-hover:opacity-100">
                  Explore →
                </span>
              </div>
            </div>
            <div className="absolute top-5 right-5 h-3.5 w-3.5 rounded-full border-2 border-neon-pink/50 bg-neon-pink/25 animate-neon-pulse" />
          </motion.a>

          {/* Skills Card */}
          <motion.div
            variants={fadeUp}
            data-cursor="pointer"
            className="bento-item glass group relative overflow-hidden p-6 md:p-7"
          >
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-neon-cyan">
              Core Tools
            </span>
            <div className="mt-4 flex flex-wrap gap-2">
              {["Procreate", "Figma", "After Effects", "Python", "React", "Blender"].map(
                (skill) => (
                  <span
                    key={skill}
                    className="rounded-xl border border-glass-border bg-void-surface/40 px-3 py-1.5 font-mono text-xs text-text-secondary transition-all hover:border-neon-cyan/30 hover:text-neon-cyan hover:shadow-[0_0_12px_rgba(0,240,255,0.15)]"
                  >
                    {skill}
                  </span>
                )
              )}
            </div>
            <div className="absolute -bottom-6 -right-6 h-32 w-32 rounded-full bg-neon-cyan/8 blur-3xl transition-opacity group-hover:opacity-100 opacity-0" />
          </motion.div>

          {/* Status Card */}
          <motion.div
            variants={fadeUp}
            className="bento-item glass group relative overflow-hidden p-6 md:p-7"
          >
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-neon-green">
              Status
            </span>
            <div className="mt-4 flex items-center gap-3">
              <div className="h-3 w-3 animate-pulse rounded-full bg-neon-green shadow-[0_0_12px_rgba(57,255,20,0.7)]" />
              <span className="text-base font-medium text-text-primary">
                Open for opportunities
              </span>
            </div>
            <div className="mt-5 space-y-2.5">
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="text-text-muted">Location</span>
                <span className="text-text-secondary">France</span>
              </div>
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="text-text-muted">Education</span>
                <span className="text-text-secondary">BUT MMI 2</span>
              </div>
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="text-text-muted">Age</span>
                <span className="text-text-secondary">19</span>
              </div>
            </div>
          </motion.div>

          {/* Achievement Badge */}
          <motion.div
            variants={fadeUp}
            data-cursor="pointer"
            className="bento-item glass group relative overflow-hidden p-6 md:p-7"
          >
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-neon-yellow">
              Achievement
            </span>
            <div className="mt-4">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-neon-yellow/10 text-2xl shadow-[0_0_20px_rgba(255,225,86,0.15)]">
                🏆
              </div>
              <h3 className="mt-3 font-display text-lg font-bold text-text-primary">
                Trophees NSI
              </h3>
              <p className="mt-1 text-sm text-text-secondary">
                Laureate nationale — Python
              </p>
            </div>
            <div className="absolute -bottom-4 -right-4 h-28 w-28 rounded-full bg-neon-yellow/6 blur-3xl" />
          </motion.div>

          {/* Community Card */}
          <motion.a
            variants={fadeUp}
            href="#stats"
            data-cursor="pointer"
            className="bento-item glass group relative overflow-hidden p-6 md:p-7"
          >
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-neon-purple">
              Community
            </span>
            <div className="mt-4">
              <div className="font-display text-4xl font-extrabold text-text-primary md:text-5xl">
                10k<span className="text-neon-purple">+</span>
              </div>
              <p className="mt-2 text-sm text-text-secondary">
                Community members managed
              </p>
            </div>
            <div className="absolute bottom-4 right-5 flex -space-x-2.5">
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className="h-8 w-8 rounded-full border-2 border-void-surface"
                  style={{
                    background: `linear-gradient(135deg, ${
                      ["#FF2D95", "#00F0FF", "#BD00FF", "#FFE156"][i]
                    }50, ${
                      ["#FF2D95", "#00F0FF", "#BD00FF", "#FFE156"][i]
                    }15)`,
                  }}
                />
              ))}
            </div>
          </motion.a>

          {/* Creative Quote */}
          <motion.div
            variants={fadeUp}
            className="bento-item glass group relative col-span-2 overflow-hidden p-6 md:p-8"
          >
            <div className="flex h-full flex-col justify-between">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-text-muted">
                  Creative Philosophy
                </span>
                <blockquote className="mt-4 font-display text-2xl leading-snug font-medium text-text-primary md:text-3xl">
                  &ldquo;Every pixel is a brushstroke,
                  <br />
                  every line of code is a{" "}
                  <span className="neon-text-pink text-neon-pink">
                    creative act
                  </span>
                  .&rdquo;
                </blockquote>
              </div>
              <div className="mt-6 flex items-center gap-4">
                <div className="h-px flex-1 bg-gradient-to-r from-neon-pink/40 to-transparent" />
                <span className="font-mono text-xs uppercase tracking-widest text-text-muted">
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
        transition={{ delay: 2.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-3"
        >
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-text-muted">
            Scroll
          </span>
          <div className="h-10 w-px bg-gradient-to-b from-neon-pink/60 to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  );
}
