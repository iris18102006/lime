import { expect, it } from "vitest";
import { run } from "../run";

it("count_if() works", () => {
  expect(run(`print(count_if([1, 2, 3, 4], is_even))`)).toEqual(['2']);
});
