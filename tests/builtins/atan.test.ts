import { expect, it } from "vitest";
import { run } from "../run";

it("atan() inverse tangent", () => {
  expect(run(`print(atan(0))`)).toEqual([`0`]);
});
