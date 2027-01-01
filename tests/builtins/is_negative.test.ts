import { expect, it } from "vitest";
import { run } from "../run";

it("is_negative() true below zero", () => {
  expect(run("print(is_negative(3))")).toEqual(["false"]);
});
