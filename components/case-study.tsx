"use client";

import { useRef, useState } from "react";
import { projects } from "./projects";
import { studies } from "./studies";
import { previews } from "./project-screen";
import styles from "./study.module.css";

export function CaseStudy({ card }: { card: number }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [reading, setReading] = useState(false);
  const [title, , , repo] = projects[card];
  return (
    <>
      <button
        className={"cta " + styles.launch}
        aria-haspopup="dialog"
        onClick={() => {
          setReading(true);
          dialog.current?.showModal();
          dialog.current?.scrollTo(0, 0);
        }}
      >
        Case study <span aria-hidden="true">↗</span>
      </button>
      <dialog
        ref={dialog}
        className={styles.study}
        aria-labelledby="study-title"
        onClose={() => setReading(false)}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div>
          <div className={styles.bar}>
            <span>
              Case study &nbsp; 0{card + 1} / 0{projects.length}
            </span>
            <a
              href={"https://github.com/AYUSHDEVANI/" + repo}
              target="_blank"
              rel="noopener"
            >
              View code ↗
            </a>
            <button
              aria-label="Close case study"
              onClick={() => dialog.current?.close()}
            >
              ×
            </button>
          </div>
          {reading && (
            <article className={styles.content}>
              <div className={styles.label}>{studies[title].field}</div>
              <h2 id="study-title">
                {title}
                <em>.</em>
              </h2>
              <h3 className={styles.question}>{studies[title].question}</h3>
              <div className={styles.columns}>
                <div>
                  <h4>The problem</h4>
                  <p>{studies[title].challenge}</p>
                </div>
                <div>
                  <h4>What I built</h4>
                  <p>{studies[title].approach}</p>
                </div>
              </div>
              <Architecture title={title} />
              <div className={styles.columns}>
                <div>
                  <h4>What changed</h4>
                  <p>{studies[title].outcome}</p>
                </div>
                <div>
                  <h4>Trade-offs</h4>
                  <p>{studies[title].tradeoff}</p>
                </div>
              </div>
              <div className={styles.links}>
                {previews[card].map(({ src, alt }, i) => (
                  <a
                    key={src}
                    aria-label={alt + " — open screenshot"}
                    href={"/projects/" + src + ".png"}
                    target="_blank"
                    rel="noopener"
                  >
                    {card === 1
                      ? i
                        ? "Insights dashboard"
                        : "Meeting upload"
                      : "View screenshot"}{" "}
                    ↗
                  </a>
                ))}
                <button onClick={() => dialog.current?.close()}>
                  Back to gallery ↑
                </button>
              </div>
            </article>
          )}
        </div>
      </dialog>
    </>
  );
}

function Architecture({ title }: { title: keyof typeof studies }) {
  const study = studies[title];
  const [route, setRoute] = useState(0);
  const [selected, setSelected] = useState(0);
  const nodes = [...study.common, ...study.branches[route]];
  const [name, tool, detail, example] = nodes[selected];
  return (
    <div className={styles.arch}>
      <h3>System architecture</h3>
      <p>Choose a scenario, then select a step to follow the data.</p>
      <div className={styles.routes} role="group" aria-label="Scenario">
        {study.routes.map((label, index) => (
          <button
            key={label}
            aria-pressed={index === route}
            onClick={() => {
              if (index !== route) {
                setRoute(index);
                setSelected(study.common.length);
              }
            }}
          >
            {label}
          </button>
        ))}
      </div>
      <div className={styles.map}>
        <div
          role="group"
          aria-label="Architecture steps"
          className={styles.flow}
        >
          {nodes.map(([node], i) => (
            <button
              key={node}
              aria-pressed={i === selected}
              data-visited={i < selected}
              onClick={() => setSelected(i)}
            >
              <span>0{i + 1}</span>
              {node}
            </button>
          ))}
        </div>
        <div className={styles.inspector}>
          <div aria-live="polite" aria-atomic="true">
            <div key={name} className={styles.readout}>
              <div className={styles.label}>{tool}</div>
              <h4>{name}</h4>
              <p>{detail}</p>
              <blockquote>
                <b>Example</b>
                {example}
              </blockquote>
            </div>
          </div>
          <div className={styles.controls}>
            <button
              disabled={!selected}
              aria-label="Previous step"
              onClick={() => setSelected(selected - 1)}
            >
              ←
            </button>
            <span>
              {selected + 1} / {nodes.length}
            </span>
            <button
              aria-label={
                selected === nodes.length - 1
                  ? "Restart walkthrough"
                  : "Next step"
              }
              onClick={() => setSelected((selected + 1) % nodes.length)}
            >
              {selected === nodes.length - 1 ? "↺" : "→"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
