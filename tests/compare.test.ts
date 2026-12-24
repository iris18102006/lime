import { expect, it } from "vitest";
import { Lexer } from "../src/lexer/lexer";
import { Parser } from "../src/parser/parser";
import { Interpreter } from "../src/interpreter/interpreter";

function run(src: string): string[] {
  const out: string[] = [];
  new Interpreter((l) => out.push(l)).run(new Parser(new Lexer(src).tokenize()).parse());
  return out;
}

it("orders strings", () => {
  expect(run('print("ana" < "ben", "b" >= "c")')).toEqual(["true false"]);
});

it("rejects mixed types", () => {
  expect(() => run('print("a" < 2)')).toThrow("two numbers or two strings");
});
