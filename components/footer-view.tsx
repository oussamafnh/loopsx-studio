"use client";

import { BackToTop } from "./back-to-top";
import { FooterPrinter } from "./footer-printer";
import { LangIcon } from "./lang-icon";
import { TLink } from "./transition";
import { useI18n } from "./i18n";
import { languages } from "@/lib/languages";
import type { Pattern } from "@/lib/patterns";
import { site } from "@/lib/site";

export function FooterView({ items }: { items: Pattern[] }) {
  const { t, name } = useI18n();
  const col = "flex flex-col gap-3 text-[14px]";
  const link = "text-muted transition-colors duration-300 hover:text-fg";
  return (
    <footer className="relative mt-8 overflow-hidden border-t border-line">
      <div className="container-x pt-16 sm:pt-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col gap-10 lg:col-span-5">
            <div className="flex flex-col gap-5">
              <h2 className="text-[clamp(28px,4vw,44px)] font-semibold leading-[1.05] tracking-tight">
                {t("footer.title")}
              </h2>
              <p className="max-w-sm text-[15px] font-light leading-[1.8] text-muted">
                {t("footer.text")}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
              <div className={col}>
                <span className="label mb-1">{t("footer.explore")}</span>
                <TLink href="/#gallery" label={t("nav.gallery")} className={link}>{t("nav.gallery")}</TLink>
                <TLink href="/pattern/15" label="Pyramid" className={link}>{name(items.find((p) => p.id === 15)!)}</TLink>
                <TLink href="/pattern/22" label="Hollow Diamond" className={link}>{name(items.find((p) => p.id === 22)!)}</TLink>
              </div>
              <div className={col}>
                <span className="label mb-1">{t("footer.languages")}</span>
                {languages.map((l) => (
                  <span key={l.id} className="inline-flex items-center gap-2 text-muted">
                    <LangIcon name={l.icon} className="h-3.5 w-3.5" />
                    {l.label}
                  </span>
                ))}
              </div>
              <div className={col}>
                <span className="label mb-1">{t("footer.elsewhere")}</span>
                <a href={site.github} target="_blank" rel="noopener noreferrer" className={link}>GitHub</a>
                <a href={site.portfolio} target="_blank" rel="noopener noreferrer" className={link}>{t("footer.portfolio")}</a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <FooterPrinter items={items} />
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <span className="label">
            &copy; {new Date().getFullYear()} {site.name}. {t("footer.built")}{" "}
            <a href={site.portfolio} target="_blank" rel="noopener noreferrer" className="text-fg hover:text-accent">
              {site.author}
            </a>
          </span>
          <BackToTop />
        </div>
      </div>

      <div aria-hidden className="mt-10 select-none overflow-hidden">
        <div className="flex translate-y-[14%] justify-center whitespace-nowrap font-semibold leading-[0.8] tracking-[-0.03em] text-[clamp(96px,25vw,370px)]">
          {"LoopsX".split("").map((ch, i) => (
            <span
              key={i}
              className="text-transparent transition-colors duration-500 [-webkit-text-stroke:1px_var(--line-strong)] hover:text-accent"
            >
              {ch}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}
