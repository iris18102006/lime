import { expect, it } from "vitest";
import { run } from "../run";

it("max() larger of two numbers", () => {
  expect(run("print(max(3, 7))")).toEqual(["7"]);
});
