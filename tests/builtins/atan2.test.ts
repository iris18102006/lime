import { expect, it } from "vitest";
import { run } from "../run";

it("atan2() angle of the point (x, y)", () => {
  expect(run(`print(atan2(0, 1))`)).toEqual([`0`]);
});
