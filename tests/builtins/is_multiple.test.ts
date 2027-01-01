import { expect, it } from "vitest";
import { run } from "../run";

it("is_multiple() true if a divides evenly by b", () => {
  expect(run("print(is_multiple(9, 3))")).toEqual(["true"]);
});
