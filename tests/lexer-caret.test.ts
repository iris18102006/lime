import { expect, it } from "vitest";
import { explain } from "../src/errors";
import { Lexer } from "../src/lexer/lexer";

it("points at the unexpected character", () => {
  const source = "let a = @";
  try {
    new Lexer(source).tokenize();
    expect.unreachable();
  } catch (error) {
    expect(explain(error, source)).toContain("|         ^");
  }
});
