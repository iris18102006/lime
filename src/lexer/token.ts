export type TokenType =
  | "NUMBER"
  | "STRING"
  | "IDENT"
  | "KEYWORD"
  | "OP"
  | "LPAREN"
  | "RPAREN"
  | "LBRACE"
  | "RBRACE"
  | "COMMA"
  | "COLON"
  | "DOT"
  | "LBRACKET"
  | "RBRACKET"
  | "NEWLINE"
  | "EOF";

export interface Token {
  type: TokenType;
  value: string;
  line: number;
  col?: number;
}

export const KEYWORDS = new Set([
  "let", "const", "fn", "if", "else", "while", "for", "in", "break", "continue", "return", "try", "catch", "throw", "true", "false", "nil", "or", "not", "and",
]);

