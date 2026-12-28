import { expect, it } from "vitest";
import { run } from "../run";

it("mod() works", () => {
  expect(run(`print(mod(-1, 5))`)).toEqual(['4']);
});
