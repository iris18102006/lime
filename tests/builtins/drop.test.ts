import { expect, it } from "vitest";
import { run } from "../run";

it("drop() works", () => {
  expect(run("print(drop([1, 2, 3], 2))")).toEqual(["[3]"]);
});
