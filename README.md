# LoopsX Studio

Star patterns with loop code in Pseudocode (EN/FR), Java, C++, C#, JavaScript and TypeScript.

## Run

```
npm install
npm run dev
```

## Where things live

- Colors: `app/globals.css` (`:root` for light, `[data-theme="dark"]` for dark). Everything reads these tokens, including syntax colors.
- Patterns: `data/patterns.json` (loop specs used by the preview and the explanation).
- Code: `data/code.json` (one entry per pattern and language, with `{{n}}` and `{{char}}` placeholders and line maps for the animation).
- Logo: `public/logo.png`, `public/logo.svg` and `app/icon.svg` (favicon).
- Site info and links: `lib/site.ts`.
- Page transition: `components/transition.tsx`.
- Footer: `components/footer.tsx` and `components/footer-printer.tsx`.
