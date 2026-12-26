import { expect, it } from "vitest";
import { run } from "../run";

it("asin() inverse sine", () => {
  expect(run(`print(asin(0))`)).toEqual([`0`]);
});
