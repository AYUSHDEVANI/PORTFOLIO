import { createRenderer, LAST_FRAME } from "./frames";
const clamp = (x: number) => Math.min(1, Math.max(0, x));
const ease = (x: number) => {
  const t = clamp(x);
  return t * t * (3 - 2 * t);
};
// First appearance, fully readable, start of exit, fully gone.
const cues = [
  [-30, -10, 25, 62],
  [52, 79, 108, 175],
  [165, 278, 306, 342],
  [332, 365, 376, 390],
  [382, 398, 426, 485],
  [475, 556, 590, 610],
];
export function mountScroll(
  root: HTMLDivElement,
  setAdvance: (target: string) => void,
) {
  const sections = Array.from(root.querySelectorAll("section"));
  const nav = root.querySelectorAll("header a:not(.logo)");
  const canvas = root.querySelector("canvas")!;
  const panel = root.querySelector<HTMLElement>(".plate")!;
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const scenes = sections.map((section) => {
    const copy = section.querySelector<HTMLElement>(".copy")!;
    const lines = Array.from(
      copy.querySelectorAll<HTMLElement>(
        ":scope > :not(dl), :scope > dl > div",
      ),
    );
    return { copy, lines };
  });
  let active = -2,
    lastPaint = 0;
  const stage = canvas.parentElement!;
  const header = root.querySelector("header")!;
  const footer = root.querySelector("footer")!;
  // The glass occupies 27.9% of the filmed width in the 16:9 source.
  // Interpolate its centre and scale together so both layers stay registered.
  let layout = { x: 0, y: 0, width: 0, dx: 0, dy: 0, zoom: 1 };
  const portrait = matchMedia("(max-width: 600px) and (orientation: portrait)");
  let camera: ReturnType<typeof phoneCamera> | undefined;
  // A small copy of the same frame extends the scene beneath the typography.
  // Create it only for phones and never decode a second sequence.
  let surround: CanvasRenderingContext2D | null = null;
  function paintSurround() {
    if (surround) surround.drawImage(canvas, 0, 0, 144, 81);
  }
  function place(frame: number) {
    lastPaint = frame;
    const focus = ease((frame - 325) / 35) * (1 - ease((frame - 380) / 35));
    canvas.style.setProperty("--edge", focus * 8 + "%");
    const shot = camera?.(frame);
    const width = shot?.width ?? layout.width * (1 + focus * (layout.zoom - 1));
    const scale = shot ? width / layout.width : 1 + focus * (layout.zoom - 1);
    const x = shot?.x ?? layout.x + layout.dx * focus;
    const y = shot?.y ?? layout.y + layout.dy * focus;
    canvas.style.transform = `translate3d(${x - width * 0.709}px,${y - (width * 0.457 * 9) / 16}px,0) scale(${scale})`;
    panel.style.left = x + "px";
    panel.style.top = y + "px";
    panel.style.width = width * 0.279 + "px";
    const visibility = ease((frame - 356) / 9) * (1 - ease((frame - 376) / 8));
    panel.style.opacity = String(visibility);
    panel.hidden = visibility === 0;
    panel.inert = visibility < 0.5;
  }
  function present(frame: number) {
    let peak = 0,
      index = -1;
    scenes.forEach(({ copy, lines }, i) => {
      const [start, inEnd, outStart, end] = cues[i];
      const entrance = clamp((frame - start) / (inEnd - start)),
        exit = clamp((frame - outStart) / (end - outStart));
      const amount = motion.matches
        ? Number(entrance > 0.5 && exit < 0.5)
        : ease(entrance) * (1 - ease(exit));
      if (amount > peak) {
        index = i;
        peak = amount;
      }
      if (!amount && copy.hidden) return;
      copy.hidden = amount === 0;
      copy.style.pointerEvents = amount > 0.35 ? "auto" : "none";
      if (!amount) return;
      lines.forEach((line, j) => {
        const delay = (0.35 * j) / Math.max(1, lines.length - 1);
        const into = motion.matches ? 1 : ease((entrance - delay) / 0.65);
        const out = motion.matches ? 0 : ease((exit - delay) / 0.65);
        line.style.opacity = String(into * (1 - out));
        line.style.transform =
          "translate3d(0," + ((1 - into) * 36 - out * 24) + "px,0)";
      });
    });
    if (frame > 24) root.dataset.entered = "true";
    if (index !== active) {
      active = index;
      nav.forEach((link, i) => {
        if (i === index) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
      root.dataset.scene = sections[index]?.id ?? "transition";
    }
    root.style.setProperty("--shade", String(0.28 + 0.72 * peak));
    root.style.setProperty("--progress", String(frame / LAST_FRAME));
    paintSurround();
    place(frame);
  }
  const renderer = createRenderer(canvas, present);
  present(0);
  let stops: number[][] = [],
    anchors: number[] = [];
  let lastY = scrollY,
    raf = 0,
    position = -1,
    velocity = 0,
    previous = 0,
    destination = "";
  function wake() {
    if (!raf) raf = requestAnimationFrame(update);
  }
  function measure() {
    const height = document.documentElement.clientHeight;
    const old = anchors;
    anchors = sections.map((section) => section.offsetTop);
    const [home, about, skills, projects, experience, contact] = anchors;
    const hold = (i: number) =>
      anchors[i] + Math.max(0, sections[i].offsetHeight - height);
    stops = [
      [home, 0],
      [hold(0), 25],
      [about, 79],
      [hold(1), 108],
      [skills, 278],
      [hold(2), 306],
      [projects, 365],
      [hold(3), 376],
      [experience, 398],
      [hold(4), 426],
      [contact, 575],
    ];
    // Preserve position within the scene when svh changes on rotation.
    if (old.length && old[1] !== anchors[1]) {
      const i = Math.max(
        1,
        old.findIndex((value) => value > lastY),
      );
      const next =
        lastY >= old[old.length - 1]
          ? contact
          : anchors[i - 1] +
            ((lastY - old[i - 1]) / (old[i] - old[i - 1])) *
              (anchors[i] - anchors[i - 1]);
      lastY = next;
      window.scrollTo({ top: next, behavior: "instant" });
    }
    const w = stage.clientWidth;
    const stacked =
      getComputedStyle(root).getPropertyValue("--stacked").trim() === "1";
    const top = header.getBoundingClientRect().bottom;
    const bottom = stacked
      ? parseFloat(getComputedStyle(scenes[3].copy).top)
      : footer.getBoundingClientRect().top;
    const filmHeight = stage.clientHeight;
    const width = Math.max(
      w,
      ((stacked ? filmHeight * 0.46 : filmHeight) * 16) / 9,
    );
    const x = (w - width) * (stacked ? 0.6 : 0.5) + width * 0.709;
    const y =
      (stacked ? filmHeight * 0.285 : filmHeight * 0.5) -
      (width * 0.043 * 9) / 16;
    if (portrait.matches) {
      camera = phoneCamera(w, filmHeight, top, bottom);
      if (!surround) {
        const layer = document.createElement("canvas");
        layer.className = "surround";
        layer.width = 144;
        layer.height = 81;
        surround = layer.getContext("2d", { alpha: false });
        if (surround) stage.append(layer);
      }
      paintSurround();
    } else {
      camera = undefined;
      surround?.canvas.remove();
      surround = null;
    }
    const targetWidth = Math.min(
      width * 0.279,
      w * (stacked ? 0.76 : 0.39),
      (bottom - top) * 0.72,
    );
    const targetX = stacked
      ? w / 2
      : Math.min(w * 0.96 - targetWidth / 2, Math.max(w * 0.74, x));
    layout = {
      x,
      y,
      width,
      dx: targetX - x,
      dy: (top + bottom) / 2 - y,
      zoom: targetWidth / (width * 0.279),
    };
    canvas.style.width = width + "px";
    canvas.style.height = (width * 9) / 16 + "px";
    place(lastPaint);
    wake();
  }
  function update(now: number) {
    raf = 0;
    const y = Math.max(0, scrollY);
    lastY = y;
    const dest =
      "#" + (sections[anchors.findIndex((a) => a > y + 5)]?.id ?? "home");
    if (dest !== destination) {
      destination = dest;
      setAdvance(dest);
    }
    let step = 1;
    while (step < stops.length - 1 && y > stops[step][0]) step++;
    const [p, u] = stops[step - 1],
      [q, v] = stops[step];
    const t = clamp((y - p) / Math.max(1, q - p));
    const goal = u + (v - u) * (motion.matches ? Math.round(t) : t);
    const dt = Math.max(0.001, Math.min((now - previous) / 1000, 0.04));
    previous = now;
    if (position < 0 || motion.matches) {
      position = goal;
      velocity = 0;
    } else {
      // Analytic critically damped spring, independent of display refresh rate.
      const omega = 18 + Math.min(12, Math.abs(goal - position) * 0.15);
      const decay = Math.exp(-omega * dt),
        delta = position - goal;
      if (velocity * delta > 0) velocity = 0;
      const slope = velocity + omega * delta;
      position = goal + (delta + slope * dt) * decay;
      velocity = (velocity - omega * slope * dt) * decay;
      if (Math.abs(goal - position) < 0.08 || (position - goal) * delta <= 0) {
        position = goal;
        velocity = 0;
      } else wake();
    }
    renderer.draw(Math.round(position), motion.matches);
  }
  function focus(e: FocusEvent) {
    const section = (e.target as Element).closest("section");
    if (section && section.id !== root.dataset.scene)
      section.scrollIntoView({ behavior: "instant" });
  }
  const sizes = new ResizeObserver(measure);
  sections.forEach((section) => sizes.observe(section));
  root.addEventListener("focusin", focus);
  addEventListener("scroll", wake, { passive: true });
  addEventListener("resize", measure);
  motion.addEventListener("change", wake);
  measure();
  return () => {
    root.removeEventListener("focusin", focus);
    removeEventListener("scroll", wake);
    removeEventListener("resize", measure);
    motion.removeEventListener("change", wake);
    sizes.disconnect();
    cancelAnimationFrame(raf);
    surround?.canvas.remove();
    renderer.dispose();
  };
}

// Each shot marks a source point (normalized x/y), its vertical position
// on the phone, and the rendered width of the original 16:9 composition.
function phoneCamera(w: number, h: number, top: number, bottom: number) {
  const wide = Math.max(w, Math.min(w * 2.56, h * 1.29));
  const cover = (h * 16) / 9;
  const gallery = Math.min(w * 0.76, (bottom - top) * 0.68) / 0.279;
  const shots = [
    [0, 0.614, 0.51, 0.276, wide],
    [26, 0.606, 0.49, 0.268, wide * 1.04],
    [65, 0.535, 0.43, 0.27, cover * 0.86],
    [90, 0.465, 0.42, 0.275, cover * 0.93],
    [128, 0.495, 0.4, 0.28, cover],
    [172, 0.445, 0.44, 0.36, cover * 1.06],
    [221, 0.5, 0.54, 0.39, cover * 1.12],
    [252, 0.51, 0.51, 0.35, cover],
    [278, 0.5, 0.505, 0.248, cover * 0.96],
    [315, 0.61, 0.48, 0.29, cover * 1.06],
    [358, 0.709, 0.457, (top + bottom) / 2 / h, gallery],
    [378, 0.709, 0.457, (top + bottom) / 2 / h, gallery],
    [399, 0.622, 0.51, 0.29, cover * 0.92],
    [435, 0.58, 0.49, 0.32, cover * 1.08],
    [487, 0.495, 0.49, 0.38, cover],
    [519, 0.543, 0.49, 0.31, wide * 1.14],
    [558, 0.603, 0.49, 0.265, wide * 0.96],
    [575, 0.616, 0.49, 0.27, wide * 0.93],
  ];
  return (frame: number) => {
    let i = 1;
    while (i < shots.length - 1 && frame > shots[i][0]) i++;
    const a = shots[i - 1],
      b = shots[i];
    const t = ease((frame - a[0]) / (b[0] - a[0]));
    const mix = (k: number) => a[k] + (b[k] - a[k]) * t;
    const width = mix(4);
    // Express each crop in the glass panel's coordinates to keep the
    // interactive project screenshot registered throughout the approach.
    return {
      width,
      x: w / 2 + (0.709 - mix(1)) * width,
      y: h * mix(3) + ((0.457 - mix(2)) * width * 9) / 16,
    };
  };
}
