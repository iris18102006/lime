import { expect, it } from "vitest";
import { run } from "../run";

it("has() works with number keys", () => {
  expect(run(`print(has({1: "a"}, 1))`)).toEqual([`true`]);
});
