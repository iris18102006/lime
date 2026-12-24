import { expect, it } from "vitest";
import { run } from "../run";

it("average() works", () => {
  expect(run("print(average([2, 4, 6]))")).toEqual(["4"]);
});
