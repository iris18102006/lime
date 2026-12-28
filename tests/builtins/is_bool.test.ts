import { expect, it } from "vitest";
import { run } from "../run";

it("is_bool() works", () => {
  expect(run(`print(is_bool(false))`)).toEqual(['true']);
});
