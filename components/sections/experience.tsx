import {
  Activity,
  Award,
  BarChart3,
  Blocks,
  Bot,
  Circle,
  Code2,
  Database,
  Server,
  Shield,
  Smile,
  Trophy,
  type LucideIcon,
} from "lucide-react";
import { EXPERIENCES } from "@/constants/experience";
import type { Experience } from "@/types";

const TAG_ICONS: Record<string, LucideIcon> = {
  "POWER APPS": Blocks,
  DATAVERSE: Database,
  "POWER BI": BarChart3,
  SECURITY: Shield,
  LLM: Bot,
  FLASK: Server,
  "SENTIMENT ANALYSIS": Smile,
  UBA: Activity,
  "SIH 2024": Trophy,
  "TOP 5 NATIONALLY": Award,
  HACKATHON: Code2,
};

function TimelineMilestone({ experience }: { experience: Experience }) {
  return (
    <div className="group relative pl-12 md:pl-24">
      <div
        className={
          experience.isCurrent
            ? "bg-secondary ring-secondary/10 absolute top-4 left-[-4.5px] h-2.5 w-2.5 rounded-full ring-4"
            : "bg-outline-variant/40 group-hover:bg-secondary absolute top-4 left-[-4px] h-2 w-2 rounded-full transition-colors duration-300"
        }
        aria-hidden="true"
      />
      <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-12">
        <div className="md:col-span-3">
          <span className="text-outline-variant/10 group-hover:text-secondary/10 block text-8xl font-bold tracking-tighter transition-colors duration-300 md:text-9xl">
            {experience.year}
          </span>
          {experience.isCurrent && (
            <div className="bg-secondary/10 text-secondary mt-4 inline-flex items-center gap-2 rounded-full px-3 py-1 text-[9px] font-bold tracking-widest">
              CURRENT
            </div>
          )}
        </div>
        <div className="md:col-span-6">
          <div className="mb-6 flex items-center gap-4">
            <div
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-xs font-bold text-white"
              style={{ backgroundColor: experience.companyColor }}
              aria-hidden="true"
            >
              {experience.companyInitials}
            </div>
            <div>
              <h3 className="text-2xl font-bold md:text-3xl">{experience.role}</h3>
              <p
                className="text-xs font-bold tracking-widest uppercase"
                style={{ color: experience.roleColor ?? "var(--color-secondary)" }}
              >
                {experience.company}
              </p>
            </div>
          </div>
          <p className="text-on-surface-variant mb-8 text-lg leading-relaxed">
            {experience.description}
          </p>
          <div className="flex flex-wrap gap-4">
            {experience.tags.map((tag) => {
              const Icon = TAG_ICONS[tag] ?? Circle;
              return (
                <div
                  key={tag}
                  className="bg-surface-container border-outline-variant/10 flex items-center gap-2 rounded-xl border px-4 py-2 text-[10px] font-bold opacity-60"
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  {tag}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * "The Journey." vertical timeline with gradient line,
 * mirroring the Stitch design exactly.
 */
export function Experience() {
  return (
    <section className="py-section-gap relative" id="experience">
      <div className="max-w-container-max mx-auto px-margin-page">
        <div className="mb-32">
          <span className="text-secondary mb-4 block text-xs font-semibold tracking-[0.4em] uppercase">
            Career Progression
          </span>
          <h2 className="text-6xl font-bold tracking-tighter md:text-8xl">The Journey.</h2>
        </div>

        <div className="space-y-48 relative">
          {/* Refined Timeline Line */}
          <div
            className="via-outline-variant/30 absolute top-0 left-0 h-full w-[1px] bg-gradient-to-b from-transparent to-transparent"
            aria-hidden="true"
          />

          {EXPERIENCES.map((exp) => (
            <TimelineMilestone key={exp.year} experience={exp} />
          ))}
        </div>
      </div>
    </section>
  );
}
