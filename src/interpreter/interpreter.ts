import type { Expr, Stmt } from "../parser/ast";
import { Environment } from "./environment";
import { equals, stringify, type LimeFunction, type Value } from "./values";

class ReturnSignal {
  value: Value;
  constructor(value: Value) {
    this.value = value;
  }
}

class BreakSignal {}
class ContinueSignal {}

const MAX_DEPTH = 300;

export class Interpreter {
  private globals = new Environment();
  private env: Environment;
  private out: (text: string) => void;
  private depth = 0;
  private steps = 0;
  private maxSteps: number;

  constructor(out: (text: string) => void = console.log, maxSteps = Infinity) {
    this.maxSteps = maxSteps;
    this.out = out;
    this.env = this.globals;

    this.globals.define("print", {
      kind: "native",
      name: "print",
      arity: -1,
      call: (args) => {
        this.out(args.map((a) => stringify(a)).join(" "));
        return null;
      },
    });

    this.globals.define("len", {
      kind: "native",
      name: "len",
      arity: 1,
      call: ([v]) => {
        if (typeof v !== "string" && !Array.isArray(v)) {
          throw new Error("len() expects a string or list");
        }
        return v.length;
      },
    });

    this.globals.define("push", {
      kind: "native",
      name: "push",
      arity: 2,
      call: ([list, item]) => {
        if (!Array.isArray(list)) throw new Error("push() expects a list");
        list.push(item);
        return null;
      },
    });

    this.globals.define("pop", {
      kind: "native",
      name: "pop",
      arity: 1,
      call: ([list]) => {
        if (!Array.isArray(list) || list.length === 0) {
          throw new Error("pop() expects a non-empty list");
        }
        return list.pop() as Value;
      },
    });

    this.globals.define("range", {
      kind: "native",
      name: "range",
      arity: 1,
      call: ([n]) => {
        if (typeof n !== "number" || !Number.isInteger(n) || n < 0 || n > 100_000) {
          throw new Error("range() expects a whole number from 0 to 100000");
        }
        return Array.from({ length: n }, (_, i) => i);
      },
    });

    this.globals.define("join", {
      kind: "native",
      name: "join",
      arity: 2,
      call: ([list, sep]) => {
        if (!Array.isArray(list) || typeof sep !== "string") {
          throw new Error("join() expects a list and a string");
        }
        return list.map((x) => stringify(x)).join(sep);
      },
    });

    this.globals.define("contains", {
      kind: "native",
      name: "contains",
      arity: 2,
      call: ([list, item]) => {
        if (!Array.isArray(list)) throw new Error("contains() expects a list");
        return list.some((x) => equals(x, item));
      },
    });

    this.globals.define("clock", {
      kind: "native",
      name: "clock",
      arity: 0,
      call: () => Date.now() / 1000,
    });
  }

  run(program: Stmt[]): void {
    try {
      for (const stmt of program) this.execute(stmt);
    } catch (e) {
      if (e instanceof ReturnSignal) {
        throw new Error("Can't return from top-level code");
      }
      throw e;
    }
  }

  // ---------- statements ----------

  private execute(stmt: Stmt): void {
    try {
      this.executeStmt(stmt);
    } catch (e) {
      // the innermost statement adds its line first
      if (e instanceof Error && stmt.line && !e.message.startsWith("[line")) {
        e.message = `[line ${stmt.line}] ${e.message}`;
      }
      throw e;
    }
  }

  private executeStmt(stmt: Stmt): void {
    if (++this.steps > this.maxSteps) {
      throw new Error("Execution limit exceeded (infinite loop?)");
    }

    switch (stmt.kind) {
      case "let":
        this.env.define(stmt.name, this.evaluate(stmt.init));
        return;
      case "expr":
        this.evaluate(stmt.expr);
        return;
      case "block":
        this.executeBlock(stmt.body, new Environment(this.env));
        return;
      case "if":
        if (this.truthy(this.evaluate(stmt.cond))) this.execute(stmt.then);
        else if (stmt.otherwise) this.execute(stmt.otherwise);
        return;
      case "while":
        while (this.truthy(this.evaluate(stmt.cond))) {
          try {
            this.execute(stmt.body);
          } catch (e) {
            if (e instanceof BreakSignal) break;
            if (e instanceof ContinueSignal) continue;
            throw e;
          }
        }
        return;
      case "for": {
        const items = this.evaluate(stmt.iterable);
        if (!Array.isArray(items) && typeof items !== "string") {
          throw new Error("Can only loop over lists and strings");
        }
        for (const item of items) {
          const env = new Environment(this.env);
          env.define(stmt.name, item);
          try {
            this.executeBlock([stmt.body], env);
          } catch (e) {
            if (e instanceof BreakSignal) break;
            if (e instanceof ContinueSignal) continue;
            throw e;
          }
        }
        return;
      }
      case "fn":
        this.env.define(stmt.name, {
          kind: "function",
          name: stmt.name,
          params: stmt.params,
          body: stmt.body,
          closure: this.env,
        });
        return;
      case "break":
        throw new BreakSignal();
      case "continue":
        throw new ContinueSignal();
      case "return":
        throw new ReturnSignal(stmt.value ? this.evaluate(stmt.value) : null);
    }
  }

  private executeBlock(stmts: Stmt[], env: Environment): void {
    const previous = this.env;
    try {
      this.env = env;
      for (const s of stmts) this.execute(s);
    } finally {
      this.env = previous;
    }
  }

  // ---------- expressions ----------

  private evaluate(expr: Expr): Value {
    switch (expr.kind) {
      case "number":
      case "string":
      case "boolean":
        return expr.value;

      case "list":
        return expr.items.map((item) => this.evaluate(item));

      case "index": {
        const target = this.evaluate(expr.target);
        if (!Array.isArray(target) && typeof target !== "string") {
          throw new Error("Can only index lists and strings");
        }
        return target[this.position(this.evaluate(expr.index), target.length)];
      }

      case "setIndex": {
        const target = this.evaluate(expr.target);
        if (!Array.isArray(target)) throw new Error("Can only assign into lists");
        const at = this.position(this.evaluate(expr.index), target.length);
        const value = this.evaluate(expr.value);
        target[at] = value;
        return value;
      }

      case "variable":
        return this.env.get(expr.name);

      case "assign": {
        const value = this.evaluate(expr.value);
        this.env.assign(expr.name, value);
        return value;
      }

      case "unary": {
        const right = this.evaluate(expr.right);
        if (expr.op === "-") {
          if (typeof right !== "number") throw new Error("Operand of '-' must be a number");
          return -right;
        }
        return !this.truthy(right);
      }

      case "binary": {
        if (expr.op === "&&" || expr.op === "||") {
          const left = this.evaluate(expr.left);
          if (expr.op === "||") return this.truthy(left) ? left : this.evaluate(expr.right);
          return this.truthy(left) ? this.evaluate(expr.right) : left;
        }

        const l = this.evaluate(expr.left);
        const r = this.evaluate(expr.right);

        switch (expr.op) {
          case "+": {
            if (Array.isArray(l) && Array.isArray(r)) return [...l, ...r];
            if (typeof l === "number" && typeof r === "number") return l + r;
            if (typeof l === "string" || typeof r === "string") {
              return stringify(l) + stringify(r);
            }
            throw new Error("Operands of '+' must be numbers or strings");
          }
          case "-": {
            const [a, b] = this.numbers("-", l, r);
            return a - b;
          }
          case "*": {
            const [a, b] = this.numbers("*", l, r);
            return a * b;
          }
          case "/": {
            const [a, b] = this.numbers("/", l, r);
            if (b === 0) throw new Error("Division by zero");
            return a / b;
          }
          case "%": {
            const [a, b] = this.numbers("%", l, r);
            if (b === 0) throw new Error("Division by zero");
            return a % b;
          }
          case "<": {
            const [a, b] = this.numbers("<", l, r);
            return a < b;
          }
          case "<=": {
            const [a, b] = this.numbers("<=", l, r);
            return a <= b;
          }
          case ">": {
            const [a, b] = this.numbers(">", l, r);
            return a > b;
          }
          case ">=": {
            const [a, b] = this.numbers(">=", l, r);
            return a >= b;
          }
          case "==":
            return equals(l, r);
          case "!=":
            return !equals(l, r);
        }
        throw new Error(`Unknown operator '${expr.op}'`);
      }

      case "call": {
        const callee = this.evaluate(expr.callee);
        const args = expr.args.map((a) => this.evaluate(a));
        return this.invoke(callee, args);
      }
    }
  }

  private invoke(callee: Value, args: Value[]): Value {
    if (callee === null || typeof callee !== "object" || Array.isArray(callee)) {
      throw new Error("Can only call functions");
    }

    if (callee.kind === "native") {
      if (callee.arity >= 0 && args.length !== callee.arity) {
        throw new Error(`${callee.name}() expects ${callee.arity} argument(s), got ${args.length}`);
      }
      return callee.call(args);
    }

    return this.callFunction(callee, args);
  }

  private callFunction(fn: LimeFunction, args: Value[]): Value {
    if (args.length !== fn.params.length) {
      throw new Error(`${fn.name}() expects ${fn.params.length} argument(s), got ${args.length}`);
    }
    if (this.depth >= MAX_DEPTH) {
      throw new Error("Stack overflow (too much recursion)");
    }

    const env = new Environment(fn.closure);
    fn.params.forEach((p, i) => env.define(p, args[i]));

    this.depth++;
    try {
      this.executeBlock(fn.body, env);
    } catch (e) {
      if (e instanceof ReturnSignal) return e.value;
      throw e;
    } finally {
      this.depth--;
    }
    return null;
  }

  // ---------- helpers ----------

  private position(index: Value, length: number): number {
    if (typeof index !== "number" || !Number.isInteger(index)) {
      throw new Error("Index must be a whole number");
    }
    if (index < 0 || index >= length) throw new Error(`Index ${index} is out of range`);
    return index;
  }

  private truthy(v: Value): boolean {
    return v !== null && v !== false;
  }

  private numbers(op: string, l: Value, r: Value): [number, number] {
    if (typeof l === "number" && typeof r === "number") return [l, r];
    throw new Error(`Operands of '${op}' must be numbers`);
  }
}
