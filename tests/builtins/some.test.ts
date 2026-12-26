import { expect, it } from "vitest";
import { run } from "../run";

it("some() true if any item passes", () => {
  expect(run(`print(some([1, 2], is_even))`)).toEqual([`true`]);
});
