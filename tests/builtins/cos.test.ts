import { expect, it } from "vitest";
import { run } from "../run";

it("cos() cosine, in radians", () => {
  expect(run("print(cos(0))")).toEqual(["1"]);
});
