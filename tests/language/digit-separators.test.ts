import { expect, it } from "vitest";
import { run } from "../run";

it("digit separators works", () => {
  expect(run(`print(1_000_000 + 1)`)).toEqual(['1000001']);
});
