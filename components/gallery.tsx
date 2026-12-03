"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { PatternCard } from "./pattern-card";
import { useI18n } from "./i18n";
import { categoryIds, type CategoryId, type Pattern } from "@/lib/patterns";
import { cn } from "@/lib/cn";

export function Gallery({ patterns }: { patterns: Pattern[] }) {
  const { t, cat: catLabel } = useI18n();
  const [cat, setCat] = useState<CategoryId | "all">("all");
  const [q, setQ] = useState("");

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return patterns.filter(
      (p) =>
        (cat === "all" || p.category === cat) &&
        (!s || p.name.toLowerCase().includes(s) || p.nameFr.toLowerCase().includes(s)),
    );
  }, [patterns, cat, q]);

  return (
    <section id="gallery" className="scroll-mt-14 border-t border-line">
      <div className="container-x pb-16 pt-14 sm:pb-24 sm:pt-20">
        <div className="mb-8 flex flex-col gap-6 sm:mb-10">
          <div className="flex flex-col gap-3">
            <span className="label text-accent">{t("nav.gallery")}</span>
            <h2 className="text-[clamp(26px,3.6vw,40px)] font-semibold leading-[1.05] tracking-tight">
              {t("gallery.title")}
            </h2>
          </div>

          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
              {categoryIds.map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setCat(id)}
                  className={cn(
                    "h-9 shrink-0 cursor-pointer rounded-ui border px-4 text-[13px] font-medium transition-colors duration-300",
                    cat === id
                      ? "border-fg bg-fg text-bg"
                      : "border-line text-muted hover:border-line-strong hover:text-fg",
                  )}
                >
                  {catLabel(id)}
                </button>
              ))}
            </div>

            <label className="relative block w-full lg:w-72">
              <svg
                viewBox="0 0 24 24"
                width="15"
                height="15"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder={t("gallery.search")}
                className="h-10 w-full rounded-ui border border-line bg-transparent pl-10 pr-4 text-[14px] outline-none transition-colors duration-300 placeholder:text-muted/70 focus:border-line-strong"
              />
            </label>
          </div>
        </div>

        <motion.div
          key={`${cat}-${q}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.35 }}
          className="grid border-l border-t border-line sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {list.map((p) => (
            <PatternCard key={p.id} pattern={p} />
          ))}
        </motion.div>

        {list.length === 0 && <p className="py-16 text-center text-[15px] text-muted">{t("gallery.empty")}</p>}
      </div>
    </section>
  );
}
