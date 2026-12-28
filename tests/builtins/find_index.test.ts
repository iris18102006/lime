import { expect, it } from "vitest";
import { run } from "../run";

it("find_index() works", () => {
  expect(run(`print(find_index([1, 3, 4], is_even))`)).toEqual(['2']);
});
