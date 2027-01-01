import { expect, it } from "vitest";
import { run } from "../run";

it("second() second item, or nil", () => {
  expect(run("print(second([1, 2]))")).toEqual(["2"]);
});
