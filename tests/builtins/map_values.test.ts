import { expect, it } from "vitest";
import { run } from "../run";

it("map_values() works", () => {
  expect(run(`print(map_values({"a": 4}, sqrt))`)).toEqual(['{a: 2}']);
});
