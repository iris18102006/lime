import { expect, it } from "vitest";
import { run } from "../run";

it("from_entries() builds a map from pairs", () => {
  expect(run(`print(from_entries([["a", 1]]))`)).toEqual([`{a: 1}`]);
});
