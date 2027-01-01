import { expect, it } from "vitest";
import { run } from "../run";

it("distance() gap between two numbers", () => {
  expect(run("print(distance(3, 10))")).toEqual(["7"]);
});
