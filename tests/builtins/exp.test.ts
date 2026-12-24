import { expect, it } from "vitest";
import { run } from "../run";

it("exp() works", () => {
  expect(run("print(exp(0))")).toEqual(["1"]);
});
