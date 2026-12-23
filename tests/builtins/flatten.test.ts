import { expect, it } from "vitest";
import { run } from "../run";

it("flatten() flattens one level", () => {
  expect(run("print(flatten([[1], [2, 3]]))")).toEqual(["[1, 2, 3]"]);
});
