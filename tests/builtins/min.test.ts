import { expect, it } from "vitest";
import { run } from "../run";

it("min() smaller of two numbers", () => {
  expect(run("print(min(3, 7))")).toEqual(["3"]);
});
