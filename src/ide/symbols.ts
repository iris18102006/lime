import { Lexer } from "../lexer/lexer";
import type { Token } from "../lexer/token";

export interface Spot {
  line: number;
  column: number;
  length: number;
}

function tokens(source: string): Token[] {
  try {
    return new Lexer(source).tokenize();
  } catch {
    return [];
  }
}

const spot = (t: Token): Spot => ({ line: t.line, column: t.col ?? 1, length: t.value.length });

export function references(source: string, name: string): Spot[] {
  return tokens(source).filter((t) => t.type === "IDENT" && t.value === name).map(spot);
}
