import { expect, it } from "vitest";
import { run } from "../run";

it("radians() degrees to radians", () => {
  expect(run(`print(radians(0))`)).toEqual([`0`]);
});
