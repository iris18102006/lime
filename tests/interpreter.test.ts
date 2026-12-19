import { describe, it, expect } from "vitest";
import { Lexer } from "../src/lexer/lexer";
import { Parser } from "../src/parser/parser";
import { Interpreter } from "../src/interpreter/interpreter";

function run(src: string): string[] {
  const out: string[] = [];
  const program = new Parser(new Lexer(src).tokenize()).parse();
  new Interpreter((s) => out.push(s)).run(program);
  return out;
}

describe("interpreter", () => {
  it("does arithmetic with precedence", () => {
    expect(run("print(1 + 2 * 3)")).toEqual(["7"]);
  });

  it("concatenates strings", () => {
    expect(run('print("a" + 1)')).toEqual(["a1"]);
  });

  it("runs while loops", () => {
    const src = "let i = 0\nlet sum = 0\nwhile i < 5 {\n  sum = sum + i\n  i = i + 1\n}\nprint(sum)";
    expect(run(src)).toEqual(["10"]);
  });

  it("runs if / else", () => {
    const src = 'if 1 > 2 {\n  print("no")\n} else {\n  print("yes")\n}';
    expect(run(src)).toEqual(["yes"]);
  });

  it("supports recursion", () => {
    const src =
      "fn fib(n) {\n  if n < 2 {\n    return n\n  }\n  return fib(n - 1) + fib(n - 2)\n}\nprint(fib(10))";
    expect(run(src)).toEqual(["55"]);
  });

  it("supports closures", () => {
    const src =
      "fn counter() {\n  let n = 0\n  fn inc() {\n    n = n + 1\n    return n\n  }\n  return inc\n}\nlet c = counter()\nc()\nprint(c())";
    expect(run(src)).toEqual(["2"]);
  });

  it("throws on undefined variables", () => {
    expect(() => run("print(x)")).toThrow("Undefined variable 'x'");
  });

  it("throws on division by zero", () => {
    expect(() => run("print(1 / 0)")).toThrow("Division by zero");
  });

  it("throws when calling a non-function", () => {
    expect(() => run("let x = 1\nx()")).toThrow("Can only call functions");
  });
});
