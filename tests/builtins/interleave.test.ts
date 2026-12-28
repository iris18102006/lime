import { expect, it } from "vitest";
import { run } from "../run";

it("interleave() works", () => {
  expect(run(`print(interleave([1, 3, 5], [2]))`)).toEqual(['[1, 2, 3, 5]']);
});
