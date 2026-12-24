import { expect, it } from "vitest";
import { run } from "../run";

it("median() works", () => {
  expect(run("print(median([3, 1, 2]))")).toEqual(["2"]);
});
