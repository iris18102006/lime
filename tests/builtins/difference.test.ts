import { expect, it } from "vitest";
import { run } from "../run";

it("difference() items in a but not in b", () => {
  expect(run(`print(difference([1, 2, 3], [2]))`)).toEqual([`[1, 3]`]);
});
