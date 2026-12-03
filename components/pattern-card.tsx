"use client";

import { useEffect, useMemo, useState } from "react";
import { TLink } from "./transition";
import { useI18n } from "./i18n";
import { renderPattern } from "@/lib/render";
import { pad, previewSize, type Pattern } from "@/lib/patterns";

export function PatternCard({ pattern }: { pattern: Pattern }) {
  const { name, cat } = useI18n();
  const rows = useMemo(() => renderPattern(pattern, previewSize(pattern), "*"), [pattern]);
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
    }, 80);
    return () => clearInterval(iv);
  }, [hover, rows.length]);

  return (
    <TLink
      href={`/pattern/${pattern.id}`}
      label={name(pattern)}
      className="group relative flex min-h-[270px] flex-col justify-between overflow-hidden border-b border-r border-line p-5 transition-colors duration-300 hover:bg-surface"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
    >
      <span className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-accent transition-transform duration-500 ease-out group-hover:scale-x-100" />

      <div className="flex items-start justify-between">
        <span className="font-mono text-[13px] tabular-nums text-muted transition-colors duration-300 group-hover:text-accent">
          {pad(pattern.id)}
        </span>
        <span className="label">{cat(pattern.category)}</span>
      </div>

      <div className="flex h-[140px] items-center justify-center overflow-hidden">
        <pre aria-hidden className="font-mono text-[13px] leading-[1.15] text-fg">
          {rows.slice(0, shown).map((r) => r.text).join("\n") || " "}
        </pre>
      </div>

      <div className="flex items-end justify-between gap-3">
        <h3 className="text-[16px] font-medium leading-[1.3] tracking-tight">{name(pattern)}</h3>
        <svg
          viewBox="0 0 24 24"
          width="16"
          height="16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="shrink-0 text-muted transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent"
        >
          <path d="M5 12h14m-6-6 6 6-6 6" />
        </svg>
      </div>
    </TLink>
  );
}
