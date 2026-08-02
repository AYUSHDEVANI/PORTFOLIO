import { SKILL_CLUSTERS, SKILL_ROWS } from "@/constants/skills";

function initials(name: string) {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

/**
 * "Technology Ecosystem" section mirroring the Stitch design: AI cluster with
 * tech cards, dark/emerald sidebar panels, and horizontal engineering rows.
 */
export function TechStack() {
  const mainCluster = SKILL_CLUSTERS.find((c) => c.variant === "main")!;
  const darkCluster = SKILL_CLUSTERS.find((c) => c.variant === "dark")!;
  const emeraldCluster = SKILL_CLUSTERS.find((c) => c.variant === "emerald")!;

  return (
    <section className="py-section-gap relative overflow-hidden" id="skills">
      <div className="max-w-container-max mx-auto px-margin-page relative z-10">
        <div className="mb-24 text-center">
          <span className="text-secondary mb-4 block text-xs font-semibold tracking-[0.4em] uppercase">
            Core Capabilities
          </span>
          <h2 className="text-6xl font-bold tracking-tighter">Technology Ecosystem</h2>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          {/* Main Cluster */}
          <div className="glass-morphic border-outline-variant/10 premium-shadow rounded-[40px] border p-12 md:col-span-8">
            <div className="mb-16 flex flex-wrap items-center justify-between gap-4">
              <h4 className="text-3xl font-bold tracking-tight">{mainCluster.title}</h4>
              <div className="bg-secondary/10 text-secondary rounded-full px-4 py-1 text-[10px] font-bold">
                {mainCluster.badge}
              </div>
            </div>
            <div className="flex flex-wrap gap-6">
              {mainCluster.skills.map((skill) => (
                <div
                  key={skill.id}
                  className="flex min-w-[200px] items-center gap-4 rounded-3xl border border-black/5 bg-white p-5 shadow-sm"
                >
                  <div className="bg-secondary/5 text-secondary flex h-10 w-10 items-center justify-center rounded-2xl font-bold">
                    {initials(skill.name)}
                  </div>
                  <div>
                    <p className="text-sm font-bold">{skill.name}</p>
                    <p className="text-[10px] text-black/40">{skill.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Sidebar Stack */}
          <div className="space-y-8 md:col-span-4">
            <div className="bg-primary rounded-[40px] premium-shadow flex h-1/2 min-h-[220px] flex-col justify-between p-10 text-white">
              <span
                className="material-symbols-outlined text-secondary text-4xl"
                aria-hidden="true"
              >
                {darkCluster.icon}
              </span>
              <div>
                <h4 className="mb-4 text-xl font-bold tracking-tight">{darkCluster.title}</h4>
                <p className="text-sm leading-relaxed text-white/40">
                  {darkCluster.description}
                </p>
              </div>
            </div>
            <div className="bg-secondary rounded-[40px] premium-shadow flex h-1/2 min-h-[220px] flex-col justify-between p-10 text-white">
              <span className="material-symbols-outlined text-4xl text-white/50" aria-hidden="true">
                {emeraldCluster.icon}
              </span>
              <div>
                <h4 className="mb-4 text-xl font-bold tracking-tight">{emeraldCluster.title}</h4>
                <p className="text-sm leading-relaxed text-white/80">
                  {emeraldCluster.description}
                </p>
              </div>
            </div>
          </div>

          {/* Engineering Horizontal */}
          <div className="grid grid-cols-1 gap-8 md:col-span-12 md:grid-cols-3">
            {SKILL_ROWS.map((row) => (
              <div
                key={row.id}
                className="bg-surface-container border-outline-variant/10 rounded-[40px] border p-10"
              >
                <h5 className="text-secondary mb-6 text-[10px] font-semibold tracking-[0.2em] uppercase">
                  {row.label}
                </h5>
                <p className="text-xl leading-tight font-bold">{row.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
