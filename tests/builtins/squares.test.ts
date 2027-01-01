import { expect, it } from "vitest";
import { run } from "../run";

it("squares() squares every number", () => {
  expect(run("print(squares([2, 3]))")).toEqual(["[4, 9]"]);
});
