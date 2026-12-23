import { expect, it } from "vitest";
import { run } from "../run";

it("slice() copies part of a list", () => {
  expect(run("print(slice([1, 2, 3, 4], 1, 3))")).toEqual(["[2, 3]"]);
});
