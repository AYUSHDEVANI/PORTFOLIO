/**
 * AI Architecture centerpiece from the Stitch design hero section.
 * Static SVG connector lines + pill nodes, mirroring design.html exactly.
 */
export function ArchDiagram() {
  return (
    <div className="relative flex h-full w-full max-w-2xl items-center justify-center">
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 600 500"
        aria-hidden="true"
      >
        <path className="arch-line" d="M50,250 C150,250 100,150 200,150" />
        <path className="arch-line" d="M200,150 L350,150" />
        <path className="arch-line" d="M350,150 C450,150 450,250 550,250" />
        <path className="arch-line" d="M200,150 C200,250 300,250 300,300" />
        <path className="arch-line" d="M300,300 L300,400" />
        <path className="arch-line" d="M300,400 C300,450 450,450 550,250" />
        <path className="arch-line" d="M350,150 C400,80 500,80 550,250" strokeDasharray="4 4" />
      </svg>

      <div className="arch-node absolute top-1/2 left-[20px] -translate-y-1/2">User Query</div>

      <div className="absolute top-[130px] left-[150px] flex flex-col gap-8">
        <div className="arch-node border-secondary/10 bg-surface shadow-lg">Vision Encoder</div>
        <div className="arch-node">Retriever</div>
      </div>

      <div className="glass-morphic border-secondary/20 absolute top-[130px] left-[280px] flex h-40 w-32 flex-col items-center justify-center gap-4 rounded-3xl">
        <span className="text-secondary text-[10px] font-semibold tracking-[0.1em]">
          LangGraph
        </span>
        <div className="bg-secondary/10 h-1 w-12 rounded-full" />
        <div className="arch-node text-[10px]">Memory</div>
      </div>

      <div className="arch-node absolute top-[380px] left-[260px] bg-primary text-white">
        Vector DB
      </div>

      <div className="absolute top-[130px] right-[80px] flex flex-col gap-4">
        <div className="arch-node shadow-secondary/20 border-none bg-secondary text-white shadow-xl">
          Reasoning Engine
        </div>
        <div className="arch-node">LLM / MoE</div>
      </div>

      <div className="arch-node absolute top-1/2 right-[20px] -translate-y-1/2 border-emerald-500/20 bg-white text-emerald-700">
        Safety Layer
      </div>
    </div>
  );
}
