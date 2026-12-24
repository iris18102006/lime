import { expect, it } from "vitest";
import { run } from "../run";

it("chunk() works", () => {
  expect(run("print(chunk([1, 2, 3], 2))")).toEqual(["[[1, 2], [3]]"]);
});
