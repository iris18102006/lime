import { expect, it } from "vitest";
import { run } from "../run";

it("midpoint() halfway between two numbers", () => {
  expect(run("print(midpoint(2, 8))")).toEqual(["5"]);
});
