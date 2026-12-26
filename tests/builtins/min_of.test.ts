import { expect, it } from "vitest";
import { run } from "../run";

it("min_of() smallest number in a list", () => {
  expect(run(`print(min_of([2, 9, 4]))`)).toEqual([`2`]);
});
