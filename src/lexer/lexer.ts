import { Token, TokenType } from "./token";

export class Lexer {
  private pos = 0;
  private line = 1;
  private tokens: Token[] = [];

  constructor(private src: string) {}

  tokenize(): Token[] {
    while (!this.isAtEnd()) {
      this.scanToken();
    }
    this.add("EOF", "");
    return this.tokens;
  }

  private scanToken(): void {
    const c = this.advance();

    switch (c) {
      case " ":
      case "\t":
      case "\r":
        return;
      case "\n":
        this.add("NEWLINE", "\n");
        this.line++;
        return;
    }

    throw new Error(`Unexpected character '${c}' at line ${this.line}`);
  }

  private isAtEnd(): boolean {
    return this.pos >= this.src.length;
  }

  private advance(): string {
    return this.src[this.pos++];
  }

  private peek(): string {
    return this.src[this.pos] ?? "\0";
  }

  private add(type: TokenType, value: string): void {
    this.tokens.push({ type, value, line: this.line });
  }
}
