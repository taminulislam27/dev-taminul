"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type Phase = "hold" | "delete" | "gap" | "type";

type TypewriterProps = {
  /** First phrase is the stable SSR/no-JS text; the rest rotate after it. */
  phrases: readonly string[];
  /** Delay before the first deletion, so the entrance animation can settle. */
  startDelayMs?: number;
  holdMs?: number;
  typeMs?: number;
  deleteMs?: number;
  className?: string;
};

/**
 * Rotating typewriter for the hero designation line. Server-renders the full
 * first phrase, then cycles hold -> delete -> type. Pauses off-screen and in
 * hidden tabs. The animated text is aria-hidden with a stable sr-only phrase;
 * reduced-motion visitors get the static first phrase and no caret.
 */
export function Typewriter({
  phrases,
  startDelayMs = 650,
  holdMs = 2200,
  typeMs = 52,
  deleteMs = 26,
  className,
}: TypewriterProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { amount: 0.5 });
  const [tabVisible, setTabVisible] = useState(true);
  const [started, setStarted] = useState(false);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charCount, setCharCount] = useState(phrases[0]?.length ?? 0);
  const [phase, setPhase] = useState<Phase>("hold");

  useEffect(() => {
    const onVisibility = () => setTabVisible(!document.hidden);
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const paused = reduce || !inView || !tabVisible || phrases.length === 0;

  useEffect(() => {
    if (paused) return;

    let timer: ReturnType<typeof setTimeout>;
    if (!started) {
      timer = setTimeout(() => setStarted(true), startDelayMs);
    } else if (phase === "hold") {
      timer = setTimeout(() => setPhase("delete"), holdMs);
    } else if (phase === "delete") {
      timer = setTimeout(() => {
        if (charCount > 0) {
          setCharCount((c) => c - 1);
        } else {
          setPhraseIndex((i) => (i + 1) % phrases.length);
          setPhase("gap");
        }
      }, deleteMs);
    } else if (phase === "gap") {
      timer = setTimeout(() => setPhase("type"), 250);
    } else {
      timer = setTimeout(() => {
        const length = phrases[phraseIndex]?.length ?? 0;
        if (charCount < length) {
          setCharCount((c) => c + 1);
        } else {
          setPhase("hold");
        }
      }, typeMs);
    }
    return () => clearTimeout(timer);
  }, [paused, started, phase, charCount, phraseIndex, phrases, startDelayMs, holdMs, typeMs, deleteMs]);

  if (phrases.length === 0) return null;
  if (reduce) return <span className={className}>{phrases[0]}</span>;

  const text = (phrases[phraseIndex] ?? "").slice(0, charCount);
  const caretBlinking = phase === "hold" || phase === "gap";

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{phrases[0]}</span>
      <span aria-hidden="true">
        {text}
        <span
          aria-hidden
          className={cn(
            "ml-1 inline-block h-[0.95em] w-[0.5em] translate-y-[0.14em] bg-accent",
            caretBlinking && "caret-blink",
          )}
        />
      </span>
    </span>
  );
}
