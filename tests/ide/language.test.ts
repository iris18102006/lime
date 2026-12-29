import { describe, expect, it } from "vitest";
import { analyzeSource, BUILTINS, completeAt } from "../../src/ide/language";

describe("Lime editor language services", () => {
  it("accepts valid Lime programs", () => {
    expect(analyzeSource('let total = 4\nprint(total)')).toEqual([]);
  });

  it("reports parser errors with a line and column", () => {
    const [diagnostic] = analyzeSource("let ok = 1\nlet = 2");
    expect(diagnostic).toMatchObject({ line: 2, column: 5, severity: "error" });
    expect(diagnostic.message).toContain("Expected variable name");
  });

  it("reports lexer errors without crashing the editor", () => {
    const [diagnostic] = analyzeSource("print(@)");
    expect(diagnostic.line).toBe(1);
    expect(diagnostic.severity).toBe("error");
  });

  it("returns relevant completions for a partial word", () => {
    const result = completeAt("pri", 3);
    expect(result.from).toBe(0);
    expect(result.to).toBe(3);
    expect(result.options.some((item) => item.label === "print")).toBe(true);
  });

  it("keeps completions aligned with the built-in reference", () => {
    expect(BUILTINS).toContain("slugify");
    expect(BUILTINS).toContain("filter_map");
    expect(BUILTINS).not.toContain("made_up");
  });

  it("offers language snippets for an empty prefix", () => {
    const result = completeAt("", 0);
    expect(result.options.some((item) => item.label === "fn" && item.kind === "snippet")).toBe(true);
  });

  it("limits completion results to a compact list", () => {
    expect(completeAt("", 0).options.length).toBeLessThanOrEqual(12);
  });
});
