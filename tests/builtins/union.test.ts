import { expect, it } from "vitest";
import { run } from "../run";

it("union() items from either list, once each", () => {
  expect(run(`print(union([1, 2], [2, 3]))`)).toEqual([`[1, 2, 3]`]);
});
