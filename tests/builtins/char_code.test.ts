import { expect, it } from "vitest";
import { run } from "../run";

it("char_code() gives the code of the first character", () => {
  expect(run(`print(char_code("A"))`)).toEqual([`65`]);
});
