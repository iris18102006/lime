import { expect, it } from "vitest";
import { run } from "./run";

it("handles Albanian capitals", () => {
  expect(run(`print(is_upper("ÇË"))`)).toEqual(["true"]);
});
