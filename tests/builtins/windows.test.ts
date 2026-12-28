import { expect, it } from "vitest";
import { run } from "../run";

it("windows() works", () => {
  expect(run(`print(windows([1, 2, 3], 2))`)).toEqual(['[[1, 2], [2, 3]]']);
});
