// All of Lime's built-in functions, one file per topic.
import type { Environment } from "../environment";
import type { Value } from "../values";
import type { Tools } from "./helpers";
import { defineCore } from "./core";
import { defineLists } from "./lists";
import { defineStrings } from "./strings";
import { defineMath } from "./math";
import { defineMaps } from "./maps";
import { defineTypes } from "./types";

export function defineBuiltins(
  globals: Environment,
  out: Tools["out"],
  invoke: (fn: Value, args: Value[]) => Value,
): void {
  const tools: Tools = {
    out,
    invoke,
    def: (name, arity, call) => globals.define(name, { kind: "native", name, arity, call }),
  };

  for (const define of [defineCore, defineLists, defineStrings, defineMath, defineMaps, defineTypes]) {
    define(tools);
  }
}
