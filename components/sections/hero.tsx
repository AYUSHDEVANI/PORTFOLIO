import { ArchDiagram } from "@/components/animations/arch-diagram";
import { SITE_CONFIG } from "@/constants/site";

/**
 * Hero section mirroring the Stitch design: availability badge, display
 * headline, description, CTAs and the AI architecture centerpiece.
 */
export function Hero() {
  return (
    <section className="relative mx-auto flex min-h-screen max-w-container-max items-center px-margin-page pt-32 pb-24">
      <div className="z-10 grid w-full grid-cols-1 items-center gap-gutter lg:grid-cols-12">
        <div className="flex flex-col gap-10 lg:col-span-5">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-outline-variant/30 bg-white/50 px-3 py-1 backdrop-blur-sm">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="bg-secondary absolute inline-flex h-full w-full animate-ping rounded-full opacity-75" />
              <span className="bg-secondary relative inline-flex h-2 w-2 rounded-full" />
            </span>
            <span className="text-on-surface-variant text-[10px] font-semibold tracking-[0.2em] uppercase">
              {SITE_CONFIG.availabilityLabel}
            </span>
          </div>

          <h1 className="text-5xl leading-[0.9] font-bold tracking-tighter lg:text-7xl xl:text-[84px]">
            Ayush Devani
            <br />
            Architecting
            <br />
            <span className="text-secondary italic">Intelligence</span>
          </h1>

          <p className="text-on-surface-variant max-w-md border-l-2 border-secondary/20 py-2 pl-8 text-xl leading-8">
            Crafting intelligent digital ecosystems at the nexus of{" "}
            <span className="text-primary font-semibold">AI Architecture</span> and
            enterprise-grade performance.
          </p>

          <div className="mt-4 flex flex-wrap gap-4">
            <a
              href="#projects"
              suppressHydrationWarning
              className="bg-primary text-on-primary hover:bg-secondary rounded-full px-10 py-5 text-xs font-semibold tracking-widest uppercase shadow-xl shadow-primary/10 transition-all"
            >
              CASE STUDIES
            </a>
            <a
              href="#contact"
              suppressHydrationWarning
              className="border-primary/10 hover:border-primary rounded-full border px-10 py-5 text-xs font-semibold tracking-widest uppercase transition-all"
            >
              CONNECT
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              suppressHydrationWarning
              className="border-primary/10 hover:border-primary rounded-full border px-10 py-5 text-xs font-semibold tracking-widest uppercase transition-all"
            >
              VIEW RESUME
            </a>
          </div>
        </div>

        {/* Unified AI Architecture Centerpiece */}
        <div className="relative flex h-[600px] items-center justify-center lg:col-span-7">
          <ArchDiagram />
        </div>
      </div>
    </section>
  );
}
