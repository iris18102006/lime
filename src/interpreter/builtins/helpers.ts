import type { NativeFunction, Value } from "../values";

/** What every group of built-ins gets to work with. */
export interface Tools {
  /** Adds one function to Lime. An arity of -1 means "any number of arguments". */
  def: (name: string, arity: number, call: NativeFunction["call"]) => void;
  /** Prints a line of output. */
  out: (text: string) => void;
  /** Calls a Lime function from TypeScript (used by map, filter and friends). */
  invoke: (fn: Value, args: Value[]) => Value;
}

// Each check below returns the value if it has the right type, or explains what was wrong.

export const isWhole = (v: Value): v is number => typeof v === "number" && Number.isInteger(v);

export const truthy = (v: Value): boolean => v !== null && v !== false;

export function number(v: Value, name: string): number {
  if (typeof v !== "number") throw new Error(`${name}() expects a number`);
  return v;
}

export function text(v: Value, name: string): string {
  if (typeof v !== "string") throw new Error(`${name}() expects a string`);
  return v;
}

export function list(v: Value, name: string): Value[] {
  if (!Array.isArray(v)) throw new Error(`${name}() expects a list`);
  return v;
}

/** A whole number small enough to safely build a list or string with. */
export function size(v: Value, name: string): number {
  if (!isWhole(v) || v < 0 || v > 100_000) {
    throw new Error(`${name}() expects a whole number from 0 to 100000`);
  }
  return v;
}

export function dict(v: Value, name: string): Map<string, Value> {
  if (!(v instanceof Map)) throw new Error(`${name}() expects a map`);
  return v;
}
