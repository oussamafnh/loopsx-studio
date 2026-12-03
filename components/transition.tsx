"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";

type Phase = "idle" | "cover" | "reveal";

const COVER_MS = 620;
const BARS = 6;
const STAGGER = 0.05;
const EASE = [0.76, 0, 0.24, 1] as const;

const Ctx = createContext<{ go: (href: string, label?: string) => void }>({ go: () => {} });

function pathOf(href: string) {
  return href.split("#")[0].split("?")[0] || "/";
}

export function TransitionProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("idle");
  const [label, setLabel] = useState("");
  const target = useRef<string | null>(null);
  const hash = useRef<string>("");
  const busy = useRef(false);

  const go = useCallback(
    (href: string, lab?: string) => {
      if (busy.current) return;
      const path = pathOf(href);
      const h = href.includes("#") ? href.slice(href.indexOf("#")) : "";
      if (path === pathname) {
        if (h) document.querySelector(h)?.scrollIntoView({ behavior: "smooth" });
        else window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      if (reduced) {
        router.push(href);
        return;
      }
      busy.current = true;
      target.current = path;
      hash.current = h;
      setLabel(lab ?? "");
      setPhase("cover");
      window.setTimeout(() => router.push(href), COVER_MS);
    },
    [pathname, reduced, router],
  );

  useEffect(() => {
    if (phase !== "cover" || pathname !== target.current) return;
    if (!hash.current) window.scrollTo(0, 0);
    const t = window.setTimeout(() => setPhase("reveal"), 140);
    return () => window.clearTimeout(t);
  }, [pathname, phase]);

  useEffect(() => {
    if (phase !== "cover") return;
    const t = window.setTimeout(() => setPhase("reveal"), 3200);
    return () => window.clearTimeout(t);
  }, [phase]);

  const covering = phase === "cover";

  return (
    <Ctx.Provider value={{ go }}>
      {children}
      <div
        aria-hidden
        className={`fixed inset-0 z-[100] flex flex-col ${phase === "idle" ? "pointer-events-none" : "pointer-events-auto"}`}
      >
        {Array.from({ length: BARS }).map((_, i) => (
          <motion.div
            key={i}
            className="flex-1 bg-overlay"
            style={{ transformOrigin: covering ? "left center" : "right center" }}
            initial={false}
            animate={{ scaleX: phase === "idle" || phase === "reveal" ? 0 : 1 }}
            transition={{ duration: 0.5, ease: EASE, delay: i * STAGGER }}
            onAnimationComplete={() => {
              if (phase === "reveal" && i === BARS - 1) {
                busy.current = false;
                setPhase("idle");
              }
            }}
          />
        ))}
      </div>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[101] flex flex-col items-center justify-center gap-4 text-overlay-fg"
        initial={false}
        animate={{ opacity: covering ? 1 : 0 }}
        transition={{ duration: 0.25, delay: covering ? 0.3 : 0 }}
      >
        <img src="/logo.png" alt="" width={44} height={44} />
        <span className="label !text-overlay-fg/70">{label || "LoopsX Studio"}</span>
      </motion.div>
    </Ctx.Provider>
  );
}

export function TLink({
  href,
  label,
  children,
  className,
  ...rest
}: Omit<React.ComponentProps<typeof Link>, "href"> & { href: string; label?: string }) {
  const { go } = useContext(Ctx);
  return (
    <Link
      href={href}
      className={className}
      {...rest}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        go(href, label);
      }}
    >
      {children}
    </Link>
  );
}
