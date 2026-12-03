export type Hollow = { full: string[] } | null;

export type Loop = {
  from: string;
  to: string;
  spaces: string | null;
  stars: string;
  hollow: Hollow;
};

export type Row = { text: string; loop: number; i: number };

type Vars = Record<string, number>;

function evaluate(expr: string, vars: Vars): number {
  const tokens = expr.match(/\d+|[a-z]+|[()+\-*]/gi) ?? [];
  let pos = 0;

  const peek = () => tokens[pos];
  const next = () => tokens[pos++];

  function factor(): number {
    const t = next();
    if (t === "(") {
      const v = sum();
      next();
      return v;
    }
    if (/^\d+$/.test(t)) return Number(t);
    return vars[t] ?? 0;
  }

  function product(): number {
    let v = factor();
    while (peek() === "*") {
      next();
      v *= factor();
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

  return sum();
}

function holds(cond: string, vars: Vars): boolean {
  const [l, r] = cond.split("==").map((s) => s.trim());
  return evaluate(l, vars) === evaluate(r, vars);
}

export function renderPattern(loops: Loop[], n: number, char = "*"): Row[] {
  const rows: Row[] = [];
  loops.forEach((lp, li) => {
    const from = evaluate(lp.from, { n });
    const to = evaluate(lp.to, { n });
    for (let i = from; i <= to; i++) {
      const vars = { n, i };
      const sp = lp.spaces ? evaluate(lp.spaces, vars) : 0;
      const count = evaluate(lp.stars, vars);
      let line = " ".repeat(Math.max(sp, 0));
      const fullRow = lp.hollow ? lp.hollow.full.some((c) => holds(c, vars)) : false;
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
