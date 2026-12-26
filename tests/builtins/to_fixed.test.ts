import { expect, it } from "vitest";
import { run } from "../run";

it("to_fixed() formats with n decimals", () => {
  expect(run(`print(to_fixed(2.5, 2))`)).toEqual([`2.50`]);
});
