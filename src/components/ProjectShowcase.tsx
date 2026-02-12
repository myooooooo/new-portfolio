"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";

interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  color: string;
  accentColor: string;
  layers: { name: string; depth: number; color: string }[];
  tools: string[];
  description: string;
}

const projects: Project[] = [
  {
    id: "myo-racer",
    title: "Myo Racer",
    subtitle: "Character Design — Cyberpunk Racing",
    category: "Illustration",
    color: "#FF2D95",
    accentColor: "#BD00FF",
    layers: [
      { name: "Background", depth: 0.1, color: "#1a0a2e" },
      { name: "Cityscape", depth: 0.25, color: "#2d1b69" },
      { name: "Vehicle", depth: 0.5, color: "#FF2D95" },
      { name: "Character", depth: 0.75, color: "#FFE156" },
      { name: "FX & Particles", depth: 1, color: "#00F0FF" },
    ],
    tools: ["Procreate", "After Effects"],
    description:
      "A semi-realistic character study exploring cyberpunk aesthetics. Each layer was hand-drawn on Procreate, building depth through deliberate layering and neon accents.",
  },
  {
    id: "neon-garden",
    title: "Neon Garden",
    subtitle: "Environmental Art — Frutiger Aero",
    category: "Digital Art",
    color: "#00F0FF",
    accentColor: "#39FF14",
    layers: [
      { name: "Sky Gradient", depth: 0.1, color: "#0a1628" },
      { name: "Flora Back", depth: 0.3, color: "#0d4a3a" },
      { name: "Flora Mid", depth: 0.55, color: "#39FF14" },
      { name: "Flora Front", depth: 0.8, color: "#00F0FF" },
      { name: "Glow Effects", depth: 1, color: "#BD00FF" },
    ],
    tools: ["Procreate", "Photoshop"],
    description:
      "Blending Y2K nostalgia with futuristic botanical imagery. An exploration of the Frutiger Aero aesthetic through hand-drawn neon flora.",
  },
  {
    id: "pixel-witch",
    title: "Pixel Witch",
    subtitle: "Character Design — Y2K Fantasy",
    category: "Illustration",
    color: "#BD00FF",
    accentColor: "#FF2D95",
    layers: [
      { name: "Void BG", depth: 0.1, color: "#0a0015" },
      { name: "Magic Circle", depth: 0.3, color: "#BD00FF" },
      { name: "Character", depth: 0.6, color: "#FF2D95" },
      { name: "Spell FX", depth: 0.85, color: "#FFE156" },
      { name: "Sparkles", depth: 1, color: "#00F0FF" },
    ],
    tools: ["Procreate", "Figma"],
    description:
      "A girly-pop reinterpretation of fantasy archetypes. The witch as a digital native, casting spells through code and creativity.",
  },
];

function ParallaxLayers({
  project,
  scrollProgress,
}: {
  project: Project;
  scrollProgress: number;
}) {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-xl">
      {project.layers.map((layer, i) => {
        const offset = (scrollProgress - 0.5) * layer.depth * 100;
        return (
          <motion.div
            key={layer.name}
            className="absolute inset-0 flex items-center justify-center"
            style={{
              y: offset,
              zIndex: i,
            }}
          >
            <div
              className="h-full w-full rounded-xl"
              style={{
                background: `linear-gradient(${135 + i * 30}deg, ${layer.color}15, ${layer.color}05)`,
                border: `1px solid ${layer.color}20`,
              }}
            />
            {/* Layer label */}
            <div
              className="absolute bottom-3 left-3 flex items-center gap-2 rounded-md px-2 py-1"
              style={{
                background: `${layer.color}10`,
                border: `1px solid ${layer.color}20`,
              }}
            >
              <div
                className="h-1.5 w-1.5 rounded-full"
                style={{ background: layer.color }}
              />
              <span
                className="font-mono text-[9px] uppercase tracking-wider"
                style={{ color: `${layer.color}CC` }}
              >
                {layer.name}
              </span>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

export default function ProjectShowcase() {
  const containerRef = useRef<HTMLElement>(null);
  const [activeProject, setActiveProject] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const parallax = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      ref={containerRef}
      id="projects"
      className="relative px-4 py-24 md:px-8 lg:px-16"
    >
      {/* Dynamic background glow based on active project */}
      <div
        className="absolute inset-0 -z-10 opacity-20 transition-colors duration-1000"
        style={{
          background: `radial-gradient(ellipse at 50% 50%, ${projects[activeProject].color}10, transparent 70%)`,
        }}
      />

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
            <div className="h-px w-12 bg-neon-cyan" />
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-neon-cyan">
              Selected Works
            </span>
          </div>
          <h2 className="font-display text-4xl font-light tracking-tight text-text-primary md:text-5xl lg:text-6xl">
            The{" "}
            <span className="font-semibold gradient-text">Neon Canvas</span>
          </h2>
          <p className="mt-4 max-w-xl text-text-secondary">
            Each piece is crafted layer by layer on Procreate. Hover to
            decompose the layers and explore the creative process.
          </p>
        </motion.div>

        {/* Project Selector Tabs */}
        <div className="mb-8 flex gap-2 overflow-x-auto pb-2">
          {projects.map((project, i) => (
            <button
              key={project.id}
              data-cursor="pointer"
              onClick={() => setActiveProject(i)}
              className={`group flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 font-mono text-xs uppercase tracking-wider transition-all ${
                activeProject === i
                  ? "glass-strong text-text-primary"
                  : "text-text-muted hover:text-text-secondary"
              }`}
              style={
                activeProject === i
                  ? {
                      borderColor: `${project.color}40`,
                      boxShadow: `0 0 20px ${project.color}10`,
                    }
                  : {}
              }
            >
              <div
                className="h-2 w-2 rounded-full transition-colors"
                style={{
                  background:
                    activeProject === i ? project.color : "transparent",
                  border: `1px solid ${project.color}60`,
                }}
              />
              {project.title}
            </button>
          ))}
        </div>

        {/* Active Project Display */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeProject}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="grid gap-6 md:grid-cols-2"
          >
            {/* Layer Decomposition Viewer */}
            <div
              data-cursor="visor"
              className="glass relative aspect-square overflow-hidden rounded-2xl md:aspect-auto md:min-h-[500px]"
            >
              <motion.div className="h-full w-full p-4">
                <ParallaxLayers
                  project={projects[activeProject]}
                  scrollProgress={parallax.get()}
                />
              </motion.div>

              {/* Layer count badge */}
              <div className="absolute top-4 right-4 flex items-center gap-2 rounded-full border border-glass-border bg-void/80 px-3 py-1.5 backdrop-blur-md">
                <span className="font-mono text-[10px] uppercase tracking-wider text-text-muted">
                  Layers
                </span>
                <span
                  className="font-mono text-xs font-bold"
                  style={{ color: projects[activeProject].color }}
                >
                  {projects[activeProject].layers.length}
                </span>
              </div>
            </div>

            {/* Project Info */}
            <div className="flex flex-col justify-between py-2">
              <div>
                <div className="mb-1 flex items-center gap-2">
                  <span
                    className="rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider"
                    style={{
                      color: projects[activeProject].color,
                      background: `${projects[activeProject].color}15`,
                      border: `1px solid ${projects[activeProject].color}30`,
                    }}
                  >
                    {projects[activeProject].category}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-3xl font-semibold text-text-primary md:text-4xl">
                  {projects[activeProject].title}
                </h3>
                <p className="mt-1 text-sm text-text-muted">
                  {projects[activeProject].subtitle}
                </p>
                <p className="mt-6 leading-relaxed text-text-secondary">
                  {projects[activeProject].description}
                </p>
              </div>

              {/* Layer Stack */}
              <div className="mt-8">
                <span className="mb-3 block font-mono text-[10px] uppercase tracking-widest text-text-muted">
                  Layer Composition
                </span>
                <div className="space-y-2">
                  {projects[activeProject].layers.map((layer, i) => (
                    <motion.div
                      key={layer.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="glass flex items-center gap-3 rounded-lg p-3"
                    >
                      <div
                        className="h-3 w-3 rounded-sm"
                        style={{ background: layer.color }}
                      />
                      <span className="flex-1 font-mono text-xs text-text-secondary">
                        {layer.name}
                      </span>
                      <div className="h-1 w-16 overflow-hidden rounded-full bg-void-surface">
                        <motion.div
                          className="h-full rounded-full"
                          style={{ background: layer.color }}
                          initial={{ width: 0 }}
                          animate={{ width: `${layer.depth * 100}%` }}
                          transition={{ delay: 0.3 + i * 0.1, duration: 0.8 }}
                        />
                      </div>
                      <span className="font-mono text-[9px] text-text-muted">
                        z:{i}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Tools */}
              <div className="mt-6 flex items-center gap-3">
                <span className="font-mono text-[10px] uppercase tracking-widest text-text-muted">
                  Tools:
                </span>
                <div className="flex gap-2">
                  {projects[activeProject].tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full border border-glass-border bg-void-surface/40 px-3 py-1 font-mono text-[10px] text-text-secondary"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
