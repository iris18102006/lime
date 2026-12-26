import { expect, it } from "vitest";
import { run } from "../run";

it("remove_prefix() drops a prefix if present", () => {
  expect(run(`print(remove_prefix("unfair", "un"))`)).toEqual([`fair`]);
});
