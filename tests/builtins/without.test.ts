import { expect, it } from "vitest";
import { run } from "../run";

it("without() works", () => {
  expect(run(`print(without([1, 2, 1, 3], 1))`)).toEqual(['[2, 3]']);
});
