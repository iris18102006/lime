import { expect, it } from "vitest";
import { run } from "../run";

it("count_text() works", () => {
  expect(run(`print(count_text("banana", "a"))`)).toEqual(['3']);
});
