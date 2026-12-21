import { describe, it, expect } from "vitest";
import { Lexer } from "../src/lexer/lexer";

const lex = (src: string) => new Lexer(src).tokenize();
const types = (src: string) => lex(src).map((t) => t.type);
const values = (src: string) => lex(src).map((t) => t.value);

describe("lexer", () => {
  it("tokenizes numbers", () => {
    expect(values("10 3.14")).toEqual(["10", "3.14", ""]);
  });

  it("separates keywords from identifiers", () => {
    expect(types("let letter")).toEqual(["KEYWORD", "IDENT", "EOF"]);
  });

  it("tokenizes strings", () => {
    expect(values('"hello"')).toEqual(["hello", ""]);
  });

  it("reads two-character operators", () => {
    expect(values("== != <= >= && ||")).toEqual([
      "==", "!=", "<=", ">=", "&&", "||", "",
    ]);
  });

  it("skips comments and tracks lines", () => {
    const tokens = lex("let x # comment\nx");
    expect(tokens.at(-2)?.line).toBe(2);
  });

  it("throws on unterminated strings", () => {
    expect(() => lex('"oops')).toThrow("Unterminated string");
  });

  it("throws on unknown characters", () => {
    expect(() => lex("@")).toThrow("Unexpected character");
  });
});

describe("brackets", () => {
  it("tokenizes [ and ]", () => {
    const types = new Lexer("[]").tokenize().map((t) => t.type);
    expect(types).toEqual(["LBRACKET", "RBRACKET", "EOF"]);
  });
});
