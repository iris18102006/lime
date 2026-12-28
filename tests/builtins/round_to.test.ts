import { expect, it } from "vitest";
import { run } from "../run";

it("round_to() works", () => {
  expect(run(`print(round_to(3.14159, 2))`)).toEqual(['3.14']);
});
