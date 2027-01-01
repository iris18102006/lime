import { expect, it } from "vitest";
import { run } from "../run";

it("head() first item, or nil", () => {
  expect(run("print(head([1, 2]))")).toEqual(["1"]);
});
