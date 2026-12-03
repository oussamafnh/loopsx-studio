import { LangIcon } from "./lang-icon";
import { MiniDemo, type DemoItem } from "./mini-demo";
import { TLink } from "./transition";
import { getCode } from "@/lib/code";
import { getPattern, patterns } from "@/lib/patterns";
import type { IconName } from "@/lib/languages";

function Glyph({ name, label }: { name: IconName; label: string }) {
  return (
    <span
      title={label}
      className="mx-[0.05em] inline-block h-[0.8em] w-[0.8em] align-[-0.06em] text-fg transition-all duration-300 hover:-translate-y-[0.08em] hover:text-accent"
    >
      <LangIcon name={name} className="h-full w-full" />
    </span>
  );
}

const DEMO_IDS = [15, 8, 4];

export function Hero() {
  const items: DemoItem[] = DEMO_IDS.map((id) => {
    const p = getPattern(id)!;
    return { id, name: p.name, loops: p.loops, code: getCode(id).javascript };
  });

  return (
    <section className="relative">
      <div className="container-x pb-16 pt-14 sm:pb-24 sm:pt-24">
        <div className="flex flex-col gap-8 sm:gap-10">
          <span className="label flex items-center gap-3 text-accent">
            <span className="h-px w-8 bg-accent" />
            Star patterns, in code
          </span>

          <h1 className="max-w-[19ch] text-[clamp(38px,6.6vw,86px)] font-semibold leading-[1.04] tracking-[-0.04em]">
            Pick a pattern. Get the loops in{" "}
            <span className="whitespace-nowrap">
              <Glyph name="javascript" label="JavaScript" />
              <Glyph name="typescript" label="TypeScript" />
              <Glyph name="java" label="Java" />
              <Glyph name="cpp" label="C++" />
              <Glyph name="csharp" label="C#" />
            </span>{" "}
            and{" "}
            <span className="whitespace-nowrap">
              <Glyph name="pseudocode" label="Pseudocode" />
              pseudocode.
            </span>
          </h1>

          <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-md text-[15px] font-light leading-[1.8] text-muted sm:text-[16px]">
              {patterns.length} classics from first-year algorithms. Change the size and the character, watch the
              pattern print row by row, then copy the code.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#gallery"
                className="group inline-flex h-12 items-center gap-3 rounded-full bg-fg pl-6 pr-1.5 text-[13px] font-medium text-bg transition-colors duration-300 hover:bg-accent hover:text-accent-fg"
              >
                Browse patterns
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-bg text-fg">
                  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 5v14" />
                    <path d="m6 13 6 6 6-6" />
                  </svg>
                </span>
              </a>
              <TLink
                href="/pattern/15"
                label="Pyramid"
                className="inline-flex h-12 items-center rounded-full border border-line px-6 text-[13px] font-medium transition-colors duration-300 hover:border-line-strong hover:bg-surface"
              >
                Try the pyramid
              </TLink>
            </div>
          </div>
        </div>

        <div className="mt-14 sm:mt-20">
          <MiniDemo items={items} />
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-card border border-line bg-line sm:mt-20 sm:grid-cols-3">
          {[
            ["01", "Pick", "Squares, rhombus, triangles, pyramids and diamonds. Solid or hollow."],
            ["02", "Tune", "Set the size and the character. The output follows the slider."],
            ["03", "Copy", "Watch the loops run row by row, then copy or download the code."],
          ].map(([n, t, d]) => (
            <div key={n} className="flex flex-col gap-3 bg-bg p-6 sm:p-8">
              <span className="label text-accent">{n}</span>
              <h3 className="text-[20px] font-semibold tracking-tight">{t}</h3>
              <p className="text-[14px] font-light leading-[1.8] text-muted">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
