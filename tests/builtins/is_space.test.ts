import { expect, it } from "vitest";
import { run } from "../run";

it("is_space() checks for only whitespace", () => {
  expect(run(`print(is_space("  "))`)).toEqual([`true`]);
});
