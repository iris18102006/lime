import { describe, expect, it } from "vitest";
import { activeCall } from "../../src/ide/docs";

describe("call", () => {
  it("ignores commas in nested lists", () => {
    expect(activeCall("push([1, 2], ")).toEqual({ name: "push", argument: 1 });
  });
});
