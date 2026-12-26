import { expect, it } from "vitest";
import { run } from "../run";

it("remove() works with number keys", () => {
  expect(run(`print(remove({1: "a"}, 1))`)).toEqual([`true`]);
});
