import { expect, it } from "vitest";
import { run } from "../run";

it("last_index_of() works", () => {
  expect(run(`print(last_index_of([1, 2, 1], 1))`)).toEqual(['2']);
});
