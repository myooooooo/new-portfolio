"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type CursorMode = "default" | "brush" | "visor" | "pointer";

export default function CustomCursor() {
  const [mode, setMode] = useState<CursorMode>("default");
  const [isVisible, setIsVisible] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const trailX = useMotionValue(0);
  const trailY = useMotionValue(0);

  const springX = useSpring(trailX, { damping: 25, stiffness: 200 });
  const springY = useSpring(trailY, { damping: 25, stiffness: 200 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      trailX.set(e.clientX);
      trailY.set(e.clientY);
      setIsVisible(true);
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);
    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    const handleElementHover = () => {
      document.querySelectorAll("[data-cursor]").forEach((el) => {
        el.addEventListener("mouseenter", () => {
          setMode(
            (el.getAttribute("data-cursor") as CursorMode) || "pointer"
          );
        });
        el.addEventListener("mouseleave", () => setMode("default"));
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    // Watch for cursor mode changes on interactive elements
    const observer = new MutationObserver(handleElementHover);
    observer.observe(document.body, { childList: true, subtree: true });
    handleElementHover();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      observer.disconnect();
    };
  }, [cursorX, cursorY, trailX, trailY]);

  if (!isVisible) return null;

  return (
    <>
      {/* Main cursor dot */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[9999] mix-blend-difference"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        {mode === "default" && (
          <motion.div
            animate={{ scale: isClicking ? 0.6 : 1 }}
            transition={{ type: "spring", stiffness: 400 }}
            className="relative"
          >
            {/* Dot */}
            <div className="h-3 w-3 rounded-full bg-neon-pink" />
            {/* Crosshair lines */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="absolute -top-3 left-1/2 h-1.5 w-px -translate-x-1/2 bg-neon-pink/60" />
              <div className="absolute -bottom-3 left-1/2 h-1.5 w-px -translate-x-1/2 bg-neon-pink/60" />
              <div className="absolute top-1/2 -left-3 h-px w-1.5 -translate-y-1/2 bg-neon-pink/60" />
              <div className="absolute top-1/2 -right-3 h-px w-1.5 -translate-y-1/2 bg-neon-pink/60" />
            </div>
          </motion.div>
        )}

        {mode === "brush" && (
          <motion.div
            animate={{ scale: isClicking ? 1.3 : 1, rotate: -30 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            {/* Procreate brush tip */}
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <path
                d="M8 28L4 32L2 30L24 4C25 3 27 3 28 4C29 5 29 7 28 8L8 28Z"
                fill="#FF2D95"
                opacity="0.9"
              />
              <path
                d="M24 4L28 8"
                stroke="#00F0FF"
                strokeWidth="1"
                opacity="0.6"
              />
              <circle cx="5" cy="29" r="2" fill="#FF2D95" opacity="0.5" />
            </svg>
          </motion.div>
        )}

        {mode === "visor" && (
          <motion.div
            animate={{
              scale: isClicking ? 0.9 : 1,
              rotate: isClicking ? 45 : 0,
            }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            {/* Cyberpunk visor */}
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
              <circle
                cx="20"
                cy="20"
                r="14"
                stroke="#00F0FF"
                strokeWidth="1"
                opacity="0.6"
              />
              <circle
                cx="20"
                cy="20"
                r="8"
                stroke="#00F0FF"
                strokeWidth="1"
                opacity="0.4"
              />
              <circle cx="20" cy="20" r="2" fill="#00F0FF" />
              <line
                x1="20"
                y1="2"
                x2="20"
                y2="10"
                stroke="#00F0FF"
                strokeWidth="0.5"
                opacity="0.4"
              />
              <line
                x1="20"
                y1="30"
                x2="20"
                y2="38"
                stroke="#00F0FF"
                strokeWidth="0.5"
                opacity="0.4"
              />
              <line
                x1="2"
                y1="20"
                x2="10"
                y2="20"
                stroke="#00F0FF"
                strokeWidth="0.5"
                opacity="0.4"
              />
              <line
                x1="30"
                y1="20"
                x2="38"
                y2="20"
                stroke="#00F0FF"
                strokeWidth="0.5"
                opacity="0.4"
              />
            </svg>
          </motion.div>
        )}

        {mode === "pointer" && (
          <motion.div
            animate={{ scale: isClicking ? 0.8 : 1.5 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <div className="h-4 w-4 rounded-full border-2 border-neon-pink bg-neon-pink/20" />
          </motion.div>
        )}
      </motion.div>

      {/* Trailing glow orb */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[9998]"
        style={{
          x: springX,
          y: springY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        <div
          className="h-8 w-8 rounded-full opacity-30 blur-md"
          style={{
            background:
              mode === "visor"
                ? "radial-gradient(circle, #00F0FF, transparent)"
                : "radial-gradient(circle, #FF2D95, transparent)",
          }}
        />
      </motion.div>
    </>
  );
}
