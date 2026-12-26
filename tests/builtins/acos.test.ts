import { expect, it } from "vitest";
import { run } from "../run";

it("acos() inverse cosine", () => {
  expect(run(`print(acos(1))`)).toEqual([`0`]);
});
