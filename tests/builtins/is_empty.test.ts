import { expect, it } from "vitest";
import { run } from "../run";

it("is_empty() works", () => {
  expect(run("print(is_empty([]))")).toEqual(["true"]);
});
