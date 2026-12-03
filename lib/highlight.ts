import type { CodeKey } from "./languages";

export type Token = { c: string; s: string };

type Grammar = { keywords: Set<string>; types: Set<string>; angle?: boolean };

const set = (s: string) => new Set(s.split(" "));

const GRAMMARS: Record<CodeKey, Grammar> = {
  "pseudocode-en": {
    keywords: set("Algorithm Variables Begin End For from to do If Then Else OR"),
    types: set("integer"),
  },
  "pseudocode-fr": {
    keywords: set("Algorithme Variables Début Fin Pour de à faire FinPour Si Alors Sinon FinSi OU"),
    types: set("entier"),
  },
  java: {
    keywords: set("public static class void if else for return new"),
    types: set("int String System"),
  },
  cpp: {
    keywords: set("#include using namespace if else for return"),
    types: set("int cout endl"),
    angle: true,
  },
  csharp: {
    keywords: set("using class static void if else for return"),
    types: set("int Program Console"),
  },
  javascript: {
    keywords: set("const let for if else return function"),
    types: set(""),
  },
  typescript: {
    keywords: set("const let for if else return function"),
    types: set("number string boolean"),
  },
};

const MASTER = /("(?:[^"\\]|\\.)*")|(\/\/.*)|(\d+)|(<[a-z]+>)|([\p{L}_#][\p{L}\p{N}_]*)|(\s+)|(.)/gu;

export function highlight(text: string, key: CodeKey): Token[][] {
  const g = GRAMMARS[key];
  const lines = text.replace(/\n$/, "").split("\n");
  return lines.map((line) => {
    const out: Token[] = [];
    MASTER.lastIndex = 0;
    let m: RegExpExecArray | null;
    while ((m = MASTER.exec(line)) !== null) {
      const [full, str, com, num, ang, word, space] = m;
      if (str) out.push({ c: "syn-string", s: str });
      else if (com) out.push({ c: "syn-comment", s: com });
      else if (num) out.push({ c: "syn-number", s: num });
      else if (ang) out.push({ c: g.angle ? "syn-string" : "syn-punct", s: ang });
      else if (word) {
        const rest = line.slice(MASTER.lastIndex).trimStart();
        if (g.keywords.has(word)) out.push({ c: "syn-keyword", s: word });
        else if (g.types.has(word)) out.push({ c: "syn-type", s: word });
        else if (rest.startsWith("(")) out.push({ c: "syn-fn", s: word });
        else out.push({ c: "", s: word });
      } else if (space) out.push({ c: "", s: space });
      else out.push({ c: "syn-punct", s: full });
    }
    return out;
  });
}
