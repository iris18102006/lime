import { expect, it } from "vitest";
import { run } from "../run";

it("is_nil() works", () => {
  expect(run(`print(is_nil(nil))`)).toEqual(['true']);
});
