import { expect, it } from "vitest";
import { run } from "../run";

it("sort_by() works", () => {
  expect(run(`print(sort_by(["ccc", "a", "bb"], len))`)).toEqual(['[a, bb, ccc]']);
});
