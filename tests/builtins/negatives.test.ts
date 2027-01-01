import { expect, it } from "vitest";
import { run } from "../run";

it("negatives() keeps numbers below zero", () => {
  expect(run("print(negatives([0 - 1, 2]))")).toEqual(["[-1]"]);
});
