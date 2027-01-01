import { expect, it } from "vitest";
import { run } from "../run";

it("cube() a number to the third power", () => {
  expect(run("print(cube(3))")).toEqual(["27"]);
});
