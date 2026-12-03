"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { useI18n } from "./i18n";
import { renderPattern } from "@/lib/render";
import type { Pattern } from "@/lib/patterns";

const N = 6;

export function FooterPrinter({ items }: { items: Pattern[] }) {
  const { name } = useI18n();
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-60px" });
  const [index, setIndex] = useState(0);
  const [step, setStep] = useState(999);
  const item = items[index];
  const rows = useMemo(() => renderPattern(item, N, "*"), [item]);

  useEffect(() => {
    if (reduced) {
      setStep(rows.length);
      return;
    }
    if (!inView) return;
    let k = 0;
    let wait: ReturnType<typeof setTimeout> | undefined;
    setStep(0);
    const iv = setInterval(() => {
      k++;
      setStep(k);
      if (k >= rows.length) {
        clearInterval(iv);
        wait = setTimeout(() => {
          setStep(0);
          setIndex((i) => (i + 1) % items.length);
        }, 1800);
      }
    }, 150);
    return () => {
      clearInterval(iv);
      if (wait) clearTimeout(wait);
    };
  }, [index, inView, reduced, rows.length, items.length]);

  const current = step > 0 ? rows[Math.min(step, rows.length) - 1] : null;
  const text = rows.slice(0, step).map((r) => r.text);

  return (
    <div ref={ref} className="overflow-hidden rounded-card border border-line bg-surface/40">
      <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-3">
        <span className="label">{name(item)}</span>
        <span className="label tabular-nums normal-case text-fg">{current ? `i = ${current.i}` : "i = -"}</span>
      </div>
      <div className="flex min-h-[290px] items-center justify-center px-5 py-8">
        <pre aria-hidden className="font-mono text-[17px] leading-[1.3] text-fg">
          {text.map((line, i) => (
            <span key={i} className="block">
              {line}
              {i === text.length - 1 && <span className="ml-px inline-block h-[1em] w-[0.55em] translate-y-[0.15em] animate-pulse bg-accent" />}
            </span>
          ))}
          {text.length === 0 && <span className="inline-block h-[1em] w-[0.55em] animate-pulse bg-accent" />}
        </pre>
      </div>
    </div>
  );
}
