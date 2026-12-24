import { expect, it } from "vitest";
import { Lexer } from "../src/lexer/lexer";
import { Parser } from "../src/parser/parser";
import { Interpreter } from "../src/interpreter/interpreter";

function run(src: string): string[] {
  const out: string[] = [];
  new Interpreter((l) => out.push(l)).run(new Parser(new Lexer(src).tokenize()).parse());
  return out;
}

it("updates a list item", () => {
  expect(run("let xs = [1, 2]\nxs[-1] += 5\nprint(xs)")).toEqual(["[1, 7]"]);
});

it("updates a map value", () => {
  expect(run('let m = {"a": 3}\nm["a"] *= 4\nprint(m["a"])')).toEqual(["12"]);
});

it("evaluates the index only once", () => {
  expect(run("let i = [0]\nlet xs = [1]\nxs[pop(i)] += 1\nprint(xs)")).toEqual(["[2]"]);
});
