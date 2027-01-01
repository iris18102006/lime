import { expect, it } from "vitest";
import { run } from "../run";

it("is_positive() true above zero", () => {
  expect(run("print(is_positive(3))")).toEqual(["true"]);
});
