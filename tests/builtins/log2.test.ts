import { expect, it } from "vitest";
import { run } from "../run";

it("log2() base 2 logarithm", () => {
  expect(run(`print(log2(8))`)).toEqual([`3`]);
});
