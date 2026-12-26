import { expect, it } from "vitest";
import { run } from "../run";

it("digits() splits a small whole number into digits", () => {
  expect(run(`print(digits(305))`)).toEqual([`[3, 0, 5]`]);
});
