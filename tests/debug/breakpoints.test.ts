import { describe, expect, it } from "vitest";
import { toggle } from "../../src/debug/breakpoints";

describe("toggle", () => {
  it("adds and then removes a line", () => {
    const on = toggle(new Set(), 3);
    expect([...on]).toEqual([3]);
    expect([...toggle(on, 3)]).toEqual([]);
  });
});
