"use client";
import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { createRenderer, LAST_FRAME } from "../../components/frames";
import styles from "./player.module.css";

const chapters = [
  "Midnight",
  "Closer",
  "The reveal",
  "The processor",
  "Inside the chip",
  "Selected work",
  "The return",
  "Reassembly",
  "Sunrise",
];
const clamp = (n: number) => Math.min(LAST_FRAME, Math.max(0, n));
const lengthPx = () =>
  Math.max(1, document.documentElement.scrollHeight - innerHeight);

export default function FilmPlayer() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [frame, setFrame] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [menu, setMenu] = useState(false);
  const controls = useRef({ toggle: () => {}, seek: (_n: number) => {} });
  const active = Math.min(8, Math.max(0, Math.floor((frame - 4) / 63)));
  useEffect(() => {
    const renderer = createRenderer(canvas.current!, setFrame);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let current = clamp((scrollY / lengthPx()) * LAST_FRAME),
      running = false,
      origin = 0,
      previous = 0,
      raf = 0;
    function show(n: number) {
      const value = Math.round(n);
      renderer.draw(value, reduced.matches);
    }
    function pause() {
      running = false;
      setPlaying(false);
    }
    function seek(n: number) {
      pause();
      current = clamp(n);
      scrollTo({
        top: (current / LAST_FRAME) * lengthPx(),
        behavior: "instant",
      });
      show(current);
    }
    function toggle() {
      if (running) return pause();
      if (current >= LAST_FRAME - 1) seek(0);
      origin = performance.now() - current / 0.024;
      running = true;
      setPlaying(true);
      wake();
    }
    function wake() {
      if (!raf) raf = requestAnimationFrame(update);
    }
    function update(now: number) {
      raf = 0;
      const dt = Math.min(now - previous, 65);
      previous = now;
      if (running) {
        current = clamp((now - origin) * 0.024);
        scrollTo({
          top: (current / LAST_FRAME) * lengthPx(),
          behavior: "instant",
        });
        if (current === LAST_FRAME) pause();
        else wake();
      } else {
        const target = clamp((scrollY / lengthPx()) * LAST_FRAME);
        current +=
          (target - current) * (reduced.matches ? 1 : 1 - Math.exp(-dt / 60));
        if (Math.abs(target - current) > 0.05) wake();
        else current = target;
      }
      show(current);
    }
    function resize() {
      if (!running)
        scrollTo({
          top: (current / LAST_FRAME) * lengthPx(),
          behavior: "instant",
        });
      wake();
    }
    function keyboard(e: KeyboardEvent) {
      if (e.key === "Escape") setMenu(false);
      if ((e.target as Element).matches("input,button,a")) return;
      if (e.code === "Space") {
        e.preventDefault();
        toggle();
      } else if (e.key === "ArrowLeft" || e.key === "ArrowRight")
        seek(Math.round(current) + (e.key === "ArrowRight" ? 1 : -1));
      else pause();
    }
    function pointer(e: PointerEvent) {
      if (!(e.target as Element).closest("[data-toggle]")) pause();
      if (!(e.target as Element).closest("[data-menu]")) setMenu(false);
    }
    controls.current = { toggle, seek };
    addEventListener("scroll", wake, { passive: true });
    addEventListener("resize", resize);
    addEventListener("wheel", pause, { passive: true });
    addEventListener("pointerdown", pointer);
    addEventListener("keydown", keyboard);
    document.addEventListener("visibilitychange", pause);
    wake();
    return () => {
      cancelAnimationFrame(raf);
      renderer.dispose();
      removeEventListener("scroll", wake);
      removeEventListener("resize", resize);
      removeEventListener("wheel", pause);
      removeEventListener("pointerdown", pointer);
      removeEventListener("keydown", keyboard);
      document.removeEventListener("visibilitychange", pause);
    };
  }, []);
  return (
    <main className={styles.film}>
      <canvas
        ref={canvas}
        width="1280"
        height="720"
        aria-label="Journey through a laptop processor and back to the studio"
      />
      <div className={styles.shade} />
      <div className={styles.bar}>
        <Link href="/">← Portfolio</Link>
        <button
          data-menu
          aria-expanded={menu}
          onClick={() => {
            setMenu(!menu);
          }}
        >
          Chapters ☰
        </button>
        {menu && (
          <div className={styles.menu} data-menu>
            {chapters.map((title, i) => (
              <button
                key={i}
                aria-current={active === i}
                onClick={() => {
                  controls.current.seek(i ? i * 63 + 10 : 0);
                  setMenu(false);
                }}
              >
                0{i + 1}　{title}
              </button>
            ))}
          </div>
        )}
      </div>
      <div
        className={styles.intro}
        style={{ opacity: Math.max(0, Math.min(1, (44 - frame) / 25)) }}
      >
        <h1>
          Inside the
          <br />
          Machine<span>.</span>
        </h1>
        <div>↓ Scroll to explore</div>
      </div>
      <div className={styles.controls}>
        <button
          data-toggle
          aria-label={playing ? "Pause film" : "Play film"}
          onClick={() => controls.current.toggle()}
        >
          {playing ? "Ⅱ" : "▶"}
        </button>
        <span>
          0{active + 1}　{chapters[active]}
        </span>
        <time>
          00:
          {String(frame === LAST_FRAME ? 24 : Math.floor(frame / 24)).padStart(
            2,
            "0",
          )}{" "}
          / 00:24
        </time>
        <input
          type="range"
          aria-label="Film position"
          min={0}
          max={LAST_FRAME}
          value={frame}
          onChange={(e) => controls.current.seek(Number(e.target.value))}
        />
      </div>
    </main>
  );
}
