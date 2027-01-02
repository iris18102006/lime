import type { Step } from "./trace";

// each function returns the index to move to, staying put at the ends
export function stepInto(steps: Step[], at: number): number {
  return Math.min(at + 1, steps.length - 1);
}

export function stepOver(steps: Step[], at: number): number {
  const next = steps.findIndex((s, i) => i > at && s.depth <= steps[at].depth);
  return next === -1 ? steps.length - 1 : next;
}

export function stepOut(steps: Step[], at: number): number {
  const next = steps.findIndex((s, i) => i > at && s.depth < steps[at].depth);
  return next === -1 ? steps.length - 1 : next;
}

// possible because the whole run is recorded
export function stepBack(at: number): number {
  return Math.max(at - 1, 0);
}

export function continueRun(steps: Step[], at: number, breakpoints: Set<number>): number {
  const next = steps.findIndex((s, i) => i > at && breakpoints.has(s.line));
  return next === -1 ? steps.length - 1 : next;
}

// where a session opens: the first breakpoint the run reaches, else the first step
export function startAt(steps: Step[], breakpoints: Set<number>): number {
  return Math.max(steps.findIndex((s) => breakpoints.has(s.line)), 0);
}

// names that are new or hold a different value than one step earlier
export function changedNames(steps: Step[], at: number): Set<string> {
  if (at === 0) return new Set();
  const before = new Map(steps[at - 1].variables);
  return new Set(steps[at].variables.filter(([n, v]) => before.get(n) !== v).map(([n]) => n));
}

export function reverseContinue(steps: Step[], at: number, breakpoints: Set<number>): number {
  for (let i = at - 1; i >= 0; i--) if (breakpoints.has(steps[i].line)) return i;
  return 0;
}

// which visit to this line the current step is
export function visit(steps: Step[], at: number): { nth: number; total: number } {
  const same = (s: Step) => s.line === steps[at].line;
  return { nth: steps.slice(0, at + 1).filter(same).length, total: steps.filter(same).length };
}

export function nextChange(steps: Step[], at: number, name: string): number {
  const value = (i: number) => new Map(steps[i].variables).get(name);
  const next = steps.findIndex((_, i) => i > at && value(i) !== value(i - 1));
  return next === -1 ? at : next;
}

// every distinct value a variable has had so far, in order
export function history(steps: Step[], at: number, name: string): string[] {
  const values = steps.slice(0, at + 1).map((s) => new Map(s.variables).get(name));
  return values.filter((v, i): v is string => v !== undefined && v !== values[i - 1]);
}
