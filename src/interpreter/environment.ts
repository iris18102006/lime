import type { Value } from "./values";

export class Environment {
  private vars = new Map<string, Value>();
  private parent: Environment | null;

  constructor(parent: Environment | null = null) {
    this.parent = parent;
  }

  define(name: string, value: Value): void {
    this.vars.set(name, value);
  }

  get(name: string): Value {
    if (this.vars.has(name)) return this.vars.get(name) as Value;
    if (this.parent) return this.parent.get(name);
    throw new Error(`Undefined variable '${name}'`);
  }

  assign(name: string, value: Value): void {
    if (this.vars.has(name)) {
      this.vars.set(name, value);
      return;
    }
    if (this.parent) {
      this.parent.assign(name, value);
      return;
    }
    throw new Error(`Undefined variable '${name}'`);
  }
}
