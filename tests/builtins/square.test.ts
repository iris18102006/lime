import { expect, it } from "vitest";
import { run } from "../run";

it("square() a number times itself", () => {
  expect(run("print(square(4))")).toEqual(["16"]);
});
