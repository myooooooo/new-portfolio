"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface Stat {
  label: string;
  value: number;
  maxValue: number;
  color: string;
  icon: string;
  description: string;
}

interface Achievement {
  title: string;
  description: string;
  icon: string;
  rarity: "common" | "rare" | "epic" | "legendary";
  unlocked: boolean;
}

const stats: Stat[] = [
  {
    label: "Creativity",
    value: 95,
    maxValue: 100,
    color: "#FF2D95",
    icon: "✦",
    description: "Digital art & visual storytelling",
  },
  {
    label: "Illustration",
    value: 92,
    maxValue: 100,
    color: "#BD00FF",
    icon: "🎨",
    description: "Procreate mastery",
  },
  {
    label: "Code Power",
    value: 78,
    maxValue: 100,
    color: "#00F0FF",
    icon: "⚡",
    description: "Python, React, Web Dev",
  },
  {
    label: "Community",
    value: 88,
    maxValue: 100,
    color: "#39FF14",
    icon: "👥",
    description: "+10k members managed",
  },
  {
    label: "Caffeine",
    value: 99,
    maxValue: 100,
    color: "#FFE156",
    icon: "☕",
    description: "Essential fuel",
  },
  {
    label: "Design System",
    value: 85,
    maxValue: 100,
    color: "#FF6B35",
    icon: "◆",
    description: "Figma & UI/UX",
  },
];

const achievements: Achievement[] = [
  {
    title: "NSI Champion",
    description: "Laureate des Trophees NSI — Python",
    icon: "🏆",
    rarity: "legendary",
    unlocked: true,
  },
  {
    title: "Community Builder",
    description: "Grew community to 10k+ members",
    icon: "🌟",
    rarity: "epic",
    unlocked: true,
  },
  {
    title: "Pixel Perfect",
    description: "100+ illustrations completed",
    icon: "🎯",
    rarity: "rare",
    unlocked: true,
  },
  {
    title: "Night Owl",
    description: "Code commits at 3 AM",
    icon: "🦉",
    rarity: "common",
    unlocked: true,
  },
  {
    title: "????",
    description: "Next achievement loading...",
    icon: "🔒",
    rarity: "legendary",
    unlocked: false,
  },
];

const rarityColors = {
  common: { bg: "#A099C0", border: "#A099C0" },
  rare: { bg: "#00F0FF", border: "#00F0FF" },
  epic: { bg: "#BD00FF", border: "#BD00FF" },
  legendary: { bg: "#FFE156", border: "#FFE156" },
};

function StatBar({ stat, index }: { stat: Stat; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -40 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.7 }}
      className="group"
    >
      <div className="mb-2.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-lg">{stat.icon}</span>
          <span className="font-display text-base font-semibold text-text-primary">
            {stat.label}
          </span>
          <span className="hidden text-sm text-text-muted group-hover:inline">
            — {stat.description}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span
            className="font-mono text-base font-bold"
            style={{ color: stat.color }}
          >
            {stat.value}
          </span>
          <span className="font-mono text-xs text-text-muted">
            / {stat.maxValue}
          </span>
        </div>
      </div>

      {/* Bar — thicker */}
      <div className="relative h-4 overflow-hidden rounded-full bg-void-surface">
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full"
          style={{
            background: `linear-gradient(90deg, ${stat.color}BB, ${stat.color})`,
            boxShadow: `0 0 16px ${stat.color}50, inset 0 1px 0 rgba(255,255,255,0.15)`,
          }}
          initial={{ width: 0 }}
          animate={isInView ? { width: `${stat.value}%` } : { width: 0 }}
          transition={{
            delay: 0.3 + index * 0.1,
            duration: 1.2,
            ease: "easeOut",
          }}
        />
        {/* Shimmer */}
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.25) 50%, transparent 100%)",
            width: `${stat.value}%`,
          }}
          initial={{ x: "-100%" }}
          animate={isInView ? { x: "100%" } : {}}
          transition={{
            delay: 1 + index * 0.1,
            duration: 0.8,
            ease: "easeInOut",
          }}
        />
        {/* Ticks */}
        {[25, 50, 75].map((tick) => (
          <div
            key={tick}
            className="absolute top-0 bottom-0 w-px bg-void/40"
            style={{ left: `${tick}%` }}
          />
        ))}
      </div>
    </motion.div>
  );
}

export default function RPGStats() {
  return (
    <section
      id="stats"
      className="section-glow-purple relative px-5 py-32 md:px-10 lg:px-20"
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
            <div className="h-px w-16 bg-gradient-to-r from-neon-purple to-transparent" />
            <span className="font-mono text-sm uppercase tracking-[0.3em] text-neon-purple">
              Character Stats
            </span>
          </div>
          <h2 className="font-display text-5xl font-bold tracking-tight text-text-primary md:text-6xl lg:text-8xl">
            Level{" "}
            <span className="gradient-text">19</span>{" "}
            <span className="text-text-muted font-medium">Designer</span>
          </h2>
          <p className="mt-6 max-w-2xl text-lg text-text-secondary">
            Stats dynamically tracked. XP earned through real projects,
            competitions and community building.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-5">
          {/* Stats Bars */}
          <div className="lg:col-span-3">
            <div className="glass p-7 md:p-9">
              {/* Player card header */}
              <div className="mb-8 flex items-center gap-5 border-b border-glass-border pb-8">
                <div className="relative">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-neon-pink to-neon-purple text-3xl shadow-[0_0_30px_rgba(255,45,149,0.3)]">
                    ✦
                  </div>
                  <div className="absolute -bottom-1.5 -right-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-void-surface font-mono text-[10px] font-bold text-neon-yellow ring-2 ring-void">
                    19
                  </div>
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-text-primary">
                    Zineb Anssafou
                  </h3>
                  <p className="font-mono text-xs uppercase tracking-widest text-text-muted">
                    Class: Digital Designer × Visual Storyteller
                  </p>
                </div>
                <div className="ml-auto hidden items-center gap-2 rounded-2xl border border-neon-green/20 bg-neon-green/5 px-4 py-2 md:flex">
                  <div className="h-2 w-2 animate-pulse rounded-full bg-neon-green shadow-[0_0_8px_rgba(57,255,20,0.6)]" />
                  <span className="font-mono text-xs uppercase tracking-wider text-neon-green">
                    Online
                  </span>
                </div>
              </div>

              {/* Stat bars */}
              <div className="space-y-6">
                {stats.map((stat, i) => (
                  <StatBar key={stat.label} stat={stat} index={i} />
                ))}
              </div>

              {/* XP Bar */}
              <div className="mt-10 border-t border-glass-border pt-7">
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-widest text-text-muted">
                    Total XP
                  </span>
                  <span className="font-mono text-sm font-semibold text-neon-pink">
                    14,280 / 20,000 XP
                  </span>
                </div>
                <div className="relative h-3 overflow-hidden rounded-full bg-void-surface">
                  <motion.div
                    className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-neon-pink via-neon-purple to-neon-cyan"
                    style={{
                      boxShadow:
                        "0 0 20px rgba(255,45,149,0.3), 0 0 40px rgba(189,0,255,0.15)",
                    }}
                    initial={{ width: 0 }}
                    whileInView={{ width: "71.4%" }}
                    viewport={{ once: true }}
                    transition={{
                      delay: 0.5,
                      duration: 1.5,
                      ease: "easeOut",
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Achievements */}
          <div className="lg:col-span-2">
            <div className="glass p-7 md:p-9">
              <h3 className="mb-2 font-display text-xl font-bold text-text-primary">
                Achievements
              </h3>
              <p className="mb-7 font-mono text-xs uppercase tracking-widest text-text-muted">
                {achievements.filter((a) => a.unlocked).length} /{" "}
                {achievements.length} unlocked
              </p>

              <div className="space-y-3">
                {achievements.map((achievement, i) => {
                  const colors = rarityColors[achievement.rarity];
                  return (
                    <motion.div
                      key={achievement.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      data-cursor="pointer"
                      className={`group relative flex items-center gap-4 rounded-2xl p-4 transition-all ${
                        achievement.unlocked
                          ? "border border-glass-border bg-void-surface/20 hover:bg-glass-hover"
                          : "opacity-35"
                      }`}
                    >
                      <div
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-xl"
                        style={{
                          background: achievement.unlocked
                            ? `${colors.bg}15`
                            : "rgba(255,255,255,0.02)",
                          border: `1px solid ${
                            achievement.unlocked
                              ? `${colors.border}30`
                              : "rgba(255,255,255,0.05)"
                          }`,
                          boxShadow: achievement.unlocked
                            ? `0 0 12px ${colors.bg}15`
                            : "none",
                        }}
                      >
                        {achievement.icon}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="truncate font-display text-base font-semibold text-text-primary">
                            {achievement.title}
                          </span>
                          <span
                            className="shrink-0 rounded-lg px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider"
                            style={{
                              color: colors.bg,
                              background: `${colors.bg}15`,
                            }}
                          >
                            {achievement.rarity}
                          </span>
                        </div>
                        <p className="mt-0.5 truncate text-sm text-text-muted">
                          {achievement.description}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
