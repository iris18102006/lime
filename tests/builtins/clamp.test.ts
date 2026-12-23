import { expect, it } from "vitest";
import { run } from "../run";

it("clamp() keeps a number inside a range", () => {
  expect(run("print(clamp(12, 0, 10))")).toEqual(["10"]);
});
