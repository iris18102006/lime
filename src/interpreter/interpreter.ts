import type { Expr, Stmt } from "../parser/ast";
import { Environment } from "./environment";
import { defineBuiltins } from "./builtins";
import { equals, stringify, type LimeFunction, type Value } from "./values";

class ReturnSignal {
  value: Value;
  constructor(value: Value) {
    this.value = value;
  }
}

class BreakSignal {}

class Thrown extends Error {
  value: Value;
  constructor(value: Value) {
    super(stringify(value));
    this.value = value;
  }
}

// not catchable, or a try inside a loop could run forever
class LimitError extends Error {}
class ContinueSignal {}

const MAX_DEPTH = 300;

export type StepHook = (line: number, depth: number, scope: Environment) => void;

export class Interpreter {
  private globals = new Environment();
  private env: Environment;
  private depth = 0;
  private steps = 0;
  private maxSteps: number;
  private onStep?: StepHook;

  constructor(out: (text: string) => void = console.log, maxSteps = Infinity, onStep?: StepHook) {
    this.maxSteps = maxSteps;
    this.onStep = onStep;
    this.env = this.globals;

    defineBuiltins(this.globals, out, (fn, args) => this.invoke(fn, args));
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
      throw new LimitError("Execution limit exceeded (infinite loop?)");
    }

    // a block is only a wrapper, so pausing on it would look like a wasted step
    if (stmt.kind !== "block") this.onStep?.(stmt.line ?? 0, this.depth, this.env);

    switch (stmt.kind) {
      case "let":
        this.env.define(stmt.name, this.evaluate(stmt.init), stmt.constant);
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
        const source = this.evaluate(stmt.iterable);
        const items = source instanceof Map ? [...source.keys()] : source;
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
      case "throw":
        throw new Thrown(this.evaluate(stmt.value));
      case "try":
        try {
          this.execute(stmt.body);
        } catch (e) {
          if (!(e instanceof Error) || e instanceof LimitError) throw e;
          const env = new Environment(this.env);
          env.define(stmt.name, e instanceof Thrown ? e.value : e.message);
          this.executeBlock([stmt.handler], env);
        }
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

      case "nil":
        return null;

      case "lambda":
        return { kind: "function", name: "anonymous", params: expr.params, body: expr.body, closure: this.env };

      case "list":
        return expr.items.map((item) => this.evaluate(item));

      case "map": {
        const map = new Map<string, Value>();
        for (const [k, v] of expr.entries) {
          map.set(this.key(this.evaluate(k)), this.evaluate(v));
        }
        return map;
      }

      case "index": {
        const target = this.evaluate(expr.target);
        if (target instanceof Map) {
          const key = this.key(this.evaluate(expr.index));
          return target.has(key) ? target.get(key)! : null;
        }
        if (!Array.isArray(target) && typeof target !== "string") {
          throw new Error("Can only index lists and strings");
        }
        return target[this.position(this.evaluate(expr.index), target.length)];
      }

      case "setIndex": {
        const target = this.evaluate(expr.target);
        const index = this.evaluate(expr.index);
        // target and index are evaluated once, so xs[pop(i)] += 1 behaves
        const next = (current: Value): Value => {
          const value = this.evaluate(expr.value);
          return expr.op ? this.binary(expr.op, current, value) : value;
        };
        if (target instanceof Map) {
          const key = this.key(index);
          const value = next(target.get(key) ?? null);
          target.set(key, value);
          return value;
        }
        if (!Array.isArray(target)) throw new Error("Can only assign into lists and maps");
        const at = this.position(index, target.length);
        const value = next(target[at]);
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
        if (expr.op === "??") {
          return this.evaluate(expr.left) ?? this.evaluate(expr.right);
        }
        if (expr.op === "&&" || expr.op === "||") {
          const left = this.evaluate(expr.left);
          if (expr.op === "||") return this.truthy(left) ? left : this.evaluate(expr.right);
          return this.truthy(left) ? this.evaluate(expr.right) : left;
        }

        const l = this.evaluate(expr.left);
        const r = this.evaluate(expr.right);

        return this.binary(expr.op, l, r);
      }

      case "call": {
        const callee = this.evaluate(expr.callee);
        const args = expr.args.map((a) => this.evaluate(a));
        return this.invoke(callee, args);
      }
    }
  }

  private binary(op: string, l: Value, r: Value): Value {
    switch (op) {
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
      case "**": {
        const [a, b] = this.numbers("**", l, r);
        return a ** b;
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
        const [a, b] = this.comparable("<", l, r);
        return a < b;
      }
      case "<=": {
        const [a, b] = this.comparable("<=", l, r);
        return a <= b;
      }
      case ">": {
        const [a, b] = this.comparable(">", l, r);
        return a > b;
      }
      case ">=": {
        const [a, b] = this.comparable(">=", l, r);
        return a >= b;
      }
      case "in": {
        if (Array.isArray(r)) return r.some((x) => equals(x, l));
        if (r instanceof Map) return r.has(this.key(l));
        if (typeof r === "string" && typeof l === "string") return r.includes(l);
        throw new Error("'in' needs a list, map or string on the right");
      }
      case "==":
        return equals(l, r);
      case "!=":
        return !equals(l, r);
    }
    throw new Error(`Unknown operator '${op}'`);
  }

  private invoke(callee: Value, args: Value[]): Value {
    if (callee === null || typeof callee !== "object" || Array.isArray(callee) || callee instanceof Map) {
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

  private key(v: Value): string {
    if (typeof v !== "string" && typeof v !== "number") {
      throw new Error("Map keys must be strings or numbers");
    }
    return String(v);
  }

  private position(index: Value, length: number): number {
    if (typeof index !== "number" || !Number.isInteger(index)) {
      throw new Error("Index must be a whole number");
    }
    const at = index < 0 ? length + index : index;
    if (at < 0 || at >= length) throw new Error(`Index ${index} is out of range`);
    return at;
  }

  private truthy(v: Value): boolean {
    return v !== null && v !== false;
  }

  private comparable(op: string, l: Value, r: Value): [number, number] | [string, string] {
    if (typeof l === "string" && typeof r === "string") return [l, r];
    if (typeof l === "number" && typeof r === "number") return [l, r];
    throw new Error(`Operands of '${op}' must be two numbers or two strings`);
  }

  private numbers(op: string, l: Value, r: Value): [number, number] {
    if (typeof l === "number" && typeof r === "number") return [l, r];
    throw new Error(`Operands of '${op}' must be numbers`);
  }
}
