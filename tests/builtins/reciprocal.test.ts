import { expect, it } from "vitest";
import { run } from "../run";

it("reciprocal() one divided by the number", () => {
  expect(run("print(reciprocal(4))")).toEqual(["0.25"]);
});
