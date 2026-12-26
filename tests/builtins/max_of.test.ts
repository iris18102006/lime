import { expect, it } from "vitest";
import { run } from "../run";

it("max_of() largest number in a list", () => {
  expect(run(`print(max_of([2, 9, 4]))`)).toEqual([`9`]);
});
