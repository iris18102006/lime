import { expect, it } from "vitest";
import { run } from "../run";

it("is_string() works", () => {
  expect(run(`print(is_string("a"))`)).toEqual(['true']);
});
