import { expect, it } from "vitest";
import { run } from "../run";

it("block comments works", () => {
  expect(run(`print(1 /* two */ + 3)`)).toEqual(['4']);
  expect(run(`/* a
b */
print(8 / 2)`)).toEqual(['4']);
});
