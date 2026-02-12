"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const vibes = [
  { emoji: "🌸", text: "Sakura Dreams", color: "#FF2D95" },
  { emoji: "⚡", text: "Electric Surge", color: "#00F0FF" },
  { emoji: "🔮", text: "Mystic Focus", color: "#BD00FF" },
  { emoji: "🌈", text: "Chrome Rainbow", color: "#FFE156" },
  { emoji: "🎮", text: "Game Mode ON", color: "#39FF14" },
  { emoji: "💫", text: "Cosmic Flow", color: "#FF6B35" },
  { emoji: "🦋", text: "Metamorphosis", color: "#FF2D95" },
  { emoji: "✨", text: "Sparkle Core", color: "#00F0FF" },
];

const tracks = [
  { title: "Neon Dreams", artist: "Lofi Vibes" },
  { title: "Cyber Drift", artist: "Synthwave FM" },
  { title: "Pink Cloud", artist: "ChillHop" },
  { title: "Digital Garden", artist: "Ambient" },
];

function NowPlayingWidget() {
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setTrackIndex((i) => (i + 1) % tracks.length);
    }, 15000);
    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <motion.div
      layout
      data-cursor="pointer"
      onClick={() => setIsExpanded(!isExpanded)}
      className="glass group relative overflow-hidden rounded-2xl"
      whileHover={{ scale: 1.02 }}
    >
      {/* Animated gradient bar */}
      <div className="h-0.5 w-full bg-gradient-to-r from-neon-pink via-neon-purple to-neon-cyan animate-shimmer" />

      <div className="p-4">
        <div className="flex items-center gap-3">
          {/* Album art placeholder */}
          <div className="relative">
            <motion.div
              animate={isPlaying ? { rotate: 360 } : {}}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "linear",
              }}
              className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-neon-pink/20 to-neon-purple/20"
            >
              <span className="text-lg">🎵</span>
            </motion.div>
            {isPlaying && (
              <div className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-void bg-neon-green" />
            )}
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate font-display text-xs font-medium text-text-primary">
              {tracks[trackIndex].title}
            </p>
            <p className="truncate font-mono text-[9px] text-text-muted">
              {tracks[trackIndex].artist}
            </p>
          </div>

          {/* Play/Pause */}
          <button
            data-cursor="pointer"
            onClick={(e) => {
              e.stopPropagation();
              setIsPlaying(!isPlaying);
            }}
            className="flex h-7 w-7 items-center justify-center rounded-full border border-glass-border transition-colors hover:border-neon-pink/30 hover:bg-neon-pink/5"
          >
            {isPlaying ? (
              <div className="flex gap-0.5">
                <div className="h-2.5 w-0.5 rounded-full bg-neon-pink" />
                <div className="h-2.5 w-0.5 rounded-full bg-neon-pink" />
              </div>
            ) : (
              <div className="ml-0.5 border-y-[4px] border-l-[7px] border-y-transparent border-l-neon-pink" />
            )}
          </button>
        </div>

        {/* Equalizer bars */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="mt-3 flex items-end justify-center gap-0.5 overflow-hidden"
            >
              {[...Array(20)].map((_, i) => (
                <motion.div
                  key={i}
                  className="w-1 rounded-full bg-neon-pink/40"
                  animate={
                    isPlaying
                      ? {
                          height: [4, Math.random() * 20 + 4, 4],
                        }
                      : { height: 4 }
                  }
                  transition={{
                    duration: 0.5 + Math.random() * 0.5,
                    repeat: Infinity,
                    delay: i * 0.05,
                  }}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="absolute top-2 right-2">
        <span className="font-mono text-[8px] uppercase tracking-widest text-text-muted">
          Now Playing
        </span>
      </div>
    </motion.div>
  );
}

function VibeGeneratorWidget() {
  const [currentVibe, setCurrentVibe] = useState(vibes[0]);
  const [isSpinning, setIsSpinning] = useState(false);

  const generateVibe = useCallback(() => {
    setIsSpinning(true);
    const randomIndex = Math.floor(Math.random() * vibes.length);
    setTimeout(() => {
      setCurrentVibe(vibes[randomIndex]);
      setIsSpinning(false);
    }, 600);
  }, []);

  return (
    <motion.div
      data-cursor="pointer"
      className="glass overflow-hidden rounded-2xl p-4"
      whileHover={{ scale: 1.02 }}
    >
      <div className="mb-3 flex items-center justify-between">
        <span className="font-mono text-[8px] uppercase tracking-widest text-text-muted">
          Daily Vibe
        </span>
        <div
          className="h-1.5 w-1.5 rounded-full animate-pulse"
          style={{ background: currentVibe.color }}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentVibe.text}
          initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
          className="mb-3 text-center"
        >
          <motion.div
            animate={isSpinning ? { rotate: 360, scale: 1.2 } : { rotate: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-2 text-3xl"
          >
            {currentVibe.emoji}
          </motion.div>
          <p
            className="font-display text-sm font-semibold"
            style={{ color: currentVibe.color }}
          >
            {currentVibe.text}
          </p>
        </motion.div>
      </AnimatePresence>

      <button
        data-cursor="pointer"
        onClick={generateVibe}
        disabled={isSpinning}
        className="w-full rounded-lg border border-glass-border bg-void-surface/40 py-1.5 font-mono text-[9px] uppercase tracking-widest text-text-secondary transition-all hover:border-neon-pink/30 hover:text-neon-pink disabled:opacity-50"
      >
        {isSpinning ? "Generating..." : "New Vibe ✦"}
      </button>
    </motion.div>
  );
}

function TimeWidget() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => {
      setTime(
        new Date().toLocaleTimeString("fr-FR", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glass overflow-hidden rounded-2xl p-4">
      <span className="font-mono text-[8px] uppercase tracking-widest text-text-muted">
        Local Time
      </span>
      <div className="mt-2 font-mono text-2xl font-light tracking-wider text-text-primary">
        {time}
      </div>
      <div className="mt-1 font-mono text-[9px] text-text-muted">
        Paris, France 🇫🇷
      </div>
    </div>
  );
}

export default function FloatingWidgets() {
  const [isVisible, setIsVisible] = useState(true);

  return (
    <>
      {/* Toggle button */}
      <button
        data-cursor="pointer"
        onClick={() => setIsVisible(!isVisible)}
        className="fixed right-4 bottom-4 z-[90] flex h-10 w-10 items-center justify-center rounded-full glass text-sm transition-transform hover:scale-110"
      >
        {isVisible ? "✕" : "✦"}
      </button>

      {/* Widgets sidebar */}
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ x: 300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 300, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-4 top-20 z-[80] hidden w-56 space-y-3 lg:block"
          >
            <NowPlayingWidget />
            <VibeGeneratorWidget />
            <TimeWidget />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
