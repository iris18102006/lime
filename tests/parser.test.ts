import { describe, it, expect } from "vitest";
import { Lexer } from "../src/lexer/lexer";
import { Parser } from "../src/parser/parser";

const parse = (src: string) => new Parser(new Lexer(src).tokenize()).parse();

describe("parser", () => {
  it("respects operator precedence", () => {
    expect(parse("1 + 2 * 3")).toEqual([
      {
        kind: "expr",
        expr: {
          kind: "binary",
          op: "+",
          left: { kind: "number", value: 1 },
          right: {
            kind: "binary",
            op: "*",
            left: { kind: "number", value: 2 },
            right: { kind: "number", value: 3 },
          },
        },
      },
    ]);
  });

  it("parses let statements", () => {
    expect(parse("let x = 10")).toEqual([
      { kind: "let", name: "x", init: { kind: "number", value: 10 } },
    ]);
  });

  it("parses function declarations", () => {
    const [fn] = parse("fn add(a, b) {\n  return a + b\n}");
    expect(fn.kind).toBe("fn");
    if (fn.kind === "fn") {
      expect(fn.params).toEqual(["a", "b"]);
      expect(fn.body[0].kind).toBe("return");
    }
  });

  it("parses if / else", () => {
    const [stmt] = parse("if x { y } else { z }");
    expect(stmt.kind).toBe("if");
    if (stmt.kind === "if") expect(stmt.otherwise).toBeDefined();
  });

  it("parses calls and assignment", () => {
    const program = parse("x = add(1, 2)");
    expect(program[0]).toEqual({
      kind: "expr",
      expr: {
        kind: "assign",
        name: "x",
        value: {
          kind: "call",
          callee: { kind: "variable", name: "add" },
          args: [
            { kind: "number", value: 1 },
            { kind: "number", value: 2 },
          ],
        },
      },
    });
  });

  it("throws on a missing closing paren", () => {
    expect(() => parse("(1 + 2")).toThrow("Expected ')'");
  });
});
