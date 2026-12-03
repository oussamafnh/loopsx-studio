"use client";

import { useI18n } from "./i18n";
import { cn } from "@/lib/cn";

export function LangToggle() {
  const { lang, setLang } = useI18n();
  return (
    <div role="group" aria-label="Language" className="flex h-9 items-center rounded-ui border border-line p-0.5">
      {(["en", "fr"] as const).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={cn(
            "h-full cursor-pointer rounded-[4px] px-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.1em] transition-colors duration-300",
            lang === l ? "bg-fg text-bg" : "text-muted hover:text-fg",
          )}
        >
          {l}
        </button>
      ))}
    </div>
  );
}
