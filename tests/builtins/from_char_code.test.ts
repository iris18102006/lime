import { expect, it } from "vitest";
import { run } from "../run";

it("from_char_code() turns a code into a character", () => {
  expect(run(`print(from_char_code(65))`)).toEqual([`A`]);
});
