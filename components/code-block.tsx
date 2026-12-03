"use client";

import { useMemo } from "react";
import { highlight } from "@/lib/highlight";
import type { CodeKey, Mark } from "@/lib/languages";
import { cn } from "@/lib/cn";

export function CodeBlock({
  text,
  codeKey,
  marks,
  active,
  className = "",
  size = "text-[13px]",
}: {
  text: string;
  codeKey: CodeKey;
  marks: Mark[];
  active: number | null;
  className?: string;
  size?: string;
}) {
  const lines = useMemo(() => highlight(text, codeKey), [text, codeKey]);
  const mark = active !== null ? marks[active] : null;

  return (
    <div className={cn("overflow-auto font-mono leading-[1.75]", size, className)}>
      <div className="min-w-max py-3">
        {lines.map((tokens, idx) => {
          const ln = idx + 1;
          const outer = mark && ln === mark.outer;
          const body = mark && ln >= mark.from && ln <= mark.to;
          return (
            <div
              key={idx}
              className={cn(
                "flex transition-colors duration-200",
                outer && "bg-accent-soft",
                !outer && body && "bg-fg/[0.04]",
              )}
              style={{ boxShadow: outer ? "inset 2px 0 0 var(--accent)" : undefined }}
            >
              <span className="w-11 shrink-0 select-none pr-4 text-right text-muted/50">{ln}</span>
              <code className="whitespace-pre pr-6">
                {tokens.length === 0
                  ? " "
                  : tokens.map((t, k) => (
                      <span key={k} className={t.c || undefined}>
                        {t.s}
                      </span>
                    ))}
              </code>
            </div>
          );
        })}
      </div>
    </div>
  );
}
