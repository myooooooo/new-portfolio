"use client";

import { useEffect, useRef, useCallback } from "react";

interface Orb {
  x: number;
  y: number;
  radius: number;
  color: string;
  vx: number;
  vy: number;
  baseX: number;
  baseY: number;
}

export default function NeonCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const orbsRef = useRef<Orb[]>([]);
  const animRef = useRef<number>(0);

  const init = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const colors = [
      "rgba(255, 45, 149, 0.15)",
      "rgba(0, 240, 255, 0.12)",
      "rgba(189, 0, 255, 0.12)",
      "rgba(255, 225, 86, 0.08)",
    ];

    orbsRef.current = Array.from({ length: 5 }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 150 + Math.random() * 200,
      color: colors[i % colors.length],
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      baseX: Math.random() * width,
      baseY: Math.random() * height,
    }));
  }, []);

  const animate = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const mouse = mouseRef.current;

    orbsRef.current.forEach((orb) => {
      // Mouse influence
      const dx = mouse.x - orb.x;
      const dy = mouse.y - orb.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const influence = Math.max(0, 1 - dist / 600);

      orb.x += orb.vx + dx * influence * 0.008;
      orb.y += orb.vy + dy * influence * 0.008;

      // Gentle drift back
      orb.x += (orb.baseX - orb.x) * 0.002;
      orb.y += (orb.baseY - orb.y) * 0.002;

      // Draw orb
      const gradient = ctx.createRadialGradient(
        orb.x,
        orb.y,
        0,
        orb.x,
        orb.y,
        orb.radius
      );
      gradient.addColorStop(0, orb.color);
      gradient.addColorStop(1, "transparent");

      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(orb.x, orb.y, orb.radius, 0, Math.PI * 2);
      ctx.fill();
    });

    animRef.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    init();

    const handleResize = () => init();
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);

    animRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animRef.current);
    };
  }, [init, animate]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 -z-5 opacity-60"
      style={{ mixBlendMode: "screen" }}
    />
  );
}
