export type Expr =
  | { kind: "number"; value: number }
  | { kind: "string"; value: string }
  | { kind: "boolean"; value: boolean }
  | { kind: "nil" }
  | { kind: "map"; entries: [Expr, Expr][] }
  | { kind: "lambda"; params: string[]; body: Stmt[] }
  | { kind: "variable"; name: string }
  | { kind: "unary"; op: string; right: Expr }
  | { kind: "binary"; op: string; left: Expr; right: Expr }
  | { kind: "assign"; name: string; value: Expr }
  | { kind: "list"; items: Expr[] }
  | { kind: "index"; target: Expr; index: Expr }
  | { kind: "setIndex"; target: Expr; index: Expr; value: Expr; op?: string }
  | { kind: "call"; callee: Expr; args: Expr[] };

export type Stmt = { line?: number } & (
  | { kind: "let"; name: string; init: Expr; constant?: boolean }
  | { kind: "expr"; expr: Expr }
  | { kind: "block"; body: Stmt[] }
  | { kind: "if"; cond: Expr; then: Stmt; otherwise?: Stmt }
  | { kind: "for"; name: string; iterable: Expr; body: Stmt }
  | { kind: "while"; cond: Expr; body: Stmt }
  | { kind: "fn"; name: string; params: string[]; body: Stmt[] }
  | { kind: "throw"; value: Expr }
  | { kind: "try"; body: Stmt; name: string; handler: Stmt }
  | { kind: "break" }
  | { kind: "continue" }
  | { kind: "return"; value?: Expr });
