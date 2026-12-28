import { expect, it } from "vitest";
import { run } from "../run";

it("pick() works", () => {
  expect(run(`print(pick({"a": 1, "b": 2}, ["a"]))`)).toEqual(['{a: 1}']);
});
