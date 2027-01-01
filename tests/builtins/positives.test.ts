import { expect, it } from "vitest";
import { run } from "../run";

it("positives() keeps numbers above zero", () => {
  expect(run("print(positives([0 - 1, 2]))")).toEqual(["[2]"]);
});
