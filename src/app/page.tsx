"use client";

import dynamic from "next/dynamic";
import Navigation from "@/components/Navigation";
import BentoHero from "@/components/BentoHero";
import ProjectShowcase from "@/components/ProjectShowcase";
import RPGStats from "@/components/RPGStats";
import About from "@/components/About";
import Contact from "@/components/Contact";

const CustomCursor = dynamic(() => import("@/components/CustomCursor"), {
  ssr: false,
});
const NeonCanvas = dynamic(() => import("@/components/NeonCanvas"), {
  ssr: false,
});
const FloatingWidgets = dynamic(() => import("@/components/FloatingWidgets"), {
  ssr: false,
});

export default function Home() {
  return (
    <>
      <CustomCursor />
      <NeonCanvas />
      <Navigation />
      <FloatingWidgets />

      <main className="relative">
        <BentoHero />

        {/* Divider */}
        <div className="mx-auto h-px max-w-5xl bg-gradient-to-r from-transparent via-neon-pink/20 to-transparent" />

        <ProjectShowcase />

        {/* Divider */}
        <div className="mx-auto h-px max-w-5xl bg-gradient-to-r from-transparent via-neon-purple/20 to-transparent" />

        <RPGStats />

        {/* Divider */}
        <div className="mx-auto h-px max-w-5xl bg-gradient-to-r from-transparent via-neon-cyan/20 to-transparent" />

        <About />

        {/* Divider */}
        <div className="mx-auto h-px max-w-5xl bg-gradient-to-r from-transparent via-neon-yellow/20 to-transparent" />

        <Contact />
      </main>
    </>
  );
}
