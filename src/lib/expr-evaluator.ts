export type AngleMode = "deg" | "rad";

const CONSTANTS: Record<string, number> = {
  pi: Math.PI,
  e: Math.E,
};

type UnaryFn = (x: number) => number;

function trigFns(mode: AngleMode): Record<string, UnaryFn> {
  const toRad = (x: number) => (mode === "deg" ? (x * Math.PI) / 180 : x);
  const fromRad = (x: number) => (mode === "deg" ? (x * 180) / Math.PI : x);
  return {
    sin: (x) => Math.sin(toRad(x)),
    cos: (x) => Math.cos(toRad(x)),
    tan: (x) => Math.tan(toRad(x)),
    asin: (x) => fromRad(Math.asin(x)),
    acos: (x) => fromRad(Math.acos(x)),
    atan: (x) => fromRad(Math.atan(x)),
    log: (x) => Math.log10(x),
    ln: (x) => Math.log(x),
    sqrt: (x) => Math.sqrt(x),
    abs: (x) => Math.abs(x),
    exp: (x) => Math.exp(x),
  };
}

type Token =
  | { type: "num"; value: number }
  | { type: "ident"; value: string }
  | { type: "op"; value: string }
  | { type: "lparen" }
  | { type: "rparen" }
  | { type: "comma" };

function tokenize(input: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  const s = input.replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-");

  while (i < s.length) {
    const c = s[i];
    if (c === " ") {
      i++;
      continue;
    }
    if (/[0-9.]/.test(c)) {
      let j = i;
      while (j < s.length && /[0-9.]/.test(s[j])) j++;
      tokens.push({ type: "num", value: parseFloat(s.slice(i, j)) });
      i = j;
      continue;
    }
    if (/[a-zA-Z]/.test(c)) {
      let j = i;
      while (j < s.length && /[a-zA-Z]/.test(s[j])) j++;
      tokens.push({ type: "ident", value: s.slice(i, j) });
      i = j;
      continue;
    }
    if (c === "(") {
      tokens.push({ type: "lparen" });
      i++;
      continue;
    }
    if (c === ")") {
      tokens.push({ type: "rparen" });
      i++;
      continue;
    }
    if (c === ",") {
      tokens.push({ type: "comma" });
      i++;
      continue;
    }
    if ("+-*/^%".includes(c)) {
      tokens.push({ type: "op", value: c });
      i++;
      continue;
    }
    if (c === "!") {
      tokens.push({ type: "op", value: "!" });
      i++;
      continue;
    }
    throw new Error(`Unexpected character: ${c}`);
  }
  return tokens;
}

function factorial(n: number): number {
  if (n < 0 || !Number.isInteger(n)) return NaN;
  let result = 1;
  for (let k = 2; k <= n; k++) result *= k;
  return result;
}

class Parser {
  tokens: Token[];
  pos = 0;
  fns: Record<string, UnaryFn>;

  constructor(tokens: Token[], mode: AngleMode) {
    this.tokens = tokens;
    this.fns = trigFns(mode);
  }

  peek() {
    return this.tokens[this.pos];
  }

  next() {
    return this.tokens[this.pos++];
  }

  parse(): number {
    const value = this.parseExpression();
    if (this.pos < this.tokens.length) {
      throw new Error("Unexpected trailing input");
    }
    return value;
  }

  parseExpression(): number {
    let value = this.parseTerm();
    while (this.peek()?.type === "op" && (this.peek() as { value: string }).value.match(/[+-]/)) {
      const op = (this.next() as { value: string }).value;
      const rhs = this.parseTerm();
      value = op === "+" ? value + rhs : value - rhs;
    }
    return value;
  }

  parseTerm(): number {
    let value = this.parsePower();
    while (
      this.peek()?.type === "op" &&
      (this.peek() as { value: string }).value.match(/[*/%]/)
    ) {
      const op = (this.next() as { value: string }).value;
      const rhs = this.parsePower();
      if (op === "*") value *= rhs;
      else if (op === "/") value /= rhs;
      else value = value % rhs;
    }
    return value;
  }

  parsePower(): number {
    const base = this.parseUnary();
    if (this.peek()?.type === "op" && (this.peek() as { value: string }).value === "^") {
      this.next();
      const exponent = this.parsePower();
      return Math.pow(base, exponent);
    }
    return base;
  }

  parseUnary(): number {
    const tok = this.peek();
    if (tok?.type === "op" && tok.value === "-") {
      this.next();
      return -this.parseUnary();
    }
    if (tok?.type === "op" && tok.value === "+") {
      this.next();
      return this.parseUnary();
    }
    return this.parsePostfix();
  }

  parsePostfix(): number {
    let value = this.parsePrimary();
    while (this.peek()?.type === "op" && (this.peek() as { value: string }).value === "!") {
      this.next();
      value = factorial(value);
    }
    return value;
  }

  parsePrimary(): number {
    const tok = this.next();
    if (!tok) throw new Error("Unexpected end of input");

    if (tok.type === "num") return tok.value;

    if (tok.type === "lparen") {
      const value = this.parseExpression();
      if (this.peek()?.type !== "rparen") throw new Error("Expected )");
      this.next();
      return value;
    }

    if (tok.type === "ident") {
      const name = tok.value.toLowerCase();
      if (this.peek()?.type === "lparen") {
        this.next();
        const arg = this.parseExpression();
        if (this.peek()?.type !== "rparen") throw new Error("Expected )");
        this.next();
        const fn = this.fns[name];
        if (!fn) throw new Error(`Unknown function: ${name}`);
        return fn(arg);
      }
      if (name in CONSTANTS) return CONSTANTS[name];
      throw new Error(`Unknown identifier: ${name}`);
    }

    throw new Error("Unexpected token");
  }
}

export function evaluate(expression: string, mode: AngleMode = "deg"): number {
  if (!expression.trim()) return 0;
  const tokens = tokenize(expression);
  const parser = new Parser(tokens, mode);
  return parser.parse();
}
