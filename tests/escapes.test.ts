import { describe, expect, it } from "vitest";
import { Lexer } from "../src/lexer/lexer";
import { Parser } from "../src/parser/parser";
import { Interpreter } from "../src/interpreter/interpreter";

function run(src: string): string[] {
  const out: string[] = [];
  new Interpreter((l) => out.push(l)).run(new Parser(new Lexer(src).tokenize()).parse());
  return out;
}

describe("string escapes", () => {
  it("handles newlines and quotes", () => {
    expect(run(String.raw`print("a\nb \"c\"")`)).toEqual(['a\nb "c"']);
  });
});
