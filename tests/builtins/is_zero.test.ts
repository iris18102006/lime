import { expect, it } from "vitest";
import { run } from "../run";

it("is_zero() true for zero", () => {
  expect(run("print(is_zero(0))")).toEqual(["true"]);
});
