import { expect, it } from "vitest";
import { run } from "../run";

it("pi() the constant pi", () => {
  expect(run(`print(floor(pi()))`)).toEqual([`3`]);
});
