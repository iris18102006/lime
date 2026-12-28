import type { Expr, Stmt } from "./ast";
import type { Token, TokenType } from "../lexer/token";

export class Parser {
  private tokens: Token[];
  private pos = 0;
  private loopDepth = 0;

  constructor(tokens: Token[]) {
    this.tokens = tokens;
  }

  parse(): Stmt[] {
    const program: Stmt[] = [];
    this.skipNewlines();
    while (!this.isAtEnd()) {
      program.push(this.declaration());
      this.skipNewlines();
    }
    return program;
  }

  // ---------- statements ----------

  private declaration(): Stmt {
    const line = this.peek().line;
    const stmt = this.unmarkedDeclaration();
    // non-enumerable, so tree comparisons in tests ignore it
    return Object.defineProperty(stmt, "line", { value: line });
  }

  private unmarkedDeclaration(): Stmt {
    if (this.matchKeyword("let")) return this.letDeclaration();
    if (this.matchKeyword("const")) return { ...this.letDeclaration(), constant: true } as Stmt;
    if (this.matchKeyword("fn")) return this.fnDeclaration();
    return this.statement();
  }

  private letDeclaration(): Stmt {
    const name = this.consume("IDENT", "Expected variable name").value;
    this.consumeOp("=", "Expected '=' after variable name");
    const init = this.expression();
    this.endStatement();
    return { kind: "let", name, init };
  }

  private fnDeclaration(): Stmt {
    const name = this.consume("IDENT", "Expected function name").value;
    return { kind: "fn", name, ...this.functionRest() };
  }

  // parameters and body, shared by named and anonymous functions
  private functionRest(): { params: string[]; body: Stmt[] } {
    this.consume("LPAREN", "Expected '(' before parameters");

    const params: string[] = [];
    if (!this.check("RPAREN")) {
      do {
        params.push(this.consume("IDENT", "Expected parameter name").value);
      } while (this.match("COMMA"));
    }

    this.consume("RPAREN", "Expected ')' after parameters");
    this.consume("LBRACE", "Expected '{' before function body");
    const outer = this.loopDepth;
    this.loopDepth = 0;
    const body = this.blockBody();
    this.loopDepth = outer;
    return { params, body };
  }

  private statement(): Stmt {
    if (this.matchKeyword("if")) return this.ifStatement();
    if (this.matchKeyword("while")) return this.whileStatement();
    if (this.matchKeyword("for")) return this.forStatement();
    if (this.matchKeyword("break")) return this.loopExit("break");
    if (this.matchKeyword("continue")) return this.loopExit("continue");
    if (this.matchKeyword("return")) return this.returnStatement();
    if (this.matchKeyword("try")) return this.tryStatement();
    if (this.matchKeyword("throw")) return this.throwStatement();
    if (this.match("LBRACE")) return { kind: "block", body: this.blockBody() };

    const expr = this.expression();
    this.endStatement();
    return { kind: "expr", expr };
  }

  private ifStatement(): Stmt {
    const cond = this.expression();
    this.consume("LBRACE", "Expected '{' after if condition");
    const then: Stmt = { kind: "block", body: this.blockBody() };

    let otherwise: Stmt | undefined;
    const afterThen = this.pos;
    this.skipNewlines();
    if (!this.matchKeyword("else")) {
      this.pos = afterThen;
    } else {
      if (this.matchKeyword("if")) {
        otherwise = this.ifStatement();
      } else {
        this.consume("LBRACE", "Expected '{' after else");
        otherwise = { kind: "block", body: this.blockBody() };
      }
    }

    return { kind: "if", cond, then, otherwise };
  }

  private whileStatement(): Stmt {
    const cond = this.expression();
    this.consume("LBRACE", "Expected '{' after while condition");
    return { kind: "while", cond, body: this.loopBody() };
  }

  private forStatement(): Stmt {
    const name = this.consume("IDENT", "Expected loop variable").value;
    if (!this.matchKeyword("in")) throw this.error(this.peek(), "Expected 'in'");
    const iterable = this.expression();
    this.consume("LBRACE", "Expected '{' after for");
    return { kind: "for", name, iterable, body: this.loopBody() };
  }

  private loopBody(): Stmt {
    this.loopDepth++;
    const body = this.blockBody();
    this.loopDepth--;
    return { kind: "block", body };
  }

  private loopExit(kind: "break" | "continue"): Stmt {
    if (this.loopDepth === 0) {
      throw this.error(this.tokens[this.pos - 1], `'${kind}' outside a loop`);
    }
    this.endStatement();
    return { kind };
  }

  private returnStatement(): Stmt {
    let value: Expr | undefined;
    if (!this.check("NEWLINE") && !this.check("RBRACE") && !this.isAtEnd()) {
      value = this.expression();
    }
    this.endStatement();
    return { kind: "return", value };
  }

  private tryStatement(): Stmt {
    this.consume("LBRACE", "Expected '{' after try");
    const body: Stmt = { kind: "block", body: this.blockBody() };
    this.skipNewlines();
    if (!this.matchKeyword("catch")) throw this.error(this.peek(), "Expected 'catch'");
    const name = this.consume("IDENT", "Expected a name after catch").value;
    this.consume("LBRACE", "Expected '{' after catch");
    return { kind: "try", body, name, handler: { kind: "block", body: this.blockBody() } };
  }

  private throwStatement(): Stmt {
    const value = this.expression();
    this.endStatement();
    return { kind: "throw", value };
  }

  // the opening '{' is already consumed
  private blockBody(): Stmt[] {
    const body: Stmt[] = [];
    this.skipNewlines();
    while (!this.check("RBRACE") && !this.isAtEnd()) {
      body.push(this.declaration());
      this.skipNewlines();
    }
    this.consume("RBRACE", "Expected '}' to close block");
    return body;
  }

  private endStatement(): void {
    if (this.match("NEWLINE")) return;
    if (this.check("RBRACE") || this.isAtEnd()) return;
    throw this.error(this.peek(), "Expected newline after statement");
  }

  // ---------- expressions (lowest to highest precedence) ----------

  private expression(): Expr {
    return this.assignment();
  }

  private assignment(): Expr {
    const left = this.fallback();
    const compound = this.matchOp("+=", "-=", "*=", "/=", "%=");
    if (compound) {
      if (left.kind === "index") {
        const value = this.assignment();
        return { kind: "setIndex", target: left.target, index: left.index, value, op: compound.value[0] };
      }
      if (left.kind !== "variable") throw this.error(compound, "Invalid assignment target");
      const value: Expr = { kind: "binary", op: compound.value[0], left, right: this.assignment() };
      return { kind: "assign", name: left.name, value };
    }
    const eq = this.matchOp("=");
    if (eq) {
      const value = this.assignment();
      if (left.kind === "variable") {
        return { kind: "assign", name: left.name, value };
      }
      if (left.kind === "index") {
        return { kind: "setIndex", target: left.target, index: left.index, value };
      }
      throw this.error(eq, "Invalid assignment target");
    }
    return left;
  }

  private fallback(): Expr {
    return this.binaryLevel(() => this.or(), "??");
  }

  private or(): Expr {
    return this.binaryLevel(() => this.and(), "||");
  }

  private and(): Expr {
    return this.binaryLevel(() => this.equality(), "&&");
  }

  private equality(): Expr {
    return this.binaryLevel(() => this.comparison(), "==", "!=");
  }

  private comparison(): Expr {
    let left = this.binaryLevel(() => this.term(), "<", "<=", ">", ">=");
    while (this.matchKeyword("in")) {
      left = { kind: "binary", op: "in", left, right: this.term() };
    }
    return left;
  }

  private term(): Expr {
    return this.binaryLevel(() => this.factor(), "+", "-");
  }

  private factor(): Expr {
    return this.binaryLevel(() => this.unary(), "*", "/", "%");
  }

  private unary(): Expr {
    const op = this.matchOp("!", "-");
    if (op) return { kind: "unary", op: op.value, right: this.unary() };
    return this.power();
  }

  private power(): Expr {
    const base = this.call();
    const op = this.matchOp("**");
    if (!op) return base;
    return { kind: "binary", op: op.value, left: base, right: this.unary() };
  }

  private call(): Expr {
    let expr = this.primary();
    while (true) {
      if (this.match("LPAREN")) {
        const args: Expr[] = [];
        if (!this.check("RPAREN")) {
          do {
            args.push(this.expression());
          } while (this.match("COMMA"));
        }
        this.consume("RPAREN", "Expected ')' after arguments");
        expr = { kind: "call", callee: expr, args };
      } else if (this.match("DOT")) {
        const name = this.consume("IDENT", "Expected a name after '.'").value;
        expr = { kind: "index", target: expr, index: { kind: "string", value: name } };
      } else if (this.match("LBRACKET")) {
        const index = this.expression();
        this.consume("RBRACKET", "Expected ']' after index");
        expr = { kind: "index", target: expr, index };
      } else {
        return expr;
      }
    }
  }

  private primary(): Expr {
    const t = this.advance();
    switch (t.type) {
      case "NUMBER":
        return { kind: "number", value: Number(t.value) };
      case "STRING":
        return { kind: "string", value: t.value };
      case "IDENT":
        return { kind: "variable", name: t.value };
      case "KEYWORD":
        if (t.value === "true") return { kind: "boolean", value: true };
        if (t.value === "false") return { kind: "boolean", value: false };
        if (t.value === "nil") return { kind: "nil" };
        if (t.value === "fn") return { kind: "lambda", ...this.functionRest() };
        break;
      case "LBRACKET": {
        const items: Expr[] = [];
        this.skipNewlines();
        if (!this.check("RBRACKET")) {
          do {
            this.skipNewlines();
            if (this.check("RBRACKET")) break;
            items.push(this.expression());
            this.skipNewlines();
          } while (this.match("COMMA"));
        }
        this.consume("RBRACKET", "Expected ']' after list");
        return { kind: "list", items };
      }
      case "LBRACE": {
        const entries: [Expr, Expr][] = [];
        this.skipNewlines();
        while (!this.check("RBRACE")) {
          const key = this.expression();
          this.consume("COLON", "Expected ':' after key");
          entries.push([key, this.expression()]);
          this.skipNewlines();
          if (!this.match("COMMA")) break;
          this.skipNewlines();
        }
        this.consume("RBRACE", "Expected '}' after map");
        return { kind: "map", entries };
      }
      case "LPAREN": {
        const inner = this.expression();
        this.consume("RPAREN", "Expected ')' after expression");
        return inner;
      }
    }
    throw this.error(
      t,
      t.type === "EOF" ? "Unexpected end of input" : `Unexpected token '${t.value}'`,
    );
  }

  private binaryLevel(next: () => Expr, ...ops: string[]): Expr {
    let left = next();
    let op: Token | null;
    while ((op = this.matchOp(...ops))) {
      const right = next();
      left = { kind: "binary", op: op.value, left, right };
    }
    return left;
  }

  // ---------- helpers ----------

  private peek(): Token {
    return this.tokens[this.pos];
  }

  private advance(): Token {
    const t = this.tokens[this.pos];
    if (t.type !== "EOF") this.pos++;
    return t;
  }

  private isAtEnd(): boolean {
    return this.peek().type === "EOF";
  }

  private check(type: TokenType): boolean {
    return this.peek().type === type;
  }

  private match(type: TokenType): boolean {
    if (!this.check(type)) return false;
    this.advance();
    return true;
  }

  private matchKeyword(word: string): boolean {
    const t = this.peek();
    if (t.type === "KEYWORD" && t.value === word) {
      this.advance();
      return true;
    }
    return false;
  }

  private matchOp(...ops: string[]): Token | null {
    const t = this.peek();
    if (t.type === "OP" && ops.includes(t.value)) {
      this.advance();
      return t;
    }
    return null;
  }

  private consume(type: TokenType, message: string): Token {
    if (this.check(type)) return this.advance();
    throw this.error(this.peek(), message);
  }

  private consumeOp(op: string, message: string): Token {
    const t = this.matchOp(op);
    if (t) return t;
    throw this.error(this.peek(), message);
  }

  private skipNewlines(): void {
    while (this.check("NEWLINE")) this.advance();
  }

  private error(token: Token, message: string): Error {
    return Object.assign(new Error(`[line ${token.line}] ${message}`), { col: token.col });
  }
}
