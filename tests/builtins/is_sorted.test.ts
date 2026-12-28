import { expect, it } from "vitest";
import { run } from "../run";

it("is_sorted() works", () => {
  expect(run(`print(is_sorted([1, 2, 2, 5]))`)).toEqual(['true']);
});
