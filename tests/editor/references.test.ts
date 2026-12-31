import { describe, expect, it } from "vitest";
import { references } from "../../src/ide/symbols";

describe("references", () => {
  it("skips names inside strings", () => {
    expect(references('let a = 1\nprint("a", a)', "a")).toEqual([
      { line: 1, column: 5, length: 1 },
      { line: 2, column: 12, length: 1 },
    ]);
  });
});
