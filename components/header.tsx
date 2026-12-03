import Image from "next/image";
import { TLink } from "./transition";
import { ThemeToggle } from "./theme-toggle";
import { site } from "@/lib/site";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-md">
      <div className="container-x flex h-14 items-center justify-between">
        <TLink href="/" label={site.name} className="flex items-center gap-2.5">
          <Image src="/logo.png" width={26} height={26} alt="" priority />
          <span className="text-[15px] font-semibold tracking-tight">
            {site.short} <span className="font-normal text-muted">Studio</span>
          </span>
        </TLink>

        <nav className="flex items-center gap-1 sm:gap-2">
          <TLink
            href="/#gallery"
            label="Gallery"
            className="hidden h-9 items-center rounded-full px-4 text-[13px] font-medium text-muted transition-colors duration-300 hover:text-fg sm:flex"
          >
            Gallery
          </TLink>
          <TLink
            href="/pattern/15"
            label="Pyramid"
            className="hidden h-9 items-center rounded-full px-4 text-[13px] font-medium text-muted transition-colors duration-300 hover:text-fg sm:flex"
          >
            Try one
          </TLink>
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-fg transition-colors duration-300 hover:border-line-strong hover:bg-surface"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
              <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.7 5.4-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
            </svg>
          </a>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
