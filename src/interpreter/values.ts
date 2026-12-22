import type { Stmt } from "../parser/ast";
import type { Environment } from "./environment";

export interface LimeFunction {
  kind: "function";
  name: string;
  params: string[];
  body: Stmt[];
  closure: Environment;
}

export interface NativeFunction {
  kind: "native";
  name: string;
  arity: number; // -1 = any number of arguments
  call: (args: Value[]) => Value;
}

export type Value = number | string | boolean | null | LimeFunction | NativeFunction | Value[] | Map<string, Value>;

export function stringify(v: Value, seen = new Set<Value>()): string {
  if (v instanceof Map) {
    if (seen.has(v)) return "{...}";
    seen.add(v);
    const text = `{${[...v].map(([k, x]) => `${k}: ${stringify(x, seen)}`).join(", ")}}`;
    seen.delete(v);
    return text;
  }
  if (Array.isArray(v)) {
    if (seen.has(v)) return "[...]";
    seen.add(v);
    const text = `[${v.map((x) => stringify(x, seen)).join(", ")}]`;
    seen.delete(v);
    return text;
  }
  if (v === null) return "nil";
  if (typeof v === "object") return `<fn ${v.name}>`;
  return String(v);
}

export function equals(a: Value, b: Value): boolean {
  if (a === b) return true;
  if (a instanceof Map && b instanceof Map) {
    return a.size === b.size && [...a].every(([k, x]) => b.has(k) && equals(x, b.get(k)!));
  }
  if (!Array.isArray(a) || !Array.isArray(b)) return false;
  return a.length === b.length && a.every((x, i) => equals(x, b[i]));
}
