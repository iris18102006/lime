import { expect, it } from "vitest";
import { run } from "../run";

it("the ?? operator works", () => {
  expect(run(`print(nil ?? "x")`)).toEqual(['x']);
  expect(run(`print(false ?? "x")`)).toEqual(['false']);
});
