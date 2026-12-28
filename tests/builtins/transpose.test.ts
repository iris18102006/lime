import { expect, it } from "vitest";
import { run } from "../run";

it("transpose() works", () => {
  expect(run(`print(transpose([[1, 2], [3, 4]]))`)).toEqual(['[[1, 3], [2, 4]]']);
});
