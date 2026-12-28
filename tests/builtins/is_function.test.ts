import { expect, it } from "vitest";
import { run } from "../run";

it("is_function() works", () => {
  expect(run(`print(is_function(print))`)).toEqual(['true']);
});
