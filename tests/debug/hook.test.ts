import { describe, expect, it } from "vitest";
import { Interpreter } from "../../src/interpreter/interpreter";
import { Lexer } from "../../src/lexer/lexer";
import { Parser } from "../../src/parser/parser";

describe("step hook", () => {
  it("fires once per statement with its line", () => {
    const lines: number[] = [];
    const program = new Parser(new Lexer("let a = 1\nlet b = 2").tokenize()).parse();
    new Interpreter(() => {}, Infinity, (line) => lines.push(line)).run(program);
    expect(lines).toEqual([1, 2]);
  });
});
