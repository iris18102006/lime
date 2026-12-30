import { expect, it } from "vitest";
import { run } from "./run";

it("handles Albanian lowercase", () => {
  expect(run(`print(is_lower("çë"))`)).toEqual(["true"]);
});
