"use client";

import { useI18n } from "./i18n";

export function BackToTop() {
  const { t } = useI18n();
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="group inline-flex cursor-pointer items-center gap-2 text-[13px] font-medium text-muted transition-colors duration-300 hover:text-fg"
    >
      {t("footer.top")}
      <svg
        viewBox="0 0 24 24"
        width="14"
        height="14"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="transition-transform duration-300 group-hover:-translate-y-0.5"
      >
        <path d="M12 19V5" />
        <path d="m6 11 6-6 6 6" />
      </svg>
    </button>
  );
}
