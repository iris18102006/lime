import { expect, it } from "vitest";
import { run } from "../run";

it("odds() keeps the odd numbers", () => {
  expect(run("print(odds([1, 2, 3]))")).toEqual(["[1, 3]"]);
});
