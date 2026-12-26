import { expect, it } from "vitest";
import { run } from "../run";

it("is_upper() checks for only A-Z", () => {
  expect(run(`print(is_upper("AB"))`)).toEqual([`true`]);
});
