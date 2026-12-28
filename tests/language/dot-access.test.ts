import { expect, it } from "vitest";
import { run } from "../run";

it("dot access on maps works", () => {
  expect(run(`let u = {"name": "iris"}
print(u.name)`)).toEqual(['iris']);
  expect(run(`let u = {"n": 1}
u.n += 2
print(u.n)`)).toEqual(['3']);
});
