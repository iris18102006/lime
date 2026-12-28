import { expect, it } from "vitest";
import { run } from "../run";

it("omit() works", () => {
  expect(run(`print(omit({"a": 1, "b": 2}, ["a"]))`)).toEqual(['{b: 2}']);
});
