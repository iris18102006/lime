import { expect, it } from "vitest";
import { run } from "../run";

it("filter_map() works", () => {
  expect(run(`print(filter_map({"a": 1, "b": 2}, is_even))`)).toEqual(['{b: 2}']);
});
