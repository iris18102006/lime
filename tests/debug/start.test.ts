import { describe, expect, it } from "vitest";
import { startAt } from "../../src/debug/navigate";
import { record } from "../../src/debug/trace";

const { steps } = record("let a = 1\nlet b = 2\nlet c = 3");

describe("startAt", () => {
  it("opens on the first breakpoint reached", () => {
    expect(startAt(steps, new Set([3, 2]))).toBe(1);
  });

  it("opens on the first step when no breakpoint is reached", () => {
    expect(startAt(steps, new Set())).toBe(0);
    expect(startAt(steps, new Set([99]))).toBe(0);
  });
});
