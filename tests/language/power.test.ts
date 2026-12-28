import { expect, it } from "vitest";
import { run } from "../run";

it("the ** operator works", () => {
  expect(run(`print(2 ** 10)`)).toEqual(['1024']);
  expect(run(`print(2 ** 3 ** 2)`)).toEqual(['512']);
  expect(run(`print(-2 ** 2)`)).toEqual(['-4']);
});
