import { describe, expect, it } from "vitest";
import { parseDocs } from "../../src/ide/docs";

describe("docs", () => {
  it("reads a signature", () => {
    const doc = parseDocs("# T\n\n## `pow(a, b)`\n\nRaises a to b.\n").get("pow");
    expect(doc?.params).toEqual(["a", "b"]);
  });
});
