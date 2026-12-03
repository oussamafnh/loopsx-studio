"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { dict, type Key, type Lang } from "@/lib/i18n";
import type { CategoryId, Pattern } from "@/lib/patterns";

type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: Key, vars?: Record<string, string | number>) => string;
  name: (p: Pick<Pattern, "name" | "nameFr">) => string;
  explain: (p: Pick<Pattern, "explain" | "explainFr">) => string;
  cat: (id: CategoryId | "all") => string;
};

const I18n = createContext<Ctx | null>(null);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    let l: Lang = "en";
    try {
      const s = localStorage.getItem("lang");
      if (s === "fr" || s === "en") l = s;
      else if (navigator.language.toLowerCase().startsWith("fr")) l = "fr";
    } catch {}
    setLangState(l);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("lang", l);
    } catch {}
  }, []);

  const value = useMemo<Ctx>(
    () => ({
      lang,
      setLang,
      t: (key, vars) => {
        let s = dict[lang][key];
        if (vars) for (const k in vars) s = s.replace(`{${k}}`, String(vars[k]));
        return s;
      },
      name: (p) => (lang === "fr" ? p.nameFr : p.name),
      explain: (p) => (lang === "fr" ? p.explainFr : p.explain),
      cat: (id) => dict[lang][`cat.${id}` as Key],
    }),
    [lang, setLang],
  );

  return <I18n.Provider value={value}>{children}</I18n.Provider>;
}

export function useI18n() {
  const v = useContext(I18n);
  if (!v) throw new Error("useI18n outside provider");
  return v;
}
