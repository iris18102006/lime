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
      case "#":
        while (this.peek() !== "\n" && !this.isAtEnd()) this.advance();
        return;
      case " ":
      case "\t":
      case "\r":
        return;
      case "\n":
        this.add("NEWLINE", "\n");
        this.line++;
        return;
    }

    if (this.isDigit(c)) {
      this.number();
      return;
    }

    throw new Error(`Unexpected character '${c}' at line ${this.line}`);
  }

  private number(): void {
    const start = this.pos - 1;
    while (this.isDigit(this.peek())) this.advance();

    if (this.peek() === "." && this.isDigit(this.peekNext())) {
      this.advance();
      while (this.isDigit(this.peek())) this.advance();
    }

    this.add("NUMBER", this.src.slice(start, this.pos));
  }

  private isDigit(c: string): boolean {
    return c >= "0" && c <= "9";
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

  private peekNext(): string {
    return this.src[this.pos + 1] ?? "\0";
  }

  private add(type: TokenType, value: string): void {
    this.tokens.push({ type, value, line: this.line });
  }
}
