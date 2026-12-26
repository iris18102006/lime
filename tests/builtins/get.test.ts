import { expect, it } from "vitest";
import { run } from "../run";

it("get() reads a key with a fallback", () => {
  expect(run(`print(get({"a": 1}, "b", 0))`)).toEqual([`0`]);
});
