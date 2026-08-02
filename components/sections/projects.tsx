import Image from "next/image";
import { PROJECTS } from "@/constants/projects";
import type { Project } from "@/types";

function HeroProject({ project }: { project: Project }) {
  return (
    <div className="bg-primary rounded-[40px] group relative aspect-[16/10] w-full cursor-pointer overflow-hidden shadow-2xl md:aspect-[21/9]">
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
      {project.image && (
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 1280px) 100vw, 1280px"
          className="object-cover opacity-60 transition-transform duration-1000 group-hover:scale-105"
        />
      )}
      {/* Architecture diagram mockup overlay */}
      <div className="glass-morphic pointer-events-none absolute top-12 right-12 z-20 hidden aspect-video w-1/3 rounded-2xl border-white/10 p-4 md:block">
        <div className="mb-4 flex gap-2" aria-hidden="true">
          <div className="h-2 w-2 rounded-full bg-red-500/50" />
          <div className="h-2 w-2 rounded-full bg-yellow-500/50" />
          <div className="h-2 w-2 rounded-full bg-green-500/50" />
        </div>
        <div className="space-y-2" aria-hidden="true">
          <div className="h-2 w-full rounded bg-white/10" />
          <div className="h-2 w-4/5 rounded bg-white/10" />
          <div className="bg-secondary/30 h-2 w-2/3 rounded" />
        </div>
      </div>
      <div className="absolute right-12 bottom-12 left-12 z-20 flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <div className="mb-6 flex items-center gap-3">
            <span className="glass-morphic rounded-full border-white/20 px-4 py-1.5 text-[9px] font-semibold tracking-widest text-white uppercase">
              {project.category}
            </span>
            {project.stat && (
              <span className="text-secondary text-xs font-bold">{project.stat}</span>
            )}
          </div>
          <h3 className="text-5xl font-bold tracking-tighter text-white md:text-7xl">
            {project.title}
          </h3>
          <p className="mt-6 max-w-xl text-xl leading-8 text-white/60">
            {project.description}
          </p>
        </div>
        <button
          type="button"
          className="bg-white text-primary flex h-20 w-20 shrink-0 items-center justify-center rounded-full transition-all duration-500 group-hover:scale-110 group-hover:rotate-12"
          aria-label={`View ${project.title} case study`}
          suppressHydrationWarning
        >
          <span className="material-symbols-outlined text-3xl" aria-hidden="true">
            arrow_outward
          </span>
        </button>
      </div>
    </div>
  );
}

function SentinelChatMockup() {
  const messages = [
    {
      from: "ai",
      text: "How can I assist with your enterprise integration today?",
    },
    {
      from: "user",
      text: "I need to sync my Vector DB with the new LangGraph node.",
    },
    {
      from: "ai",
      text: "Processing. Initializing reasoning path for Vector-Graph sync...",
    },
  ] as const;

  return (
    <div className="border-outline-variant/10 relative flex min-h-[500px] items-center justify-center overflow-hidden rounded-[40px] border bg-white p-12">
      <div className="border-outline-variant/10 w-full max-w-md overflow-hidden rounded-2xl border bg-white shadow-2xl">
        <div className="border-outline-variant/10 bg-surface flex items-center justify-between border-b p-4">
          <div className="flex items-center gap-2">
            <div className="bg-secondary h-3 w-3 rounded-full" aria-hidden="true" />
            <span className="text-[10px] font-bold tracking-widest">SENTINEL AI</span>
          </div>
          <div className="bg-outline-variant/20 h-2 w-12 rounded-full" aria-hidden="true" />
        </div>
        <div className="space-y-6 p-6">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={msg.from === "ai" ? "flex gap-3" : "flex flex-row-reverse gap-3"}
            >
              <div
                className={
                  msg.from === "ai"
                    ? "bg-secondary/10 text-secondary flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs"
                    : "bg-primary/10 h-8 w-8 shrink-0 rounded-full"
                }
                aria-hidden="true"
              >
                {msg.from === "ai" ? "AI" : ""}
              </div>
              <div
                className={
                  msg.from === "ai"
                    ? "bg-secondary/5 max-w-[80%] rounded-2xl rounded-tl-none p-3 text-xs leading-relaxed"
                    : "bg-primary shadow-primary/10 max-w-[80%] rounded-2xl rounded-tr-none p-3 text-xs leading-relaxed text-white shadow-lg"
                }
              >
                {msg.text}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SplitProject({ project }: { project: Project }) {
  return (
    <div className="mb-48 grid grid-cols-1 gap-8 lg:grid-cols-2">
      <div className="bg-surface-container border-outline-variant/10 premium-card flex flex-col justify-center rounded-[40px] border p-16">
        <span className="text-secondary mb-6 text-[10px] font-semibold tracking-widest uppercase">
          {project.subtitle}
        </span>
        <h3 className="mb-8 text-5xl font-bold tracking-tight">{project.title}</h3>
        <p className="text-on-surface-variant mb-12 text-xl leading-8">
          {project.description}
        </p>
        <a
          href={project.live ?? "#"}
          className="group inline-flex w-fit items-center gap-4 text-xs font-bold tracking-widest"
        >
          VIEW INTERFACE
          <span className="bg-primary h-[2px] w-12 transition-all duration-500 group-hover:w-20" />
        </a>
      </div>
      <SentinelChatMockup />
    </div>
  );
}

function DarkFullProject({ project }: { project: Project }) {
  return (
    <div className="bg-primary rounded-[60px] relative mb-48 overflow-hidden p-12 md:p-32">
      <div
        className="bg-secondary pointer-events-none absolute top-0 right-0 h-full w-1/2 opacity-5 blur-[120px]"
        aria-hidden="true"
      />
      <div className="relative z-10 grid grid-cols-1 gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h3 className="mb-8 text-5xl font-bold tracking-tight text-white">
            {project.title}
          </h3>
          <p className="mb-12 text-xl leading-8 text-white/60">{project.description}</p>
          <div className="flex flex-wrap gap-3">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/10 px-4 py-2 text-[9px] font-semibold tracking-widest text-white/40 uppercase"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
        <div
          className="relative flex min-h-[400px] items-center justify-center lg:col-span-7"
          aria-hidden="true"
        >
          <div className="absolute top-0 left-0 h-80 w-64 rotate-[-6deg] rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
            <div className="mb-4 h-2 w-20 rounded-full bg-white/20" />
            <div className="space-y-3">
              <div className="h-1 w-full rounded bg-white/10" />
              <div className="h-1 w-full rounded bg-white/10" />
              <div className="h-1 w-2/3 rounded bg-white/10" />
            </div>
          </div>
          <div className="premium-shadow relative z-10 flex h-96 w-72 flex-col rounded-3xl bg-white p-10 shadow-2xl">
            <div className="mb-8">
              <span className="text-secondary text-[10px] font-bold tracking-widest">
                TRANSCRIPT LIVE
              </span>
            </div>
            <div className="space-y-6">
              <div className="flex gap-2">
                <div className="bg-secondary mt-1.5 h-1.5 w-1.5 rounded-full" />
                <p className="text-[11px] leading-relaxed font-medium">
                  &quot;We need to focus on the semantic density of the retriever module...&quot;
                </p>
              </div>
              <div className="h-px w-full bg-black/5" />
              <div className="space-y-3">
                <div className="text-[9px] font-semibold tracking-widest text-black/40">
                  LINKED CONCEPTS
                </div>
                <div className="flex gap-2">
                  <span className="bg-secondary/10 text-secondary rounded px-2 py-1 text-[9px] font-bold">
                    RAG Architecture
                  </span>
                  <span className="bg-secondary/10 text-secondary rounded px-2 py-1 text-[9px] font-bold">
                    Latency
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute right-0 bottom-0 h-80 w-64 rotate-[6deg] rounded-2xl border border-white/10 bg-white/10 backdrop-blur-lg" />
        </div>
      </div>
    </div>
  );
}

function EditorialProject({ project, offset = false }: { project: Project; offset?: boolean }) {
  return (
    <div className={`group cursor-pointer ${offset ? "md:mt-24" : ""}`}>
      <div className="bg-surface-container border-outline-variant/10 relative mb-8 flex aspect-[16/10] items-center justify-center overflow-hidden rounded-[40px] border p-12">
        <div className="bg-secondary/5 absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        {project.id === "labbot" ? (
          /* Lab visualization mockup */
          <div
            className="h-full w-full rounded-xl border border-black/5 bg-white p-4 shadow-inner"
            aria-hidden="true"
          >
            <div className="mb-8 flex justify-between">
              <div className="h-3 w-20 rounded bg-black/5" />
              <div className="h-3 w-8 rounded bg-black/5" />
            </div>
            <div className="grid h-24 grid-cols-4 items-end gap-4">
              <div className="bg-secondary/20 h-[60%] rounded-t-sm" />
              <div className="bg-secondary/40 h-[90%] rounded-t-sm" />
              <div className="bg-secondary/10 h-[40%] rounded-t-sm" />
              <div className="bg-secondary/30 h-[70%] rounded-t-sm" />
            </div>
          </div>
        ) : (
          /* Financial chart mockup */
          <div
            className="relative h-full w-full overflow-hidden rounded-xl border border-black/5 bg-white p-6 shadow-inner"
            aria-hidden="true"
          >
            <div className="bg-secondary/10 mb-12 h-1 w-full" />
            <div className="flex gap-4">
              <div className="flex h-32 w-1/3 flex-col gap-4 border-r border-black/5">
                <div className="h-1 w-full bg-black/10" />
                <div className="h-1 w-2/3 bg-black/5" />
              </div>
              <div className="flex-1 space-y-4">
                <div className="flex gap-2">
                  <div className="bg-secondary h-2 w-2 rounded-full" />
                  <div className="bg-secondary/10 h-2 w-full rounded" />
                </div>
                <div className="flex gap-2">
                  <div className="bg-primary h-2 w-2 rounded-full" />
                  <div className="bg-primary/10 h-2 w-full rounded" />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      <div className="flex items-start justify-between px-4">
        <div>
          <h3 className="text-2xl font-bold tracking-tight">{project.title}</h3>
          <p className="text-on-surface-variant mt-2 text-sm opacity-60">{project.subtitle}</p>
        </div>
        <span
          className="material-symbols-outlined text-secondary opacity-0 transition-all duration-300 group-hover:translate-x-2 group-hover:opacity-100"
          aria-hidden="true"
        >
          arrow_forward
        </span>
      </div>
    </div>
  );
}

/**
 * "The Work." portfolio section mirroring the Stitch design with 4 distinct
 * project layouts: hero card, split grid, dark full-width, offset editorial grid.
 */
export function Projects() {
  const hero = PROJECTS.find((p) => p.variant === "hero")!;
  const split = PROJECTS.find((p) => p.variant === "split")!;
  const darkFull = PROJECTS.find((p) => p.variant === "dark-full")!;
  const editorial = PROJECTS.filter((p) => p.variant === "editorial");

  return (
    <section className="py-section-gap overflow-hidden" id="projects">
      <div className="max-w-container-max mx-auto px-margin-page">
        <div className="mb-24 flex flex-col gap-4">
          <span className="text-secondary text-xs font-semibold tracking-[0.4em] uppercase">
            Portfolio Selection
          </span>
          <h2 className="text-6xl leading-none font-bold tracking-tighter md:text-8xl">
            The Work.
          </h2>
        </div>

        <HeroProject project={hero} />

        <SplitProject project={split} />

        <DarkFullProject project={darkFull} />

        <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
          {editorial.map((project, i) => (
            <EditorialProject key={project.id} project={project} offset={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
