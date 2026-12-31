import { describe, expect, it } from "vitest";
import { definitions } from "../../src/ide/symbols";

describe("definitions", () => {
  it("lists functions and variables", () => {
    expect(definitions("fn f() {\n}\nlet x = 1").map((d) => d.name)).toEqual(["f", "x"]);
  });
});
