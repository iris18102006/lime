import { expect, it } from "vitest";
import { run } from "../run";

it("reverse_text() works", () => {
  expect(run(`print(reverse_text("lime"))`)).toEqual(['emil']);
});
