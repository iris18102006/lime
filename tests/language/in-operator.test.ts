import { expect, it } from "vitest";
import { run } from "../run";

it("the in operator works", () => {
  expect(run(`print(2 in [1, 2])`)).toEqual(['true']);
  expect(run(`print("z" in "lime")`)).toEqual(['false']);
  expect(run(`print("a" in {"a": 1})`)).toEqual(['true']);
});
