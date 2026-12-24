import { expect, it } from "vitest";
import { run } from "../run";

it("take() works", () => {
  expect(run("print(take([1, 2, 3], 2))")).toEqual(["[1, 2]"]);
});
