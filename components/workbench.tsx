"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { CodeBlock } from "./code-block";
import { LangIcon } from "./lang-icon";
import { TLink } from "./transition";
import { humanize, renderPattern } from "@/lib/render";
import { categoryLabel, pad, type Pattern } from "@/lib/patterns";
import { CODE_KEYS, FILE_NAMES, languageOf, languages, type CodeKey, type CodeMap } from "@/lib/languages";
import { cn } from "@/lib/cn";

type Nav = { id: number; name: string } | null;

const MAX_N = 15;
const DEFAULT_N = 5;
const CHARS = ["*", "#", "@", "+", "o", "x", "●"];
const SPEEDS = [
  { id: "slow", label: "Slow", ms: 520 },
  { id: "normal", label: "Normal", ms: 260 },
  { id: "fast", label: "Fast", ms: 110 },
];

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

export function Workbench({ pattern, code, prev, next }: { pattern: Pattern; code: CodeMap; prev: Nav; next: Nav }) {
  const reduced = useReducedMotion();
  const [n, setN] = useState(DEFAULT_N);
  const [char, setChar] = useState("*");
  const [custom, setCustom] = useState("");
  const [codeKey, setCodeKey] = useState<CodeKey>("javascript");
  const [speed, setSpeed] = useState(1);
  const [step, setStep] = useState<number | null>(null);
  const [ready, setReady] = useState(false);
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const memory = useRef<Record<string, CodeKey>>({});

  const rows = useMemo(() => renderPattern(pattern.loops, n, char), [pattern, n, char]);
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
    if (n !== DEFAULT_N) q.set("n", String(n));
    if (char !== "*") q.set("c", char);
    if (codeKey !== "javascript") q.set("l", codeKey);
    const s = q.toString();
    window.history.replaceState(null, "", s ? `?${s}` : window.location.pathname);
  }, [n, char, codeKey, ready]);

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

  function download() {
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = FILE_NAMES[codeKey];
    a.click();
    URL.revokeObjectURL(url);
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
    "inline-flex h-9 cursor-pointer items-center gap-2 rounded-full border border-line px-4 text-[13px] font-medium transition-colors duration-300 hover:border-line-strong hover:bg-surface";

  return (
    <section className="container-x py-10 sm:py-14">
      <div className="flex flex-col gap-6 sm:gap-8">
        <nav className="flex items-center gap-2 text-[13px] text-muted">
          <TLink href="/#gallery" label="Gallery" className="transition-colors duration-300 hover:text-fg">
            Gallery
          </TLink>
          <span>/</span>
          <span className="text-fg">{pattern.name}</span>
        </nav>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col gap-3">
            <span className="label text-accent">
              No. {pad(pattern.id)} / {categoryLabel(pattern.category)}
            </span>
            <h1 className="text-[clamp(34px,5.4vw,68px)] font-semibold leading-[1.02] tracking-[-0.035em]">
              {pattern.name}
            </h1>
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-6">
          <div className="flex min-w-0 flex-col gap-5 lg:gap-6">
            <Panel
              title="Output"
              right={
                <span className="label tabular-nums normal-case text-fg">
                  {currentI !== null ? `i = ${currentI} / ${rows[rows.length - 1]?.i ?? n}` : `n = ${n}`}
                </span>
              }
            >
              <div className="flex min-h-[300px] items-center justify-center overflow-auto px-5 py-8">
                <pre aria-label={`${pattern.name} with size ${n}`} className="font-mono text-[15px] leading-[1.3] text-fg sm:text-[17px]">
                  {shown.map((r) => r.text).join("\n") || " "}
                </pre>
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-line px-5 py-3">
                <button
                  type="button"
                  onClick={step === null ? play : stop}
                  className="group inline-flex h-10 cursor-pointer items-center gap-3 rounded-full bg-fg pl-5 pr-1.5 text-[13px] font-medium text-bg transition-colors duration-300 hover:bg-accent hover:text-accent-fg"
                >
                  {step === null ? "Replay" : "Stop"}
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-bg text-fg">
                    {step === null ? (
                      <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor">
                        <path d="M7 6h4v12H7zM13 6h4v12h-4z" />
                      </svg>
                    )}
                  </span>
                </button>
                <div className="flex items-center gap-1 rounded-full border border-line p-1">
                  {SPEEDS.map((s, i) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSpeed(i)}
                      className={cn(
                        "h-7 cursor-pointer rounded-full px-3 text-[12px] font-medium transition-colors duration-300",
                        speed === i ? "bg-fg text-bg" : "text-muted hover:text-fg",
                      )}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>
            </Panel>

            <Panel title="Controls">
              <div className="flex flex-col gap-7 p-5">
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <label htmlFor="size" className="text-[14px] font-medium">
                      Size
                    </label>
                    <div className="flex items-center gap-2">
                      <button type="button" aria-label="Smaller" onClick={() => setSize(n - 1)} className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-line text-[16px] transition-colors duration-300 hover:border-line-strong hover:bg-surface">
                        −
                      </button>
                      <span className="w-8 text-center font-mono text-[14px] tabular-nums">{n}</span>
                      <button type="button" aria-label="Larger" onClick={() => setSize(n + 1)} className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-line text-[16px] transition-colors duration-300 hover:border-line-strong hover:bg-surface">
                        +
                      </button>
                    </div>
                  </div>
                  <input id="size" type="range" min={1} max={MAX_N} value={n} onChange={(e) => setSize(Number(e.target.value))} />
                </div>

                <div className="flex flex-col gap-3">
                  <span className="text-[14px] font-medium">Character</span>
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
                          "flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border font-mono text-[15px] transition-colors duration-300",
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
                      placeholder="Own"
                      aria-label="Custom character"
                      className={cn(
                        "h-9 w-[72px] rounded-full border bg-transparent px-3 text-center font-mono text-[14px] outline-none transition-colors duration-300 placeholder:text-muted/60",
                        custom ? "border-fg" : "border-line focus:border-line-strong",
                      )}
                    />
                  </div>
                </div>
              </div>
            </Panel>

            <Panel title="How it works">
              <div className="flex flex-col gap-5 p-5">
                <p className="text-[14px] font-light leading-[1.8] text-muted">{pattern.explain}</p>
                <div className="flex flex-col gap-4">
                  {pattern.loops.map((lp, i) => (
                    <div key={i} className="flex flex-col gap-1.5 border-l border-line-strong pl-4 font-mono text-[12.5px] leading-[1.7]">
                      <span>
                        <span className="text-muted">i </span>
                        {humanize(lp.from)} … {humanize(lp.to)}
                      </span>
                      {lp.spaces && (
                        <span>
                          <span className="text-muted">spaces </span>
                          {humanize(lp.spaces)}
                        </span>
                      )}
                      <span>
                        <span className="text-muted">stars </span>
                        {humanize(lp.stars)}
                      </span>
                    </div>
                  ))}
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
                        "inline-flex h-9 shrink-0 cursor-pointer items-center gap-2 rounded-full px-3.5 text-[13px] font-medium transition-colors duration-300",
                        lang.id === l.id ? "bg-fg text-bg" : "text-muted hover:text-fg",
                      )}
                    >
                      <LangIcon name={l.icon} className="h-3.5 w-3.5" />
                      {l.label}
                    </button>
                  ))}
                </div>
                {lang.variants.length > 1 && (
                  <div className="flex items-center gap-1 self-start rounded-full border border-line p-1 sm:self-auto">
                    {lang.variants.map((v) => (
                      <button
                        key={v.key}
                        type="button"
                        onClick={() => setCodeKey(v.key)}
                        className={cn(
                          "h-7 cursor-pointer rounded-full px-3 text-[12px] font-medium transition-colors duration-300",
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
                <div className="flex items-center gap-2">
                  <button type="button" onClick={copy} className={btn}>
                    {copied ? "Copied" : "Copy"}
                  </button>
                  <button type="button" onClick={download} className={btn}>
                    Download
                  </button>
                </div>
              </div>

              <CodeBlock text={text} codeKey={codeKey} marks={entry.lines} active={active} className="max-h-[640px]" />
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 sm:gap-4">
          {[
            { dir: "Previous", item: prev },
            { dir: "Next", item: next },
          ].map(({ dir, item }) =>
            item ? (
              <TLink
                key={dir}
                href={`/pattern/${item.id}`}
                label={item.name}
                className={cn(
                  "group flex items-center justify-between gap-4 rounded-card border border-line px-5 py-5 transition-colors duration-300 hover:border-line-strong hover:bg-surface",
                  dir === "Next" && "sm:flex-row-reverse sm:text-right",
                )}
              >
                <div className="flex flex-col gap-1.5">
                  <span className="label">{dir}</span>
                  <span className="text-[17px] font-medium tracking-tight">{item.name}</span>
                </div>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={cn("shrink-0 text-muted transition-all duration-300 group-hover:text-accent", dir === "Previous" ? "group-hover:-translate-x-1" : "group-hover:translate-x-1")}
                >
                  {dir === "Previous" ? <path d="M19 12H5m6-6-6 6 6 6" /> : <path d="M5 12h14m-6-6 6 6-6 6" />}
                </svg>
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
