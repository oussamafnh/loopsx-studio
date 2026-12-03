import { ICON_PATHS } from "@/lib/icon-paths";
import type { IconName } from "@/lib/languages";

const KEY: Record<Exclude<IconName, "pseudocode">, string> = {
  javascript: "javascript",
  typescript: "typescript",
  java: "java",
  cpp: "cplusplus",
  csharp: "csharp",
};

export function LangIcon({ name, className = "" }: { name: IconName; className?: string }) {
  if (name === "pseudocode") {
    return (
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
      >
        <path d="M4 5h16" />
        <path d="M8 10h12" />
        <path d="M12 15h8" />
        <path d="M16 20h4" />
      </svg>
    );
  }
  return (
    <svg aria-hidden viewBox="0 0 128 128" fill="currentColor" className={className}>
      {ICON_PATHS[KEY[name]].map((d, i) => (
        <path key={i} d={d} />
      ))}
    </svg>
  );
}
