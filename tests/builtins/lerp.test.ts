import { expect, it } from "vitest";
import { run } from "../run";

it("lerp() works", () => {
  expect(run(`print(lerp(0, 10, 0.5))`)).toEqual(['5']);
});
