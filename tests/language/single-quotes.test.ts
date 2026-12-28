import { expect, it } from "vitest";
import { run } from "../run";

it("single-quoted strings works", () => {
  expect(run(`print('say "hi"')`)).toEqual(['say "hi"']);
  expect(run(`print('it\\'s')`)).toEqual(["it's"]);
});
