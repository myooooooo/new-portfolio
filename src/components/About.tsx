"use client";

import { motion } from "framer-motion";

const timeline = [
  {
    year: "2024–26",
    title: "BUT MMI",
    subtitle: "Métiers du Multimédia et de l'Internet",
    description:
      "Formation complète en design digital, développement web et communication.",
    color: "#FF2D95",
  },
  {
    year: "2024",
    title: "Trophées NSI",
    subtitle: "Lauréate nationale",
    description:
      "Compétition nationale de programmation Python — projet primé.",
    color: "#FFE156",
  },
  {
    year: "2023–now",
    title: "Community Manager",
    subtitle: "+10k members",
    description:
      "Gestion et croissance de communautés Discord. Stratégie de contenu et engagement.",
    color: "#39FF14",
  },
  {
    year: "2020–now",
    title: "Digital Artist",
    subtitle: "Procreate × iPad",
    description:
      "Illustration semi-réaliste, character design et concept art. Style Cyberpunk & Y2K.",
    color: "#00F0FF",
  },
];

export default function About() {
  return (
    <section id="about" className="relative px-4 py-24 md:px-8 lg:px-16">
      <div className="mx-auto max-w-7xl">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="mb-4 flex items-center gap-3">
            <div className="h-px w-12 bg-neon-yellow" />
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-neon-yellow">
              Origin Story
            </span>
          </div>
          <h2 className="font-display text-4xl font-light tracking-tight text-text-primary md:text-5xl lg:text-6xl">
            About{" "}
            <span className="font-semibold gradient-text-warm">Zineb</span>
          </h2>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="glass rounded-2xl p-6 md:p-8">
              <div className="mb-6 flex items-start gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-neon-pink/20 to-neon-purple/20 text-3xl">
                  ✦
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold text-text-primary">
                    Zineb Anssafou
                  </h3>
                  <p className="font-mono text-xs text-text-muted">
                    19 ans — France — BUT MMI 2
                  </p>
                </div>
              </div>

              <div className="space-y-4 text-sm leading-relaxed text-text-secondary">
                <p>
                  Digital Designer et Visual Storyteller passionnée par
                  l&apos;intersection entre l&apos;art et la technologie. Mon iPad est
                  mon atelier, Procreate est mon pinceau, et le code est ma
                  toile invisible.
                </p>
                <p>
                  Mon style navigue entre le{" "}
                  <span className="text-neon-pink">Girly Pop</span>, le{" "}
                  <span className="text-neon-cyan">Cyberpunk</span> et le{" "}
                  <span className="text-neon-purple">Y2K Retro-futurism</span>
                  . Chaque création est une histoire visuelle qui fusionne
                  l&apos;esthétique néon avec la narration digitale.
                </p>
                <p>
                  Lauréate des{" "}
                  <span className="text-neon-yellow">Trophées NSI</span> en
                  Python, je prouve que créativité et logique ne sont pas
                  opposées — elles sont complémentaires.
                </p>
              </div>

              {/* Tags */}
              <div className="mt-6 flex flex-wrap gap-2">
                {[
                  "Girly Pop",
                  "Cyberpunk",
                  "Y2K",
                  "Semi-réalisme",
                  "Frutiger Aero",
                  "Neon Art",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-glass-border bg-void-surface/40 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-text-muted transition-colors hover:border-neon-pink/30 hover:text-neon-pink"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Timeline */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative space-y-6 pl-6">
              {/* Timeline line */}
              <div className="absolute top-0 bottom-0 left-0 w-px bg-gradient-to-b from-neon-pink/40 via-neon-purple/20 to-transparent" />

              {timeline.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="group relative"
                >
                  {/* Timeline dot */}
                  <div
                    className="absolute -left-6 top-1 h-3 w-3 rounded-full border-2"
                    style={{
                      borderColor: item.color,
                      background: `${item.color}30`,
                      boxShadow: `0 0 8px ${item.color}40`,
                    }}
                  />

                  <div className="glass rounded-xl p-4 transition-all group-hover:bg-glass-hover">
                    <div className="mb-1 flex items-center gap-2">
                      <span
                        className="font-mono text-[10px] font-bold uppercase tracking-wider"
                        style={{ color: item.color }}
                      >
                        {item.year}
                      </span>
                    </div>
                    <h4 className="font-display text-base font-semibold text-text-primary">
                      {item.title}
                    </h4>
                    <p className="font-mono text-[10px] text-text-muted">
                      {item.subtitle}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-text-secondary">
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
