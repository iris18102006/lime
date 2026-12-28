import { expect, it } from "vitest";
import { run } from "../run";

it("flat_map() works", () => {
  expect(run(`print(flat_map([1, 2], fn(x) { return [x, x] }))`)).toEqual(['[1, 1, 2, 2]']);
});
