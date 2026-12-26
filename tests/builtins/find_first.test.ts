import { expect, it } from "vitest";
import { run } from "../run";

it("find_first() first item that passes, or nil", () => {
  expect(run(`print(find_first([1, 2, 3], is_even))`)).toEqual([`2`]);
});
