import { expect, it } from "vitest";
import { run } from "../run";

it("tan() tangent, in radians", () => {
  expect(run("print(tan(0))")).toEqual(["0"]);
});
