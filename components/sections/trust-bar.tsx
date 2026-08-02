import { TRUST_BAR_ITEMS } from "@/constants/site";

/**
 * "Strategic Collaboration" trust bar mirroring the Stitch design.
 */
export function TrustBar() {
  return (
    <section className="relative overflow-hidden py-24">
      <div className="max-w-container-max mx-auto px-margin-page">
        <div className="border-outline-variant/10 flex flex-col items-center justify-between gap-12 border-y py-12 md:flex-row">
          <p className="text-outline max-w-[150px] text-[9px] font-semibold tracking-[0.4em] uppercase">
            Strategic Collaboration
          </p>
          <div className="flex flex-wrap justify-center gap-12 opacity-30 md:gap-20">
            {TRUST_BAR_ITEMS.map((item) => (
              <div key={item.label} className="flex items-center gap-2">
                <span className="h-5 w-5 rounded-sm bg-black" aria-hidden="true" />
                <span className="text-sm font-bold tracking-tighter">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
