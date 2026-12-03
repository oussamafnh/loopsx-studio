export type Loop = {
  from: string;
  to: string;
  spaces: string | null;
  stars: string;
  hollow: { full: string[] } | null;
};

export type LoopsSpec = { kind: "loops"; loops: Loop[] };
export type GridSpec = { kind: "grid"; rows: string; cols: string; cond: string };
export type Spec = LoopsSpec | GridSpec;

export type Row = { text: string; loop: number; i: number };

type Vars = Record<string, number>;

const TOKEN = /\d+|[a-z]+|==|!=|<=|>=|&&|\|\||[()+\-*/%<>!]/gi;

export function evaluate(expr: string, vars: Vars): number {
  const tokens = expr.match(TOKEN) ?? [];
  let pos = 0;
  const peek = () => tokens[pos];
  const next = () => tokens[pos++];

  function factor(): number {
    const t = next();
    if (t === "(") {
      const v = or();
      next();
      return v;
    }
    if (t === "!") return factor() ? 0 : 1;
    if (t === "-") return -factor();
    if (/^\d+$/.test(t)) return Number(t);
    return vars[t] ?? 0;
  }

  function product(): number {
    let v = factor();
    while (peek() === "*" || peek() === "%" || peek() === "/") {
      const op = next();
      const r = factor();
      if (op === "*") v *= r;
      else if (op === "%") v %= r;
      else v = Math.trunc(v / r);
    }
    return v;
  }

  function sum(): number {
    let v = product();
    while (peek() === "+" || peek() === "-") {
      const op = next();
      const r = product();
      v = op === "+" ? v + r : v - r;
    }
    return v;
  }

  function rel(): number {
    let v = sum();
    while (peek() === "<" || peek() === "<=" || peek() === ">" || peek() === ">=") {
      const op = next();
      const r = sum();
      v = (op === "<" ? v < r : op === "<=" ? v <= r : op === ">" ? v > r : v >= r) ? 1 : 0;
    }
    return v;
  }

  function eq(): number {
    let v = rel();
    while (peek() === "==" || peek() === "!=") {
      const op = next();
      const r = rel();
      v = (op === "==" ? v === r : v !== r) ? 1 : 0;
    }
    return v;
  }

  function and(): number {
    let v = eq();
    while (peek() === "&&") {
      next();
      const r = eq();
      v = v && r ? 1 : 0;
    }
    return v;
  }

  function or(): number {
    let v = and();
    while (peek() === "||") {
      next();
      const r = and();
      v = v || r ? 1 : 0;
    }
    return v;
  }

  return or();
}

export function renderPattern(spec: Spec, n: number, char = "*"): Row[] {
  const rows: Row[] = [];

  if (spec.kind === "grid") {
    const r = evaluate(spec.rows, { n });
    const c = evaluate(spec.cols, { n });
    for (let i = 1; i <= r; i++) {
      let line = "";
      for (let j = 1; j <= c; j++) line += evaluate(spec.cond, { n, i, j }) ? char : " ";
      rows.push({ text: line, loop: 0, i });
    }
    return rows;
  }

  spec.loops.forEach((lp, li) => {
    const from = evaluate(lp.from, { n });
    const to = evaluate(lp.to, { n });
    for (let i = from; i <= to; i++) {
      const vars = { n, i };
      const sp = lp.spaces ? evaluate(lp.spaces, vars) : 0;
      const count = evaluate(lp.stars, vars);
      let line = " ".repeat(Math.max(sp, 0));
      const fullRow = lp.hollow ? lp.hollow.full.some((c) => evaluate(c, vars)) : false;
      for (let j = 1; j <= count; j++) {
        if (!lp.hollow || fullRow || j === 1 || j === count) line += char;
        else line += " ";
      }
      rows.push({ text: line, loop: li, i });
    }
  });
  return rows;
}

export function humanize(expr: string): string {
  return expr
    .replace(/(\d) \* \(/g, "$1(")
    .replace(/(\d) \* ([a-z])/g, "$1$2")
    .replace(/ \* /g, " × ")
    .replace(/ - /g, " − ");
}
