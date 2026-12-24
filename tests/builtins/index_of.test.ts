import { expect, it } from "vitest";
import { run } from "../run";

it("index_of() works", () => {
  expect(run("print(index_of([5, 6], 6))")).toEqual(["1"]);
});
