"use client";

import { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import { useMousePosition } from "@/hooks/useMousePosition";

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
  mouseX,
  mouseY,
}: {
  project: Project;
  mouseX: number;
  mouseY: number;
}) {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl">
      {project.layers.map((layer, i) => {
        const offsetX = (mouseX - 0.5) * layer.depth * 30;
        const offsetY = (mouseY - 0.5) * layer.depth * 20;
        return (
          <motion.div
            key={layer.name}
            className="absolute inset-0"
            animate={{ x: offsetX, y: offsetY }}
            transition={{ type: "spring", damping: 30, stiffness: 150 }}
            style={{ zIndex: i }}
          >
            <div
              className="h-full w-full rounded-2xl"
              style={{
                background: `linear-gradient(${135 + i * 30}deg, ${layer.color}20, ${layer.color}08)`,
                border: `1px solid ${layer.color}25`,
              }}
            />
            {/* Layer label */}
            <div
              className="absolute bottom-4 left-4 flex items-center gap-2 rounded-xl px-3 py-1.5"
              style={{
                background: `${layer.color}12`,
                border: `1px solid ${layer.color}25`,
              }}
            >
              <div
                className="h-2 w-2 rounded-full"
                style={{ background: layer.color }}
              />
              <span
                className="font-mono text-xs uppercase tracking-wider"
                style={{ color: `${layer.color}DD` }}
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
  const mouse = useMousePosition();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const headerY = useTransform(scrollYProgress, [0, 0.3], [80, 0]);
  const headerOpacity = useTransform(scrollYProgress, [0, 0.2], [0, 1]);

  return (
    <section
      ref={containerRef}
      id="projects"
      className="section-glow-cyan relative px-5 py-32 md:px-10 lg:px-20"
    >
      {/* Dynamic background glow */}
      <div
        className="absolute inset-0 -z-10 opacity-30 transition-all duration-1000"
        style={{
          background: `radial-gradient(ellipse 80% 60% at 50% 40%, ${projects[activeProject].color}12, transparent 70%)`,
        }}
      />

      <div className="mx-auto max-w-[1400px]">
        {/* Section header */}
        <motion.div
          style={{ y: headerY, opacity: headerOpacity }}
          className="mb-20"
        >
          <div className="mb-6 flex items-center gap-4">
            <div className="h-px w-16 bg-gradient-to-r from-neon-cyan to-transparent" />
            <span className="font-mono text-sm uppercase tracking-[0.3em] text-neon-cyan">
              Selected Works
            </span>
          </div>
          <h2 className="font-display text-5xl font-bold tracking-tight text-text-primary md:text-6xl lg:text-8xl">
            The{" "}
            <span className="gradient-text">Neon Canvas</span>
          </h2>
          <p className="mt-6 max-w-2xl text-lg text-text-secondary">
            Each piece is crafted layer by layer on Procreate. Move your mouse
            to decompose the layers and explore the creative process.
          </p>
        </motion.div>

        {/* Project Tabs */}
        <div className="mb-10 flex gap-3 overflow-x-auto pb-2">
          {projects.map((project, i) => (
            <button
              key={project.id}
              data-cursor="pointer"
              onClick={() => setActiveProject(i)}
              className={`group flex items-center gap-2.5 whitespace-nowrap rounded-2xl px-5 py-3 font-mono text-sm uppercase tracking-wider transition-all ${
                activeProject === i
                  ? "glass-strong text-text-primary"
                  : "text-text-muted hover:text-text-secondary"
              }`}
              style={
                activeProject === i
                  ? {
                      borderColor: `${project.color}40`,
                      boxShadow: `0 0 30px ${project.color}15`,
                    }
                  : {}
              }
            >
              <div
                className="h-2.5 w-2.5 rounded-full transition-all"
                style={{
                  background:
                    activeProject === i ? project.color : "transparent",
                  border: `2px solid ${project.color}60`,
                  boxShadow:
                    activeProject === i
                      ? `0 0 8px ${project.color}60`
                      : "none",
                }}
              />
              {project.title}
            </button>
          ))}
        </div>

        {/* Active Project — IMMERSIVE LAYOUT */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeProject}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6 }}
          >
            {/* Giant Title + Category */}
            <div className="mb-8">
              <div className="mb-3 flex items-center gap-3">
                <span
                  className="rounded-2xl px-4 py-1.5 font-mono text-xs uppercase tracking-wider"
                  style={{
                    color: projects[activeProject].color,
                    background: `${projects[activeProject].color}15`,
                    border: `1px solid ${projects[activeProject].color}30`,
                  }}
                >
                  {projects[activeProject].category}
                </span>
                <div className="flex gap-2">
                  {projects[activeProject].tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-xl border border-glass-border bg-void-surface/30 px-3 py-1.5 font-mono text-xs text-text-muted"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
              <h3
                className="font-display text-5xl font-extrabold tracking-tight md:text-7xl lg:text-8xl"
                style={{
                  color: projects[activeProject].color,
                  textShadow: `0 0 40px ${projects[activeProject].color}30`,
                }}
              >
                {projects[activeProject].title}
              </h3>
              <p className="mt-2 font-mono text-base text-text-muted">
                {projects[activeProject].subtitle}
              </p>
            </div>

            {/* Main viewer — 80%+ width */}
            <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
              {/* Parallax Viewer — dominant */}
              <div
                data-cursor="visor"
                className="glass neon-glow-pink relative aspect-[16/10] overflow-hidden lg:aspect-auto lg:min-h-[600px]"
              >
                <div className="h-full w-full p-5">
                  <ParallaxLayers
                    project={projects[activeProject]}
                    mouseX={mouse.normalizedX}
                    mouseY={mouse.normalizedY}
                  />
                </div>

                {/* Layer count badge */}
                <div
                  className="absolute top-5 right-5 flex items-center gap-2.5 rounded-2xl border bg-void/80 px-4 py-2 backdrop-blur-md"
                  style={{
                    borderColor: `${projects[activeProject].color}25`,
                  }}
                >
                  <span className="font-mono text-xs uppercase tracking-wider text-text-muted">
                    Layers
                  </span>
                  <span
                    className="font-mono text-base font-bold"
                    style={{ color: projects[activeProject].color }}
                  >
                    {projects[activeProject].layers.length}
                  </span>
                </div>

                {/* Hint */}
                <div className="absolute bottom-5 left-5 flex items-center gap-2 rounded-2xl border border-glass-border bg-void/60 px-4 py-2 backdrop-blur-md">
                  <div className="h-1.5 w-1.5 animate-pulse rounded-full bg-neon-cyan" />
                  <span className="font-mono text-xs text-text-muted">
                    Move mouse to explore layers
                  </span>
                </div>
              </div>

              {/* Sidebar — info + layer stack */}
              <div className="flex flex-col gap-5">
                {/* Description */}
                <div className="glass p-6">
                  <span className="mb-3 block font-mono text-xs uppercase tracking-[0.2em] text-text-muted">
                    About this piece
                  </span>
                  <p className="text-base leading-relaxed text-text-secondary">
                    {projects[activeProject].description}
                  </p>
                </div>

                {/* Layer Stack */}
                <div className="glass flex-1 p-6">
                  <span className="mb-4 block font-mono text-xs uppercase tracking-[0.2em] text-text-muted">
                    Layer Composition
                  </span>
                  <div className="space-y-2.5">
                    {projects[activeProject].layers.map((layer, i) => (
                      <motion.div
                        key={layer.name}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-center gap-3 rounded-xl border border-glass-border bg-void-surface/20 p-3"
                      >
                        <div
                          className="h-4 w-4 rounded-md"
                          style={{
                            background: layer.color,
                            boxShadow: `0 0 8px ${layer.color}50`,
                          }}
                        />
                        <span className="flex-1 font-mono text-sm text-text-secondary">
                          {layer.name}
                        </span>
                        <div className="h-1.5 w-20 overflow-hidden rounded-full bg-void-surface">
                          <motion.div
                            className="h-full rounded-full"
                            style={{ background: layer.color }}
                            initial={{ width: 0 }}
                            animate={{
                              width: `${layer.depth * 100}%`,
                            }}
                            transition={{
                              delay: 0.3 + i * 0.1,
                              duration: 0.8,
                            }}
                          />
                        </div>
                        <span className="font-mono text-xs text-text-muted">
                          z:{i}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
