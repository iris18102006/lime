import { expect, it } from "vitest";
import { run } from "../run";

it("is_lower() checks for only a-z", () => {
  expect(run(`print(is_lower("ab"))`)).toEqual([`true`]);
});
