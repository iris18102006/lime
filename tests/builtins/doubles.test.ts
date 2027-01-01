import { expect, it } from "vitest";
import { run } from "../run";

it("doubles() doubles every number", () => {
  expect(run("print(doubles([1, 2]))")).toEqual(["[2, 4]"]);
});
