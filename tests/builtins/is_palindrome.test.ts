import { expect, it } from "vitest";
import { run } from "../run";

it("is_palindrome() works", () => {
  expect(run(`print(is_palindrome("Never odd or even"))`)).toEqual(['true']);
});
