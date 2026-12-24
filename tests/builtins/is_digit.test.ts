import { expect, it } from "vitest";
import { run } from "../run";

it("is_digit() works", () => {
  expect(run("print(is_digit(\"42\"))")).toEqual(["true"]);
});
