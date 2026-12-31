import { describe, expect, it } from "vitest";
import { Environment } from "../src/interpreter/environment";

describe("Environment.entries", () => {
  it("lets inner names shadow outer ones", () => {
    const outer = new Environment();
    outer.define("a", 1);
    const inner = new Environment(outer);
    inner.define("a", 2);
    expect(inner.entries().get("a")).toBe(2);
  });
});
