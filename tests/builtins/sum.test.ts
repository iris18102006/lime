import { expect, it } from "vitest";
import { run } from "../run";

it("sum() adds up a list", () => {
  expect(run("print(sum([1, 2, 3]))")).toEqual(["6"]);
});
