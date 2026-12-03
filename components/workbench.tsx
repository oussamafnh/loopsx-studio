"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { CodeBlock } from "./code-block";
import { LangIcon } from "./lang-icon";
import { TLink } from "./transition";
import { useI18n } from "./i18n";
import { humanize, renderPattern } from "@/lib/render";
import { getPattern, pad, type Pattern } from "@/lib/patterns";
import { CODE_KEYS, FILE_NAMES, languageOf, languages, type CodeKey, type CodeMap } from "@/lib/languages";
import { cn } from "@/lib/cn";

const DEFAULT_N = 5;
const CHARS = ["*", "#", "@", "+", "o", "x", "●"];
const SPEEDS = [
  { key: "wb.slow", ms: 520 },
  { key: "wb.normal", ms: 260 },
  { key: "wb.fast", ms: 110 },
] as const;

function clean(v: string) {
  return Array.from(v.replace(/["\\\s]/g, "")).slice(0, 1).join("");
}

function Panel({ title, right, children, className = "" }: { title: string; right?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-card border border-line bg-surface/40", className)}>
      <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-3">
        <span className="label">{title}</span>
        {right}
      </div>
      {children}
    </div>
  );
}

export function Workbench({ pattern, code, prev, next }: { pattern: Pattern; code: CodeMap; prev: number | null; next: number | null }) {
  const { t, name, explain, cat } = useI18n();
  const MAX_N = pattern.maxN;
  const reduced = useReducedMotion();
  const [n, setN] = useState(Math.min(DEFAULT_N, pattern.maxN));
  const [char, setChar] = useState("*");
  const [custom, setCustom] = useState("");
  const [codeKey, setCodeKey] = useState<CodeKey>("javascript");
  const [speed, setSpeed] = useState(1);
  const [step, setStep] = useState<number | null>(null);
  const [ready, setReady] = useState(false);
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const memory = useRef<Record<string, CodeKey>>({});

  const rows = useMemo(() => renderPattern(pattern, n, char), [pattern, n, char]);
  const lang = languageOf(codeKey);
  const entry = code[codeKey];
  const text = useMemo(() => entry.text.replace("{{n}}", String(n)).replaceAll("{{char}}", char), [entry, n, char]);

  const stop = useCallback(() => {
    if (timer.current) {
      clearInterval(timer.current);
      timer.current = null;
    }
    setStep(null);
  }, []);

  const play = useCallback(() => {
    if (timer.current) clearInterval(timer.current);
    const total = rows.length;
    let k = 0;
    setStep(0);
    timer.current = setInterval(() => {
      k++;
      if (k > total) {
        if (timer.current) clearInterval(timer.current);
        timer.current = null;
        setStep(null);
        return;
      }
      setStep(k);
    }, SPEEDS[speed].ms);
  }, [rows.length, speed]);

  const playRef = useRef(play);
  playRef.current = play;

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const qn = Number(q.get("n"));
    if (qn >= 1 && qn <= MAX_N) setN(Math.round(qn));
    const c = clean(q.get("c") ?? "");
    if (c) setChar(c);
    const l = q.get("l") as CodeKey | null;
    if (l && CODE_KEYS.includes(l)) setCodeKey(l);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const q = new URLSearchParams();
    if (n !== Math.min(DEFAULT_N, MAX_N)) q.set("n", String(n));
    if (char !== "*") q.set("c", char);
    if (codeKey !== "javascript") q.set("l", codeKey);
    const s = q.toString();
    window.history.replaceState(null, "", s ? `?${s}` : window.location.pathname);
  }, [n, char, codeKey, ready, MAX_N]);

  useEffect(() => {
    if (!ready || reduced) return;
    const t = setTimeout(() => playRef.current(), 450);
    return () => clearTimeout(t);
  }, [ready, reduced]);

  useEffect(() => () => {
    if (timer.current) clearInterval(timer.current);
  }, []);

  const shown = step === null ? rows : rows.slice(0, step);
  const active = step !== null && step > 0 && step <= rows.length ? rows[step - 1].loop : null;
  const currentI = step !== null && step > 0 && step <= rows.length ? rows[step - 1].i : null;

  function pickLang(id: string) {
    const l = languages.find((x) => x.id === id)!;
    memory.current[lang.id] = codeKey;
    setCodeKey(memory.current[id] ?? l.variants[0].key);
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {}
  }

  function setSize(v: number) {
    stop();
    setN(Math.min(MAX_N, Math.max(1, v)));
  }

  function setCharacter(c: string) {
    stop();
    setChar(c);
  }

  const btn =
    "inline-flex h-9 cursor-pointer items-center gap-2 rounded-ui border border-line px-4 text-[13px] font-medium transition-colors duration-300 hover:border-line-strong hover:bg-surface";
  const stepBtn =
    "flex h-8 w-8 cursor-pointer items-center justify-center rounded-ui border border-line text-[16px] transition-colors duration-300 hover:border-line-strong hover:bg-surface";
  const prevP = prev ? getPattern(prev) : null;
  const nextP = next ? getPattern(next) : null;
  const lastI = rows[rows.length - 1]?.i ?? n;

  return (
    <section className="container-x py-10 sm:py-14">
      <div className="flex flex-col gap-6 sm:gap-8">
        <nav className="flex items-center gap-2 text-[13px] text-muted">
          <TLink href="/#gallery" label={t("nav.gallery")} className="transition-colors duration-300 hover:text-fg">
            {t("nav.gallery")}
          </TLink>
          <span>/</span>
          <span className="text-fg">{name(pattern)}</span>
        </nav>

        <div className="flex flex-col gap-3">
          <span className="label text-accent">
            {t("wb.no")} {pad(pattern.id)} / {cat(pattern.category)}
          </span>
          <h1 className="text-[clamp(34px,5.4vw,68px)] font-semibold leading-[1.02] tracking-[-0.035em]">
            {name(pattern)}
          </h1>
        </div>

        <div className="grid gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-6">
          <div className="flex min-w-0 flex-col gap-5 lg:gap-6">
            <Panel
              title={t("wb.output")}
              right={
                <span className="label tabular-nums normal-case text-fg">
                  {currentI !== null ? `i = ${currentI} / ${lastI}` : `n = ${n}`}
                </span>
              }
            >
              <div className="flex min-h-[300px] items-center justify-center overflow-auto px-5 py-8">
                <pre aria-label={`${name(pattern)}, n = ${n}`} className="font-mono text-[15px] leading-[1.3] text-fg sm:text-[17px]">
                  {shown.map((r) => r.text).join("\n") || " "}
                </pre>
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-line px-5 py-3">
                <button
                  type="button"
                  onClick={step === null ? play : stop}
                  className="inline-flex h-10 cursor-pointer items-center gap-2.5 rounded-ui bg-fg px-5 text-[13px] font-medium text-bg transition-colors duration-300 hover:bg-accent hover:text-accent-fg"
                >
                  {step === null ? (
                    <svg viewBox="0 0 24 24" width="11" height="11" fill="currentColor">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" width="11" height="11" fill="currentColor">
                      <path d="M7 6h4v12H7zM13 6h4v12h-4z" />
                    </svg>
                  )}
                  {step === null ? t("wb.replay") : t("wb.stop")}
                </button>
                <span className="label tabular-nums normal-case">
                  {rows.length} {t("wb.rows")}
                </span>
              </div>
            </Panel>

            <Panel title={t("wb.controls")}>
              <div className="flex flex-col gap-7 p-5">
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <label htmlFor="size" className="text-[14px] font-medium">
                      {t("wb.size")}
                    </label>
                    <div className="flex items-center gap-2">
                      <button type="button" aria-label="-" onClick={() => setSize(n - 1)} className={stepBtn}>
                        -
                      </button>
                      <span className="w-8 text-center font-mono text-[14px] tabular-nums">{n}</span>
                      <button type="button" aria-label="+" onClick={() => setSize(n + 1)} className={stepBtn}>
                        +
                      </button>
                    </div>
                  </div>
                  <input id="size" type="range" min={1} max={MAX_N} value={n} onChange={(e) => setSize(Number(e.target.value))} />
                </div>

                <div className="flex flex-col gap-3">
                  <span className="text-[14px] font-medium">{t("wb.char")}</span>
                  <div className="flex flex-wrap items-center gap-2">
                    {CHARS.map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => {
                          setCustom("");
                          setCharacter(c);
                        }}
                        className={cn(
                          "flex h-9 w-9 cursor-pointer items-center justify-center rounded-ui border font-mono text-[15px] transition-colors duration-300",
                          char === c && !custom ? "border-fg bg-fg text-bg" : "border-line hover:border-line-strong",
                        )}
                      >
                        {c}
                      </button>
                    ))}
                    <input
                      value={custom}
                      onChange={(e) => {
                        const c = clean(e.target.value);
                        setCustom(c);
                        setCharacter(c || "*");
                      }}
                      placeholder={t("wb.own")}
                      aria-label={t("wb.char")}
                      className={cn(
                        "h-9 w-[72px] rounded-ui border bg-transparent px-3 text-center font-mono text-[14px] outline-none transition-colors duration-300 placeholder:text-muted/60",
                        custom ? "border-fg" : "border-line focus:border-line-strong",
                      )}
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <label htmlFor="speed" className="text-[14px] font-medium">
                      {t("wb.speed")}
                    </label>
                    <span className="label text-fg">{t(SPEEDS[speed].key)}</span>
                  </div>
                  <input id="speed" type="range" min={0} max={SPEEDS.length - 1} step={1} value={speed} onChange={(e) => setSpeed(Number(e.target.value))} />
                  <div className="-mt-1 flex justify-between">
                    {SPEEDS.map((s, i) => (
                      <button
                        key={s.key}
                        type="button"
                        onClick={() => setSpeed(i)}
                        className={cn(
                          "cursor-pointer text-[12px] transition-colors duration-300",
                          i === speed ? "text-fg" : "text-muted hover:text-fg",
                        )}
                      >
                        {t(s.key)}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </Panel>

            <Panel title={t("wb.how")}>
              <div className="flex flex-col gap-5 p-5">
                <p className="text-[14px] font-light leading-[1.8] text-muted">{explain(pattern)}</p>
                <div className="flex flex-col gap-4">
                  {pattern.kind === "loops" ? (
                    pattern.loops.map((lp, i) => (
                      <div key={i} className="flex flex-col gap-1.5 border-l border-line-strong pl-4 font-mono text-[12.5px] leading-[1.7]">
                        <span>
                          <span className="text-muted">i </span>
                          {humanize(lp.from)} → {humanize(lp.to)}
                        </span>
                        {lp.spaces && (
                          <span>
                            <span className="text-muted">{t("wb.spaces")} </span>
                            {humanize(lp.spaces)}
                          </span>
                        )}
                        <span>
                          <span className="text-muted">{t("wb.stars")} </span>
                          {humanize(lp.stars)}
                        </span>
                      </div>
                    ))
                  ) : (
                    <div className="flex flex-col gap-1.5 border-l border-line-strong pl-4 font-mono text-[12.5px] leading-[1.7]">
                      <span>
                        <span className="text-muted">{t("wb.gridRows")} </span>
                        {humanize(pattern.rows)}
                      </span>
                      <span>
                        <span className="text-muted">{t("wb.gridCols")} </span>
                        {humanize(pattern.cols)}
                      </span>
                      <span>
                        <span className="text-muted">{t("wb.when")} </span>
                        {humanize(pattern.cond)}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </Panel>
          </div>

          <div className="min-w-0">
            <div className="overflow-hidden rounded-card border border-line bg-surface/40 lg:sticky lg:top-20">
              <div className="flex flex-col gap-3 border-b border-line px-3 py-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="-mx-1 flex gap-1 overflow-x-auto px-1">
                  {languages.map((l) => (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => pickLang(l.id)}
                      className={cn(
                        "inline-flex h-9 shrink-0 cursor-pointer items-center gap-2 rounded-ui px-3.5 text-[13px] font-medium transition-colors duration-300",
                        lang.id === l.id ? "bg-fg text-bg" : "text-muted hover:text-fg",
                      )}
                    >
                      <LangIcon name={l.icon} className="h-3.5 w-3.5" />
                      {l.label}
                    </button>
                  ))}
                </div>
                {lang.variants.length > 1 && (
                  <div className="flex items-center gap-1 self-start rounded-ui border border-line p-1 sm:self-auto">
                    {lang.variants.map((v) => (
                      <button
                        key={v.key}
                        type="button"
                        onClick={() => setCodeKey(v.key)}
                        className={cn(
                          "h-7 cursor-pointer rounded-ui px-3 text-[12px] font-medium transition-colors duration-300",
                          codeKey === v.key ? "bg-fg text-bg" : "text-muted hover:text-fg",
                        )}
                      >
                        {v.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between border-b border-line px-5 py-2.5">
                <span className="label">{FILE_NAMES[codeKey]}</span>
                <button type="button" onClick={copy} className={btn}>
                  {copied ? t("wb.copied") : t("wb.copy")}
                </button>
              </div>

              <CodeBlock text={text} codeKey={codeKey} marks={entry.lines} active={active} className="max-h-[640px]" />
            </div>
          </div>
        </div>

        <div className="mt-6 grid border-y border-line sm:grid-cols-2">
          {[
            { dir: "wb.previous" as const, item: prevP, side: "l" },
            { dir: "wb.next" as const, item: nextP, side: "r" },
          ].map(({ dir, item, side }) =>
            item ? (
              <TLink
                key={dir}
                href={`/pattern/${item.id}`}
                label={name(item)}
                className={cn(
                  "group relative flex items-center gap-5 overflow-hidden px-1 py-7 transition-colors duration-300 hover:bg-surface sm:px-6 sm:py-9",
                  side === "r" && "border-t border-line sm:flex-row-reverse sm:border-l sm:border-t-0 sm:text-right",
                )}
              >
                <span
                  className={cn(
                    "absolute inset-x-0 bottom-0 h-[2px] scale-x-0 bg-accent transition-transform duration-500 ease-out group-hover:scale-x-100",
                    side === "l" ? "origin-left" : "origin-right",
                  )}
                />
                <svg
                  viewBox="0 0 24 24"
                  width="22"
                  height="22"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={cn(
                    "shrink-0 text-muted transition-all duration-300 group-hover:text-accent",
                    side === "l" ? "group-hover:-translate-x-1.5" : "group-hover:translate-x-1.5",
                  )}
                >
                  {side === "l" ? <path d="M19 12H5m6-6-6 6 6 6" /> : <path d="M5 12h14m-6-6 6 6-6 6" />}
                </svg>
                <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                  <span className="label tabular-nums">
                    {t(dir)} / {pad(item.id)}
                  </span>
                  <span className="truncate text-[clamp(18px,2.2vw,26px)] font-medium tracking-tight">{name(item)}</span>
                </div>
              </TLink>
            ) : (
              <div key={dir} className="hidden sm:block" />
            ),
          )}
        </div>
      </div>
    </section>
  );
}
