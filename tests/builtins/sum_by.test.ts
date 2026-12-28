import { expect, it } from "vitest";
import { run } from "../run";

it("sum_by() works", () => {
  expect(run(`print(sum_by(["ab", "c"], len))`)).toEqual(['3']);
});
