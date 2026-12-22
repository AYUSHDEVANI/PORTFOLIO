"use client";
import { createContext, useContext, useState, useEffect, useRef } from "react";
import { AskAyush } from "./ask-ayush";
import Link from "next/link";
import { projects } from "./projects";
import { CaseStudy } from "./case-study";
import { ProjectScreen } from "./project-screen";
import Image from "next/image";
import { mountInteractions } from "./interactions";
import { mountScroll } from "./scroll";

const sectionStops = [
  { id: "home", label: "Home", pos: 0 },
  { id: "about", label: "About", pos: 79 / 575 },
  { id: "skills", label: "Skills", pos: 278 / 575 },
  { id: "projects", label: "Projects", pos: 365 / 575 },
  { id: "experience", label: "Experience", pos: 398 / 575 },
  { id: "contact", label: "Contact", pos: 1 },
] as const;

export const Gallery = createContext({
  card: 0,
  change: (_delta: number) => {},
  select: (_index: number) => {},
});
export function Portfolio({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [advance, setAdvance] = useState("#about");
  const [card, setCard] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => mountInteractions(root.current!), []);
  useEffect(() => mountScroll(root.current!, setAdvance), []);
  useEffect(() => {
    if (!open) return;
    const menu = document.getElementById("menu");
    root.current
      ?.querySelector<HTMLElement>("nav a[aria-current], nav a:first-child")
      ?.focus({ preventScroll: true });
    function close(e: MouseEvent | KeyboardEvent) {
      if (e instanceof KeyboardEvent && e.key === "Escape")
        menu?.focus({ preventScroll: true });
      if (
        e instanceof KeyboardEvent
          ? e.key === "Escape"
          : !(e.target as Element).closest("#menu")
      )
        setOpen(false);
    }
    document.addEventListener("click", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("click", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);
  function change(delta: number) {
    setCard((n) => (n + delta + projects.length) % projects.length);
  }
  function select(index: number) {
    setCard(((index % projects.length) + projects.length) % projects.length);
  }
  return (
    <div ref={root} className="portfolio">
      <div className="stage" aria-hidden="true">
        <canvas width="1280" height="720"></canvas>
      </div>
      <ProjectScreen card={card} change={change} />
      <header>
        <a href="#home" className="logo" aria-label="Ayush Devani home">
          <Image
            src="/ayush-devani.svg"
            width={66}
            height={38}
            alt="Ayush Devani"
            unoptimized
          />
        </a>
        <nav id="links" className={open ? "open" : ""} aria-label="Portfolio">
          {sectionStops.slice(0, -1).map(({ id, label }) => (
            <a key={id} href={`#${id}`}>
              {label}
            </a>
          ))}
        </nav>
        <a href="#contact" className="contact">
          Contact <span>↗</span>
        </a>
        <button
          id="menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          aria-controls="links"
        >
          {open ? "Close" : "Menu"}
        </button>
      </header>
      <Gallery.Provider value={{ card, change, select }}>
        {children}
      </Gallery.Provider>
      <footer>
        <a id="advance" href={advance}>
          <span>{advance === "#home" ? "↑" : "↓"}</span>{" "}
          <b className="advance-label">
            {advance === "#home" ? "Back to top" : "Scroll to explore"}
          </b>
        </a>
        <div className="track" role="navigation" aria-label="Section progress">
          <div className="track-fill"></div>
          {sectionStops.map(({ id, label, pos }) => (
            <a
              key={id}
              href={`#${id}`}
              className="track-dot"
              data-target={id}
              style={{ left: `${pos * 100}%` }}
              aria-label={`Jump to ${label}`}
              title={label}
            />
          ))}
        </div>
        <AskAyush select={select} />
        <Link
          prefetch={false}
          href="/film"
          aria-label="Open the 24 second interactive film"
        >
          <svg width="14" height="14" viewBox="0 0 16 16">
            <path fill="currentColor" d="M3 1 15 8 3 15Z" />
          </svg>
          Play film <small>00:24</small>
        </Link>
      </footer>
    </div>
  );
}

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable; mailto link remains available.
    }
  }
  return (
    <button
      type="button"
      className="copy-email"
      onClick={copy}
      aria-live="polite"
    >
      {copied ? "Copied ✓" : "Copy email"}
    </button>
  );
}

export function Projects() {
  const { card, change, select } = useContext(Gallery);

  const touchStart = useRef<{ x: number; y: number } | null>(null);
  function onKeyDown(e: React.KeyboardEvent) {
    if ((e.target as HTMLElement).closest("dialog")) return;
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const delta = e.key === "ArrowLeft" ? -1 : 1;
    change(delta);
    if ((e.target as HTMLElement).matches('[role="tab"]'))
      e.currentTarget
        .querySelectorAll<HTMLButtonElement>('[role="tab"]')
        [(card + delta + projects.length) % projects.length].focus({
          preventScroll: true,
        });
  }
  function onTouchStart(e: React.TouchEvent) {
    if ((e.target as HTMLElement).closest("dialog")) return;
    const point = e.touches[0];
    touchStart.current =
      e.touches.length === 1 ? { x: point.clientX, y: point.clientY } : null;
  }
  function onTouchEnd(e: React.TouchEvent) {
    const start = touchStart.current;
    touchStart.current = null;
    const point = e.changedTouches[0];
    if (!start || !point) return;
    const dx = point.clientX - start.x,
      dy = point.clientY - start.y;
    if (Math.abs(dx) > Math.max(44, Math.abs(dy) * 1.6))
      change(dx < 0 ? 1 : -1);
  }
  return (
    <section
      id="projects"
      onKeyDown={onKeyDown}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="copy">
        <div className="kicker">03 &nbsp; Selected projects</div>
        <div aria-live="polite" aria-atomic="true" id="project">
          {projects.map(([title, description, stack], i) => (
            <div key={title} className="project-body" aria-hidden={card !== i}>
              <h2>
                {title}
                <span>.</span>
              </h2>
              <p>{description}</p>
              <div className="stack">
                {stack.split(" · ").map((tool) => (
                  <span key={tool}>{tool}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="actions">
          <CaseStudy key={card} card={card} />
          <div className="arrows">
            <button aria-label="Previous project" onClick={() => change(-1)}>
              ←
            </button>
            <div className="project-dots" role="tablist" aria-label="Projects">
              {projects.map(([name], i) => (
                <button
                  key={name}
                  role="tab"
                  aria-selected={card === i}
                  aria-label={`Project ${i + 1}: ${name}`}
                  title={name}
                  onClick={() => select(i)}
                />
              ))}
            </div>
            <output>
              0{card + 1} / 0{projects.length}
            </output>
            <button aria-label="Next project" onClick={() => change(1)}>
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
