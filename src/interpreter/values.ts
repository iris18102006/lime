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

export type Value = number | string | boolean | null | LimeFunction | NativeFunction;

export function stringify(v: Value): string {
  if (v === null) return "nil";
  if (typeof v === "object") return `<fn ${v.name}>`;
  return String(v);
}
