"use client";

import { LangIcon } from "./lang-icon";
import { MiniDemo, type DemoItem } from "./mini-demo";
import { TLink } from "./transition";
import { useI18n } from "./i18n";
import { patterns } from "@/lib/patterns";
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

export function HeroView({ items }: { items: DemoItem[] }) {
  const { t } = useI18n();

  const steps = [
    ["01", t("step.pick.t"), t("step.pick.d")],
    ["02", t("step.tune.t"), t("step.tune.d")],
    ["03", t("step.copy.t"), t("step.copy.d")],
  ];

  return (
    <section className="relative">
      <div className="container-x pt-12 sm:pt-20">
        <div className="flex flex-col gap-7 sm:gap-9">
          <h1 className="max-w-4xl text-[clamp(30px,4.4vw,58px)] font-semibold leading-[1.06] tracking-[-0.035em]">
            {t("hero.a")}{" "}
            <span className="whitespace-nowrap">
              <Glyph name="javascript" label="JavaScript" />
              <Glyph name="typescript" label="TypeScript" />
              <Glyph name="java" label="Java" />
              <Glyph name="cpp" label="C++" />
              <Glyph name="csharp" label="C#" />
            </span>{" "}
            {t("hero.b")}{" "}
            <span className="whitespace-nowrap">
              <Glyph name="pseudocode" label="Pseudocode" />
              {t("hero.c")}
            </span>
          </h1>

          <div className="flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-md text-[15px] font-light leading-[1.8] text-muted">
              {t("hero.sub", { count: patterns.length })}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#gallery"
                className="group inline-flex h-11 items-center gap-2.5 rounded-ui bg-fg px-5 text-[13px] font-medium text-bg transition-colors duration-300 hover:bg-accent hover:text-accent-fg"
              >
                {t("hero.browse")}
                <svg
                  viewBox="0 0 24 24"
                  width="15"
                  height="15"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-transform duration-300 group-hover:translate-y-0.5"
                >
                  <path d="M12 5v14" />
                  <path d="m6 13 6 6 6-6" />
                </svg>
              </a>
              <TLink
                href="/pattern/15"
                label="Pyramid"
                className="inline-flex h-11 items-center rounded-ui border border-line px-5 text-[13px] font-medium transition-colors duration-300 hover:border-line-strong hover:bg-surface"
              >
                {t("hero.try")}
              </TLink>
            </div>
          </div>
        </div>

        <div className="mt-12 sm:mt-16">
          <MiniDemo items={items} />
        </div>

        <div className="mt-12 grid gap-px border-x border-t border-line bg-line sm:mt-16 sm:grid-cols-3">
          {steps.map(([n, title, desc]) => (
            <div key={n} className="flex flex-col gap-3 bg-bg p-6 sm:p-8">
              <span className="label text-accent">{n}</span>
              <h3 className="text-[20px] font-semibold tracking-tight">{title}</h3>
              <p className="text-[14px] font-light leading-[1.8] text-muted">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
