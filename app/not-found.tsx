"use client";

import { TLink } from "@/components/transition";
import { useI18n } from "@/components/i18n";

export default function NotFound() {
  const { t } = useI18n();
  return (
    <section className="container-x flex min-h-[60vh] flex-col items-start justify-center gap-6 py-24">
      <span className="label text-accent">404</span>
      <h1 className="max-w-[14ch] text-[clamp(40px,7vw,88px)] font-semibold leading-[1.02] tracking-[-0.04em]">
        {t("nf.title")}
      </h1>
      <TLink
        href="/#gallery"
        label={t("nav.gallery")}
        className="inline-flex h-12 items-center rounded-ui bg-fg px-6 text-[13px] font-medium text-bg transition-colors duration-300 hover:bg-accent hover:text-accent-fg"
      >
        {t("nf.back")}
      </TLink>
    </section>
  );
}
