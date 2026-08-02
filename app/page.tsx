"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { NoiseOverlay } from "@/components/common/noise-overlay";
import { Navbar } from "@/components/sections/navbar";
import { Hero } from "@/components/sections/hero";
import { TrustBar } from "@/components/sections/trust-bar";
import { Projects } from "@/components/sections/projects";
import { TechStack } from "@/components/sections/tech-stack";
import { Experience } from "@/components/sections/experience";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";
import { ToastContainer } from "@/components/ui/toast";

export default function Home() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => lenis.destroy();
  }, []);

  return (
    <div className="text-on-surface font-body-md selection:bg-secondary-container selection:text-on-secondary-container grid-pattern relative bg-surface">
      <NoiseOverlay />
      <ToastContainer />

      <Navbar />

      <main id="content" className="relative z-10 bg-surface">
        <Hero />
        <TrustBar />
        <Projects />
        <TechStack />
        <Experience />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
