import { expect, it } from "vitest";
import { run } from "../run";

it("is_alpha() checks for only letters", () => {
  expect(run(`print(is_alpha("çaj"))`)).toEqual([`true`]);
});
