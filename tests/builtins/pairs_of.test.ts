import { expect, it } from "vitest";
import { run } from "../run";

it("pairs_of() neighbouring items, two at a time", () => {
  expect(run("print(pairs_of([1, 2, 3]))")).toEqual(["[[1, 2], [2, 3]]"]);
});
