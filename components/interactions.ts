export function mountInteractions(root: HTMLElement) {
  const media = matchMedia(
    "(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)",
  );
  const halo = document.createElement("div");
  halo.className = "pointer-halo";
  halo.setAttribute("aria-hidden", "true");
  root.append(halo);
  let active: HTMLElement | null = null;
  let x = 0,
    y = 0,
    raf = 0;
  function reset() {
    active?.style.removeProperty("translate");
    active = null;
    halo.style.opacity = "0";
    cancelAnimationFrame(raf);
    raf = 0;
  }
  function paint() {
    raf = 0;
    halo.style.transform = `translate3d(${x}px,${y}px,0)`;
    halo.style.opacity = "1";
    if (!active) return;
    const rect = active.getBoundingClientRect();
    const dx = (x - rect.left - rect.width / 2) * 0.075;
    const dy = (y - rect.top - rect.height / 2) * 0.15;
    active.style.translate = `${dx}px ${dy}px`;
  }
  function move(e: PointerEvent) {
    if (!media.matches || e.pointerType !== "mouse") return;
    const next = (e.target as Element).closest<HTMLElement>(
      ".cta,.contact,.hero-links a[target]",
    );
    if (next !== active) active?.style.removeProperty("translate");
    active = next;
    x = e.clientX;
    y = e.clientY;
    if (!raf) raf = requestAnimationFrame(paint);
  }
  root.addEventListener("pointermove", move);
  root.addEventListener("pointerleave", reset);
  media.addEventListener("change", reset);
  window.addEventListener("scroll", reset, { passive: true });
  return () => {
    reset();
    halo.remove();
    root.removeEventListener("pointermove", move);
    root.removeEventListener("pointerleave", reset);
    media.removeEventListener("change", reset);
    window.removeEventListener("scroll", reset);
  };
}
