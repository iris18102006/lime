import type { Step } from "./trace";

// each function returns the index to move to, staying put at the ends
export function stepInto(steps: Step[], at: number): number {
  return Math.min(at + 1, steps.length - 1);
}
