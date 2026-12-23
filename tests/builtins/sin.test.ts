import { expect, it } from "vitest";
import { run } from "../run";

it("sin() sine, in radians", () => {
  expect(run("print(sin(0))")).toEqual(["0"]);
});
