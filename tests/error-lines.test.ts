import { describe, expect, it } from "vitest";
import { Lexer } from "../src/lexer/lexer";
import { Parser } from "../src/parser/parser";
import { Interpreter } from "../src/interpreter/interpreter";

function run(src: string): string[] {
  const out: string[] = [];
  new Interpreter((l) => out.push(l)).run(new Parser(new Lexer(src).tokenize()).parse());
  return out;
}

describe("runtime errors", () => {
  it("include the line number", () => {
    expect(() => run("let x = 1\n\nprint(x + y)")).toThrow("[line 3] Undefined variable 'y'");
  });
});
