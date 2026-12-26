import { expect, it } from "vitest";
import { run } from "../run";

it("frequencies() counts how often each item appears", () => {
  expect(run(`print(frequencies(["a", "b", "a"]))`)).toEqual([`{a: 2, b: 1}`]);
});
