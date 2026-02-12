"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const socials = [
  {
    label: "Email",
    value: "hello@zineb.design",
    href: "mailto:hello@zineb.design",
    icon: "✉",
    color: "#FF2D95",
  },
  {
    label: "Instagram",
    value: "@zineb.creates",
    href: "#",
    icon: "◈",
    color: "#BD00FF",
  },
  {
    label: "Behance",
    value: "zineb-anssafou",
    href: "#",
    icon: "◆",
    color: "#00F0FF",
  },
  {
    label: "GitHub",
    value: "zineb-dev",
    href: "#",
    icon: "⟐",
    color: "#39FF14",
  },
  {
    label: "Discord",
    value: "zineb#0001",
    href: "#",
    icon: "◎",
    color: "#FFE156",
  },
];

export default function Contact() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section
      id="contact"
      className="relative px-5 py-32 md:px-10 lg:px-20"
    >
      {/* Background glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute bottom-0 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-neon-pink/6 blur-[120px]" />
        <div className="absolute top-1/4 left-1/4 h-[300px] w-[300px] rounded-full bg-neon-purple/5 blur-[100px]" />
      </div>

      <div className="mx-auto max-w-4xl text-center">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="mb-6 flex items-center justify-center gap-4">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-neon-pink" />
            <span className="font-mono text-sm uppercase tracking-[0.3em] text-neon-pink">
              Get In Touch
            </span>
            <div className="h-px w-16 bg-gradient-to-r from-neon-pink to-transparent" />
          </div>
          <h2 className="font-display text-5xl font-bold tracking-tight text-text-primary md:text-6xl lg:text-8xl">
            Let&apos;s{" "}
            <span className="gradient-text">Create</span>
            <br />
            <span className="font-medium text-text-muted">Together</span>
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-lg text-text-secondary">
            Got a project in mind? Want to collaborate on something creative? Or
            just want to say hi? My inbox is always open.
          </p>
        </motion.div>

        {/* Social Links */}
        <div className="mx-auto max-w-lg space-y-3">
          {socials.map((social, i) => (
            <motion.a
              key={social.label}
              href={social.href}
              data-cursor="pointer"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="group relative flex items-center gap-5 overflow-hidden rounded-2xl border border-glass-border bg-void-surface/10 p-5 transition-all hover:bg-glass-hover"
              style={
                hoveredIndex === i
                  ? {
                      borderColor: `${social.color}30`,
                      boxShadow: `0 0 40px ${social.color}10`,
                    }
                  : {}
              }
            >
              {/* Icon */}
              <div
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-xl transition-transform group-hover:scale-110"
                style={{
                  background: `${social.color}12`,
                  border: `1px solid ${social.color}25`,
                  boxShadow:
                    hoveredIndex === i
                      ? `0 0 12px ${social.color}20`
                      : "none",
                }}
              >
                {social.icon}
              </div>

              {/* Info */}
              <div className="text-left">
                <span className="block font-mono text-xs uppercase tracking-widest text-text-muted">
                  {social.label}
                </span>
                <span
                  className="block font-display text-base font-semibold transition-colors"
                  style={{
                    color:
                      hoveredIndex === i
                        ? social.color
                        : "var(--color-text-primary)",
                  }}
                >
                  {social.value}
                </span>
              </div>

              {/* Arrow */}
              <motion.span
                className="ml-auto font-mono text-sm text-text-muted"
                animate={hoveredIndex === i ? { x: 6 } : { x: 0 }}
              >
                →
              </motion.span>

              {/* Hover glow */}
              {hoveredIndex === i && (
                <motion.div
                  layoutId="contactGlow"
                  className="absolute inset-0 -z-10 opacity-6"
                  style={{
                    background: `linear-gradient(90deg, ${social.color}, transparent)`,
                  }}
                  transition={{ type: "spring", damping: 30 }}
                />
              )}
            </motion.a>
          ))}
        </div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-14"
        >
          <a
            href="mailto:hello@zineb.design"
            data-cursor="pointer"
            className="group relative inline-flex items-center gap-3 overflow-hidden rounded-2xl px-10 py-5 font-display text-lg font-bold text-void transition-transform hover:scale-105"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-neon-pink via-neon-purple to-neon-cyan" />
            <div className="absolute inset-0 bg-gradient-to-r from-neon-pink via-neon-purple to-neon-cyan opacity-0 blur-xl transition-opacity group-hover:opacity-60" />
            <span className="relative">Let&apos;s Talk</span>
            <span className="relative">✦</span>
          </a>
        </motion.div>

        {/* Footer */}
        <div className="mt-28 border-t border-glass-border pt-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="font-mono text-xs uppercase tracking-widest text-text-muted">
              &copy; 2026 Zineb Anssafou — The Neon Canvas
            </p>
            <p className="font-mono text-xs text-text-muted">
              Crafted with <span className="text-neon-pink">♥</span> & lots of{" "}
              <span className="text-neon-yellow">☕</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
