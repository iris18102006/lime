import { expect, it } from "vitest";
import { run } from "../run";

it("partition() splits a list into matches and the rest", () => {
  expect(run(`print(partition([1, 2, 3], is_odd))`)).toEqual([`[[1, 3], [2]]`]);
});
