"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { EASE_OUT } from "./reveal";

function Str({ children }: { children: ReactNode }) {
  return <span className="hljs-string">{children}</span>;
}

function Prop({ children }: { children: ReactNode }) {
  return <span className="hljs-attr">{children}</span>;
}

type CodeLine = { indent: 0 | 1 | 2; content: ReactNode };

/**
 * "Profile as code" card replacing Quick Facts in the home About section.
 * Lines reveal one by one with a travelling caret the first time the card
 * scrolls into view; the footer status line is site.availability, so the
 * badge, footer, and this card always stay in sync. Server-renders fully
 * revealed (no-JS safe); reduced-motion visitors never see the sequence.
 * The visual code is aria-hidden — the sr-only list below carries the same
 * facts in plain language.
 */
export function CodeCard() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });

  const lines: CodeLine[] = [
    {
      indent: 0,
      content: (
        <>
          <span className="hljs-keyword">const</span> profile = {"{"}
        </>
      ),
    },
    {
      indent: 1,
      content: (
        <>
          <Prop>education</Prop>: <Str>{'"BSc CSE, 2024–2028"'}</Str>,
        </>
      ),
    },
    {
      indent: 1,
      content: (
        <>
          <Prop>university</Prop>: <Str>{'"University of Barishal"'}</Str>,
        </>
      ),
    },
    {
      indent: 1,
      content: (
        <>
          <Prop>focus</Prop>: <Str>{'"MERN & Next.js"'}</Str>,
        </>
      ),
    },
    {
      indent: 1,
      content: (
        <>
          <Prop>workingAt</Prop>: [<Str>{'"BU RADIO"'}</Str>, <Str>{'"TechWave"'}</Str>],
        </>
      ),
    },
    {
      indent: 1,
      content: (
        <>
          <Prop>openTo</Prop>: [<Str>{`"${site.openTo[0].toLowerCase()}"`}</Str>,{" "}
          <Str>{`"${site.openTo[1].toLowerCase()}"`}</Str>,
        </>
      ),
    },
    {
      indent: 2,
      content: (
        <>
          <Str>{`"${site.openTo[2].toLowerCase()}"`}</Str>],
        </>
      ),
    },
    { indent: 0, content: <>{"}; "}</> },
  ];

  // Starts fully revealed so SSR/no-JS shows the complete snippet; the
  // sequence only replays (from zero) once the card first scrolls into view.
  const [revealed, setRevealed] = useState(lines.length);

  useEffect(() => {
    if (!inView || reduce) return;
    setRevealed(0);
    let count = 0;
    const id = setInterval(() => {
      count += 1;
      setRevealed(count);
      if (count >= lines.length) clearInterval(id);
    }, 190);
    return () => clearInterval(id);
    // lines is rebuilt each render; its length is the only stable input needed.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduce]);

  const done = reduce || revealed >= lines.length;
  const caretLine = Math.min(Math.max(revealed - 1, 0), lines.length - 1);

  return (
    <figure ref={ref} aria-label="Profile summary, in code" className="overflow-hidden rounded-xl border border-border bg-card">
      <div className="flex items-center gap-2 border-b border-border bg-surface px-4 py-2.5">
        <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
        <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
        <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
        <span className="ml-1 font-mono text-xs text-muted-foreground">developer.ts</span>
        <span aria-hidden className="ml-auto font-mono text-[11px] text-muted-foreground">
          TypeScript
        </span>
      </div>

      <div className="overflow-x-auto px-4 py-4 sm:px-5">
        <pre aria-hidden="true" className="font-mono text-[12.5px] leading-6 text-foreground sm:text-[13px]">
          {lines.map((line, i) => {
            const visible = i < revealed;
            return (
              <motion.div
                key={i}
                data-code-line={visible ? true : undefined}
                initial={false}
                animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : 6 }}
                transition={{ duration: 0.3, ease: EASE_OUT }}
                className={cn(line.indent === 1 && "pl-4", line.indent === 2 && "pl-8")}
              >
                {line.content}
                {!reduce && visible && i === caretLine && (
                  <span
                    aria-hidden
                    className={cn(
                      "ml-1 inline-block h-[0.95em] w-[0.5em] translate-y-[0.14em] bg-accent",
                      done && "caret-blink",
                    )}
                  />
                )}
              </motion.div>
            );
          })}
        </pre>
      </div>

      <motion.div
        initial={false}
        animate={{ opacity: done ? 1 : 0 }}
        transition={{ duration: 0.4, ease: EASE_OUT }}
        className="flex items-center gap-2 border-t border-border px-4 py-3 text-xs sm:px-5"
      >
        <span aria-hidden className="h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
        <span className="font-medium">{site.availability}</span>
      </motion.div>

      <div className="sr-only">
        <h3>Quick facts</h3>
        <dl>
          <div>
            <dt>Education</dt>
            <dd>BSc in CSE, University of Barishal (2024–2028)</dd>
          </div>
          <div>
            <dt>Focus</dt>
            <dd>{"MERN stack & Next.js development"}</dd>
          </div>
          <div>
            <dt>Open to</dt>
            <dd>{site.openTo.join(" · ")}</dd>
          </div>
          <div>
            <dt>Working as</dt>
            <dd>Web Developer at BU RADIO · Web Developer Intern at TechWave</dd>
          </div>
        </dl>
      </div>
    </figure>
  );
}
