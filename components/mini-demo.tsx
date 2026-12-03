"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { CodeBlock } from "./code-block";
import { TLink } from "./transition";
import { useI18n } from "./i18n";
import { renderPattern } from "@/lib/render";
import type { CodeEntry } from "@/lib/languages";
import type { Pattern } from "@/lib/patterns";
import { cn } from "@/lib/cn";

export type DemoItem = { pattern: Pattern; code: CodeEntry };

const N = 5;

export function MiniDemo({ items }: { items: DemoItem[] }) {
  const { t, name } = useI18n();
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-80px" });
  const [index, setIndex] = useState(0);
  const [step, setStep] = useState(0);
  const item = items[index];

  const rows = useMemo(() => renderPattern(item.pattern, N, "*"), [item]);
  const text = useMemo(() => item.code.text.replace("{{n}}", String(N)).replaceAll("{{char}}", "*"), [item]);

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
        }, 2400);
      }
    }, 340);
    return () => {
      clearInterval(iv);
      if (wait) clearTimeout(wait);
    };
  }, [index, inView, reduced, rows.length, items.length]);

  const active = step > 0 && step <= rows.length ? rows[step - 1].loop : null;
  const output = rows.slice(0, step).map((r) => r.text).join("\n");

  return (
    <div ref={ref} className="overflow-hidden rounded-card border border-line bg-surface/40">
      <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-3 sm:px-5">
        <span className="label">pattern.js</span>
        <div className="flex items-center gap-4">
          <div className="hidden items-center gap-1.5 sm:flex">
            {items.map((it, i) => (
              <span
                key={it.pattern.id}
                className={cn("h-1 transition-all duration-500", i === index ? "w-6 bg-accent" : "w-2 bg-line-strong")}
              />
            ))}
          </div>
          <span className="label text-fg">{name(item.pattern)}</span>
        </div>
      </div>

      <div className="grid md:grid-cols-[1.3fr_1fr]">
        <CodeBlock text={text} codeKey="javascript" marks={item.code.lines} active={active} className="h-[330px]" />
        <div className="relative flex min-h-[220px] flex-col border-t border-line bg-bg/40 md:border-l md:border-t-0">
          <div className="flex items-center justify-between px-5 pt-4">
            <span className="label">{t("demo.output")}</span>
            <span className="label normal-case">n = {N}</span>
          </div>
          <div className="flex flex-1 items-center justify-center px-5 py-6">
            <pre aria-hidden className="min-h-[7.5em] font-mono text-[18px] leading-[1.3] text-accent">
              {output || " "}
            </pre>
          </div>
          <div className="flex justify-end border-t border-line px-5 py-3">
            <TLink
              href={`/pattern/${item.pattern.id}`}
              label={name(item.pattern)}
              className="group inline-flex items-center gap-2 text-[13px] font-medium text-fg"
            >
              {t("demo.open")}
              <svg
                viewBox="0 0 24 24"
                width="14"
                height="14"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              >
                <path d="M7 17 17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </TLink>
          </div>
        </div>
      </div>
    </div>
  );
}
