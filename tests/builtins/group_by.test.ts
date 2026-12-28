import { expect, it } from "vitest";
import { run } from "../run";

it("group_by() works", () => {
  expect(run(`print(group_by(["a", "bb", "c"], len))`)).toEqual(['{1: [a, c], 2: [bb]}']);
});
