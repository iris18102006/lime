import { describe, expect, it } from "vitest";
import { executeLime } from "../../src/ide/runtime";

describe("Lime IDE execution runtime", () => {
  it("captures program output without touching the page console", () => {
    expect(executeLime('print("hello")')).toEqual({ type: "success", lines: ["hello"] });
  });

  it("runs the same language semantics as the CLI", () => {
    expect(executeLime("let x = 6\nprint(x * 7)")).toEqual({ type: "success", lines: ["42"] });
  });

  it("returns friendly syntax diagnostics", () => {
    const result = executeLime("let = 3");
    expect(result.type).toBe("error");
    if (result.type === "error") {
      expect(result.error).toContain("Expected variable name");
      expect(result.line).toBe(1);
    }
  });

  it("stops programs that exceed their instruction budget", () => {
    const result = executeLime("while true {\n  let x = 1\n}", 20);
    expect(result.type).toBe("error");
    if (result.type === "error") expect(result.error).toContain("Execution limit exceeded");
  });

  it("preserves output produced before a runtime error", () => {
    const result = executeLime('print("before")\nmissing');
    expect(result.type).toBe("error");
    expect(result.lines).toEqual(["before"]);
  });
});
