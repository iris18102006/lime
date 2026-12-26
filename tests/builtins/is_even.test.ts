import { expect, it } from "vitest";
import { run } from "../run";

it("is_even() checks if a number is even", () => {
  expect(run(`print(is_even(4))`)).toEqual([`true`]);
});
