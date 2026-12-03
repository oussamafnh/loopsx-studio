"use client";

import { useEffect, useMemo, useState } from "react";
import { TLink } from "./transition";
import { renderPattern } from "@/lib/render";
import { categoryLabel, pad, type Pattern } from "@/lib/patterns";

export function PatternCard({ pattern }: { pattern: Pattern }) {
  const rows = useMemo(() => renderPattern(pattern.loops, 4, "*"), [pattern]);
  const [shown, setShown] = useState(rows.length);
  const [hover, setHover] = useState(false);

  useEffect(() => {
    if (!hover) {
      setShown(rows.length);
      return;
    }
    let k = 0;
    setShown(0);
    const iv = setInterval(() => {
      k++;
      setShown(k);
      if (k >= rows.length) clearInterval(iv);
    }, 90);
    return () => clearInterval(iv);
  }, [hover, rows.length]);

  return (
    <TLink
      href={`/pattern/${pattern.id}`}
      label={pattern.name}
      className="group flex flex-col overflow-hidden rounded-card border border-line bg-surface/40 transition-colors duration-300 hover:border-line-strong hover:bg-surface"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
    >
      <div className="relative flex h-[150px] items-center justify-center border-b border-line">
        <span className="label absolute left-4 top-3.5">{pad(pattern.id)}</span>
        <svg
          viewBox="0 0 24 24"
          width="16"
          height="16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="absolute right-4 top-3.5 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
        >
          <path d="M7 17 17 7" />
          <path d="M7 7h10v10" />
        </svg>
        <pre
          aria-hidden
          className="font-mono text-[13px] leading-[1.15] text-fg transition-colors duration-300 group-hover:text-accent"
        >
          {rows.slice(0, shown).map((r) => r.text).join("\n") || " "}
        </pre>
      </div>
      <div className="flex items-end justify-between gap-3 px-4 py-3.5">
        <h3 className="text-[15px] font-medium leading-[1.3] tracking-tight">{pattern.name}</h3>
        <span className="label shrink-0">{categoryLabel(pattern.category)}</span>
      </div>
    </TLink>
  );
}
