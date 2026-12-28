import { expect, it } from "vitest";
import { run } from "../run";

it("divisors() works", () => {
  expect(run(`print(divisors(12))`)).toEqual(['[1, 2, 3, 4, 6, 12]']);
});
