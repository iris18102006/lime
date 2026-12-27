import { expect, test } from "vitest";
import { Lexer } from "../src/lexer/lexer";
import { Parser } from "../src/parser/parser";
import { Interpreter } from "../src/interpreter/interpreter";
import { explain } from "../src/errors";

function failure(source: string): string {
  try {
    new Interpreter(() => {}).run(new Parser(new Lexer(source).tokenize()).parse());
  } catch (e) {
    return explain(e, source);
  }
  return "no error";
}

test("points at the exact spot of a syntax error", () => {
  expect(failure("let = 5")).toBe("[line 1] Expected variable name\n  1 | let = 5\n    |     ^");
});

test("suggests a name after a typo", () => {
  expect(failure("pritn(1)")).toContain("Did you mean 'print'?");
});
