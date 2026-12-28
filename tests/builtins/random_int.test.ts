import { expect, it } from "vitest";
import { run } from "../run";

it("random_int() works", () => {
  expect(run(`print(random_int(7, 7))`)).toEqual(['7']);
});
