"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { projects } from "./projects";

export const previews = [
  [
    {
      src: "industrifix",
      alt: "IndustriFix AI machine analysis workspace with an image uploader and issue description",
    },
  ],
  [
    { src: "clarity", alt: "Clarity Notes meeting audio uploader" },
    {
      src: "clarity-dashboard",
      alt: "Clarity Notes meeting insights dashboard",
    },
  ],
  [
    {
      src: "support",
      alt: "AI Support Agent showing a sample shipping conversation",
    },
  ],
  [
    {
      src: "pikrs",
      alt: "PIKRS Orchestrator API documentation showing its health, profile and intelligence endpoints",
    },
  ],
];
export function ProjectScreen({
  card,
  change,
}: {
  card: number;
  change: (delta: number) => void;
}) {
  // Warm the whole gallery during the approach so switching stays instant.
  const [loadImages, setLoadImages] = useState(false);
  useEffect(() => {
    function warm() {
      setLoadImages(true);
    }
    if (window.scrollY || location.hash === "#projects") return warm();
    window.addEventListener("scroll", warm, { once: true, passive: true });
    return () => window.removeEventListener("scroll", warm);
  }, []);
  const viewer = useRef<HTMLDialogElement>(null);
  const touch = useRef<number | null>(null);
  const title = projects[card][0];
  return (
    <>
      <button
        className="plate"
        type="button"
        aria-label={"Enlarge " + title + " screenshot"}
        aria-haspopup="dialog"
        onPointerDown={(e) => {
          touch.current = e.clientX;
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerCancel={() => {
          touch.current = null;
        }}
        onClick={(e) => {
          const dx = touch.current === null ? 0 : e.clientX - touch.current;
          touch.current = null;
          if (e.detail && Math.abs(dx) > 36) change(dx < 0 ? 1 : -1);
          else viewer.current?.showModal();
        }}
      >
        <span className="glass">
          {loadImages &&
            previews.map((images, i) => (
              <span
                key={i}
                aria-hidden="true"
                className="screen-shot"
                data-selected={i === card}
              >
                {images.map((image) => (
                  <span key={image.src}>
                    <Image
                      fill
                      unoptimized
                      loading="eager"
                      fetchPriority={i === card ? "auto" : "low"}
                      src={"/projects/" + image.src + ".png"}
                      alt=""
                    />
                  </span>
                ))}
              </span>
            ))}
          <span className="expand" aria-hidden="true">
            ↗
          </span>
        </span>
      </button>
      <dialog
        className="viewer"
        ref={viewer}
        aria-label={title + " screenshots"}
        onClick={(e) => {
          if (e.target === viewer.current) viewer.current.close();
        }}
      >
        <div className="viewer-bar">
          <strong>{title}</strong>
          <button
            type="button"
            aria-label="Close screenshot"
            onClick={() => viewer.current?.close()}
          >
            ×
          </button>
        </div>
        <div className="viewer-images">
          {loadImages &&
            previews[card].map(({ src, alt }) => (
              <a
                href={"/projects/" + src + ".png"}
                key={src}
                target="_blank"
                rel="noopener"
                aria-label={alt + " — open original"}
              >
                <Image
                  src={"/projects/" + src + ".png"}
                  width={
                    src === "clarity-dashboard"
                      ? 1551
                      : src === "clarity"
                        ? 1506
                        : 920
                  }
                  height={
                    src === "clarity-dashboard"
                      ? 927
                      : src === "clarity"
                        ? 925
                        : 1110
                  }
                  unoptimized
                  alt={alt}
                />
              </a>
            ))}
        </div>
      </dialog>
    </>
  );
}
