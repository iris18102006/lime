import type { Value } from "./values";

export class Environment {
  private vars = new Map<string, Value>();
  private constants = new Set<string>();
  private parent: Environment | null;

  constructor(parent: Environment | null = null) {
    this.parent = parent;
  }

  define(name: string, value: Value, constant = false): void {
    if (constant) this.constants.add(name);
    else this.constants.delete(name);
    this.vars.set(name, value);
  }

  get(name: string): Value {
    if (this.vars.has(name)) return this.vars.get(name) as Value;
    if (this.parent) return this.parent.get(name);
    throw this.undefinedName(name);
  }

  assign(name: string, value: Value): void {
    if (this.vars.has(name)) {
      if (this.constants.has(name)) throw new Error(`Can't reassign constant '${name}'`);
      this.vars.set(name, value);
      return;
    }
    if (this.parent) {
      this.parent.assign(name, value);
      return;
    }
    throw this.undefinedName(name);
  }

  // "Undefined variable" plus a suggestion when the name looks like a typo
  private undefinedName(name: string): Error {
    const close = this.visibleNames().find((other) => isTypo(name, other));
    const hint = close ? `. Did you mean '${close}'?` : "";
    return new Error(`Undefined variable '${name}'${hint}`);
  }

  // every name visible from here, inner scopes shadowing outer ones
  entries(): Map<string, Value> {
    const all = this.parent?.entries() ?? new Map<string, Value>();
    for (const [name, value] of this.vars) all.set(name, value);
    return all;
  }

  private visibleNames(): string[] {
    return [...this.vars.keys(), ...(this.parent?.visibleNames() ?? [])];
  }
}

// true when b is a with one letter added, removed, changed, or two swapped
function isTypo(a: string, b: string): boolean {
  if (a.length < 3 || a === b) return false;
  let i = 0;
  while (a[i] === b[i]) i++;
  const restA = a.slice(i);
  const restB = b.slice(i);
  return (
    restA.slice(1) === restB.slice(1) || // changed
    restA.slice(1) === restB || // added
    restA === restB.slice(1) || // removed
    (restA[0] === restB[1] && restA[1] === restB[0] && restA.slice(2) === restB.slice(2)) // swapped
  );
}
