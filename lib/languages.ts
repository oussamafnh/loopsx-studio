export type CodeKey =
  | "pseudocode-en"
  | "pseudocode-fr"
  | "java"
  | "cpp"
  | "csharp"
  | "javascript"
  | "typescript";

export type IconName = "pseudocode" | "java" | "cpp" | "csharp" | "javascript" | "typescript";

export type Mark = { outer: number; from: number; to: number };
export type CodeEntry = { text: string; lines: Mark[] };
export type CodeMap = Record<CodeKey, CodeEntry>;

export type Language = {
  id: string;
  label: string;
  icon: IconName;
  variants: { key: CodeKey; label: string }[];
};

export const languages: Language[] = [
  {
    id: "pseudocode",
    label: "Pseudocode",
    icon: "pseudocode",
    variants: [
      { key: "pseudocode-en", label: "EN" },
      { key: "pseudocode-fr", label: "FR" },
    ],
  },
  { id: "java", label: "Java", icon: "java", variants: [{ key: "java", label: "Java" }] },
  { id: "cpp", label: "C++", icon: "cpp", variants: [{ key: "cpp", label: "C++" }] },
  { id: "csharp", label: "C#", icon: "csharp", variants: [{ key: "csharp", label: "C#" }] },
  {
    id: "js",
    label: "JS / TS",
    icon: "javascript",
    variants: [
      { key: "javascript", label: "JS" },
      { key: "typescript", label: "TS" },
    ],
  },
];

export const FILE_NAMES: Record<CodeKey, string> = {
  "pseudocode-en": "algorithm.txt",
  "pseudocode-fr": "algorithme.txt",
  java: "Main.java",
  cpp: "main.cpp",
  csharp: "Program.cs",
  javascript: "pattern.js",
  typescript: "pattern.ts",
};

export const CODE_KEYS = Object.keys(FILE_NAMES) as CodeKey[];

export function languageOf(key: CodeKey) {
  return languages.find((l) => l.variants.some((v) => v.key === key)) ?? languages[0];
}
