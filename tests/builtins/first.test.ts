import { expect, it } from "vitest";
import { run } from "../run";

it("first() first item, or nil", () => {
  expect(run("print(first([4, 5]))")).toEqual(["4"]);
});
