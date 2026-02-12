"use client";

import { motion } from "framer-motion";

const timeline = [
  {
    year: "2024–26",
    title: "BUT MMI",
    subtitle: "Metiers du Multimedia et de l'Internet",
    description:
      "Formation complete en design digital, developpement web et communication.",
    color: "#FF2D95",
  },
  {
    year: "2024",
    title: "Trophees NSI",
    subtitle: "Laureate nationale",
    description:
      "Competition nationale de programmation Python — projet prime.",
    color: "#FFE156",
  },
  {
    year: "2023–now",
    title: "Community Manager",
    subtitle: "+10k members",
    description:
      "Gestion et croissance de communautes Discord. Strategie de contenu et engagement.",
    color: "#39FF14",
  },
  {
    year: "2020–now",
    title: "Digital Artist",
    subtitle: "Procreate x iPad",
    description:
      "Illustration semi-realiste, character design et concept art. Style Cyberpunk & Y2K.",
    color: "#00F0FF",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="section-glow-pink relative px-5 py-32 md:px-10 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <div className="mb-6 flex items-center gap-4">
            <div className="h-px w-16 bg-gradient-to-r from-neon-yellow to-transparent" />
            <span className="font-mono text-sm uppercase tracking-[0.3em] text-neon-yellow">
              Origin Story
            </span>
          </div>
          <h2 className="font-display text-5xl font-bold tracking-tight text-text-primary md:text-6xl lg:text-8xl">
            About{" "}
            <span className="gradient-text-warm">Zineb</span>
          </h2>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="glass p-7 md:p-9">
              <div className="mb-7 flex items-start gap-5">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-neon-pink/20 to-neon-purple/20 text-3xl shadow-[0_0_20px_rgba(255,45,149,0.15)]">
                  ✦
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold text-text-primary">
                    Zineb Anssafou
                  </h3>
                  <p className="font-mono text-sm text-text-muted">
                    19 ans — France — BUT MMI 2
                  </p>
                </div>
              </div>

              <div className="space-y-5 text-base leading-relaxed text-text-secondary">
                <p>
                  Digital Designer et Visual Storyteller passionnee par
                  l&apos;intersection entre l&apos;art et la technologie. Mon iPad est
                  mon atelier, Procreate est mon pinceau, et le code est ma
                  toile invisible.
                </p>
                <p>
                  Mon style navigue entre le{" "}
                  <span className="font-semibold text-neon-pink">Girly Pop</span>, le{" "}
                  <span className="font-semibold text-neon-cyan">Cyberpunk</span> et le{" "}
                  <span className="font-semibold text-neon-purple">Y2K Retro-futurism</span>
                  . Chaque creation est une histoire visuelle qui fusionne
                  l&apos;esthetique neon avec la narration digitale.
                </p>
                <p>
                  Laureate des{" "}
                  <span className="font-semibold text-neon-yellow">Trophees NSI</span> en
                  Python, je prouve que creativite et logique ne sont pas
                  opposees — elles sont complementaires.
                </p>
              </div>

              {/* Tags */}
              <div className="mt-7 flex flex-wrap gap-2">
                {[
                  "Girly Pop",
                  "Cyberpunk",
                  "Y2K",
                  "Semi-realisme",
                  "Frutiger Aero",
                  "Neon Art",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-xl border border-glass-border bg-void-surface/30 px-4 py-2 font-mono text-xs uppercase tracking-wider text-text-muted transition-all hover:border-neon-pink/30 hover:text-neon-pink hover:shadow-[0_0_12px_rgba(255,45,149,0.1)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Timeline */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative space-y-6 pl-8">
              {/* Timeline line */}
              <div className="absolute top-2 bottom-2 left-0 w-px bg-gradient-to-b from-neon-pink/50 via-neon-purple/25 to-transparent" />

              {timeline.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="group relative"
                >
                  {/* Timeline dot */}
                  <div
                    className="absolute -left-8 top-2 h-3.5 w-3.5 rounded-full border-2"
                    style={{
                      borderColor: item.color,
                      background: `${item.color}30`,
                      boxShadow: `0 0 12px ${item.color}50`,
                    }}
                  />

                  <div className="rounded-2xl border border-glass-border bg-void-surface/15 p-5 transition-all group-hover:bg-glass-hover group-hover:border-glass-border">
                    <span
                      className="font-mono text-xs font-bold uppercase tracking-wider"
                      style={{ color: item.color }}
                    >
                      {item.year}
                    </span>
                    <h4 className="mt-1 font-display text-lg font-bold text-text-primary">
                      {item.title}
                    </h4>
                    <p className="font-mono text-xs text-text-muted">
                      {item.subtitle}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
