"use client";
import { createPortal } from "react-dom";
import { useEffect, useRef, useState } from "react";
import { answer, starters, type Reply } from "./answers";
import styles from "./ask.module.css";

function Spark() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M10 2C11 10 12 11 20 12 12 13 11 14 10 22 9 14 8 13 0 12 8 11 9 10 10 2ZM19 0Q19.5 4.5 24 5 19.5 5.5 19 10 18.5 5.5 14 5 18.5 4.5 19 0Z" />
    </svg>
  );
}
type Turn = { question: string; reply: Reply };
export function AskAyush({ select }: { select: (i: number) => void }) {
  const [mounted, setMounted] = useState(false);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [draft, setDraft] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const latest = turns.at(-1);
  useEffect(() => setMounted(true), []);
  useEffect(() => {
    const viewport = window.visualViewport;
    const panel = dialog.current;
    if (!viewport || !panel) return;
    function resize() {
      if (!viewport || !panel || viewport.scale !== 1) return;
      panel.style.setProperty("--chat-height", viewport.height + "px");
      panel.style.setProperty(
        "--keyboard",
        Math.max(0, window.innerHeight - viewport.offsetTop - viewport.height) +
          "px",
      );
    }
    resize();
    viewport.addEventListener("resize", resize);
    viewport.addEventListener("scroll", resize);
    return () => {
      viewport.removeEventListener("resize", resize);
      viewport.removeEventListener("scroll", resize);
    };
  }, [mounted]);
  useEffect(() => {
    const box = log.current;
    if (box)
      box.scrollTop =
        box.lastElementChild instanceof HTMLElement
          ? box.lastElementChild.offsetTop
          : 0;
  }, [turns]);
  function ask(raw: string) {
    const question = raw.trim();
    if (!question) return;
    const reply = answer(question, latest?.reply.topic);
    setTurns((prev) => [...prev.slice(-19), { question, reply }]);
    setDraft("");
    if (matchMedia("(pointer:fine)").matches) field.current?.focus();
    else field.current?.blur();
  }
  return (
    <>
      <button
        className={styles.launch}
        aria-haspopup="dialog"
        onClick={() => {
          dialog.current?.showModal();
          if (matchMedia("(pointer:fine)").matches) field.current?.focus();
        }}
      >
        <Spark />
        Ask Ayush
      </button>
      {mounted &&
        createPortal(
          <dialog
            ref={dialog}
            className={styles.panel}
            aria-labelledby="ask-title"
            onClick={(e) => {
              if (e.target === dialog.current) dialog.current.close();
            }}
          >
            <div className={styles.shell}>
              <div className={styles.top}>
                <div className={styles.mark}>
                  <Spark />
                </div>
                <div>
                  <h2 id="ask-title">Ask Ayush</h2>
                  <span>Portfolio assistant</span>
                </div>
                <button
                  disabled={!latest && !draft}
                  onClick={() => {
                    setDraft("");
                    setTurns([]);
                  }}
                >
                  Clear
                </button>
                <button
                  className={styles.close}
                  aria-label="Close assistant"
                  onClick={() => dialog.current?.close()}
                >
                  ×
                </button>
              </div>
              <div
                className={styles.log}
                ref={log}
                role="log"
                aria-label="Conversation"
              >
                {!latest && (
                  <div className={styles.intro}>
                    <div className={styles.eyebrow}>
                      Ayush Devani / AI &amp; ML
                    </div>
                    <h3>
                      What would you
                      <br />
                      like to <em>know?</em>
                    </h3>
                    <p>
                      Ask about Ayush’s projects, technical decisions,
                      experience or education.
                    </p>
                  </div>
                )}
                {turns.map(({ question, reply }, i) => (
                  <div className={styles.turn} key={i}>
                    <div className={styles.question}>{question}</div>
                    <div className={styles.answer}>
                      <Spark />
                      <div>{reply.text}</div>
                    </div>
                    <div className={styles.links}>
                      {reply.sources.map(({ href, label, card }) => {
                        const external = href.startsWith("https:");
                        const pdf = href.endsWith(".pdf");
                        return (
                          <a
                            key={label}
                            href={href}
                            target={external ? "_blank" : undefined}
                            rel={external ? "noopener" : undefined}
                            download={pdf || undefined}
                            onClick={() => {
                              if (href.startsWith("#")) {
                                if (card !== undefined) select(card);
                                dialog.current?.close();
                              }
                            }}
                          >
                            {label} {pdf ? "↓" : "↗"}
                          </a>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
              <div className={styles.bottom}>
                <div className={styles.prompts} data-start={!latest}>
                  {(latest?.reply.suggestions ?? starters).map((q) => (
                    <button key={q} onClick={() => ask(q)}>
                      {q} <span aria-hidden="true">↗</span>
                    </button>
                  ))}
                </div>
                <form
                  className={styles.form}
                  onSubmit={(e) => {
                    e.preventDefault();
                    ask(draft);
                  }}
                >
                  <input
                    aria-label="Ask a question"
                    value={draft}
                    maxLength={400}
                    autoComplete="off"
                    placeholder="Ask about Ayush…"
                    ref={field}
                    onChange={(e) => setDraft(e.target.value)}
                  />
                  <button disabled={!draft.trim()} aria-label="Send question">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      fill="none"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 20V4M5 11l7-7 7 7" />
                    </svg>
                  </button>
                </form>
                <div className={styles.note}>
                  Answers from the portfolio and résumé · Runs on this device
                </div>
              </div>
            </div>
          </dialog>,
          document.body,
        )}
    </>
  );
}
