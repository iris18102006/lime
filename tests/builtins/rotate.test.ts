import { expect, it } from "vitest";
import { run } from "../run";

it("rotate() moves the first n items to the end", () => {
  expect(run(`print(rotate([1, 2, 3], 1))`)).toEqual([`[2, 3, 1]`]);
});
