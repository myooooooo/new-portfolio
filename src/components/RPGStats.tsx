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
    description: "Lauréate des Trophées NSI — Python",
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
  common: { bg: "#8888AA", border: "#8888AA" },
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
      initial={{ opacity: 0, x: -30 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      className="group"
    >
      <div className="mb-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-sm">{stat.icon}</span>
          <span className="font-display text-sm font-medium text-text-primary">
            {stat.label}
          </span>
          <span className="hidden font-mono text-[9px] text-text-muted group-hover:inline">
            — {stat.description}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span
            className="font-mono text-xs font-bold"
            style={{ color: stat.color }}
          >
            {stat.value}
          </span>
          <span className="font-mono text-[9px] text-text-muted">
            / {stat.maxValue}
          </span>
        </div>
      </div>

      {/* Bar container */}
      <div className="relative h-3 overflow-hidden rounded-full bg-void-surface">
        {/* Animated fill */}
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full"
          style={{
            background: `linear-gradient(90deg, ${stat.color}CC, ${stat.color})`,
            boxShadow: `0 0 12px ${stat.color}40`,
          }}
          initial={{ width: 0 }}
          animate={isInView ? { width: `${stat.value}%` } : { width: 0 }}
          transition={{ delay: 0.3 + index * 0.1, duration: 1.2, ease: "easeOut" }}
        />
        {/* Shimmer effect */}
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full"
          style={{
            background: `linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.2) 50%, transparent 100%)`,
            width: `${stat.value}%`,
          }}
          initial={{ x: "-100%" }}
          animate={isInView ? { x: "100%" } : {}}
          transition={{
            delay: 1 + index * 0.1,
            duration: 1,
            ease: "easeInOut",
          }}
        />
        {/* Tick marks */}
        {[25, 50, 75].map((tick) => (
          <div
            key={tick}
            className="absolute top-0 bottom-0 w-px bg-void/30"
            style={{ left: `${tick}%` }}
          />
        ))}
      </div>
    </motion.div>
  );
}

export default function RPGStats() {
  const ref = useRef<HTMLElement>(null);

  return (
    <section ref={ref} id="stats" className="relative px-4 py-24 md:px-8 lg:px-16">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-neon-purple/[0.02] to-transparent" />
      </div>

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
            <div className="h-px w-12 bg-neon-purple" />
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-neon-purple">
              Character Stats
            </span>
          </div>
          <h2 className="font-display text-4xl font-light tracking-tight text-text-primary md:text-5xl lg:text-6xl">
            Level{" "}
            <span className="font-semibold gradient-text">19</span>{" "}
            <span className="text-text-muted">Designer</span>
          </h2>
          <p className="mt-4 max-w-xl text-text-secondary">
            Stats dynamically tracked. XP earned through real projects,
            competitions and community building.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-5">
          {/* Stats Bars */}
          <div className="lg:col-span-3">
            <div className="glass rounded-2xl p-6 md:p-8">
              {/* Player card header */}
              <div className="mb-6 flex items-center gap-4 border-b border-glass-border pb-6">
                <div className="relative">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-neon-pink to-neon-purple text-2xl">
                    ✦
                  </div>
                  <div className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-void-surface font-mono text-[8px] font-bold text-neon-yellow ring-2 ring-void">
                    19
                  </div>
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-text-primary">
                    Zineb Anssafou
                  </h3>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-text-muted">
                    Class: Digital Designer × Visual Storyteller
                  </p>
                </div>
                <div className="ml-auto hidden items-center gap-2 rounded-full border border-neon-green/20 bg-neon-green/5 px-3 py-1 md:flex">
                  <div className="h-1.5 w-1.5 animate-pulse rounded-full bg-neon-green" />
                  <span className="font-mono text-[9px] uppercase tracking-wider text-neon-green">
                    Online
                  </span>
                </div>
              </div>

              {/* Stat bars */}
              <div className="space-y-5">
                {stats.map((stat, i) => (
                  <StatBar key={stat.label} stat={stat} index={i} />
                ))}
              </div>

              {/* XP Bar */}
              <div className="mt-8 border-t border-glass-border pt-6">
                <div className="mb-2 flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-text-muted">
                    Total XP
                  </span>
                  <span className="font-mono text-xs text-neon-pink">
                    14,280 / 20,000 XP
                  </span>
                </div>
                <div className="relative h-2 overflow-hidden rounded-full bg-void-surface">
                  <motion.div
                    className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-neon-pink via-neon-purple to-neon-cyan"
                    initial={{ width: 0 }}
                    whileInView={{ width: "71.4%" }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5, duration: 1.5, ease: "easeOut" }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Achievements */}
          <div className="lg:col-span-2">
            <div className="glass rounded-2xl p-6 md:p-8">
              <h3 className="mb-1 font-display text-lg font-semibold text-text-primary">
                Achievements
              </h3>
              <p className="mb-6 font-mono text-[10px] uppercase tracking-widest text-text-muted">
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
                      className={`group relative flex items-center gap-3 rounded-xl p-3 transition-all ${
                        achievement.unlocked
                          ? "glass hover:bg-glass-hover"
                          : "opacity-40"
                      }`}
                    >
                      <div
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-lg"
                        style={{
                          background: achievement.unlocked
                            ? `${colors.bg}15`
                            : "rgba(255,255,255,0.02)",
                          border: `1px solid ${
                            achievement.unlocked
                              ? `${colors.border}30`
                              : "rgba(255,255,255,0.05)"
                          }`,
                        }}
                      >
                        {achievement.icon}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="truncate font-display text-sm font-medium text-text-primary">
                            {achievement.title}
                          </span>
                          <span
                            className="shrink-0 rounded-full px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-wider"
                            style={{
                              color: colors.bg,
                              background: `${colors.bg}15`,
                            }}
                          >
                            {achievement.rarity}
                          </span>
                        </div>
                        <p className="mt-0.5 truncate text-xs text-text-muted">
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
