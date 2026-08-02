"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import { PageLoader } from "@/components/common/page-loader";
import { CustomCursor } from "@/components/common/custom-cursor";
import { NoiseOverlay } from "@/components/common/noise-overlay";
import { ScrollProgress } from "@/components/common/scroll-progress";
import { AnimatedBackground } from "@/components/animations/animated-background";
import { Navbar } from "@/components/sections/navbar";
import { Hero } from "@/components/sections/hero";
import { TrustBar } from "@/components/sections/trust-bar";
import { Projects } from "@/components/sections/projects";
import { TechStack } from "@/components/sections/tech-stack";
import { Experience } from "@/components/sections/experience";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";

/**
 * Single-page portfolio composition. Initializes Lenis smooth scroll
 * and intercepts anchor clicks for smooth in-page navigation.
 */
export function Home() {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
      lerp: 0.1,
    });
    lenisRef.current = lenis;

    let rafId: number;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const handleAnchorClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement).closest("a[href^='#']") as HTMLAnchorElement | null;
      if (!anchor || !lenisRef.current) return;
      const href = anchor.getAttribute("href");
      if (!href || href === "#top") {
        e.preventDefault();
        lenisRef.current.scrollTo(0, { duration: 1.2 });
        return;
      }
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        lenisRef.current.scrollTo(target as HTMLElement, { offset: -80, duration: 1.2 });
      }
    };
    document.addEventListener("click", handleAnchorClick);
    return () => document.removeEventListener("click", handleAnchorClick);
  }, []);

  return (
    <>
      <PageLoader />
      <CustomCursor />
      <NoiseOverlay />
      <AnimatedBackground />
      <ScrollProgress />
      <Navbar />
      <main id="content" className="relative z-10">
        <Hero />
        <TrustBar />
        <Projects />
        <TechStack />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
