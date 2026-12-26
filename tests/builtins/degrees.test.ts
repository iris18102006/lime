import { expect, it } from "vitest";
import { run } from "../run";

it("degrees() radians to degrees", () => {
  expect(run(`print(degrees(0))`)).toEqual([`0`]);
});
