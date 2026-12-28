import { expect, it } from "vitest";
import { run } from "../run";

it("center() works", () => {
  expect(run(`print(center("hi", 6, "*"))`)).toEqual(['**hi**']);
});
