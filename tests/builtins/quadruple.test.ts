import { expect, it } from "vitest";
import { run } from "../run";

it("quadruple() four times the number", () => {
  expect(run("print(quadruple(3))")).toEqual(["12"]);
});
