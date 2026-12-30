import { KEYWORDS, type Token, type TokenType } from "./token";

const WORD_OPS: Record<string, string> = { and: "&&", or: "||", not: "!" };

export class Lexer {
  private pos = 0;
  private line = 1;
  private lineStart = 0; // where the current line begins
  private col = 1; // where the current token begins
  private tokens: Token[] = [];

  private src: string;

  constructor(src: string) {
    this.src = src;
  }

  tokenize(): Token[] {
    while (!this.isAtEnd()) {
      this.scanToken();
    }
    this.col = this.pos - this.lineStart + 1;
    this.add("EOF", "");
    return this.tokens;
  }

  private scanToken(): void {
    this.col = this.pos - this.lineStart + 1;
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
        this.lineStart = this.pos;
        return;

      case "(": this.add("LPAREN", c); return;
      case ")": this.add("RPAREN", c); return;
      case "{": this.add("LBRACE", c); return;
      case "}": this.add("RBRACE", c); return;
      case "[": this.add("LBRACKET", c); return;
      case "]": this.add("RBRACKET", c); return;
      case ",": this.add("COMMA", c); return;
      case ":": this.add("COLON", c); return;
      case ".": this.add("DOT", c); return;

      case "/":
        if (this.match("*")) { this.blockComment(); return; }
        this.add("OP", this.match("=") ? "/=" : c);
        return;

      case "*":
        if (this.match("*")) { this.add("OP", "**"); return; }
        this.add("OP", this.match("=") ? "*=" : c);
        return;

      case "+":
      case "-":
      case "%":
        this.add("OP", this.match("=") ? c + "=" : c);
        return;

      case "=": this.add("OP", this.match("=") ? "==" : "="); return;
      case "!": this.add("OP", this.match("=") ? "!=" : "!"); return;
      case "<": this.add("OP", this.match("=") ? "<=" : "<"); return;
      case ">": this.add("OP", this.match("=") ? ">=" : ">"); return;

      case "&":
        if (this.match("&")) { this.add("OP", "&&"); return; }
        break;
      case "|":
        if (this.match("|")) { this.add("OP", "||"); return; }
        break;

      case "?":
        if (this.match("?")) { this.add("OP", "??"); return; }
        break;

      case '"':
      case "'":
        this.string(c);
        return;
    }

    if (this.isDigit(c)) {
      this.number();
      return;
    }

    if (this.isAlpha(c)) {
      this.identifier();
      return;
    }

    const hint = c === "&" || c === "|" ? `. Did you mean '${c}${c}'?` : "";
    throw Object.assign(new Error(`Unexpected character '${c}' at line ${this.line}${hint}`), { col: this.col });
  }

  private blockComment(): void {
    const startLine = this.line;
    while (!(this.peek() === "*" && this.peekNext() === "/")) {
      if (this.isAtEnd()) throw new Error(`Unterminated comment starting at line ${startLine}`);
      if (this.advance() === "\n") {
        this.line++;
        this.lineStart = this.pos;
      }
    }
    this.pos += 2;
  }

  private string(quote: string): void {
    const startLine = this.line;
    let value = "";

    while (this.peek() !== quote && !this.isAtEnd()) {
      let c = this.advance();
      if (c === "\n") {
        this.line++;
        this.lineStart = this.pos;
      }
      if (c === "\\") {
        const next = this.advance();
        const escaped = ({ n: "\n", t: "\t", r: "\r", '"': '"', "'": "'", "\\": "\\" } as Record<string, string>)[next];
        if (escaped === undefined) throw new Error(`Invalid escape at line ${this.line}`);
        c = escaped;
      }
      value += c;
    }

    if (this.isAtEnd()) {
      throw new Error(`Unterminated string starting at line ${startLine}`);
    }

    this.advance(); // closing quote
    this.add("STRING", value);
  }

  private number(): void {
    const start = this.pos - 1;
    while (this.isDigit(this.peek()) || this.isSeparator()) this.advance();

    if (this.peek() === "." && this.isDigit(this.peekNext())) {
      this.advance();
      while (this.isDigit(this.peek())) this.advance();
    }

    this.add("NUMBER", this.src.slice(start, this.pos).replaceAll("_", ""));
  }

  private isSeparator(): boolean {
    return this.peek() === "_" && this.isDigit(this.peekNext());
  }

  private identifier(): void {
    const start = this.pos - 1;
    while (this.isAlphaNumeric(this.peek())) this.advance();

    const text = this.src.slice(start, this.pos);
    const op = WORD_OPS[text];
    if (op) this.add("OP", op);
    else this.add(KEYWORDS.has(text) ? "KEYWORD" : "IDENT", text);
  }

  private match(expected: string): boolean {
    if (this.isAtEnd() || this.src[this.pos] !== expected) return false;
    this.pos++;
    return true;
  }

  private isDigit(c: string): boolean {
    return c >= "0" && c <= "9";
  }

  private isAlpha(c: string): boolean {
    return (c >= "a" && c <= "z") || (c >= "A" && c <= "Z") || c === "_";
  }

  private isAlphaNumeric(c: string): boolean {
    return this.isAlpha(c) || this.isDigit(c);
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
    const token = { type, value, line: this.line };
    // non-enumerable, so token comparisons in tests ignore it
    this.tokens.push(Object.defineProperty(token, "col", { value: this.col }));
  }
}
