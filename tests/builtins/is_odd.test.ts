import { expect, it } from "vitest";
import { run } from "../run";

it("is_odd() checks if a number is odd", () => {
  expect(run(`print(is_odd(-3))`)).toEqual([`true`]);
});
