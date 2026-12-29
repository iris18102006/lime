import { describe, expect, it } from "vitest";
import { findOccurrences, replaceOccurrences } from "../../src/ide/search";

describe("workspace search", () => {
  it("finds literal matches with line and column positions", () => {
    expect(findOccurrences("lime\nmore lime", "lime")).toEqual([
      { index: 0, line: 1, column: 1 },
      { index: 10, line: 2, column: 6 },
    ]);
  });

  it("does not treat search text as a regular expression", () => {
    expect(findOccurrences("a.b aab", "a.b")).toHaveLength(1);
  });

  it("returns no matches for an empty query", () => {
    expect(findOccurrences("some text", "")).toEqual([]);
  });

  it("replaces every literal occurrence and reports the count", () => {
    expect(replaceOccurrences("lime lime", "lime", "Lime")).toEqual({
      content: "Lime Lime",
      count: 2,
    });
  });

  it("leaves content unchanged for an empty query", () => {
    expect(replaceOccurrences("lime", "", "Lime")).toEqual({
      content: "lime",
      count: 0,
    });
  });
});
