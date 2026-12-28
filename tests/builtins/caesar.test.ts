import { expect, it } from "vitest";
import { run } from "../run";

it("caesar() works", () => {
  expect(run(`print(caesar("Lime", 3))`)).toEqual(['Olph']);
});
