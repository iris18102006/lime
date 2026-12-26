import { expect, it } from "vitest";
import { run } from "../run";

it("intersection() items in both lists", () => {
  expect(run(`print(intersection([1, 2, 3], [3, 1]))`)).toEqual([`[1, 3]`]);
});
