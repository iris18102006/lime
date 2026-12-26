import type { Environment } from "./environment";
import { equals, stringify, type Value } from "./values";

const isWhole = (v: Value): v is number => typeof v === "number" && Number.isInteger(v);

function number(v: Value, name: string): number {
  if (typeof v !== "number") throw new Error(`${name}() expects a number`);
  return v;
}

function text(v: Value, name: string): string {
  if (typeof v !== "string") throw new Error(`${name}() expects a string`);
  return v;
}

function list(v: Value, name: string): Value[] {
  if (!Array.isArray(v)) throw new Error(`${name}() expects a list`);
  return v;
}

function count_(v: Value, name: string): number {
  if (!isWhole(v) || v < 0 || v > 100_000) throw new Error(`${name}() expects a whole number from 0 to 100000`);
  return v;
}

function dict(v: Value, name: string): Map<string, Value> {
  if (!(v instanceof Map)) throw new Error(`${name}() expects a map`);
  return v;
}

export function defineBuiltins(
  globals: Environment,
  out: (text: string) => void,
  invoke: (fn: Value, args: Value[]) => Value,
): void {
  globals.define("print", {
    kind: "native",
    name: "print",
    arity: -1,
    call: (args) => {
      out(args.map((a) => stringify(a)).join(" "));
      return null;
    },
  });

  globals.define("len", {
    kind: "native",
    name: "len",
    arity: 1,
    call: ([v]) => {
      if (v instanceof Map) return v.size;
      if (typeof v !== "string" && !Array.isArray(v)) {
        throw new Error("len() expects a string or list");
      }
      return v.length;
    },
  });

  globals.define("push", {
    kind: "native",
    name: "push",
    arity: 2,
    call: ([list, item]) => {
      if (!Array.isArray(list)) throw new Error("push() expects a list");
      list.push(item);
      return null;
    },
  });

  globals.define("pop", {
    kind: "native",
    name: "pop",
    arity: 1,
    call: ([list]) => {
      if (!Array.isArray(list) || list.length === 0) {
        throw new Error("pop() expects a non-empty list");
      }
      return list.pop() as Value;
    },
  });

  globals.define("range", {
    kind: "native",
    name: "range",
    arity: -1,
    call: (args) => {
      const [start, end] = args.length === 1 ? [0, args[0]] : args;
      if (args.length > 2 || !isWhole(start) || !isWhole(end) || end - start > 100_000) {
        throw new Error("range() expects 1 or 2 whole numbers, up to 100000 items");
      }
      return Array.from({ length: Math.max(0, end - start) }, (_, i) => start + i);
    },
  });

  globals.define("join", {
    kind: "native",
    name: "join",
    arity: 2,
    call: ([list, sep]) => {
      if (!Array.isArray(list) || typeof sep !== "string") {
        throw new Error("join() expects a list and a string");
      }
      return list.map((x) => stringify(x)).join(sep);
    },
  });

  globals.define("contains", {
    kind: "native",
    name: "contains",
    arity: 2,
    call: ([list, item]) => {
      if (!Array.isArray(list)) throw new Error("contains() expects a list");
      return list.some((x) => equals(x, item));
    },
  });

  globals.define("clock", {
    kind: "native",
    name: "clock",
    arity: 0,
    call: () => Date.now() / 1000,
  });

  globals.define("str", {
    kind: "native",
    name: "str",
    arity: 1,
    call: ([v]) => stringify(v),
  });

  globals.define("num", {
    kind: "native",
    name: "num",
    arity: 1,
    call: ([v]) => {
      const n = typeof v === "string" && v.trim() !== "" ? Number(v) : NaN;
      return Number.isNaN(n) ? null : n;
    },
  });

  globals.define("type", {
    kind: "native",
    name: "type",
    arity: 1,
    call: ([v]) => {
      if (v === null) return "nil";
      if (Array.isArray(v)) return "list";
      if (v instanceof Map) return "map";
      return typeof v === "object" ? "function" : typeof v;
    },
  });

  globals.define("floor", {
    kind: "native",
    name: "floor",
    arity: 1,
    call: ([v]) => Math.floor(number(v, "floor")),
  });

  globals.define("round", {
    kind: "native",
    name: "round",
    arity: 1,
    call: ([v]) => Math.round(number(v, "round")),
  });

  globals.define("abs", {
    kind: "native",
    name: "abs",
    arity: 1,
    call: ([v]) => Math.abs(number(v, "abs")),
  });

  globals.define("sqrt", {
    kind: "native",
    name: "sqrt",
    arity: 1,
    call: ([v]) => {
      const n = number(v, "sqrt");
      if (n < 0) throw new Error("sqrt() of a negative number");
      return Math.sqrt(n);
    },
  });

  globals.define("random", {
    kind: "native",
    name: "random",
    arity: 0,
    call: () => Math.random(),
  });

  globals.define("upper", {
    kind: "native",
    name: "upper",
    arity: 1,
    call: ([v]) => text(v, "upper").toUpperCase(),
  });

  globals.define("lower", {
    kind: "native",
    name: "lower",
    arity: 1,
    call: ([v]) => text(v, "lower").toLowerCase(),
  });

  globals.define("split", {
    kind: "native",
    name: "split",
    arity: 2,
    call: ([v, sep]) => text(v, "split").split(text(sep, "split")),
  });

  globals.define("reverse", {
    kind: "native",
    name: "reverse",
    arity: 1,
    call: ([v]) => {
      if (Array.isArray(v)) return [...v].reverse();
      return [...text(v, "reverse")].reverse().join("");
    },
  });

  globals.define("sort", {
    kind: "native",
    name: "sort",
    arity: 1,
    call: ([v]) => {
      if (!Array.isArray(v)) throw new Error("sort() expects a list");
      if (v.every((x) => typeof x === "number")) return [...(v as number[])].sort((a, b) => a - b);
      if (v.every((x) => typeof x === "string")) return [...(v as string[])].sort();
      throw new Error("sort() needs all numbers or all strings");
    },
  });

  globals.define("map", {
    kind: "native",
    name: "map",
    arity: 2,
    call: ([xs, fn]) => list(xs, "map").map((x) => invoke(fn, [x])),
  });

  globals.define("filter", {
    kind: "native",
    name: "filter",
    arity: 2,
    call: ([xs, fn]) => list(xs, "filter").filter((x) => {
      const keep = invoke(fn, [x]);
      return keep !== null && keep !== false;
    }),
  });

  globals.define("reduce", {
    kind: "native",
    name: "reduce",
    arity: 3,
    call: ([xs, fn, start]) => list(xs, "reduce").reduce((acc: Value, x) => invoke(fn, [acc, x]), start),
  });

  globals.define("keys", {
    kind: "native",
    name: "keys",
    arity: 1,
    call: ([m]) => {
      if (!(m instanceof Map)) throw new Error("keys() expects a map");
      return [...m.keys()];
    },
  });

  globals.define("ceil", {
    kind: "native",
    name: "ceil",
    arity: 1,
    call: ([v]) => Math.ceil(number(v, "ceil")),
  });

  globals.define("trunc", {
    kind: "native",
    name: "trunc",
    arity: 1,
    call: ([v]) => Math.trunc(number(v, "trunc")),
  });

  globals.define("sign", {
    kind: "native",
    name: "sign",
    arity: 1,
    call: ([v]) => Math.sign(number(v, "sign")),
  });

  globals.define("pow", {
    kind: "native",
    name: "pow",
    arity: 2,
    call: ([a, b]) => number(a, "pow") ** number(b, "pow"),
  });

  globals.define("log", {
    kind: "native",
    name: "log",
    arity: 1,
    call: ([v]) => Math.log(number(v, "log")),
  });

  globals.define("sin", {
    kind: "native",
    name: "sin",
    arity: 1,
    call: ([v]) => Math.sin(number(v, "sin")),
  });

  globals.define("cos", {
    kind: "native",
    name: "cos",
    arity: 1,
    call: ([v]) => Math.cos(number(v, "cos")),
  });

  globals.define("tan", {
    kind: "native",
    name: "tan",
    arity: 1,
    call: ([v]) => Math.tan(number(v, "tan")),
  });

  globals.define("min", {
    kind: "native",
    name: "min",
    arity: 2,
    call: ([a, b]) => Math.min(number(a, "min"), number(b, "min")),
  });

  globals.define("max", {
    kind: "native",
    name: "max",
    arity: 2,
    call: ([a, b]) => Math.max(number(a, "max"), number(b, "max")),
  });

  globals.define("clamp", {
    kind: "native",
    name: "clamp",
    arity: 3,
    call: ([v, lo, hi]) => {
      if (number(lo, "clamp") > number(hi, "clamp")) throw new Error("clamp() needs lo <= hi");
      return Math.min(Math.max(number(v, "clamp"), number(lo, "clamp")), number(hi, "clamp"));
    },
  });

  globals.define("sum", {
    kind: "native",
    name: "sum",
    arity: 1,
    call: ([xs]) => list(xs, "sum").reduce((t: number, x) => t + number(x, "sum"), 0),
  });

  globals.define("trim", {
    kind: "native",
    name: "trim",
    arity: 1,
    call: ([s]) => text(s, "trim").trim(),
  });

  globals.define("starts_with", {
    kind: "native",
    name: "starts_with",
    arity: 2,
    call: ([s, p]) => text(s, "starts_with").startsWith(text(p, "starts_with")),
  });

  globals.define("ends_with", {
    kind: "native",
    name: "ends_with",
    arity: 2,
    call: ([s, p]) => text(s, "ends_with").endsWith(text(p, "ends_with")),
  });

  globals.define("replace", {
    kind: "native",
    name: "replace",
    arity: 3,
    call: ([s, a, b]) => text(s, "replace").split(text(a, "replace")).join(text(b, "replace")),
  });

  globals.define("repeat", {
    kind: "native",
    name: "repeat",
    arity: 2,
    call: ([s, n]) => text(s, "repeat").repeat(count_(n, "repeat")),
  });

  globals.define("find", {
    kind: "native",
    name: "find",
    arity: 2,
    call: ([s, p]) => text(s, "find").indexOf(text(p, "find")),
  });

  globals.define("chars", {
    kind: "native",
    name: "chars",
    arity: 1,
    call: ([s]) => [...text(s, "chars")],
  });

  globals.define("pad_left", {
    kind: "native",
    name: "pad_left",
    arity: 3,
    call: ([s, n, c]) => text(s, "pad_left").padStart(count_(n, "pad_left"), text(c, "pad_left")),
  });

  globals.define("pad_right", {
    kind: "native",
    name: "pad_right",
    arity: 3,
    call: ([s, n, c]) => text(s, "pad_right").padEnd(count_(n, "pad_right"), text(c, "pad_right")),
  });

  globals.define("capitalize", {
    kind: "native",
    name: "capitalize",
    arity: 1,
    call: ([s]) => text(s, "capitalize").charAt(0).toUpperCase() + text(s, "capitalize").slice(1),
  });

  globals.define("first", {
    kind: "native",
    name: "first",
    arity: 1,
    call: ([xs]) => list(xs, "first")[0] ?? null,
  });

  globals.define("last", {
    kind: "native",
    name: "last",
    arity: 1,
    call: ([xs]) => list(xs, "last").at(-1) ?? null,
  });

  globals.define("slice", {
    kind: "native",
    name: "slice",
    arity: 3,
    call: ([xs, a, b]) => list(xs, "slice").slice(number(a, "slice"), number(b, "slice")),
  });

  globals.define("unique", {
    kind: "native",
    name: "unique",
    arity: 1,
    call: ([xs]) => list(xs, "unique").filter((x, i, all) => all.findIndex((y) => equals(x, y)) === i),
  });

  globals.define("flatten", {
    kind: "native",
    name: "flatten",
    arity: 1,
    call: ([xs]) => list(xs, "flatten").flatMap((x) => (Array.isArray(x) ? x : [x])),
  });

  globals.define("zip", {
    kind: "native",
    name: "zip",
    arity: 2,
    call: ([a, b]) => list(a, "zip").slice(0, list(b, "zip").length).map((x, i) => [x, list(b, "zip")[i]]),
  });

  globals.define("count", {
    kind: "native",
    name: "count",
    arity: 2,
    call: ([xs, v]) => list(xs, "count").filter((x) => equals(x, v)).length,
  });

  globals.define("insert", {
    kind: "native",
    name: "insert",
    arity: 3,
    call: ([xs, i, v]) => (list(xs, "insert").splice(count_(i, "insert"), 0, v), null),
  });

  globals.define("remove_at", {
    kind: "native",
    name: "remove_at",
    arity: 2,
    call: ([xs, i]) => list(xs, "remove_at").splice(count_(i, "remove_at"), 1)[0] ?? null,
  });

  globals.define("values", {
    kind: "native",
    name: "values",
    arity: 1,
    call: ([m]) => [...dict(m, "values").values()],
  });

  globals.define("has", {
    kind: "native",
    name: "has",
    arity: 2,
    call: ([m, k]) => dict(m, "has").has(stringify(k)),
  });

  globals.define("remove", {
    kind: "native",
    name: "remove",
    arity: 2,
    call: ([m, k]) => dict(m, "remove").delete(stringify(k)),
  });

  globals.define("entries", {
    kind: "native",
    name: "entries",
    arity: 1,
    call: ([m]) => [...dict(m, "entries")].map(([k, v]) => [k, v]),
  });

  globals.define("gcd", {
    kind: "native",
    name: "gcd",
    arity: 2,
    call: ([a, b]) => ((a: number, b: number) => { while (b) [a, b] = [b, a % b]; return a; })(((x: number) => { if (!Number.isInteger(x) || x < 0 || x > 1_000_000_000) throw new Error("gcd() expects a whole number from 0 to 1000000000"); return x; })(number(a, "gcd")), ((x: number) => { if (!Number.isInteger(x) || x < 0 || x > 1_000_000_000) throw new Error("gcd() expects a whole number from 0 to 1000000000"); return x; })(number(b, "gcd"))),
  });

  globals.define("lcm", {
    kind: "native",
    name: "lcm",
    arity: 2,
    call: ([a, b]) => ((a: number, b: number) => a && b ? (a / ((a: number, b: number) => { while (b) [a, b] = [b, a % b]; return a; })(a, b)) * b : 0)(((x: number) => { if (!Number.isInteger(x) || x < 0 || x > 1_000_000_000) throw new Error("lcm() expects a whole number from 0 to 1000000000"); return x; })(number(a, "lcm")), ((x: number) => { if (!Number.isInteger(x) || x < 0 || x > 1_000_000_000) throw new Error("lcm() expects a whole number from 0 to 1000000000"); return x; })(number(b, "lcm"))),
  });

  globals.define("factorial", {
    kind: "native",
    name: "factorial",
    arity: 1,
    call: ([n]) => ((n: number) => { if (n > 170) throw new Error("factorial() is limited to 170"); let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; })(((x: number) => { if (!Number.isInteger(x) || x < 0 || x > 1_000_000_000) throw new Error("factorial() expects a whole number from 0 to 1000000000"); return x; })(number(n, "factorial"))),
  });

  globals.define("is_prime", {
    kind: "native",
    name: "is_prime",
    arity: 1,
    call: ([n]) => ((n: number) => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; })(((x: number) => { if (!Number.isInteger(x) || x < 0 || x > 1_000_000_000) throw new Error("is_prime() expects a whole number from 0 to 1000000000"); return x; })(number(n, "is_prime"))),
  });

  globals.define("exp", {
    kind: "native",
    name: "exp",
    arity: 1,
    call: ([x]) => Math.exp(number(x, "exp")),
  });

  globals.define("log10", {
    kind: "native",
    name: "log10",
    arity: 1,
    call: ([x]) => Math.log10(number(x, "log10")),
  });

  globals.define("cbrt", {
    kind: "native",
    name: "cbrt",
    arity: 1,
    call: ([x]) => Math.cbrt(number(x, "cbrt")),
  });

  globals.define("hypot", {
    kind: "native",
    name: "hypot",
    arity: 2,
    call: ([a, b]) => Math.hypot(number(a, "hypot"), number(b, "hypot")),
  });

  globals.define("average", {
    kind: "native",
    name: "average",
    arity: 1,
    call: ([xs]) => ((ns: number[]) => ns.length ? ns.reduce((a, b) => a + b, 0) / ns.length : null)(list(xs, "average").map((x) => number(x, "average"))),
  });

  globals.define("median", {
    kind: "native",
    name: "median",
    arity: 1,
    call: ([xs]) => ((ns: number[]) => { if (!ns.length) return null; const m = Math.floor(ns.length / 2); return ns.length % 2 ? ns[m] : (ns[m - 1] + ns[m]) / 2; })(list(xs, "median").map((x) => number(x, "median")).sort((a, b) => a - b)),
  });

  globals.define("product", {
    kind: "native",
    name: "product",
    arity: 1,
    call: ([xs]) => list(xs, "product").reduce<number>((a, x) => a * number(x, "product"), 1),
  });

  globals.define("index_of", {
    kind: "native",
    name: "index_of",
    arity: 2,
    call: ([xs, v]) => list(xs, "index_of").findIndex((x) => equals(x, v)),
  });

  globals.define("take", {
    kind: "native",
    name: "take",
    arity: 2,
    call: ([xs, n]) => list(xs, "take").slice(0, count_(n, "take")),
  });

  globals.define("drop", {
    kind: "native",
    name: "drop",
    arity: 2,
    call: ([xs, n]) => list(xs, "drop").slice(count_(n, "drop")),
  });

  globals.define("chunk", {
    kind: "native",
    name: "chunk",
    arity: 2,
    call: ([xs, n]) => ((items: Value[], size: number) => { if (size < 1) throw new Error("chunk() size must be at least 1"); return Array.from({ length: Math.ceil(items.length / size) }, (_, i) => items.slice(i * size, (i + 1) * size)); })(list(xs, "chunk"), count_(n, "chunk")),
  });

  globals.define("words", {
    kind: "native",
    name: "words",
    arity: 1,
    call: ([s]) => text(s, "words").split(/\s+/).filter(Boolean),
  });

  globals.define("lines", {
    kind: "native",
    name: "lines",
    arity: 1,
    call: ([s]) => text(s, "lines").split("\n"),
  });

  globals.define("title", {
    kind: "native",
    name: "title",
    arity: 1,
    call: ([s]) => text(s, "title").replace(/(^|\s)\S/g, (m) => m.toUpperCase()),
  });

  globals.define("is_digit", {
    kind: "native",
    name: "is_digit",
    arity: 1,
    call: ([s]) => /^[0-9]+$/.test(text(s, "is_digit")),
  });

  globals.define("merge", {
    kind: "native",
    name: "merge",
    arity: 2,
    call: ([a, b]) => new Map([...dict(a, "merge"), ...dict(b, "merge")]),
  });

  globals.define("is_empty", {
    kind: "native",
    name: "is_empty",
    arity: 1,
    call: ([x]) => (x instanceof Map ? x.size : typeof x === "string" ? x.length : list(x, "is_empty").length) === 0,
  });

  globals.define("is_even", {
    kind: "native",
    name: "is_even",
    arity: 1,
    call: ([n]) => number(n, "is_even") % 2 === 0,
  });

  globals.define("is_odd", {
    kind: "native",
    name: "is_odd",
    arity: 1,
    call: ([n]) => Math.abs(number(n, "is_odd") % 2) === 1,
  });

  globals.define("is_upper", {
    kind: "native",
    name: "is_upper",
    arity: 1,
    call: ([s]) => /^[A-Z]+$/.test(text(s, "is_upper")),
  });

  globals.define("is_lower", {
    kind: "native",
    name: "is_lower",
    arity: 1,
    call: ([s]) => /^[a-z]+$/.test(text(s, "is_lower")),
  });

  globals.define("is_alpha", {
    kind: "native",
    name: "is_alpha",
    arity: 1,
    call: ([s]) => /^\p{L}+$/u.test(text(s, "is_alpha")),
  });

  globals.define("is_space", {
    kind: "native",
    name: "is_space",
    arity: 1,
    call: ([s]) => /^\s+$/.test(text(s, "is_space")),
  });

  globals.define("swap_case", {
    kind: "native",
    name: "swap_case",
    arity: 1,
    call: ([s]) => [...text(s, "swap_case")].map((c) => (c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase())).join(""),
  });

  globals.define("char_code", {
    kind: "native",
    name: "char_code",
    arity: 1,
    call: ([s]) => text(s, "char_code").codePointAt(0) ?? null,
  });

  globals.define("from_char_code", {
    kind: "native",
    name: "from_char_code",
    arity: 1,
    call: ([n]) => String.fromCodePoint(count_(n, "from_char_code")),
  });

  globals.define("truncate", {
    kind: "native",
    name: "truncate",
    arity: 2,
    call: ([s, n]) => [...text(s, "truncate")].slice(0, count_(n, "truncate")).join(""),
  });

  globals.define("remove_prefix", {
    kind: "native",
    name: "remove_prefix",
    arity: 2,
    call: ([s, p]) => ((a: string, b: string) => (a.startsWith(b) ? a.slice(b.length) : a))(text(s, "remove_prefix"), text(p, "remove_prefix")),
  });

  globals.define("remove_suffix", {
    kind: "native",
    name: "remove_suffix",
    arity: 2,
    call: ([s, p]) => ((a: string, b: string) => (b && a.endsWith(b) ? a.slice(0, -b.length) : a))(text(s, "remove_suffix"), text(p, "remove_suffix")),
  });

  globals.define("log2", {
    kind: "native",
    name: "log2",
    arity: 1,
    call: ([x]) => Math.log2(number(x, "log2")),
  });

  globals.define("asin", {
    kind: "native",
    name: "asin",
    arity: 1,
    call: ([x]) => Math.asin(number(x, "asin")),
  });

  globals.define("acos", {
    kind: "native",
    name: "acos",
    arity: 1,
    call: ([x]) => Math.acos(number(x, "acos")),
  });

  globals.define("atan", {
    kind: "native",
    name: "atan",
    arity: 1,
    call: ([x]) => Math.atan(number(x, "atan")),
  });

  globals.define("atan2", {
    kind: "native",
    name: "atan2",
    arity: 2,
    call: ([y, x]) => Math.atan2(number(y, "atan2"), number(x, "atan2")),
  });

  globals.define("degrees", {
    kind: "native",
    name: "degrees",
    arity: 1,
    call: ([r]) => (number(r, "degrees") * 180) / Math.PI,
  });

  globals.define("radians", {
    kind: "native",
    name: "radians",
    arity: 1,
    call: ([d]) => (number(d, "radians") * Math.PI) / 180,
  });

  globals.define("pi", {
    kind: "native",
    name: "pi",
    arity: 0,
    call: () => Math.PI,
  });

  globals.define("digits", {
    kind: "native",
    name: "digits",
    arity: 1,
    call: ([n]) => [...String(count_(n, "digits"))].map(Number),
  });

  globals.define("to_fixed", {
    kind: "native",
    name: "to_fixed",
    arity: 2,
    call: ([x, n]) => number(x, "to_fixed").toFixed(Math.min(count_(n, "to_fixed"), 20)),
  });

  globals.define("to_binary", {
    kind: "native",
    name: "to_binary",
    arity: 1,
    call: ([n]) => count_(n, "to_binary").toString(2),
  });

  globals.define("to_hex", {
    kind: "native",
    name: "to_hex",
    arity: 1,
    call: ([n]) => count_(n, "to_hex").toString(16),
  });

  globals.define("compact", {
    kind: "native",
    name: "compact",
    arity: 1,
    call: ([xs]) => list(xs, "compact").filter((x) => x !== null),
  });

  globals.define("max_of", {
    kind: "native",
    name: "max_of",
    arity: 1,
    call: ([xs]) => list(xs, "max_of").reduce<number | null>((m, x) => (m === null ? number(x, "max_of") : Math.max(m, number(x, "max_of"))), null),
  });

  globals.define("min_of", {
    kind: "native",
    name: "min_of",
    arity: 1,
    call: ([xs]) => list(xs, "min_of").reduce<number | null>((m, x) => (m === null ? number(x, "min_of") : Math.min(m, number(x, "min_of"))), null),
  });

  globals.define("rotate", {
    kind: "native",
    name: "rotate",
    arity: 2,
    call: ([xs, n]) => ((a: Value[], k: number) => { const i = a.length ? k % a.length : 0; return [...a.slice(i), ...a.slice(0, i)]; })(list(xs, "rotate"), count_(n, "rotate")),
  });

  globals.define("difference", {
    kind: "native",
    name: "difference",
    arity: 2,
    call: ([a, b]) => list(a, "difference").filter((x) => !list(b, "difference").some((y) => equals(x, y))),
  });

  globals.define("intersection", {
    kind: "native",
    name: "intersection",
    arity: 2,
    call: ([a, b]) => list(a, "intersection").filter((x) => list(b, "intersection").some((y) => equals(x, y))),
  });

  globals.define("union", {
    kind: "native",
    name: "union",
    arity: 2,
    call: ([a, b]) => [...list(a, "union"), ...list(b, "union")].filter((x, i, all) => all.findIndex((y) => equals(x, y)) === i),
  });

  globals.define("frequencies", {
    kind: "native",
    name: "frequencies",
    arity: 1,
    call: ([xs]) => list(xs, "frequencies").reduce<Map<string, Value>>((m, x) => m.set(stringify(x), ((m.get(stringify(x)) as number) ?? 0) + 1), new Map()),
  });

  globals.define("from_entries", {
    kind: "native",
    name: "from_entries",
    arity: 1,
    call: ([xs]) => new Map(list(xs, "from_entries").map((p): [string, Value] => { const [k, v] = list(p, "from_entries"); return [stringify(k), v ?? null]; })),
  });

  globals.define("invert", {
    kind: "native",
    name: "invert",
    arity: 1,
    call: ([m]) => new Map([...dict(m, "invert")].map(([k, v]): [string, Value] => [stringify(v), k])),
  });

  globals.define("get", {
    kind: "native",
    name: "get",
    arity: 3,
    call: ([m, k, d]) => dict(m, "get").has(stringify(k)) ? dict(m, "get").get(stringify(k))! : d,
  });

  globals.define("partition", {
    kind: "native",
    name: "partition",
    arity: 2,
    call: ([xs, fn]) => ((a: Value[]) => { const yes: Value[] = [], no: Value[] = []; for (const x of a) { const r = invoke(fn, [x]); (r !== null && r !== false ? yes : no).push(x); } return [yes, no]; })(list(xs, "partition")),
  });

  globals.define("every", {
    kind: "native",
    name: "every",
    arity: 2,
    call: ([xs, fn]) => list(xs, "every").every((x) => { const r = invoke(fn, [x]); return r !== null && r !== false; }),
  });

  globals.define("some", {
    kind: "native",
    name: "some",
    arity: 2,
    call: ([xs, fn]) => list(xs, "some").some((x) => { const r = invoke(fn, [x]); return r !== null && r !== false; }),
  });

  globals.define("find_first", {
    kind: "native",
    name: "find_first",
    arity: 2,
    call: ([xs, fn]) => list(xs, "find_first").find((x) => { const r = invoke(fn, [x]); return r !== null && r !== false; }) ?? null,
  });
}
