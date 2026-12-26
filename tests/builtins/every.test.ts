import { expect, it } from "vitest";
import { run } from "../run";

it("every() true if every item passes", () => {
  expect(run(`print(every([2, 4], is_even))`)).toEqual([`true`]);
});
